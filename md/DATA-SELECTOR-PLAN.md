# DATA-SELECTOR-PLAN: split the selector out of `@mmr/data-formula` into `@mmr/data-selector`

## Context

A data formula is a pair of attributes:
- `data-fx-sel-{target}`: a CSS-like selector naming the elements read, each under an alias.
- `data-fx-expr-{target}`: a Haskell-like expression over those aliases.

Both grammars live in one Rust crate, `mmr/packages/data-formula/wasm`. Later we want selectors based on JSONPath, XPath and SPARQL, used with Web of Things to load data into the DOM and into expressions. This first step separates the selector from the expression engine, so the engine takes alias names plus handles and no longer knows the CSS selector.

A formula is read as three steps, each its own code:

```
selection (per language)  →  alias assignment (optional)  →  expression
CSS today; JSONPath,         names the matches and          the Rust/wasm engine;
XPath, SPARQL later          decides one vs. a list         sees only names + handles
```

- The CSS selector does **not** extend postcss-selector-parser. postcss parses pure CSS; everything around it is a step before or after.
- For CSS the alias stays **embedded** in the attribute (`.item -> items`). A separate alias attribute would be more verbose.
- Whether JSONPath, XPath and SPARQL get the same embedded alias or a separate attribute is an open decision (see the end). The alias step takes `{ query, alias? }` pairs, so either answer fits without changing this step.

**What exploration found:** the two sides are already loosely coupled.
- `ast.rs` is expression-only, and selectors embed no expressions.
- `eval.rs`, `dom_source.rs`, `expr.rs`, `info.rs` and `fns/` never import `selector`.
- The seam already exists: handles plus a `PropertyReader` into `CompiledExpression.evaluate`, which is the `PropertySource` trait at `eval.rs:39`.
- The ties to cut:
  - `selector.rs:196`: an explicit alias must be a bare expression name (`lexical::is_expr_identifier`, `RESERVED`).
  - `selector.rs:213`: the "alias hides a builtin" warning (`eval::is_builtin_name`).
  - `analyse.rs` `check`/`analyse`: they take the selector string but only need its alias names.
  - `lib.rs` exports and types that mix both sides.

**Owner decisions (2026-10-18)**
- Port the selector to TypeScript.
- One package with one module per language: `css` now; `jsonpath`, `xpath`, `sparql` later.
- Split only, with no generic source interface.
- Build the CSS part on postcss-selector-parser, written directly in the port.
- Alias assignment is its own step, separate from the selection.

**Library research**

| Library | Version | Positions | Unescaped names | Leading `>` | Gzipped | Verdict |
|---|---|---|---|---|---|---|
| postcss-selector-parser | 7.1.6, MIT, dep `cssesc` | `sourceIndex` | yes | yes | ~14 KB | **chosen** |
| css-tree | 3.2.1 | yes | no (`foo\ bar` stays escaped) | yes | ~52 KB | too big, too strict |
| css-what | 8.0.0 | none | — | — | — | can't place spans or `anchor` |
| parsel-js | 1.2.3 | yes | — | — | smallest | thinner, fewer users |

- I probed postcss-selector-parser with the installed v6. It handled `> .row input`, `.foo\ bar`, `#a > input.qty:checked` and `:is(.a, .b) [data-x="1"]`. It is lenient: it accepts `closest(tr)` as a tag and rejects `!`. So every non-CSS part has to come off before it parses.
- Parser generators (Chevrotain 13, Ohm 17, Peggy 5, Lezer) gain nothing here. The text around the CSS is split on characters, aware of nesting, strings and escapes, and comes to about 150 lines. That stays a small scanner of our own, ported from `TopLevelScan` (`selector.rs:529-671`).

## Status (2026-10-18): done

Every step is committed in the mmr submodule:

