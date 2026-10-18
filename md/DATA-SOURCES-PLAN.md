# DATA-SOURCES-PLAN

This plan lets a data formula read from more than the page:
- JSON documents, and the property values of Web of Things (WoT) Things, read with **JSONPath**;
- XML documents read with **XPath**;
- RDF graphs and SPARQL endpoints read with **SPARQL**.

The results load into the page through the formula's existing targets. The plan builds on [DATA-SELECTOR-PLAN.md](DATA-SELECTOR-PLAN.md), which already split a formula into three steps: selection, alias assignment and expression.

It starts from the owner's draft *Implementation Plan: Exposing the DOM as an Interactive Web of Things Model*. The draft points the other way: it makes the page a Thing that external consumers query and operate. This plan does the consuming side first, since that is what the query languages are for. [What we take from the draft](#what-we-take-from-the-draft) says what carries over and what waits for a plan of its own.

## Status (2026-10-18): on the `WoT` branch

The owner asked for this work on a `WoT` branch, in the site repo and in `mmr`.

**Owner decisions made while building it**
- **Keep `from(name)`.** It names a source, never a syntax.
- **Parts of the page are sources.** An element in the body names itself (`data-fx-source="stats"`), and `from(stats) css` matches only inside it, so the parts of the page a formula can reach can be segmented. CSS alone cannot reach upwards. This is the DOM source.
- **Sources versus languages.** A source is where data is: the page, a part of it, a WoT Thing, or a JSON or XML document. The owner kept the document kinds. A query language is how a source is searched, so one source may be searched in several. **This replaces "the language comes from the source" below.**
- **The language is inferred from the query's start:**
  - `$` is JSONPath;
  - `SELECT`, `PREFIX` and the other keywords, with a `{`, are SPARQL;
  - `/`, `./`, `../`, `(` or an axis is XPath;
  - anything else is CSS.
- **Coverage:**
  - JSONPath on a Thing's property values;
  - JSONPath on the TD, by declaring the TD as a `json` source;
  - XPath on the page and its parts;
  - XPath on a Thing, as `<properties><name>value</name>…`, with XML-valued properties parsed in;
  - SPARQL on a Thing's TD graph, each property affordance holding `mmr:value`.
- **XPath on a part runs as on a Thing.** It runs over the part as a document of its own: `/` holds the part, and `//` reaches nothing outside it.
- **A part's name is unique in its document.** A formula reading a name that several elements have is warned, and reads the first.
- **The page gets a generated TD, rather than becoming a Thing.** The next plan maps the page to a Thing Description, with each `data-fx-source` part as a property whose value is its markup. Formulas keep querying the live DOM.
- **The e-book's growth is accepted**: 1,094 kB to 1,203 kB.
- **Saved sheets keep references, not data.** A saved sheet keeps its source declarations and the values its formulas last wrote into the page, such as an input's value, but no copy of the source data. Opened, it connects to its sources again.
- **WoT security stays `nosec`**, since there are no real data stores to connect to yet.
- **External data is a Thing's, and nothing is polled.** A JSON or XML source is an element of the page, read at once and observed; any data outside the browser context is reached through a WoT Thing. A Thing's property is read once and changes only as its `observeproperty` forms report (SSE or long polling, as the Thing serves them). URL documents and `refresh` are gone (`4adfc8e4`, `c4448180`).
- **A SPARQL endpoint is a Thing's** (2026-10-18), as all data outside the page is. Its TD has an action whose form posts `application/sparql-query` and is answered with `application/sparql-results+json`; a SPARQL branch on that Thing asks the endpoint instead of searching its TD. The config stays `kind: "wot"`: there is no `sparql` kind. Each query is asked once, when a formula first needs it, since an endpoint reports no changes.
- **The dev endpoint is Comunica** (`@comunica/query-sparql-rdfjs` with `HttpServiceSparqlEndpoint`, MIT, a dev dependency only): an independent implementation of the protocol, as node-wot is of WoT. It serves the integration test and Storybook's `Document/Data Sources` story, on SPARQL_PORT (8096).
- **oxigraph stays the browser's engine** (2026-10-18). Comunica measured about 85 times more script (419 kB gzipped against 5 kB, though no wasm), four times slower to a first query and five to ten times slower on repeats; it is asynchronous only, and its JSON-LD parser misreads the TD 1.1 context's indexed properties. The projection stays read by data-selector's scanner: sparqljs is deprecated, and Traqula (`@traqula/parser-sparql-1-2`, 76 kB) would only reject a bad query before oxigraph loads.
- **`rdf` sources stay deferred** (Turtle or JSON-LD islands): data outside the page is a Thing's, and no story needs one yet.

