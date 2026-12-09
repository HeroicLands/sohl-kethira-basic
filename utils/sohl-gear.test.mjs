/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Every Kethira note whose type and shortcode match a note of SoHL's gear
 * catalog at commit 6cedb715bc differs from that source note only by the import's changes:
 *
 * - `name` drops an empty `aliases` list and is otherwise the same;
 * - an item's `data` is the source `data` with `kind` first, `icon` prefixed
 *   with `sohl-none-icon-`, and `pack: gear` last;
 * - an item's body is its `description` followed by the line pointing to the
 *   HârnMaster Kethira book;
 * - every other frontmatter line, the whole `sohl:` block included, is the
 *   source line byte for byte, and an introduction's body is the source body.
 *
 * The mystical abilities the address map pairs with SoHL keep their source
 * mechanics; that is described where they are declared.
 *
 * The source comes from a git repository holding SoHL commit 6cedb715bc; see
 * `utils/sohl-source.mjs` for where it is looked for and how to fetch it.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { inCatalog, parseFrontmatter, readSource, splitNote } from "./sohl-source.mjs";

const CONTENT = "assets/content";
const BOOK_LINE =
    "Please see _HârnMaster and the World of Kethira_ documentation for more information.";

/** The `data.kind` terms each gear type may take. */
const KINDS = {
    armorgear: ["armor", "clothing"],
    containergear: ["container"],
    miscgear: ["miscgear"],
    projectilegear: ["projectile"],
    weapongear: ["weapon"],
};

/**
 * The gear types imported in full: every source note of the type, and the
 * introduction whose shortcode is the type, has its Kethira note.
 */
const COMPLETE_TYPES = [
    "projectilegear",
    "armorgear",
    "containergear",
    "weapongear",
    "miscgear",
    "concoctiongear",
];

/**
 * The non-gear items adapted from SoHL: the mystical abilities the address
 * map pairs with SoHL. Each keeps its source `shortcode`, `type`, `subType`,
 * `tags` and `sohl:` block byte for byte, its `name` without an empty `aliases`
 * list, and its source `data` with `icon` prefixed by `sohl-none-icon-`, `kind`
 * first and `pack: mysteries` last. Its one-line `description` and its body are
 * this package's own.
 */
const MYSTERIES_TYPES = ["mysticalability"];

function contentNotes(dir = CONTENT) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) return contentNotes(file);
        if (!entry.name.endsWith(".md")) return [];
        const text = fs.readFileSync(file, "utf8");
        const match = text.match(/^---\n([\s\S]*?)\n---\n/);
        return match ? [{ file, text, fm: parseFrontmatter(match[1]) }] : [];
    });
}

/** The frontmatter lines outside `name` and `data`, a block `data` mapping's indented lines included. */
function otherLines(frontmatter) {
    const out = [];
    let inData = false;
    for (const line of frontmatter.split("\n")) {
        if (inData && line.startsWith(" ")) continue;
        inData = line.startsWith("data:");
        if (!inData && !line.startsWith("name:")) out.push(line);
    }
    return out;
}

const key = (fm) => `${fm.type}-${fm.shortcode}`;
const sourceNotes = readSource();
const source = new Map(
    sourceNotes.filter(({ fm }) => inCatalog(fm)).map((note) => [key(note.fm), note]),
);
const local = contentNotes();
const imported = local.filter(({ fm }) => source.has(key(fm)));
const pairs = JSON.parse(fs.readFileSync("utils/item-addresses.json", "utf8"));
const map = new Set(pairs.map(({ to }) => to));

/** The `sohl:` mapping's lines, a block mapping's indented lines included. */
function sohlLines(frontmatter) {
    const lines = frontmatter.split("\n");
    const at = lines.findIndex((line) => line.startsWith("sohl:"));
    if (at < 0) return [];
    const end = lines.findIndex((line, i) => i > at && !line.startsWith(" "));
    return lines.slice(at, end < 0 ? undefined : end);
}