| Step | Commit |
|---|---|
| 1 | `983fba4f` data-formula: selector behaviour tests in vitest, against the wasm parser |
| 2 | `e45e7ce1` data-selector: new package; alias assignment and the CSS selection on postcss-selector-parser |
| 3 | `b8542852` data-formula: the wasm checks an expression against alias names |
| 4 | `c6972113` data-formula: formula pairs join @mmr/data-selector and the expression engine |
| 5 | `73d22079` data-formula: the Rust selector removed |
| 6 | `4da43b61` and `614d56a4`: the two packages documented |
| 7 | `7cb5c356` formula-editor: SelectorScope from @mmr/data-selector/css |

**Where the implementation differs from the plan below**

- data-selector has a third module, `./scan`. It holds the top-level walk and the Rust whitespace set, and `alias` and `css` share it.
- The temporary differential test turned out stricter than "all equal". postcss reads some junk that Rust let through and the browser rejects anyway (for example `?c^_9` read as a type selector), so the invariant became:
  - a selector the browser could query parses the same;
  - a selector Rust rejected is still rejected, though not always with the same message.
- `@mmr/document`'s `package.json` does not list data-selector, because `mmr/src` does not import it.

**Left open**

- **Whitespace.** The scan still trims and splits with Rust's whitespace set, where postcss treats a non-ASCII space such as NBSP as part of a name, as CSS does. A trailing NBSP is therefore trimmed off a branch even though CSS would count it as part of the name. This is not filed as a review item yet.
- **`lib/` not rebuilt.** It still has to be rebuilt with `npx tsx pack/build-lib.ts`. That waited because the svg packages had uncommitted work from another session. A development build in `.cache/lib-dev` bundles postcss-selector-parser without problems.
- **data-formula's docs over the limits.** `check-docs.py` reports they were over its limits before this work, and lists internal names of the `./*` export that no doc mentions. Restructuring them is a separate job.

## Target layout

### New package `mmr/packages/data-selector` (`@mmr/data-selector`, review prefix `DS`)

- Files are copied from `packages/common`: `package.json`, `review.json` (`closing: "npm run typecheck && npm test"`), `tsconfig.json`, `tsconfig.build.json`, `vitest.config.ts`, `README.md`, `docs/README.md`.
- Runtime dependency: `postcss-selector-parser@^7.1.6`.
- There is no root `.` export, and no stories.

**`./alias`: alias assignment (`src/alias.ts`), language-neutral, no CSS**
- `parseAliases(text, parseQuery)`:
  - splits the text into branches at top-level `,`;
  - takes `-> alias` off each branch at the first top-level `->`;
  - hands the rest to the language's `parseQuery(text, offset)`.
- Result: `AliasedQuery<Q> = { alias, explicitAlias, span, warning?, query: Q }`.
- The alias is the explicit one, else the query's own `name`, else `this` plus today's warning that unnamed branches merge.
- The top-level scan lives here, with the error messages ported as they are: `unbalanced '…'`, `unbalanced brackets`, `empty selector in binding`.
- **Not here:** whether an alias can be written bare in an expression. That is the expression's rule, checked by data-formula (below).

**`./css`: the CSS selection (`src/css.ts`), no alias**
- `parseCssQuery(text, offset): CssQuery`. It takes, in order:
  1. the trailing `!`/`?` (cardinality: `singular`, `optional`);
  2. `@property` (CSS cannot select a property, so it is projected off each match afterwards);
  3. the scope prefix (`closest(...)`, leading `>`, else the document);
  4. the pure CSS, which goes to postcss-selector-parser.
- From the CSS AST:
  - `name`: the inferred name, from the last compound's `#id`, else its `.class`, else its type;
  - `singular` for a `#id`;
  - `anchor`, sliced by `sourceIndex`;
  - the `dependsOn` walk into `:is()`/`:has()`.