**Done in `mmr`**

| Step | Commits |
|---|---|
| A1 | `4f54dbaa` the dependency graph keys by handle |
| A2 + B3 | `201b2bb5` the `Store` interface (`@mmr/data-store`, review prefix `DST`); formulas wait for their sources and report failed loads |
| A3, B1, D1 | `be5f07b0`, `18470557`, `af58fe8c` `from(...)`, JSONPath and XPath in data-selector |
| A4 | `3b92c841` the guarded fetch moves into `@mmr/common/fetch`; `149bbf5a` and `38f8483e` add `formulas.sources` in the config, loaded at boot only when declared |
| B2, D2 | `949c22da` JSON stores; `c323d88c` XML stores |
| C1 | `79034f43` the WoT consumer (TD forms, SSE and long polling, `nosec` only), with a node-wot servient test; `0464abae` `ThingStore` with JSONPath and XPath views |
| Page roots | `b8f2b69c` `data-fx-source` roots; `e3ff714c` inferred languages and XPath on the page and its roots |
| E1–E3 | `d5c6e559` SPARQL on a Thing: oxigraph and the TD's contexts load on first use; the e-book stubs oxigraph out |
| G | `370d78d3`, `679e5ee9`, `3609fb29` docs (`data-formula/docs/SOURCES.md` is the authors' page) |
| Part XPath | `b6606c31` an XPath on a part runs over the part as its own document |
| Part names | `04f8d760` a name several elements have is warned |
| B4 | `87f0aa4b` a shared save keeps the values formulas wrote from a declared source (`keepsFormulaValue`); a plain save and the e-book already kept every field's value; `1587e7e1` steadies the servient test |
| C2 | `84397e22` `Document/Data Sources`: the document reads a node-wot Thing that Storybook's middleware exposes on WOT_PORT (8095), with JSONPath, XPath and SPARQL; a technical demonstration only, as the owner asked, so no sample sheet |
| F1–F3 | `5a536c59` `inferLanguage` in `@mmr/data-selector/language`; `68b53bd9` the editor's engine reads the page's sources (it had parsed selectors as CSS only, so `from(...)` and XPath branches showed as errors); `d3de3cd7` queries coloured in their language, `from(` and `from(name) $.` completed, a source branch's values on its chip, re-analysed as sources change (protocol 6); `650c3074` the document hands the editor its stores |
| E2 | `0df4ba97` `data-store/endpoint`: a Thing's query action is its SPARQL endpoint; `Store.readyFor` takes the query; Comunica serves `test/wot-endpoint.test.ts` and the `Document/Data Sources` story `SparqlEndpoint` |
| SPARQL selector | `0e58810a` comments before and in a query, `LIMIT 1` among its modifiers, digit-first variables, long strings |
| Stories | `bd4f9cf4` `DataFormula/Data Sources`: a mock WoT Thing, served in memory to `consumeThing`, searched with JSONPath, XPath and SPARQL; `DataFormula/Page Parts`: CSS and XPath on `data-fx-source` parts. They stand in for B2's story |

**Where the implementation differs from the steps below**
- **No `DomStore`.** The page and its roots stay page branches. They gained a `root` and an `xpath` scope, so their reads and change tracking are the page's own.
- **`Store` interface.** It lists `languages`, and has `readyFor(language)` for SPARQL's lazy engine and a `column` for a query that names its results.
- **SPARQL parsing.** The projection is read by a scanner of our own instead of sparqljs. oxigraph checks the query once it has loaded.
- **E-book size.** The e-book script grew from 1,094 kB to 1,203 kB, mostly from the sources code it now carries. The plan allowed about 70 kB.

**Verified at the end (2026-10-18)**
- `lib/` rebuilt from a clean `mmr`; `npm run build` passes, validate with 0 errors.
- Bundle sizes: the default sheet's `mmr.bundle.js` did not grow (66,407 to 66,165 bytes); the sources load in chunks of their own, only for a document declaring sources (about 75 kB of sources code, 72 kB of stores, and oxigraph's 21 kB of script and 4 MB of wasm on a first SPARQL query); the e-book grew from 1,094 kB to 1,206 kB, which the owner accepted; the editor's bundles by 1.5 kB and 3.4 kB.
- Suites: `mmr` vitest (2622 tests), formula-editor's browser tests, the site's vitest and sheet tests, and both Storybooks build.
- The security checks below are covered by `test/formula-sources.test.ts` (a refused URL, a response over the cap, no credentials) and data-selector's plan tests (an unknown source).