test("the source holds the gear catalog", () => {
    assert.ok(source.size > 0, "no gear notes at the source commit");
});

test("every imported note differs from its source only by the import's changes", () => {
    for (const { file, text, fm } of imported) {
        const src = source.get(key(fm));
        const where = `${file} (from ${src.path})`;
        const local = splitNote(text, file);
        const from = splitNote(src.text, src.path);

        assert.deepEqual(Object.keys(fm), Object.keys(src.fm), `${where}: top-level keys`);

        const ours = otherLines(local.frontmatter);
        const theirs = otherLines(from.frontmatter);
        assert.deepEqual(ours, theirs, `${where}: frontmatter outside name and data`);

        const { aliases, ...rest } = src.fm.name;
        const name = Array.isArray(aliases) && aliases.length === 0 ? rest : src.fm.name;
        assert.deepEqual(fm.name, name, `${where}: name`);

        if (fm.type === "doc") {
            assert.equal(fm.data, src.fm.data, `${where}: data`);
            assert.equal(local.body, from.body, `${where}: body`);
            continue;
        }

        assert.ok(KINDS[fm.type].includes(fm.data.kind), `${where}: data.kind ${fm.data.kind}`);
        const data = { kind: fm.data.kind, ...src.fm.data, pack: "gear" };
        data.icon = `sohl-none-icon-${src.fm.data.icon}`;
        assert.deepEqual(fm.data, data, `${where}: data`);
        assert.deepEqual(Object.keys(fm.data), Object.keys(data), `${where}: data key order`);
        assert.equal(local.body, `\n${src.fm.description}\n\n${BOOK_LINE}\n`, `${where}: body`);
    }
});

test("every imported item has its address pair", () => {
    for (const { file, fm } of imported)
        if (fm.type !== "doc")
            assert.ok(map.has(`kethira-sohl-${key(fm)}`), `${file}: not in item-addresses.json`);
});

test("every type imported in full has a note for each source note", () => {
    const keys = new Set(imported.map(({ fm }) => key(fm)));
    for (const [sourceKey, { path: from, fm }] of source) {
        const type = fm.type === "doc" ? fm.shortcode : fm.type;
        if (COMPLETE_TYPES.includes(type))
            assert.ok(keys.has(sourceKey), `${from}: no Kethira note for ${sourceKey}`);
    }
});

test("every adapted mystical ability keeps its source mechanics", () => {
    const mysteries = pairs
        .map(({ to }) => to.replace(/^kethira-sohl-/, ""))
        .filter((address) => MYSTERIES_TYPES.some((type) => address.startsWith(`${type}-`)));
    assert.ok(mysteries.length > 0, "no mystical ability in item-addresses.json");
    for (const address of mysteries) {
        const ours = local.filter(({ fm }) => key(fm) === address);
        assert.equal(ours.length, 1, `${address}: Kethira notes found`);
        const theirs = sourceNotes.filter(({ fm }) => key(fm) === address);
        assert.equal(theirs.length, 1, `${address}: source notes found`);
        const [{ file, text, fm }] = ours;
        const [src] = theirs;
        const where = `${file} (from ${src.path})`;

        for (const field of ["shortcode", "type", "subType", "tags"])
            assert.deepEqual(fm[field], src.fm[field], `${where}: ${field}`);
        assert.deepEqual(
            sohlLines(splitNote(text, file).frontmatter),
            sohlLines(splitNote(src.text, src.path).frontmatter),
            `${where}: sohl block`,
        );

        const { aliases, ...rest } = src.fm.name;
        const name = Array.isArray(aliases) && aliases.length === 0 ? rest : src.fm.name;
        assert.deepEqual(fm.name, name, `${where}: name`);

        const data = { kind: fm.data.kind, ...src.fm.data, pack: "mysteries" };
        data.icon = `sohl-none-icon-${src.fm.data.icon}`;
        assert.deepEqual(fm.data, data, `${where}: data`);
        assert.deepEqual(Object.keys(fm.data), Object.keys(data), `${where}: data key order`);
    }
});
