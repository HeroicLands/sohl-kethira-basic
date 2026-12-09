/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Reads SoHL's gear catalog at the commit Kethira's gear is adapted from, out of
 * a git repository holding that commit. `SOHL_SOURCE` names the repository and
 * defaults to `build/sohl-source`; a SoHL checkout works as well as the shallow
 * fetch `fetchCommands` prints.
 */
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const yaml = createRequire(import.meta.resolve("@heroiclands/package-build/package.json"))("yaml");

/** The SoHL commit Kethira's gear catalog is adapted from. */
export const SOURCE_COMMIT = "6cedb715bcff468d2f55cae6b6053bcf386fb3b7";

/** The item types whose notes make up the gear catalog. */
export const GEAR_TYPES = [
    "armorgear",
    "containergear",
    "miscgear",
    "projectilegear",
    "weapongear",
];

/**
 * The reference notes introducing a gear folder: `type: doc`, with the
 * folder's item type as their shortcode.
 */
export const INTRODUCTION_SHORTCODES = [...GEAR_TYPES, "concoctiongear"];

export const SOURCE_REPO = process.env.SOHL_SOURCE || "build/sohl-source";

/** The commands that fetch the source commit into `build/sohl-source`. */
export const fetchCommands = [
    "git init -q build/sohl-source",
    `git -C build/sohl-source fetch -q --depth 1 https://github.com/HeroicLands/Song-of-Heroic-Lands-FoundryVTT.git ${SOURCE_COMMIT}`,
];

function git(args, input) {
    return execFileSync("git", ["-C", SOURCE_REPO, ...args], {
        input,
        maxBuffer: 1 << 30,
        stdio: ["pipe", "pipe", "pipe"],
    });
}

/** Splits a note into its frontmatter text and its body; throws on a note without frontmatter. */
export function splitNote(text, where) {
    const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) throw new Error(`${where}: no frontmatter`);
    return { frontmatter: match[1], body: match[2] };
}

export function parseFrontmatter(frontmatter) {
    return yaml.parse(frontmatter) ?? {};
}

/**
 * Every markdown note under `assets/content/` at the source commit, as
 * `{ path, text, fm }`.
 */
export function readSource() {
    try {
        git(["cat-file", "-e", `${SOURCE_COMMIT}^{commit}`]);
    } catch {
        throw new Error(
            `${SOURCE_REPO}: does not hold SoHL commit ${SOURCE_COMMIT}. ` +
                `Set SOHL_SOURCE to a SoHL checkout, or fetch it:\n    ${fetchCommands.join("\n    ")}`,
        );
    }
    const paths = git(["ls-tree", "-r", "--name-only", SOURCE_COMMIT, "--", "assets/content"])
        .toString("utf8")
        .split("\n")
        .filter((path) => path.endsWith(".md"));
    const batch = git(
        ["cat-file", "--batch"],
        paths.map((path) => `${SOURCE_COMMIT}:${path}\n`).join(""),
    );
    const notes = [];
    let offset = 0;
    for (const path of paths) {
        const eol = batch.indexOf(10, offset);
        const header = batch.subarray(offset, eol).toString("utf8").split(" ");
        if (header[1] !== "blob") throw new Error(`${SOURCE_COMMIT}:${path}: not a blob`);
        const size = Number(header[2]);
        const text = batch.subarray(eol + 1, eol + 1 + size).toString("utf8");
        offset = eol + 1 + size + 1;
        const match = text.match(/^---\n([\s\S]*?)\n---\n/);
        notes.push({ path, text, fm: match ? parseFrontmatter(match[1]) : {} });
    }
    return notes;
}

/** Whether a source note belongs to the gear catalog: a gear item or a gear folder's introduction. */
export function inCatalog(fm) {
    if (GEAR_TYPES.includes(fm.type)) return true;
    return fm.type === "doc" && INTRODUCTION_SHORTCODES.includes(fm.shortcode);
}