**Left**
- `rdf` sources, deferred. The generated TD for the page is the next plan.

## Where we start

The engine is already store-neutral:
- **Opaque handles.** A handle is any JS value. The engine reads it through `PropertyReader<H> = (handle, name) => unknown` (`formula-wasm-loader.ts:21`), and Rust's `PropertySource` (`wasm/src/eval.rs:39`) wraps any `JsValue` (`dom_source.rs:29`).
- **JSON values.** Nested JSON arrives natively as `Value::Object` and `Value::List`. `.field` reads an object, maps over a list (`xs.price` is a list), and `@'key'` reads a key that isn't an identifier.
- **Generic machinery.** `Scheduler`, `SelectorIndex` and `RunGuard` have no DOM types.
- **Language-neutral aliases.** The alias step `parseAliases(text, parseQuery)` (`data-selector/src/alias.ts:42`) takes any language's parser.

The DOM is assumed in data-formula's TypeScript layer only:

| Concern | DOM-bound code |
|---|---|
| Selection | `dom-query.ts` (`closest`, `querySelectorAll`, `Matches = Map<string, Element[]>`), `assertQueryable` |
| Reading | `dom-read.ts` (`instanceof` per element type, `getAttribute`), `formula-engine.ts:167-181`, `overrides: Map<Element, unknown>` |
| Keys and readers | `dependency-graph.ts` (`KeysByElement = Map<Element, Set<string>>`, the `<output>`/`<option>` cases) |
| Changes | `dom-changes.ts` (`MutationObserver`, `input`/`change`/`reset`, radio groups) |
| The monitor | `dom-hook.ts` (`monitoredElements`, `contains`, `EvaluationTarget extends SinkTarget`) |
| Reporting | `diagnostics.ts` and `reporter.ts` (`element`, `related: Element[]`) |

Constraints the plan has to respect:
- **Synchronous runs.** A whole run is synchronous: nothing in `src/` awaits. Remote data must therefore be loaded into a snapshot first, and its arrival reported as a change.
- **Trusted config only (SEC1).** Only the `<head>` config is trusted. Peers write the body, `data-fx-*` included (`mmr/3-SECURITY-ISSUES.md`), and shared-page replicates those attributes. A URL written in a formula would let a peer exfiltrate data or track readers, since the sheets' CSP allows `connect-src https:`. **Formulas therefore name sources; only the config says where a source is.**
- **The e-book build.**
  - `mmr.book.js` is one classic script with the wasm inlined, about 1080 kB.
  - Foliate runs no scripts at all, and a static book freezes formula values at export.
  - So a book can't fetch: its sources must be snapshots.
- **No sink beyond the page.** Formulas write element properties, attributes and classes only (`formula-sink.ts`). This plan keeps that: formulas read from the new stores and write only to the page.

## Concepts

```
config (head, trusted)        formula attribute (body, peer-writable)
  sources: { name: … }          data-fx-sel-x = "from(name) <query> -> alias"
        │                                 │
        ▼                                 ▼
   a Store per source  ◀── query ──  selection in the source's language
   (snapshot + changes)               (data-selector: css | jsonpath | xpath | sparql)
        │ handles                         │ alias assignment (data-selector/alias)
        └──────────────▶ expression (wasm) ◀┘
                              │
                              ▼  page targets, as today (FormulaSink)
```