- `pseudoClassKeys`, the `@property` rules, the read key, the camelCase hint and the mixed-projection check are ported as they are.
- `parseSelectorPlan(selector): QueryBinding[]` is `parseAliases(selector, parseCssQuery)` flattened into today's `QueryBinding` shape (`lib.rs:141-165`), plus `span` and `explicitAlias`. data-formula's consumers keep reading the shape they read today.
- Also exported:
  - `parseSelectorScope`;
  - `SelectorError extends Error { span? }`, with UTF-16 spans;
  - `textKey` (was `TEXT_KEY`) and `readableProperties` (was `READABLE_PROPERTIES`).
- A postcss error becomes a `SelectorError` that starts with Rust's prefix `selector parse error: `.
- The browser (`assertQueryable` in data-formula) stays the authority on whether the CSS is valid.

### What stays in data-formula

- `dom-query.ts`, `selector-index.ts`, `dom-read.ts`, `dependency-graph.ts`, the monitor, `diagnostics.ts`, and the selector-syntax stories (they run the monitor).
- The rule that a shared alias never binds a single element (`formula-engine.ts:112`) belongs to the alias step semantically. It stays put because it needs the matches; move it when a second language needs it.

**New `src/formula-pair.ts`: joins the selection and the expression**
- It imports the loader and `@mmr/data-selector/css`, never `formula-engine`.
- `planSelector(selector): FormulaCheck` runs `parseSelectorPlan`, then:
  - checks each explicit alias with wasm `isBareName`. A failure is a selector error at `binding.span`, with today's message: `selector parse error: invalid alias '…': must be an identifier an expression can write bare (no '-', not a keyword)`;
  - adds the builtin warning with `isBuiltinName`, on a copy (`{...b, warning}`), so formula-editor still shows it.
- `parseSelectorPlan` throws `FormulaError(…, "selector", span)`. It replaces the loader's version at `formula-engine.ts:92` and `numeric-edits.ts:93`.
- `checkAndCompilePair(selector, expression)` and `analyseFormula(selector, expression)` each:
  1. run `planSelector`;
  2. take the unique aliases, or `null` when the selector failed;
  3. call the new wasm `checkAndCompileExpression` or `analyseExpression`;
  4. concatenate the problems, selector problems first.
- `FormulaCheck`, `FormulaAnalysis` and `FormulaProblem` move here from the wasm `.d.ts`, with the same shape.

**Public names kept**
- `index.ts` keeps its public names. `parseSelectorPlan` now comes from `formula-pair`; `parseSelectorScope`, `QueryBinding` and `SelectorScope` are re-exported from `@mmr/data-selector/css`.
- `dependency-graph.ts` re-exports `textKey`.
- `dom-read.ts:20` uses the package's `readableProperties`.

### Wasm becomes expression-only (`analyse.rs`, `lib.rs`)

- New signatures: `analyse::check(expression, aliases: Option<&[String]>)` and `analyse::analyse(expression, aliases)`. `None` skips `unknown_names`, as a failed selector does today.
- Removed:
  - `Part` and the `bindings` fields;
  - `parseSelectorPlan`, `parseSelectorScope` and `readableProperties`;
  - the selector TS declarations;
  - `mod selector` and `lexical::is_css_ident_char`.
- New:
  - `checkAndCompileExpression(expression, aliases?)` → `CheckedExpression { problems, takeExpression() }`;
  - `analyseExpression(expression, aliases?)`;
  - `isBareName(name)` and `isBuiltinName(name)`.
- Also changed:
  - `reservedNames()` → `{ scalar }`;
  - `formula_error` always says `part: "expression"`;
  - the `Cargo.toml` description and the `lexical.rs` module doc.

## Steps

One commit each, in the mmr submodule. The site repo then bumps the submodule.

