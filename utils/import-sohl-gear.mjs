#!/usr/bin/env node
/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Imports one folder of SoHL's gear catalog, at the last SoHL commit that carries
 * gear, as Kethira notes.
 *
 *     node utils/import-sohl-gear.mjs <folder>
 *     node utils/import-sohl-gear.mjs --help
 *
 * `<folder>` is a path under SoHL's `assets/content/`, such as `Projectiles` or
 * `Misc_Gear/Food`. Each gear item and folder introduction under it is written
 * to the same relative path under `assets/content/Gear/`, or over the Kethira
 * note of the same type and shortcode where one exists, and each item's address
 * pair is added to `utils/item-addresses.json`. Running it again rewrites the
 * same files.
 *
 * An item note keeps its source text except for these changes:
 *
 * - an empty `aliases` list is dropped from `name`;
 * - `data` starts with the item's `kind`, prefixes `icon` with
 *   `sohl-none-icon-`, keeps every other key and value, and ends with
 *   `pack: gear`;
 * - the body becomes the `description` followed by the line pointing to the
 *   HârnMaster Kethira book.
 *
 * An introduction keeps its source text except for the empty `aliases` list.
 * After writing, the importer runs `package-build format --write` on every file
 * it wrote, so `data` is a flow mapping when it fits on one line of 99 characters
 * and a block mapping otherwise, and `package-build format` passes on the output.
 * `utils/sohl-gear.test.mjs` holds every imported note to exactly these changes.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { inCatalog, readSource, splitNote } from "./sohl-source.mjs";

const PACKAGE_JSON = import.meta.resolve("@heroiclands/package-build/package.json");
const yaml = createRequire(PACKAGE_JSON)("yaml");

const SOURCE_ROOT = "assets/content/";
const TARGET_ROOT = "assets/content/Gear";
const MAP_FILE = "utils/item-addresses.json";

/** The most paths one formatter run takes, which keeps its command line under every platform's limit. */
const FORMAT_BATCH = 200;

export const BOOK_LINE =
    "Please see _HârnMaster and the World of Kethira_ documentation for more information.";

/**
 * The `data.kind` of an item, by type and, for armor and miscellaneous gear, by
 * the source `packFolder`. A combination missing here stops the import naming
 * the note, so a kind is never guessed.
 */
const KINDS = {
    projectilegear: () => "projectile",
    containergear: () => "container",
    weapongear: () => "weapon",
    armorgear: (packFolder) => ({ armorarmor: "armor", clothing: "clothing" })[packFolder],
    miscgear: (packFolder) => (MISC_GEAR_FOLDERS.includes(packFolder) ? "miscgear" : undefined),
};

/** The `packFolder`s of miscellaneous gear, each of kind `miscgear`, the item kinds' one term for it. */
const MISC_GEAR_FOLDERS = [
    "cash",
    "cooking",
    "expedition",
    "food",
    "furniture",
    "instruments",
    "jewelry",
    "lighting",
    "music",
    "natural",
    "religious",
    "scribe",
    "spirits",
    "stone",
    "tack",
    "textile",
];

function kindOf(fm, where) {
    const kind = KINDS[fm.type]?.(fm.data?.packFolder);
    if (!kind) {
        const remedy =
            fm.type === "miscgear" ?
                "add the packFolder to MISC_GEAR_FOLDERS"
            :   "add a kind for it to KINDS";
        throw new Error(
            `${where}: no kind for type ${fm.type} in packFolder ${fm.data?.packFolder}; ${remedy}`,
        );
    }
    return kind;
}

/** Drops an empty `aliases` list from a flow-mapping `name` line. */
function nameLine(line, where) {
    const name = yaml.parse(line).name;
    if (!Array.isArray(name?.aliases) || name.aliases.length) return line;
    const trimmed = line.replace(/, aliases: \[\]\}$/, "}");
    if (trimmed === line) throw new Error(`${where}: cannot drop the empty aliases from ${line}`);
    return trimmed;
}

/** Rewrites a flow-mapping `data` line as the Kethira block mapping, which the formatter then lays out. */
function dataLines(line, kind, where) {
    const data = yaml.parse(line).data;
    if (!data || typeof data !== "object" || Array.isArray(data))
        throw new Error(`${where}: data is not a mapping`);
    const lines = ["data:", `  kind: ${kind}`];
    for (const [key, value] of Object.entries(data)) {
        if (key === "kind" || key === "pack")
            throw new Error(`${where}: data already declares ${key}`);
        if (value !== null && typeof value === "object")
            throw new Error(`${where}: data.${key} is not a scalar`);
        const out = key === "icon" ? `sohl-none-icon-${value}` : value;
        lines.push(`  ${yaml.stringify({ [key]: out }).trimEnd()}`);
    }
    lines.push("  pack: gear");
    return lines;
}

/**
 * The Kethira note for one source note of the catalog, with `data` as a block
 * mapping; `formatFiles` lays it out once it is written.
 */