- **Store.** Something formulas select from:
  - it holds a synchronous **snapshot**;
  - it answers queries with **handles**;
  - it reads a handle's properties as `{keys, value}`, as `dom-read.ts` does;
  - it reports **changes** as `(handle, keys)` or as structural.

  The page's DOM becomes the first store; today's code moves behind the interface unchanged.
- **Source.** A named store declared in the config. Its `kind` fixes how it is loaded and which query language its branches use. A formula never says the language, so one rule covers every store:

  | Kind | Loaded from | Language | Handle |
  |---|---|---|---|
  | (the page) | the document | CSS | `Element` |
  | `json` | an inline `<script type="application/json">` island, or a URL | JSONPath (RFC 9535) | the node at a normalized path |
  | `wot` | a Thing Description URL; its properties become one JSON document | JSONPath | as `json` |
  | `xml` | an inline island, or a URL, parsed by `DOMParser` | XPath 1.0 | XML `Node` |
  | `sparql` | a SPARQL 1.1 endpoint (protocol, JSON results) | SPARQL `SELECT` | none: the values themselves |
  | `rdf` | Turtle or JSON-LD (an island, a URL, or a `wot` source's TD) | SPARQL `SELECT` | none |

- **Branch.** A branch is `from(name) query -> alias`, and a branch without `from(...)` is CSS on the page, as today. `from(` is matched before `closest(` and can never be CSS. Examples:

  ```html
  <output data-fx-sel-value="from(prices) $.items[*].price -> prices"
          data-fx-expr-value="sum prices"></output>
  <input  data-fx-sel-value="from(lamp) $.brightness"  data-fx-expr-value="brightness">
  <output data-fx-sel-value="from(catalog) //book[@lang='sv']/price -> prices, #rate@value -> rate"
          data-fx-expr-value="sum prices * rate"></output>
  <output data-fx-sel-textContent="from(wikidata) SELECT ?name WHERE { … } LIMIT 1"
          data-fx-expr-textContent="name"></output>
  ```

  Branches of different sources mix freely in one formula, since the expression sees only aliases.

## The open alias decision, settled here (owner to confirm)

DATA-SELECTOR-PLAN left "embedded alias or a separate attribute" to the first plan for a new language, together with how an attribute names its language. This plan proposes:
- **The language comes from the source.** `from(name)` picks the store, and the store's kind fixes the language. The attribute needs no language marker.
- **JSONPath and XPath:**
  - **Embedded `-> alias`** (Option 1). `->` never appears at the top level of either language, since XPath 1.0 has no arrow. Pin XPath 1.0; XPath 4.0 drafts use a thin arrow.
  - **Cardinality on the alias side** (`-> total!`, `-> total?`), because `!` and `?` mean something in both languages (`!=`, `?(@.x)`). The alias step learns these suffixes for every language; CSS keeps its trailing `!`/`?` as well.
  - **Inferred names:** the last name segment (`$.items[*].price` gives `price`, `//book/@lang` gives `lang`).
  - **Singular by syntax, as `#id` is for CSS:**
    - a JSONPath that RFC 9535 calls a *singular query* (only names and indexes, such as `$.total` or `$.a[0].b`) binds one value;
    - an XPath is singular only with `!`.
- **SPARQL: the query names its results** (Option 3).
  - A SPARQL branch is the whole attribute.
  - Each projected variable (`?name`, or `(… AS ?total)`) becomes an alias bound to that column as a list, and a query with `LIMIT 1` binds single values.
  - `-> alias` is rejected there, with a message pointing at `AS`.
- **No separate alias attribute** (Option 2 is dropped).

**The scanner per language.** The top-level scan learns each language's lexical rules:
- XPath strings don't escape, and 2.0 doubles their quotes.
- SPARQL has `<IRI>`, which may hold commas, `#` comments, and `"""` long strings.

`scan.ts` gets a language option rather than a scanner per language.

## Values, reads and changes per store

- **JSON** (`json`, `wot`).
  - **Handles.** A handle is interned per `(store, normalized path)` (json-p3 gives `normalizedPath()`), so the same node is the same object across runs. That keeps the dependency graph and `sameMatches` working by identity.
  - **Reads.** Reading `name` returns the child value as plain JSON; a handle is never returned (`eval.rs:37`). A bare scalar reads itself, and an object reads `.value` as the engine already does.
  - **Keys.** The key is the child's name on that handle.
  - **Changes.** A reload or a WoT update replaces the document. The store diffs the old document against the new one:
    - a changed value is reported as `(parent handle, key)`;
    - an added or removed key, or a changed array length, is reported as structural, and the store's queries are resolved again and compared with `sameMatches`.

  Re-resolving every query of a store on a structural change is coarse, but these documents are small. Finer `dependsOn` from the JSONPath's names can come later.
- **XML.**
  - **Handles** are nodes of an `XMLDocument`.
  - **Reads** go through `readElementProperty`'s generic branch (the attribute of that name, else the trimmed text), which already works for non-HTML elements.
  - **Changes.** A reload is one structural change: XML snapshots are replaced, never edited.
- **SPARQL** (`sparql`, `rdf`).
  - **Values.** Results are values, not handles:
    - `xsd` numerics give numbers, `xsd:boolean` gives a Bool;
    - other literals and IRIs give text;
    - an unbound variable gives `Nothing`.
  - **How they reach the expression.** They go in through `CompiledExpression.evaluate`'s `env` argument, which is unused today and was made for injecting plain values.
  - **Changes.** A changed result table changes the env; the formula reruns, with one dependency key per query.
- **Not loaded yet.** A formula with a branch on a source that has not loaded keeps what it shows and isn't evaluated. The first load is a structural change of that store, which runs it.
  - **A failed load** is a diagnostic naming the source (`source 'lamp' failed: 404`), reported once, as other problems are. The formula keeps its last value.
  - **`strict`** also reports formulas waiting on a source.

## Security and loading

- **Where sources are declared.** Sources live only in the config, as `formulas.sources: { [name]: { kind, url? | element? | endpoint? | from?, refresh? } }`, validated in `mmr/src/config.ts`. `FieldShape` gets a record-of-objects shape for this.
  - A body formula naming an undeclared source is a selector error at the branch span.
  - An inline island is named by the config (`element: "#prices"`), so a peer can change its data, as it can change any DOM value, but can't add a source.
- **Every fetch is guarded:**
  - it goes through data-transfer's `allowUrl(url, "fetch")` (https; http only on a page that isn't https; never `javascript:` or `blob:`);
  - it uses `web-components/components/embed.ts`'s `PRIVATE_REQUEST` (no credentials, no referrer);
  - its size is capped (the `readCapped` pattern).

  These two helpers are reused, not copied: as part of step A4, they move to `@mmr/common`.
