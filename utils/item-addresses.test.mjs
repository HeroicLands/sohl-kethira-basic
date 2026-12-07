/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * `item-addresses.json` pairs each item address under SoHL's package with the
 * Kethira item that answers for it: same type, same shortcode, this package.
 * SoHL ships none of these items, so content naming the SoHL address leaves an
 * unresolved embedded item and fails the pack compile.
 *
 * The checks hold every pair to one Kethira note that declares its pack, and
 * hold the content to the Kethira address.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { test } from "node:test";

const yaml = createRequire(import.meta.resolve("@heroiclands/package-build/package.json"))("yaml");

const CONTENT = "assets/content";
const map = JSON.parse(fs.readFileSync("utils/item-addresses.json", "utf8"));

/** Every markdown file under the content tree, as `{ file, text }`. */
function contentFiles(dir = CONTENT) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) return contentFiles(file);
        return entry.name.endsWith(".md") ? [{ file, text: fs.readFileSync(file, "utf8") }] : [];
    });
}

const files = contentFiles();
const notes = files.flatMap(({ file, text }) => {
    const match = text.match(/^---\n([\s\S]*?)\n---\n/);
    return match ? [{ file, fm: yaml.parse(match[1]) ?? {} }] : [];
});

test("every pair keeps its type and shortcode and moves to this package", () => {
    assert.equal(new Set(map.map((pair) => pair.from)).size, map.length);
    assert.equal(new Set(map.map((pair) => pair.to)).size, map.length);
    for (const { from, to } of map) {
        const old = from.match(/^sohl-sohl-([a-z]+)-([a-z0-9]+)$/);
        assert.ok(old, `not a SoHL item address: ${from}`);
        assert.equal(to, `kethira-sohl-${old[1]}-${old[2]}`);
    }
});

test("every Kethira address names exactly one note that declares its pack", () => {
    for (const { to } of map) {
        const [, , type, shortcode] = to.split("-");
        const found = notes.filter(({ fm }) => fm.type === type && fm.shortcode === shortcode);
        assert.equal(found.length, 1, `${to}: ${found.length} notes`);
        assert.ok(found[0].fm.data?.pack, `${found[0].file}: no data.pack`);
    }
});

test("the content names no SoHL address in the map", () => {
    for (const { file, text } of files)
        for (const { from } of map)
            assert.ok(
                !new RegExp(`\\b${from}\\b`).test(text),
                `${file}: names ${from}, which SoHL does not ship`,
            );
});

test("every SoHL gear or mystical-ability address in the content is in the map", () => {
    // SoHL ships no item of these types, so no address of them under SoHL's
    // package resolves unless a Kethira item answers for it.
    const pattern =
        /\bsohl-sohl-(?:armorgear|weapongear|containergear|miscgear|projectilegear|mysticalability)-[a-z0-9]+\b/g;
    const mapped = new Set(map.map(({ from }) => from));
    for (const { file, text } of files)
        for (const [address] of text.matchAll(pattern))
            assert.ok(
                mapped.has(address),
                `${file}: names ${address}, which SoHL does not ship and item-addresses.json does not map`,
            );
});

test("every local gear and mystical-ability model a note carries names a note here", () => {
    const kinds = new Set(map.map(({ to }) => to.split("-")[2]));
    const local = new Set(notes.map(({ fm }) => `${fm.type}-${fm.shortcode}`));
    for (const { file, fm } of notes)
        for (const { model } of fm.sohl?.items ?? []) {
            const short = String(model ?? "").replace(/^kethira-sohl-/, "");
            if (short.split("-").length !== 2 || !kinds.has(short.split("-")[0])) continue;
            assert.ok(local.has(short), `${file}: ${model} names no note in this package`);
        }
});
