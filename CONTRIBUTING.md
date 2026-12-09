# Contributing to the Kethira content module

This repository ships the `kethira` package: **unofficial Hârn fan material**
under [Keléstia's Fan Material Guidelines](https://www.kelestia.com/faq#n86),
licensed separately from Song of Heroic Lands and distributed as Foundry
compendium packs.

**It is a deliberate carve-out.** Nothing in the system repository or
`sohl-thalorna` may depend on it, so it can be withdrawn without affecting
either. Any change that would create such a dependency is out of scope—raise it
before filing.

## Filing an issue

**This repository tracks its own work.** File Kethira issues here, not in the
system repository—[§9 of the issue-reporting standard](.github/ISSUE_REPORTING.md#9-which-repository-does-an-issue-belong-in)
says which repository a given piece of work belongs in.

Every issue is classified on four axes—**type**, **priority**, **labels**, and
**milestone**. The standard defines each one, and the issue forms pre-fill the
body shape for the type you pick:

- [Issue Reporting standard](.github/ISSUE_REPORTING.md)
- [Open an issue](https://github.com/HeroicLands/sohl-kethira-basic/issues/new/choose)

Exploitable weaknesses go to a **private advisory**, never a public issue—see
[SECURITY.md](SECURITY.md). A **license** breach is a public `bug`, not an
advisory.

## Making a change

`main` is protected: it takes no direct pushes. Every change lands through a pull
request.

1. **Find or file the tracking issue.** Pure repo housekeeping (`chore/*`) may skip
   this; anything else gets an issue first, so you have its number for the branch.
2. **Branch off current `main`**, named
   `<type>/<issue_#>_<short-kebab-summary>`—e.g. `feat/12_western-kingdoms`,
   `bug/19_dead-deity-link`. Issue-free housekeeping is `chore/<slug>`.

   **Git refuses a commit on `main`.** The hooks in `.githooks/`
   decline it, and refuse assistant-attribution trailers in commit messages,
   so the mistake surfaces before the commit exists. `npm ci`
   activates them through `prepare`, which sets `core.hooksPath`. To
   commit on `main` anyway, `git commit --no-verify`; to opt this checkout out
   entirely, `git config hooks.allowCommitOnMain true`.

3. **Make the change**, keeping it small and focused—one feature, one fix, or one
   documentation improvement per pull request.
4. **Verify it.** `npm run lint` must pass, and `npm run build` must compile every
   note into its pack. The **Lint** check runs most of that chain on the pull
   request itself, and its **Content pack compile** job compiles all three packs
   from a cold `build/`; it still leaves out `lint:addresses` while #41's backlog
   stands, so a green check is not a substitute for running `npm run lint`
   locally.
5. **Commit** in Conventional-Commits style, and **open a pull request** with
   `Closes #<n>` and a what/why description.

**No AI/assistant attribution** in commit messages, pull-request titles or bodies,
or issues—no `Co-Authored-By:` trailer naming an assistant, and no "Generated
with Claude Code"-style signature. A committed `commit-msg` hook (activated by
`npm install`) rejects such commits locally, and the **No Attribution** GitHub
Actions check fails any pull request carrying it.

## Command reference

Every script a person runs is listed here. Most are thin wrappers of one `package-build` command; the [package-build command reference](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md) documents each command, its options and its exit status, and the rows below link to it instead of restating it.

| Command                                          | Runs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | When to use it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Build**                                        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `npm run build`                                  | `npm ci && npm run build:noci`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | The full build. Reinstalls dependencies exactly as the lockfile pins them, then fetches the declared dependencies, runs `npm run lint`, clears the staged package, then compiles the packs and writes the manifest. Output lands under `build/`. Run it before opening a pull request.                                                                                                                                                                                                        |
| `npm run build:local`                            | `npm i && npm run build:noci`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | The same build, installing with `npm i` so the lockfile may change. Use it when you have just changed a dependency.                                                                                                                                                                                                                                                                                                                                                                           |
| `npm run build:unpackdb`                         | `package-build package unpack`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Reads the compiled packs in `build/stage/packs/<pack>` and writes per-entry JSON to `build/tmp/packs/<pack>`; it leaves the notes under `assets/content` untouched. Run `npm run build` first, or, to inspect packs installed in Foundry, copy them into `build/stage/packs/<pack>` before extracting. Extract one pack with `npm run build:unpackdb -- <pack>`. [`package`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-package-action-pack-entry) |
| `npm run build:pack-release`                     | `package-build release`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Zips the staged package into a release archive under `build/dist`, and builds the content-tree book when the content holds notes beyond its homepage. Run it after `npm run build`; `npm run deploy:release` does both. [`release`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-release)                                                                                                                                                            |
| Build steps                                      | `build:deps` = `package-build deps fetch`; `clean:stage` = `package-build stage reset`; `build:content-index` = `package-build content-index`; `build:assets` = `package-build assets`; `build:compiledb` = `package-build package compile`; `build:module` = `package-build manifest`. Composites: `build:noci` = `build:deps`, `lint`, `clean:stage`, `build:package`; `build:package` = `build:db` and `build:module` in parallel; `build:db` = `build:deps`, `build:content-index`, `build:assets`, `build:compiledb` | Diagnosis only: run one to reproduce a failing step of `npm run build`, in the order it lists. `build:deps` is the only one of these steps that reaches the network.                                                                                                                                                                                                                                                                                                                          |
| **Lint and format**                              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `npm run lint`                                   | `run-p --aggregate-output -c` of `lint:format`, `lint:markdown`, `lint:lang`, `lint:addresses`, `lint:content-links`                                                                                                                                                                                                                                                                                                                                                                                                      | Runs the formatting, markdown, language, address and content-link checks together. It must pass before you open a pull request.                                                                                                                                                                                                                                                                                                                                                               |
| `npm run format`                                 | `package-build format --write`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Rewrites files to the shared Prettier formatting. Run it before committing. [`format`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-format-paths)                                                                                                                                                                                                                                                                                                    |
| `npm run format:check`                           | `package-build format`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Reports unformatted files without changing them. [`format`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-format-paths)                                                                                                                                                                                                                                                                                                                               |
| `npm run lint:markdown:fix`                      | `package-build markdown --fix`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Applies the markdown fixes markdownlint can make, then reports what remains. [`markdown`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-markdown-paths)                                                                                                                                                                                                                                                                                               |
| Lint steps                                       | `lint:format` = `package-build format`; `lint:markdown` = `package-build markdown`; `lint:lang` = `package-build lang check`; `lint:addresses` = `package-build lint`; `lint:content-links` = `package-build links`                                                                                                                                                                                                                                                                                                       | Diagnosis only: run one to reproduce a failing check of `npm run lint`. `lint:format` is the same check as `npm run format:check`.                                                                                                                                                                                                                                                                                                                                                            |
| **Serve**                                        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `npm run build:site`                             | `run-s build:deps && package-build site build`                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Fetches the declared dependencies and renders the content tree as the package website. [`site build`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-site-build)                                                                                                                                                                                                                                                                                       |
| `npm run serve:site`                             | `run-s build:deps && package-build site serve`                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Serves the website at `http://127.0.0.1:1313/kethira/` and rebuilds a page when its note changes. Use it while writing. [`site serve`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-site-serve)                                                                                                                                                                                                                                                      |
| **Deploy**                                       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `npm run deploy:dev`, `deploy:qa`, `deploy:prod` | `run-s build push:<stage>`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Builds, then pushes the staged package to the destination in `FOUNDRYVTT_<STAGE>_DATA` (`FOUNDRYVTT_DEV_DATA`, `FOUNDRYVTT_QA_DATA`, `FOUNDRYVTT_PROD_DATA`): a local path or `[user@]host:/path`. The variable comes from the shell, `.env.local` or `.env`; with none set the push fails with `No destination configured for stage '<stage>'`. [`deploy`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-deploy-stage)                               |
| `npm run push:dev`, `push:qa`, `push:prod`       | `package-build deploy <stage>`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Pushes the package already staged by an earlier build, without building again; it needs the same `FOUNDRYVTT_<STAGE>_DATA` destination. [`deploy`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-deploy-stage)                                                                                                                                                                                                                                        |
| `npm run deploy:release`                         | `run-s build build:pack-release`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Builds, then zips the staged package into the release archive.                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Changesets**                                   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `npm run changeset`                              | `changeset`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Writes a changeset describing a change a person who installs the package notices.                                                                                                                                                                                                                                                                                                                                                                                                             |
| `npm run changeset:check`                        | `changeset status --since=origin/main`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Reports whether the branch carries the changeset it needs.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `npm run changeset:version`                      | `changeset version && package-build changelog group && npm install --package-lock-only`                                                                                                                                                                                                                                                                                                                                                                                                                                   | Cuts a release: applies the pending changesets to the version and `CHANGELOG.md`, groups the changelog entries and refreshes the lockfile. Maintainers run it when releasing. [`changelog group`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-changelog-group)                                                                                                                                                                                      |
| **Gear import**                                  |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `node utils/import-sohl-gear.mjs <folder>`       | `utils/import-sohl-gear.mjs`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Imports one folder of SoHL's gear catalog as Kethira notes and address pairs. [Importing a gear folder](#importing-a-gear-folder)                                                                                                                                                                                                                                                                                                                                                             |
| `node --test utils/sohl-gear.test.mjs`           | `node --test`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Fails when an imported gear note differs from its SoHL source beyond the import's changes. [Importing a gear folder](#importing-a-gear-folder)                                                                                                                                                                                                                                                                                                                                                |
| **Clean**                                        |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `npm run clean`                                  | `package-build clean`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Removes the build artifacts. [`clean`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-clean)                                                                                                                                                                                                                                                                                                                                                           |
| `npm run distclean`                              | `package-build clean --distclean`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Removes the build artifacts and `node_modules`, for a from-scratch install. [`clean`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-clean)                                                                                                                                                                                                                                                                                                            |

## Kethira items

The gear (armor, clothing, weapons, projectiles, containers and miscellaneous
gear, coin included) and the Alchemy and Fate mystical abilities are this
package's own items. Each is a note under `assets/content/` that declares its
`type` and `shortcode`; its `data.kind` says what sort of item it is, and its
`data.pack` places it in the **Gear** or **Mysteries** compendium. A character
names one by its local address, `<type>-<shortcode>`, such as
`weapongear-haxe`. Attributes and standard skills belong to SoHL and keep their
`sohl-sohl-` addresses.

### Adapted from Song of Heroic Lands

The Gear items and the Alchemy and Fate mystical abilities in the Mysteries
compendium are adapted from Song of Heroic Lands content by Tom
Rodriguez, who licenses them to this package under its one license, CC
BY-NC-SA 4.0. No note carries its own license or attribution marker; this
section and the README's Credits state it for all of them.

An item's mechanics and values come from SoHL's content for the item of the same
type and shortcode, which was developed from the HârnMaster books. An item's
`description` stays one spare line, with no rules text from the book and no
paraphrase of it.

### Importing a gear folder

`utils/import-sohl-gear.mjs` imports one folder of SoHL's gear catalog, at SoHL commit
`6cedb715bc`, its folder introduction included:

```sh
node utils/import-sohl-gear.mjs Projectiles
```

Each note lands under `assets/content/Gear/` at the same relative path, or over
the Kethira note of the same type and shortcode where one exists, and each item's
address pair is added to `utils/item-addresses.json`. The import changes only
these things:

- an empty `aliases` list is dropped from `name`;
- `data` starts with the item's `kind`, prefixes `icon` with `sohl-none-icon-`,
  and ends with `pack: gear`;
- an item's body becomes its `description` followed by the line pointing to the
  HârnMaster Kethira book.

After writing, the importer runs `package-build format --write` on every file it
wrote, through the installed `package-build` command, so `data` is a flow mapping
when it fits on one line of 99 characters and a block mapping otherwise.
`npm run format:check` passes on what it writes, with no separate format step.

Every other line, the whole `sohl:` block included, is copied unchanged. The
`kind` follows from the item's type, and for armor and miscellaneous gear from
its source `packFolder`; a combination the importer has no kind for stops the
import naming the note. For miscellaneous gear, the fix is to add the source
`packFolder` to the importer's `MISC_GEAR_FOLDERS`, since every miscellaneous
gear folder has the one kind `miscgear`; for any other type, it is to add the
kind to the importer's `KINDS`.

The importer writes no folder notes, and a `packFolder` with no folder note fails
the compile. Before importing, check that each `packFolder` the folder's notes
name has its folder note in `assets/content/Folders/`, and the folder note of each
`parent` up the chain. For each one missing, copy SoHL's note of the same file name
from `assets/content/Folders/` at the source commit, unchanged. A folder note
already in Kethira stays as it is.

`node --test utils/sohl-gear.test.mjs` compares every note whose type and
shortcode match a note of the catalog with that source note, and fails on any
difference beyond the import's changes. It also fails when a type it lists as
imported in full is missing a note. The source is SoHL commit
`6cedb715bcff468d2f55cae6b6053bcf386fb3b7`; the test holds every imported note
to it.

The same test holds the Alchemy and Fate mystical abilities to their
notes at that commit: `shortcode`, `type`, `subType`, `tags` and the whole `sohl:` block byte
for byte, `name` without the empty `aliases` list, and `data` with the prefixed
`icon`, its `kind` first and `pack: mysteries` last. Their one-line
`description` and body are this package's own.

Both the importer and the test read SoHL at that commit from the git
repository `SOHL_SOURCE` names, `build/sohl-source` by default. Point
`SOHL_SOURCE` at a SoHL checkout, or fetch that one commit:

```sh
git init -q build/sohl-source
git -C build/sohl-source fetch -q --depth 1 https://github.com/HeroicLands/Song-of-Heroic-Lands-FoundryVTT.git 6cedb715bcff468d2f55cae6b6053bcf386fb3b7
```

### Item addresses

`utils/item-addresses.json` pairs each of these items with the SoHL item address
of the same type and shortcode, which SoHL does not ship. `node --test
utils/item-addresses.test.mjs` fails when an item is missing, when the content
names a SoHL gear or mystical-ability address, mapped or not, or when it names a
local item that does not exist.

## Prohibited content

Under no circumstances commit material that the Fan Material Guidelines do not
cover: art, maps, or illustrations owned by Keléstia Productions or any third
party; verbatim rulebook text or tables; or trade dress. Game mechanics may be
implemented, but the specific creative expression used to describe them may not be
reproduced. If you are unsure whether material is permissible, ask before
contributing it.

## Pull request checks

A pull request whose title starts with `WIP:` runs the light checks. An existing
required check runs a short guard and fails, blocking merges while the expensive
steps stay skipped. Remove the prefix with `earl pr ready`; it starts fresh
required checks before scheduling a merge. Changing the title by hand does not
start those checks. Main, release and manual runs keep their existing checks.

Check the workflow gating locally with `node --test utils/wip-workflows.test.mjs`.