- **Fetched data is untrusted.** Values reach the page only through the write policy, which never writes `href`, `src`, `style` or markup. A source's text is never parsed as HTML.
- **WoT security.** Only `nosec`, plus the browser's own cookies for a same-origin Thing. A `bearer` or `basic` token would have to sit in the page, where every reader and peer could see it. Other schemes wait for an owner decision on where secrets could live.
- **Sharing.** Each peer loads the sources itself, as each recomputes formula outputs (`shared-page/binding/formula-mask.ts`). Loaded data never enters the Y document.
- **E-books.** The export snapshots each source:
  - a JSON or XML document, or a WoT source's last property values, is written into a `<script type="application/json|xml" data-fx-snapshot="name">` island;
  - a SPARQL source's result tables are written the same way;
  - the book's config marks its sources `snapshot`, so a book never fetches.

  Saved sheets (Ctrl+S) keep live sources. Whether they also carry a snapshot as an offline fallback is an open decision.

## Libraries

| Need | Choice | Size | Why |
|---|---|---|---|
| JSONPath | `json-p3` 3.0.1, MIT | 64 kB min | RFC 9535, `normalizedPath()`, JSON Pointer; the AST tells a singular query |
| XPath | native `document.evaluate` (XPath 1.0) | 0 | works on `XMLDocument` and in jsdom; data-formula already uses it. `fontoxpath` 3.34.0 (XPath 3.1) only if 1.0 proves too little |
| XPath analysis | our own scanner in `data-selector/xpath` | small | only the last step's name and string rules are needed |
| SPARQL parse | `sparqljs` 3.7.4, MIT | ~120 kB | projected variables, `LIMIT`, rejecting non-`SELECT` |
| SPARQL over local RDF | `oxigraph` 0.5.11, MIT/Apache | 4 MB wasm | full SPARQL 1.1; loads Turtle and JSON-LD; Rust/wasm like our engine. Lazy-loaded, never in the book |
| WoT | our own consumer over `fetch`, `EventSource` and `WebSocket`; `wot-thing-description-types` for TD types | small | `@node-wot/browser-bundle` is 14 MB unpacked and EPL-2.0; we need only reading properties over HTTP forms |
| WoT test server | `@node-wot/core` + `binding-http` as dev dependencies | – | an independent servient for integration tests, never shipped |