| # | Commit | Verify |
|---|---|---|
| 0 | Site repo: save this plan as `md/DATA-SELECTOR-PLAN.md`. | — |
| 1 | `data-formula: selector behaviour tests in vitest, against the wasm parser`. Translate `wasm/src/selector/tests.rs` (63 tests) to `test/selector-plan.test.ts`, checking only public output: the fields, the thrown message and the span. Tests of internals go through `parseSelectorPlan(...)[0].dependsOn` and `parseSelectorScope`. | `npm test -w @mmr/data-formula` |
| 2 | `data-selector: new package; alias assignment and the CSS selection on postcss-selector-parser`. Split the tests:<br>• `test/alias.test.ts`: branches, `->`, inferred names, the `this` fallback, spans;<br>• `test/css.test.ts`: scopes, cardinality, `@property`, `dependsOn`, `anchor`;<br>• kept for step 4: keyword, hyphen and builtin aliases.<br>Add tests for `explicitAlias`, `#c -> if` now parsing, spans after an astral character, hex escapes, and `parseAliases` with a stub `parseQuery`.<br>Bookkeeping: the outer `package.json` workspaces, the `mmr/package.json` dependency, a `mmr/tsconfig.build.json` reference before data-formula, then `npm install`. | `npm test -w @mmr/data-selector && npm run typecheck -w @mmr/data-selector`; `npx tsc -b tsconfig.build.json` in `mmr/` |
| 3 | `data-formula: the wasm checks an expression against alias names`. The new exports sit next to the old ones; `analyse::check` is rebuilt on the expression-only check. | `npm test -w @mmr/data-formula`; `npm run build:wasm -w @mmr/data-formula` |
| 4 | `data-formula: formula pairs join @mmr/data-selector and the expression engine`.<br>• Add `formula-pair.ts`.<br>• Switch over `check.ts`, `editor-engine.ts`, `formula-engine.ts`, `numeric-edits.ts`, `dom-query.ts`, `dom-read.ts`, `dependency-graph.ts`, `index.ts` and `formula-wasm-loader.ts`.<br>• Add the dependency.<br>• Add `test/formula-pair.test.ts`: the alias-rule tests, and `#FÖR` passing `isBareName`.<br>• Add a temporary differential test: about 4000 seeded random strings over the fuzz alphabet at `expr/tests.rs:481`, plus every suite input; wasm and TS must agree except for the allowed differences.<br>• Update the mock in `analysis-failure.test.ts`. | data-formula `npm run typecheck && npm test`; formula-editor `npm run typecheck && npm test`; `npx vitest run` in `mmr/` |
| 5 | `data-formula: the Rust selector removed`.<br>• Remove `selector.rs` and its tests, the old exports and `Part::Selector`.<br>• Rewrite the cross-over tests: `expr/tests.rs:486` fuzzes `analyse(&s, Some(&[]))`/`None`; `eval/tests.rs:378-395` uses literal aliases, plus an end-to-end `@'foo bar'` test in `formula-engine.test.ts`; `analyse.rs:348` becomes expression-only, and its selector-first ordering moves to `diagnostics.test.ts`.<br>• Delete the differential test. | `npm test -w @mmr/data-formula`; `npm run build:wasm`; root `npm run typecheck`; `npx tsc -b tsconfig.build.json`; `npm run build-storybook` (mmr); outer `npm run build` |
| 6 | Docs, with the `document-package` skill for both packages.<br>• data-selector: a README, and `docs/README.md` with a mermaid diagram (alias scan → CSS query → postcss AST → `QueryBinding`) and an example per export.<br>• data-formula: in `docs/README.md`, the mermaid diagram moves `selector.rs` out into `@mmr/data-selector` and adds `formula-pair.ts`, and the text at :238-258 and :419 changes; in `README.md`, the Layout and Build sections.<br>• `docs/LANGUAGE.md` Selectors stays in data-formula, since it is the formula pair's reference. | the skill's link and line-limit checks |
| 7 | `formula-editor: SelectorScope from @mmr/data-selector/css`. It replaces the copy in `host/engine.ts:20-23`, and `test/mirror.test.ts:14` uses the real `parseSelectorScope`. | formula-editor typecheck and test |