export function importNote(text, where) {
    const { frontmatter, body } = splitNote(text, where);
    const fm = yaml.parse(frontmatter);
    const isItem = fm.type !== "doc";
    const lines = frontmatter.split("\n");
    const out = [];
    let sawData = false;
    for (const line of lines) {
        if (line.startsWith("name:")) out.push(nameLine(line, where));
        else if (isItem && line.startsWith("data:")) {
            if (line.trim() === "data:") throw new Error(`${where}: data is not a flow mapping`);
            out.push(...dataLines(line, kindOf(fm, where), where));
            sawData = true;
        } else out.push(line);
    }
    if (!isItem) return `---\n${out.join("\n")}\n---\n${body}`;
    if (!sawData) throw new Error(`${where}: no data line`);
    if (typeof fm.description !== "string" || !fm.description || fm.description.includes("\n"))
        throw new Error(`${where}: description is not one line`);
    return `---\n${out.join("\n")}\n---\n\n${fm.description}\n\n${BOOK_LINE}\n`;
}

/** The installed `package-build` command, as the script its `bin` entry names. */
function packageBuildBin() {
    const manifestFile = fileURLToPath(PACKAGE_JSON);
    const bin = JSON.parse(fs.readFileSync(manifestFile, "utf8")).bin;
    const entry = typeof bin === "string" ? bin : bin?.["package-build"];
    const script = entry && path.resolve(path.dirname(manifestFile), entry);
    if (!script || !fs.existsSync(script))
        throw new Error(
            `cannot find the package-build command in ${manifestFile}; run npm ci to install it`,
        );
    return script;
}

/**
 * Runs `package-build format --write` on `files`, `FORMAT_BATCH` paths per run,
 * and throws naming the failed run when the formatter exits non-zero.
 */
export function formatFiles(files) {
    const script = packageBuildBin();
    for (let start = 0; start < files.length; start += FORMAT_BATCH) {
        const batch = files.slice(start, start + FORMAT_BATCH);
        try {
            execFileSync(process.execPath, [script, "format", "--write", ...batch], {
                stdio: ["ignore", "inherit", "inherit"],
            });
        } catch (error) {
            throw new Error(
                `package-build format --write failed on ${batch.length} file(s) from ${batch[0]}: ${error.message}`,
            );
        }
    }
}

/** The Kethira notes by `<type>-<shortcode>`, so a re-import lands on the note it replaces. */
function localNotes(dir = "assets/content", found = new Map()) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) localNotes(file, found);
        else if (entry.name.endsWith(".md")) {
            const match = fs.readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---\n/);
            const fm = match ? (yaml.parse(match[1]) ?? {}) : {};
            if (fm.type && fm.shortcode) found.set(`${fm.type}-${fm.shortcode}`, file);
        }
    }
    return found;
}

const USAGE = `usage: node utils/import-sohl-gear.mjs <folder>

Imports one folder of SoHL's gear catalog (SoHL commit 6cedb715bc) as Kethira
notes under assets/content/Gear/ and adds each item's address pair to ${MAP_FILE}.

  <folder>      a path under SoHL's assets/content/, such as Projectiles or
                Misc_Gear/Food
  -h, --help    prints this text

Environment:
  SOHL_SOURCE   the git repository holding SoHL commit 6cedb715bc
                (default: build/sohl-source)
`;

function main(folder) {
    if (folder === "-h" || folder === "--help") {
        process.stdout.write(USAGE);
        return;
    }
    if (!folder) throw new Error(USAGE);
    const prefix = `${SOURCE_ROOT}${folder.replace(/\/+$/, "")}/`;
    const notes = readSource().filter(({ path: p, fm }) => p.startsWith(prefix) && inCatalog(fm));
    if (!notes.length) throw new Error(`${prefix}: no gear notes at the source commit`);

    const local = localNotes();
    const pairs = new Map(
        JSON.parse(fs.readFileSync(MAP_FILE, "utf8")).map(({ from, to }) => [from, to]),
    );
    const written = [];
    for (const { path: source, text, fm } of notes) {
        const target =
            local.get(`${fm.type}-${fm.shortcode}`) ??
            path.join(TARGET_ROOT, source.slice(SOURCE_ROOT.length));
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, importNote(text, source));
        written.push(target);
        if (fm.type !== "doc")
            pairs.set(
                `sohl-sohl-${fm.type}-${fm.shortcode}`,
                `kethira-sohl-${fm.type}-${fm.shortcode}`,
            );
    }
    const map = [...pairs]
        .sort(([a], [b]) =>
            a < b ? -1
            : a > b ? 1
            : 0,
        )
        .map(([from, to]) => ({ from, to }));
    fs.writeFileSync(MAP_FILE, `${JSON.stringify(map, null, 4)}\n`);
    formatFiles([...written, MAP_FILE]);
    console.log(`${prefix}: ${notes.length} notes imported`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href)
    main(process.argv[2]);