Each language and store is its own entry, loaded with `import()` only when the config declares a source of that kind, so a page without sources loads nothing new.

The book build includes JSON and JSONPath (about 64 kB) and reads snapshots only. XPath costs nothing there; SPARQL over snapshots needs no engine, because the snapshot is the result table.

## Packages

- **`@mmr/data-selector`** gains:
  - `./jsonpath`, `./xpath` and `./sparql`: parse a branch into `{text, name?, singular, optional, dependsOn}`;
  - `./plan`: `parseSourcePlan(selector, kindOf: (source) => Kind | undefined)`, which reads `from(...)`, sends each branch to its language and keeps today's `parseSelectorPlan` for CSS.
  - The alias step gains the `!`/`?` suffixes.
- **New `@mmr/data-store`** (`mmr/packages/data-store`, review prefix `DST`):
  - `./store`: the `Store<H>` interface and the change type;
  - `./json`, `./xml`, `./wot`, `./sparql` and `./rdf`.

  It has no DOM dependency beyond `DOMParser`, `fetch` and `EventSource`, and none on data-formula.
- **`@mmr/data-formula`:**
  - the monitor, graph, reporter and overrides keyed by handle (`object`) instead of `Element`;
  - `DomStore` wraps `dom-query`, `dom-read` and `dom-changes`;
  - `MonitorOptions.stores`.

  Diagnostics keep `element`, which is the formula's host and always a page element. `related` becomes the page elements among a problem's matches.
- **`@mmr/document`** (`mmr/src`):
  - the `formulas.sources` config;
  - creating the stores at boot (`features/formulas/monitor.ts`);
  - the e-book snapshot (`features/persistence/epub-pack.ts`).
- **`@mmr/formula-editor`:**
  - a tokenizer per language (`editor/tokens/selector.ts` colours CSS only);
  - completions of source names and JSON keys;
  - a preview of matched values in place of the mirrored DOM (`host/mirror.ts` is DOM-only);
  - `queryElements` generalised to `queryMatches`.

## Steps

One commit each in `mmr`. After each phase, the site repo bumps the submodule and marks the phase done here.