**Allowed differences.** The step-4 commit and the differential test name these:
- Hex escapes now resolve: `#\31 23` infers `123`, not `31`.
- A CSS syntax error postcss catches may be worded differently after the shared prefix.
- The alias rule now runs only on a selector that parses. In `#a -> if, #b@cookie`, the branch-2 error is reported first, not branch 1's alias error.

## Risks to handle in the port

- **Whitespace.** Rust's `trim`/`is_whitespace` differs from JS on U+0085 and U+FEFF. Use one helper with Rust's exact set, as `formula-sink.ts:53` does. Treating NBSP as whitespace, where CSS treats it as an ident character, is a latent bug: file it as a DS review item, don't fix it here.
- **Code points.** Iterate by code point while counting UTF-16 offsets. Match `closest(` without the `u` flag, so `ſ` doesn't fold to `s`.
- **Catching.** `planSelector` catches only `SelectorError`, so a bug in the port isn't labelled a selector problem.
- **Public types.** `QueryBinding` gains `span` and `explicitAlias`, and `FormulaAnalysis`/`FormulaCheck` move to TS. formula-editor's narrowed copies ignore the new fields; its typecheck in step 4 confirms that.

## Open decision for the next languages: embedded alias or a separate attribute?

Not decided in this step. The alias step takes `{ query, alias? }` pairs, so the answer doesn't change it.

**Option 1: embedded `query -> alias`, like CSS.**
- One attribute, read the same way in every language.
- It only works if `->` never appears at the top level of the language. Check this per grammar:
  - JSONPath (RFC 9535): only inside strings.
  - XPath 1.0 and 3.1: none (3.1's arrow is `=>`). XPath 4.0 drafts have used a thin arrow, so check against the chosen version.
- CSS's other suffixes don't carry over: in JSONPath `@` is the current node; in XPath `@` is the attribute axis and `!` the map operator; in SPARQL `?x` is a variable. So for these languages:
  - cardinality would sit on the alias side (`-> total!`, `-> total?`);
  - the projection would use the language's own syntax (`/@value`, `.value`).
- The top-level scan must know each language's strings, for example XPath's doubled quotes.

**Option 2: a separate attribute** (e.g. `data-fx-as-{target}="total, items"`).
- The query stays pure in every language.
- It is verbose, and with several branches the names line up with the branches only by position.

**Option 3: the language's own names.** SPARQL already names its results: `SELECT ?total` and `(expr AS ?total)` give the aliases directly. The alias step is skipped, which is the "optional" in the pipeline.

**Leaning:** Option 1 for JSONPath and XPath, Option 3 for SPARQL, and no separate attribute. Decide when the first of them is planned, together with how an attribute names its language.

## Not in this step

- The next languages' parsers. Candidates checked on npm:
  - `json-p3` 3.0.1 (RFC 9535 JSONPath);
  - native `document.evaluate` or `fontoxpath` 3.34.0 (XPath 3.1);
  - `sparqljs` 3.7.4 (SPARQL to a JSON AST);
  - `@node-wot/core` 0.9.2 (WoT; EPL-2.0/W3C licence).
- Resolvers and dependency keys for non-DOM sources.
- Consolidating formula-editor's own TS selector scanner (`src/editor/tokens/selector.ts`, and `selectorStructure` in `scan.ts`) with data-selector.

## Verification end to end

- After step 5:
  - in `mmr/`: `npm run typecheck`, `npx vitest run` (every package, including data-selector and formula-editor) and `npm run build-storybook`;
  - in the site repo: `npm run build`.
- The selector-syntax stories run in Storybook.
- By hand:
  - `<output data-fx-sel-value=".item -> items" data-fx-expr-value="sum items">` still updates;
  - a bad alias (`-> if`) still shows its selector-part diagnostic at the right span in the formula editor.
- `grep -rn selector packages/data-formula/wasm/src` finds only comments.