| # | Commit | Verify |
|---|---|---|
| **A** | **Seams; the DOM is the only store** | |
| A1 | `data-formula: the monitor keys its maps by handle, not Element` | every data-formula, formula-editor and site test unchanged; typecheck |
| A2 | `data-store: new package; the Store interface`. `data-formula: DomStore and MonitorOptions.stores`. An in-memory fake store in the tests drives a formula end to end | data-formula and data-store tests; a fake-store formula reruns on a reported change and on a structural one |
| A3 | `data-selector: from(source) branches and the alias side's ! and ?`, plus `parseSourcePlan`. Errors: an undeclared source, a `from(` without `)` | data-selector tests; every existing CSS test unchanged |
| A4 | `document: formulas.sources in the config`, validated; `allowUrl` and the capped private fetch move to `@mmr/common` | config tests for each shape and rejection; data-transfer and web-components tests unchanged |
| **B** | **JSON and JSONPath** | |
| B1 | `data-selector: the JSONPath language on json-p3` (names, singular queries, `->` and `!`/`?`, the scanner's JSONPath strings) | tests ported from RFC 9535's examples |
| B2 | `data-store: JSON stores from an island or a URL` (interned handles, reads, the diff into changes, `refresh`) | unit tests with a fake `fetch`; a story with an island and a button that edits it |
| B3 | `data-formula: formulas wait for their sources` (the pending and failure diagnostics, `strict`) | tests: not loaded, then loaded; failure; recovery |
| B4 | `document: the e-book snapshots its sources` | an exported book's island holds the data; the book runs with the network blocked |
| **C** | **WoT Things** | |
| C1 | `data-store: a WoT consumer` (TD fetch and a check of the fields used; property values from `readallproperties`, else `readproperty`; `observeproperty` over SSE or WebSocket when a form offers it, else polling at `refresh`; `nosec` only) | unit tests over recorded TDs; an integration test against a node-wot servient (dev only) whose property changes reach a formula |
| C2 | `document: a sample sheet reading a Thing`, with a dev servient script | in Chromium, a changed property updates the field |
| **D** | **XML and XPath** | |
| D1 | `data-selector: the XPath 1.0 language` (names, `->`, strings without escapes) | data-selector tests |
| D2 | `data-store: XML stores` (`DOMParser`, `document.evaluate`, reloads as structural changes) | tests in jsdom and in Chromium |
| **E** | **SPARQL** | |
| E1 | `data-selector: the SPARQL language on sparqljs` (variables as aliases, `LIMIT 1`, `SELECT` only, the scanner's IRIs and comments) | data-selector tests |
| E2 | `data-store: SPARQL endpoints` (SPARQL protocol POST, JSON results to values) and `data-formula: values through env` | tests with recorded result sets |
| E3 | `data-store: local RDF graphs on oxigraph`, lazy-loaded, from Turtle, JSON-LD or a `wot` source's TD | a query over a TD's JSON-LD; the bundle check below |
| **F** | **The editor** | |
| F1–F3 | `formula-editor:` tokens per language; completions; previews of values | formula-editor tests and its stories |
| **G** | Docs with the `document-package` skill for data-selector, data-store and data-formula; `LANGUAGE.md` gains *Sources* | the skill's checks |

Phases B to E depend only on A, so one can be dropped or reordered without the others. F follows the languages it colours.

## Verification end to end

- **Builds and suites.**
  - In `mmr/`: `npm run typecheck`, `npx vitest run`, `npx tsc -b tsconfig.build.json` and `npm run build-storybook`.
  - In the site repo: `npm run build`.
- **Bundle sizes.**
  - The book bundle may grow by at most about 70 kB.
  - The default sheet bundle may not grow before a source is declared.
  - Check both from the lib build's output sizes.
- **By hand, in Chromium.**
  - A sheet with a JSON island, a fetched JSON, a WoT Thing (the dev servient), an XML file and a SPARQL endpoint shows each value and follows its changes.
  - Blocking the network shows the failure diagnostic, and the fields keep their values.
- **Security tests.**
  - A body formula naming an undeclared source fails and fetches nothing.
  - A config URL with `javascript:`, or `http:` on an https page, is refused.
  - A response over the cap is refused.
  - No request carries credentials.
  - A shared peer's formula can't reach a new URL.

## What we take from the draft

- **Taken:**
  - TD 1.1 is the contract for consumed Things: properties, forms, `op`, `subscribeevent` and `observeproperty`, security definitions.
  - Opaque handles, which we already have, kept per document.
  - Treating all remote content as untrusted data, never as instructions.
  - Bounding sizes and rates.
  - Reconnect and resync: a store that reconnects reloads and diffs.
- **Not in this plan:**
  - Exposing the page as a Thing: a gateway or servient, a browser bridge or extension, the `dom:` vocabulary and the authorization model.
  - Write-back to a Thing (`writeproperty`, `invokeaction`) as a new kind of sink.

  Both need a server and the draft's security gate. A later plan can reuse the `Store` interface (the page as a store is the draft's `findElement` and `getElementState`) and shared-page's transports.

## Open decisions for the owner (all settled, 2026-10-18)

1. **Syntax.** `from(name)` kept; the language is inferred from how the query starts, not from the source's kind; the alias decision above holds.
2. **SPARQL over local graphs.** oxigraph's 4 MB wasm is acceptable: it loads lazily and never goes into books. Endpoints (E2) are a Thing's query action, with Comunica as the dev endpoint.
3. **Saved sheets.** No snapshot: a saved sheet keeps its source declarations and the values its formulas last wrote from a source.
4. **WoT security schemes.** `nosec` only, until there are real data stores to connect to.
5. **Phase order.** Moot: every phase is done but the deferred E2.
