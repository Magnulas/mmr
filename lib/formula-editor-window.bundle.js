(function(){var e=e=>typeof e==`string`,t=e=>typeof e==`number`&&Number.isFinite(e),n=e=>typeof e==`boolean`;function r(e){return t=>t===void 0||e(t)}function i(e){return t=>t===null||e(t)}function a(...e){return t=>e.includes(t)}function o(e){return t=>Array.isArray(t)&&t.every(e)}function s(...e){return t=>Array.isArray(t)&&t.length===e.length&&e.every((e,n)=>e(t[n]))}function c(e){return t=>{if(typeof t!=`object`||!t)return!1;let n=t;return Object.entries(e).every(([e,t])=>t(n[e]))}}function l(e){let t=null;return n=>(t??=e())(n)}function u(e,t){let n=t.kind;if(typeof n!=`string`||!Object.hasOwn(e,n))return null;let r=e[n];return Object.entries(r).every(([e,n])=>n(t[e]))?t:null}function d(e,t){e[t.kind](t)}var f=`data-formula-editor`;function p(e){return`${f}:${e}`}var ee=`data-formula-editor-config`,te=`data-formula-editor:window`;function m(e,t){return e.selector===t.selector&&e.expression===t.expression}function ne(e){return{protocol:f,version:4,sessionId:e,kind:`port`}}function re(e,n){if(typeof e!=`object`||!e)return!1;let r=e;return r.protocol===`data-formula-editor`&&t(r.version)&&r.sessionId===n}function ie(e,n){return!re(e,n)||!t(e.seq)?!1:e.version===4||e.kind===`hello`||e.kind===`incompatible`}var h=c({message:e,span:r(s(t,t))}),ae=c({alias:e,selectorText:e,singular:n,count:t,warning:r(e)}),oe=c({start:t,end:t,cls:e}),se=s(e,e),g=l(()=>c({id:t,tag:e,ns:r(e),attrs:o(se),children:o(_)})),ce=c({id:t,text:e}),_=e=>typeof e==`object`&&e&&`text`in e?ce(e):g(e),le=c({rootId:e,label:e,role:a(`matched`,`scope`,`host`),tree:g,matches:o(c({alias:e,id:t})),hostId:r(t)}),ue=c({id:t,attrs:r(o(s(e,i(e)))),text:r(e),state:r(c({property:a(`value`,`checked`,`selected`),shownAs:a(`attribute`,`text`),live:i(e),authored:i(e)})),children:r(o(_))}),de={welcome:{version:t,highlight:n,builtins:r(o(e))},incompatible:{hostVersion:t},session:{formulaId:e,label:e,property:e,sink:c({kind:a(`property`,`attribute`,`class`,`denied`),name:e}),selector:e,expression:e,definition:r(e),overrides:r(n),gone:r(n)},reveal:{formulaId:e},analysis:{formulaId:e,draftSeq:t,selectorError:r(h),expressionError:r(h),selectorWarnings:r(o(h)),expressionWarnings:r(o(h)),bindings:o(ae),tokens:r(o(oe)),result:r(e),resultDetail:r(e),resultError:r(e),page:r(e),offset:t,computed:r(e),slow:r(n)},mirror:{formulaId:e,revision:t,roots:o(le)},patch:{formulaId:e,revision:t,patches:o(ue)},styles:{css:e},committed:{formulaId:e,requestId:t,ok:n,error:r(e)},pong:{},"close-request":{},closing:{}};function v(e,t){return ie(e,t)?u(de,e):null}var fe=class{constructor(e,t){this.sessionId=e,this.accept=t,this.port=null,this.outgoingSeq=0,this.seenThrough=-1,this.seenAhead=new Set,this.listener=null,this.broadcast=pe(p(e)),this.broadcast&&(this.broadcast.onmessage=e=>this.receive(e.data))}onMessage(e){this.listener=e}get hasPort(){return this.port!=null}usePort(e){this.port?.close(),this.port=e,e.onmessage=e=>this.receive(e.data),e.start()}post(e){let t={...e,protocol:f,version:4,sessionId:this.sessionId,seq:this.outgoingSeq++};try{this.broadcast?.postMessage(t)}catch{}try{this.port?.postMessage(t)}catch{}}close(){this.listener=null,this.broadcast&&=(this.broadcast.onmessage=null,this.broadcast.close(),null),this.port&&=(this.port.onmessage=null,this.port.close(),null)}receive(e){let t=this.accept(e,this.sessionId);if(t==null)return;let n=t.seq;if(!(n<=this.seenThrough||this.seenAhead.has(n))){for(this.seenAhead.add(n);this.seenAhead.delete(this.seenThrough+1);)this.seenThrough++;this.listener?.(t)}}};function pe(e){if(typeof BroadcastChannel>`u`)return null;try{return new BroadcastChannel(e)}catch{return null}}function y(e,t={},...n){let r=document.createElement(e),{class:i,style:a,attrs:o,on:s,...c}=t;if(i!=null&&(r.className=i),a!=null&&Object.assign(r.style,a),o!=null)for(let[e,t]of Object.entries(o))r.setAttribute(e,t);if(s!=null)for(let[e,t]of Object.entries(s))t!=null&&r.addEventListener(e,t);return Object.assign(r,c),r.append(...me(n)),r}function me(e){return e.filter(e=>e!=null&&e!==!1)}function b(e){return y(`b`,{},e)}function x(e){return{selector:e.selector,expression:e.expression}}function he(e){let t=x(e);return{formulaId:e.formulaId,label:e.label,sink:e.sink,gone:e.gone===!0,definition:e.definition??null,overrides:e.overrides===!0,text:t,baseline:t,conflict:null,draftSeq:0,sentSeq:0,analysis:null,lastResult:null,lastAliases:[],pending:null,commitError:null,focused:!1,connection:`connected`}}function S(e){return!m(e.text,e.baseline)}function C(e){return e.analysis!=null&&e.analysis.draftSeq===e.draftSeq}function ge(e){return C(e)?e.analysis.selectorError==null&&e.analysis.expressionError==null:null}function w(e){return e.analysis?.slow===!0}function T(e){return!C(e)&&e.sentSeq===e.draftSeq}var E=`Checking…`,D=`Not checked yet: Apply checks it first`;function _e(e){let t=k(e);return t===E||t===D}function O(e){return k(e)===D}var ve={connecting:`Connecting to the page…`,lost:`The page is not answering`,gone:`The page is gone`,incompatible:`The page runs another version of the editor`};function k(e){if(e.connection!==`connected`)return ve[e.connection];if(e.gone)return`The element is no longer in the page`;if(e.sink.kind===`denied`)return`The write policy does not permit '${e.sink.name}'`;if(e.pending!=null)return`Writing…`;if(e.conflict!=null)return`The page changed: keep your edits or take the page's first`;if(!S(e))return`Nothing has changed`;let t=ge(e);return t==null?w(e)&&!T(e)?D:E:t?null:`The draft does not parse`}function A(e){return k(e)==null}function j(e,t){let n=x(t),r={...e,label:t.label,sink:t.sink,gone:t.gone===!0,definition:t.definition??null,overrides:t.overrides===!0};return!S(e)||m(n,e.text)?m(n,e.text)?{...r,baseline:n,conflict:null}:M({...r,baseline:n,conflict:null},n):m(n,e.baseline)?r:{...r,conflict:n}}function M(e,t){return{...e,text:t,draftSeq:e.draftSeq+1,commitError:null}}function N(e){return e.sentSeq===e.draftSeq?e:{...e,sentSeq:e.draftSeq}}function P(e,t){return t.draftSeq<(e.analysis?.draftSeq??-1)?e:{...e,analysis:t,lastResult:t.result??e.lastResult,lastAliases:t.selectorError==null?t.bindings.map(e=>e.alias):e.lastAliases}}function F(e,t){return{...e,pending:{requestId:t,text:e.text},commitError:null}}function ye(e,t,n,r){return e.pending?.requestId===t?n?{...e,baseline:e.pending.text,pending:null,commitError:null}:{...e,pending:null,commitError:r??`The page did not take the change`}:e}function be(e,t){return e.conflict==null?e:t===`page`?M({...e,baseline:e.conflict,conflict:null},e.conflict):{...e,baseline:e.conflict,conflict:null}}var xe=`/*
 * The editor window's stylesheet. The window is written into a blank document
 * with no file of its own to link, so ui.ts imports this as text; the mock
 * (mock-editor-ui.html) links it directly.
 */
:root {
    color-scheme: light dark;

    --bg: #fbfbfa;
    --panel: #ffffff;
    --ink: #1d1d1f;
    --muted: #6b6b70;
    --line: #d9d9de;
    --accent: #2d5cd4;
    --ok: #1f7a3d;
    --bad: #b3261e;
    --warn: #9a6700;
    --match: #2d5cd4;

    --tok-punct: #6b6b70;
    --tok-id: #1d1d1f;
    --tok-binding: #7a3ea8;
    --tok-builtin: #0a6a6a;
    --tok-number: #a1521c;
    --tok-string: #1f7a3d;
    --tok-keyword: #2d5cd4;
    --tok-alias: #b8641e;

    --mono: "Cascadia Mono", Consolas, "SF Mono", ui-monospace, monospace;
}

@media (prefers-color-scheme: dark) {
    :root {
        --bg: #1a1a1c;
        --panel: #232326;
        --ink: #ededf0;
        --muted: #9a9aa2;
        --line: #3a3a40;
        --accent: #7aa2ff;
        --ok: #5fcf87;
        --bad: #ff8a80;
        --warn: #e3b341;
        --match: #7aa2ff;

        --tok-punct: #85858e;
        --tok-id: #ededf0;
        --tok-binding: #cf9fff;
        --tok-builtin: #5fd0d0;
        --tok-number: #ffb27a;
        --tok-string: #9fdfb0;
        --tok-keyword: #7aa2ff;
        --tok-alias: #ffc48a;
    }
}

* { box-sizing: border-box; }

html, body { height: 100%; }

body {
    margin: 0;
    background: var(--panel);
    color: var(--ink);
    font: 13px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif;
    display: flex;
    flex-direction: column;
}

code, .field pre, .field textarea { font-family: var(--mono); font-size: 13px; }

/* ---------- title bar ---------- */

.titlebar {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 8px 12px;
    border-bottom: 1px solid var(--line);
}

.titlebar .fx { font-style: italic; font-weight: 600; font-size: 15px; color: var(--accent); }
.titlebar .target { font-weight: 600; }
.titlebar .hint { color: var(--muted); font-size: 12px; }
.titlebar .spacer { flex: 1; }

.sink {
    border: 1px solid var(--line);
    border-radius: 3px;
    padding: 1px 6px;
    color: var(--muted);
    font-size: 11.5px;
    white-space: nowrap;
}

.sink b { color: var(--ink); font-weight: 600; }
.sink.denied { border-color: var(--bad); color: var(--bad); }

.status { display: flex; align-items: center; gap: 6px; color: var(--muted); font-size: 12px; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ok); }
.dot.gone { background: var(--bad); }

button {
    font: inherit;
    padding: 3px 10px;
    border: 1px solid buttonborder;
    background: buttonface;
    color: buttontext;
}

button.primary { border-color: var(--accent); background: var(--accent); color: #fff; }
button[disabled] { opacity: .45; }

/* ---------- layout ---------- */

.panes {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    flex: 1;
    min-height: 0;
}

.panes > * { min-width: 0; overflow: auto; }
.left { border-right: 1px solid var(--line); }

@media (max-width: 860px) {
    .panes { grid-template-columns: minmax(0, 1fr); }
    .left { border-right: none; border-bottom: 1px solid var(--line); }
}

/* ---------- the stack of formulas ---------- */

.cards { padding: 10px 12px; display: flex; flex-direction: column; gap: 12px; }

.card {
    border: 1px solid var(--line);
    background: var(--panel);
}

/*The focused card owns the preview pane and the overlay in the page, so it says which one that is*/
.card.focused { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }

.card-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 8px;
    border-bottom: 1px solid var(--line);
    background: var(--bg);
}

.card-head .fx { font-style: italic; font-weight: 600; color: var(--accent); }
.card-head .card-target { font-weight: 600; }
.card-head .spacer { flex: 1; }
.card-head button.close { border: 0; background: none; color: var(--muted); padding: 2px 4px; cursor: pointer; }
.card-head button.close:hover { color: var(--bad); }

.pane { padding: 8px 10px; }
.pane + .pane { border-top: 1px solid var(--line); }

.pane h2 {
    margin: 0 0 6px;
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: .03em;
    color: var(--muted);
    display: flex;
    align-items: baseline;
    gap: 8px;
}

.pane h2 .attr { font-family: var(--mono); color: var(--ink); font-weight: 400; letter-spacing: 0; }

/* ---------- code field: textarea over a highlighted backdrop ---------- */

.field { position: relative; border: 1px solid var(--line); background: var(--bg); }
.field.invalid { border-color: var(--bad); }

.field pre, .field textarea {
    margin: 0;
    padding: 7px 9px;
    border: 0;
    line-height: 1.45;
    white-space: pre-wrap;
    overflow-wrap: break-word;
    word-break: break-word;
    min-height: 2.6em;
}

.field textarea {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    resize: none;
    background: transparent;
    color: transparent;
    caret-color: var(--ink);
    outline: none;
    overflow: hidden;
}

.field textarea::selection { background: Highlight; color: transparent; }

/* The textarea's own outline is off (its box is the backdrop's), so the field shows where focus is. */
.field:focus-within { outline: 2px solid var(--accent); outline-offset: 1px; }

.t-punct   { color: var(--tok-punct); }
.t-id      { color: var(--tok-id); }
.t-binding { color: var(--tok-binding); }
.t-builtin { color: var(--tok-builtin); }
.t-num     { color: var(--tok-number); }
.t-str     { color: var(--tok-string); }
.t-kw      { color: var(--tok-keyword); }
.t-alias   { color: var(--tok-alias); }
.t-sel-id  { color: var(--tok-binding); }
.t-sel-fn  { color: var(--tok-keyword); }
.t-bang    { color: var(--tok-alias); text-decoration: underline; }
.t-comment { color: var(--tok-punct); font-style: italic; }

.t-unknown {
    color: var(--bad);
    text-decoration: underline wavy var(--bad);
    text-underline-offset: 3px;
}

/* ---------- status strips ---------- */

.strip {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    padding: 5px 1px 0;
    font-size: 12px;
    color: var(--muted);
}

.strip.error { color: var(--bad); align-items: flex-start; }
.strip.warning { color: var(--warn); align-items: flex-start; }
.strip.error .msg, .strip.warning .msg { font-family: var(--mono); }
.strip:empty { display: none; }

.chip {
    font: inherit;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 1px 8px;
    background: var(--panel);
}

.chip b { font-family: var(--mono); font-weight: 600; color: var(--tok-binding); }
.chip .count { color: var(--muted); }
.chip.zero { border-color: var(--bad); color: var(--bad); }
.chip.zero b { color: var(--bad); }

.result {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin-top: 8px;
    padding-top: 7px;
    border-top: 1px dashed var(--line);
}

.result .label { color: var(--muted); font-size: 12px; }
.result .value { font-family: var(--mono); font-size: 16px; font-weight: 600; }
.result .value.bad { color: var(--bad); font-size: 13px; font-weight: 400; }
.result .note { color: var(--muted); font-size: 12px; }

/* ---------- the pulled-in DOM ---------- */

.preview { padding: 10px 12px; }

.preview-head {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 8px;
}

.preview-head h2 {
    margin: 0;
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: .03em;
    color: var(--muted);
    display: flex;
    align-items: baseline;
    gap: 6px;
}

/*Which card the pane is showing, since the window holds several*/
.preview-head .preview-for { font-family: var(--mono); color: var(--ink); font-weight: 400; letter-spacing: 0; }

.preview-head label { display: inline-flex; align-items: center; gap: 5px; color: var(--muted); font-size: 12px; }

.mirror-root { border: 1px solid var(--line); margin-bottom: 10px; background: var(--bg); }

.mirror-root > header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 3px 8px;
    border-bottom: 1px solid var(--line);
    background: var(--panel);
    font-size: 11.5px;
    color: var(--muted);
}

.mirror-root > header .root { font-family: var(--mono); color: var(--ink); }
.mirror-root > header .role { margin-left: auto; }

/*
 * A picture of the page, never something to type into; the copy itself is styled in mirror.css.
 * \`contain\` makes the mirror the containing block of whatever the page's CSS fixes to the viewport
 * (a toolbar, a toast), and clips it, so page content cannot cover the editor's own controls.
 */
.mirror { padding: 18px 10px 10px; pointer-events: none; user-select: text; overflow-x: auto; contain: layout paint; }

.preview-foot { color: var(--muted); font-size: 11.5px; padding-top: 2px; }

/* ---------- states added with the protocol's acknowledgements ---------- */

.strip.conflict { color: var(--ink); }
.strip.conflict:not(:empty) { padding: 6px 10px; border-bottom: 1px solid var(--line); background: var(--bg); }
.strip.offset button, .strip.conflict button { padding: 1px 8px; }
.card.checking .result .note { font-style: italic; }

.t-error { text-decoration: underline wavy var(--bad); text-underline-offset: 3px; }
.t-warning { text-decoration: underline wavy var(--warn); text-underline-offset: 3px; }

/* ---------- a stack of cards, read at a glance ---------- */

/* Only the focused card is open; the rest show their result in the header. */
.card:not(.focused) > .pane, .card:not(.focused) > .strip.conflict { display: none; }
.card-head .summary { display: none; font-family: var(--mono); color: var(--muted); }
.card:not(.focused) .card-head .summary:not(:empty) { display: inline; }
.card:not(.focused) .card-head .summary::before { content: "= "; }
.card-head .flag { display: none; color: var(--warn); font-size: 12px; }
.card:not(.focused) .card-head .flag:not(:empty) { display: inline; }
.card.dirty .card-head .card-target::after { content: " •"; color: var(--accent); }

button.link {
    border: 0;
    background: none;
    padding: 0;
    color: inherit;
    font: inherit;
    text-decoration: underline dotted;
    cursor: pointer;
}

.strip.suggestions code { font-family: var(--mono); color: var(--bad); }
.strip.suggestions button.link { font-family: var(--mono); color: var(--accent); }

.t-bracket { background: color-mix(in srgb, var(--accent) 22%, transparent); }

.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}
`,Se=`data-fx-sel-`,Ce=`data-fx-expr-`,we=`data-fx-offset-`,Te={"(":`)`,"[":`]`,"{":`}`,"'":`'`,'"':`"`},I=new Set([`)`,`]`,`}`]),L=class{constructor(e,t,n){this.tokenize=e,this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.bracketMarks=[],this.tokenizeKey=null,this.backdrop=y(`pre`,{attrs:{"aria-hidden":`true`}}),this.input=y(`textarea`,{spellcheck:!1,rows:1,autocapitalize:`off`,attrs:{autocomplete:`off`}}),this.element=y(`div`,{class:`field`},this.backdrop,this.input),this.input.addEventListener(`input`,()=>{this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.markBrackets(),this.render(),t(this.input.value)}),this.input.addEventListener(`scroll`,()=>{this.backdrop.scrollTop=this.input.scrollTop,this.backdrop.scrollLeft=this.input.scrollLeft});for(let e of[`keyup`,`click`,`focus`])this.input.addEventListener(e,()=>this.markBrackets(!0));this.input.addEventListener(`blur`,()=>{this.bracketMarks=[],this.render()}),this.input.addEventListener(`keydown`,e=>this.onKeydown(e,n))}get value(){return this.input.value}set value(e){this.input.value!==e&&(this.input.value=e,this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.render())}retokenizeWith(e,t){t!==this.tokenizeKey&&(this.tokenizeKey=t,this.tokenize=e,this.render())}setAnalysis(e,t,n=[]){this.hostTokens=e,this.errorSpan=t,this.warningSpans=n,this.render()}setInvalid(e){this.element.classList.toggle(`invalid`,e),this.input.setAttribute(`aria-invalid`,String(e))}focus(){this.input.focus()}select(e){this.input.focus(),this.input.setSelectionRange(e[0],Math.max(e[0],e[1]))}replace(e,t,n){this.input.focus(),this.input.setSelectionRange(e,t),R(this.input,n)}onKeydown(e,t){if(e.isComposing)return;if(e.key===`Enter`&&(e.ctrlKey||e.metaKey)){e.preventDefault(),t.onApplyAll();return}if(e.key===`Enter`&&!e.shiftKey&&!e.altKey){t.onEnter()&&e.preventDefault();return}if(e.key===`Escape`){e.preventDefault(),t.onRevert();return}if(e.ctrlKey||e.metaKey||e.altKey)return;let{selectionStart:n,selectionEnd:r,value:i}=this.input,a=i[r]??``;if((I.has(e.key)||e.key===`'`||e.key===`"`)&&n===r&&a===e.key){e.preventDefault(),this.input.setSelectionRange(r+1,r+1),this.markBrackets(!0);return}let o=Te[e.key];if(o!=null&&n===r&&(a===``||/[\s)\]},]/.test(a))){let t=i[n-1]??``;if((e.key===`'`||e.key===`"`)&&/[\p{L}\p{N}_]/u.test(t))return;e.preventDefault(),R(this.input,e.key+o),this.input.setSelectionRange(n+1,n+1)}}markBrackets(e=!1){let t=[],{selectionStart:n,selectionEnd:r,value:i}=this.input;if(n===r&&document.activeElement===this.input){let e=this.tokenize(i);for(let r of[n-1,n]){let n=Ee(e,r);if(n!=null){t.push({span:[r,r+1],cls:`t-bracket`},{span:[n,n+1],cls:`t-bracket`});break}}}let a=t.length!==this.bracketMarks.length||t.some((e,t)=>e.span[0]!==this.bracketMarks[t].span[0]);this.bracketMarks=t,e&&a&&this.render()}render(){let e=this.input.value,t=this.hostTokens==null?this.tokenize(e):De(e,this.hostTokens);for(let e of this.bracketMarks)t=B(t,e.span,e.cls);for(let e of this.warningSpans)t=B(t,e,`t-warning`);this.errorSpan!=null&&(t=Oe(t,this.errorSpan)),this.backdrop.replaceChildren(...t.map(e=>y(`span`,{class:e.cls||void 0},e.text)),`
`)}};function R(e,t){typeof document.execCommand==`function`&&document.execCommand(`insertText`,!1,t)||(e.setRangeText(t,e.selectionStart,e.selectionEnd,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0})))}var z=new Set([`(`,`[`,`{`]);function Ee(e,t){let n=[],r=0;for(let t of e)t.cls===`t-punct`&&(z.has(t.text)||I.has(t.text))&&n.push({char:t.text,at:r}),r+=t.text.length;let i=n.findIndex(e=>e.at===t);if(i<0)return null;let a=z.has(n[i].char),o=0;for(let e=i;e>=0&&e<n.length;e+=a?1:-1)if(o+=z.has(n[e].char)===a?1:-1,o===0)return n[e].at;return null}function De(e,t){let n=[],r=0;for(let i of[...t].sort((e,t)=>e.start-t.start)){let t=Math.max(i.start,r),a=Math.min(i.end,e.length);a<=t||(t>r&&n.push({text:e.slice(r,t),cls:``}),n.push({text:e.slice(t,a),cls:i.cls}),r=a)}return r<e.length&&n.push({text:e.slice(r),cls:``}),n}function B(e,[t,n],r){let i=[],a=0;for(let o of e){let e=a,s=a+o.text.length;if(a=s,s<=t||e>=n){i.push(o);continue}let c=[e,Math.max(e,t),Math.min(s,n),s];for(let t=0;t<3;t++){let n=o.text.slice(c[t]-e,c[t+1]-e);n!==``&&i.push({text:n,cls:t===1?`${o.cls} ${r}`.trim():o.cls})}}return i}function Oe(e,[t,n]){return t>=e.reduce((e,t)=>e+t.text.length,0)?[...e,{text:` `,cls:`t-error`}]:B(e,[t,n>t?n:t+1],`t-error`)}function V(e,t){let n=e[t],r=t+1;for(;r<e.length&&e[r]!==n;)r+=e[r]===`\\`?2:1;return Math.min(r+1,e.length)}function H(e,t,n){let r=t;for(;r<e.length&&n.test(e[r]);)r++;return r}var ke=new Set([`let`,`in`,`if`,`then`,`else`,`not`,`True`,`False`,`Nothing`]),U=new Set([`all`,`any`,`sum`,`average`,`mean`,`count`,`min`,`minimum`,`max`,`maximum`,`floor`,`ceil`,`ceiling`,`abs`,`round`,`length`,`head`,`at`,`elem`]);function Ae(e){U=new Set(Array.from(e,e=>e.toLowerCase()))}function je(){return[...U]}function Me(e){return U.has(e.toLowerCase())}var W=/[\p{L}_][\p{L}\p{N}_']*/uy,G=/[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?/y;function K(e,t=[]){let n=new Set(t),r=[],i=[],a=0,o=0,s=!1,c=null,l=null,u=e=>n.has(e)||r.some(t=>t.names.has(e)),d=e=>s?`t-id`:c==null?u(e)?`t-binding`:Me(e)?`t-builtin`:`t-unknown`:(c.names.add(e),`t-binding`),f=(e,t)=>{i.push({text:e,cls:t}),e.trim()!==``&&(s=e===`.`)},p=e=>{for(;r.length>0&&r[r.length-1].depth>=e;)r.pop()};for(;a<e.length;){let t=e[a];if(/\s/.test(t)){let t=a;a=H(e,a,/\s/),i.push({text:e.slice(t,a),cls:``});continue}if(t===`{`&&e[a+1]===`-`){let t=e.indexOf(`-}`,a+2),n=t===-1?e.length:t+2;i.push({text:e.slice(a,n),cls:`t-comment`}),a=n;continue}if(t===`'`||t===`"`){let t=a;a=V(e,a),f(e.slice(t,a),`t-str`);continue}if(t===`@`&&(e[a+1]===`'`||e[a+1]===`"`)){let t=a;a=V(e,a+1);let n=e.slice(t,a),r=n.length>2&&n.endsWith(e[t+1]);f(n,d(n.slice(2,r?-1:void 0)));continue}G.lastIndex=a;let n=G.exec(e);if(n!=null&&n.index===a){a+=n[0].length,f(n[0],`t-num`);continue}W.lastIndex=a;let s=W.exec(e);if(s!=null&&s.index===a){if(a+=s[0].length,ke.has(s[0])){f(s[0],`t-kw`),s[0]===`let`&&(l={depth:o,names:new Set},c=l);continue}f(s[0],d(s[0]));continue}if(t===`\\`){c={depth:o,names:new Set},f(t,`t-kw`),a++;continue}if(t===`-`&&e[a+1]===`>`){c!=null&&c!==l&&(r.push(c),c=null),f(`->`,`t-punct`),a+=2;continue}if(t===`=`&&c!=null&&c===l&&e[a+1]!==`=`){r.push(l),c=null,l=null,f(t,`t-punct`),a++;continue}(t===`(`||t===`[`)&&o++,(t===`)`||t===`]`)&&(p(o),o=Math.max(0,o-1)),t===`,`&&p(o),f(t,`t-punct`),a++}return i}var Ne=2;function Pe(e,t){let n=new Map,r=0;for(let i of K(e,t))i.cls===`t-unknown`&&n.set(i.text,[...n.get(i.text)??[],r]),r+=i.text.length;let i=[...t,...je()],a=[];for(let[e,t]of n){let n=Fe(e,i);n!=null&&a.push({name:e,replacement:n,at:t})}return a}function Fe(e,t){let n=null,r=Math.min(Ne,Math.floor(e.length/3))+1;for(let i of t){let t=Ie(e,i);t<r&&(n=i,r=t)}return n}function Ie(e,t){let n=Array.from({length:t.length+1},(e,t)=>t);for(let r=1;r<=e.length;r++){let i=[r];for(let a=1;a<=t.length;a++)i[a]=Math.min(n[a]+1,i[a-1]+1,n[a-1]+(e[r-1]===t[a-1]?0:1));n=i}return n[t.length]}var q=/(?:[\p{L}\p{N}_\\]|-(?!>))+/uy;function Le(e){let t=[],n=0,r=!1,i=!1,a=(r,i)=>{t.push({text:e.slice(n,n+i),cls:r}),n+=i};for(;n<e.length;){let o=e[n];if(/\s/.test(o)){i=!1,a(``,H(e,n,/\s/)-n);continue}if(o===`-`&&e[n+1]===`>`){r=!0,i=!1,a(`t-punct`,2);continue}if(o===`,`){r=!1,i=!1,a(`t-punct`,1);continue}if(o===`!`){a(`t-bang`,1);continue}if(o===`@`){i=!0,a(`t-alias`,1);continue}if(o===`'`||o===`"`){a(`t-str`,V(e,n)-n);continue}if(o===`#`||o===`.`||o===`:`||o===`[`||o===`]`||o===`(`||o===`)`||o===`=`||o===`>`||o===`+`||o===`~`){if(a(o===`#`?`t-sel-id`:`t-punct`,1),o===`#`){q.lastIndex=n;let t=q.exec(e);t!=null&&t.index===n&&a(`t-sel-id`,t[0].length)}continue}q.lastIndex=n;let s=q.exec(e);if(s!=null&&s.index===n){let o=s[0],c=`t-id`;i||r?c=`t-alias`:(o===`closest`&&e[n+o.length]===`(`||t.length>0&&t[t.length-1].text===`:`)&&(c=`t-sel-fn`),a(c,o.length),i||(r=!1);continue}a(`t-punct`,1)}return t}var Re=class{constructor(e,t){this.formulaId=e,this.events=t,this.title=y(`span`,{class:`card-target`}),this.summary=y(`span`,{class:`summary`}),this.flag=y(`span`,{class:`flag`}),this.sink=y(`span`,{class:`sink`}),this.applyButton=y(`button`,{class:`primary`,textContent:`Apply`,on:{click:()=>this.applyNowOrWhenChecked()}}),this.checkButton=y(`button`,{textContent:`Check`,title:`This formula took over 2 seconds to check, so it is checked only on Check or Apply`,on:{click:()=>this.events.onCheck(this.formulaId)}}),this.closeButton=y(`button`,{class:`close`,textContent:`✕`,on:{click:()=>this.events.onClose(this.formulaId)}}),this.conflictStrip=y(`div`,{class:`strip conflict`}),this.definitionStrip=y(`div`,{class:`strip`}),this.bindingStrip=y(`div`,{class:`strip`}),this.selectorError=y(`div`,{class:`strip error`}),this.selectorWarnings=y(`div`,{class:`strip warning`}),this.expressionHint=y(`div`,{class:`strip`}),this.suggestions=y(`div`,{class:`strip suggestions`}),this.expressionError=y(`div`,{class:`strip error`}),this.expressionWarnings=y(`div`,{class:`strip warning`}),this.commitError=y(`div`,{class:`strip error`}),this.resultValue=y(`span`,{class:`value`}),this.resultNote=y(`span`,{class:`note`}),this.offsetLine=y(`div`,{class:`strip offset`}),this.offsetField=y(`input`,{type:`number`,step:`any`,title:`${we}*: added to the result in the page. 0 removes it.`,on:{change:()=>this.events.onSetOffset(this.formulaId,Number(this.offsetField.value)||0)}}),this.state=null,this.drawn=void 0;let n=()=>this.events.onEdit(this.formulaId,this.text),r=e=>({onEnter:()=>this.applyNowOrWhenChecked(),onApplyAll:()=>this.events.onApplyAll(),onRevert:()=>this.revert(e)});this.fields={selector:new L(Le,n,r(`selector`)),expression:new L(e=>K(e),n,r(`expression`))},this.element=y(`section`,{class:`card`,on:{focusin:()=>this.events.onFocus(this.formulaId),pointerdown:()=>this.events.onFocus(this.formulaId)}},this.buildHeader(),this.conflictStrip,this.definitionStrip,this.buildPane(`selector`,`Selector`,`${Se}*`,[this.bindingStrip,this.selectorError,this.selectorWarnings]),this.buildPane(`expression`,`Expression`,`${Ce}*`,[this.expressionHint,this.suggestions,this.expressionError,this.expressionWarnings,y(`div`,{class:`result`},y(`span`,{class:`label`},`Result`),this.resultValue,this.resultNote),this.offsetLine,this.commitError]))}get text(){return{selector:this.fields.selector.value,expression:this.fields.expression.value}}setText(e){this.fields.selector.value=e.selector,this.fields.expression.value=e.expression}reveal(){this.element.scrollIntoView?.({block:`nearest`}),this.fields.selector.focus()}render(e){this.state=e,this.title.textContent=e.label,this.closeButton.title=`Close this formula`,this.closeButton.setAttribute(`aria-label`,`Close formula ${e.label}`),this.element.classList.toggle(`focused`,e.focused),this.element.classList.toggle(`dirty`,S(e));let{kind:t,name:n}=e.sink;this.sink.classList.toggle(`denied`,t===`denied`),this.sink.replaceChildren(...t===`denied`?[`cannot write `,b(n),` · not permitted`]:t===`class`?[`toggles class `,b(n)]:[`writes `,b(n),` · ${t}`]);let r=k(e);this.applyButton.disabled=r!=null&&!O(e),this.applyButton.title=r??`Write these two attributes back to ${e.label}`,this.applyButton.textContent=e.pending==null?`Apply`:`Writing…`,this.checkButton.hidden=!w(e),this.checkButton.disabled=e.connection!==`connected`||e.gone||T(e),this.checkButton.textContent=T(e)?`Checking…`:`Check`,this.conflictStrip.replaceChildren(...e.conflict==null?[]:[y(`span`,{},`The page changed this formula meanwhile.`),y(`button`,{textContent:`Use the page's`,on:{click:()=>this.events.onResolve(this.formulaId,`page`)}}),y(`button`,{textContent:`Keep mine`,on:{click:()=>this.events.onResolve(this.formulaId,`mine`)}})]),this.definitionStrip.replaceChildren(...e.definition==null?[]:[y(`span`,{},`${e.overrides?`Overrides`:`Shared from`} #${e.definition}. Applying writes this field only.`),...e.overrides?[y(`button`,{textContent:`Reset to definition`,title:`Drop this field's own copy, so it reads #${e.definition} again`,disabled:e.connection!==`connected`||e.gone,on:{click:()=>this.events.onResetToDefinition(this.formulaId)}})]:[]]),this.commitError.replaceChildren(...e.commitError==null?[]:[y(`span`,{},`⚠`),y(`span`,{class:`msg`},e.commitError)]);let i=e.conflict==null?e.commitError==null?null:[`not applied`,e.commitError]:[`page changed`,`The page changed this formula meanwhile`];this.flag.textContent=i==null?``:`⚠ ${i[0]}`,this.flag.title=i?.[1]??``,this.offsetField.disabled=e.connection!==`connected`||e.gone||e.sink.kind===`denied`,this.element.classList.toggle(`checking`,!C(e)),(e.analysis!==this.drawn||!C(e))&&this.renderAnalysis(e)}renderAnalysis(e){let t=e.analysis;this.drawn=t;let n=C(e),r=t?.bindings??[];this.bindingStrip.replaceChildren(...r.map(e=>this.chip(e))),this.showError(`selector`,this.selectorError,t?.selectorError),this.showError(`expression`,this.expressionError,t?.expressionError),this.selectorWarnings.replaceChildren(...(t?.selectorWarnings??[]).flatMap(e=>this.problemLine(`selector`,e))),this.expressionWarnings.replaceChildren(...(t?.expressionWarnings??[]).flatMap(e=>this.problemLine(`expression`,e)));let i=t?.selectorError!=null&&r.length===0&&e.lastAliases.length>0,a=i?e.lastAliases:r.map(e=>e.alias);this.fields.expression.retokenizeWith(e=>K(e,a),a.join(` `)),n&&(this.fields.selector.setAnalysis(null,t?.selectorError?.span??null,J(t?.selectorWarnings)),this.fields.expression.setAnalysis(t?.tokens??null,t?.expressionError?.span??null,J(t?.expressionWarnings))),this.expressionHint.replaceChildren(a.length===0?`the selector binds nothing yet`:`binds ${a.join(`, `)}${i?` (as the selector last parsed)`:``}`),this.renderSuggestions(a),t?.result==null?(this.resultValue.className=`value bad`,this.resultValue.textContent=t?.resultError??`—`,this.resultValue.title=``,this.resultNote.textContent=e.lastResult==null?``:`last value that evaluated: ${e.lastResult}`):(this.resultValue.className=`value`,this.resultValue.textContent=t.result,this.resultValue.title=t.resultDetail??``,this.resultNote.textContent=n?t.page!=null&&S(e)?`the page shows ${t.page}; Apply would change it`:w(e)?`evaluated in the page when last checked, nothing written`:`evaluated in the page, nothing written`:O(e)?`not checked yet`:`checking…`),this.summary.textContent=t?.result??t?.resultError??``;let o=t?.offset??0,s=t?.result!=null&&t.result.trim()!==``&&Number.isFinite(Number(t.result));this.offsetField.ownerDocument.activeElement!==this.offsetField&&(this.offsetField.value=String(o)),this.offsetLine.replaceChildren(...o===0&&!s?[]:[y(`label`,{},`Offset `,this.offsetField),...o===0?[]:[y(`span`,{},`computed ${t?.computed??`—`}, adjusted ${o>0?`+`:``}${o} by an edit in the page`),y(`button`,{textContent:`Reset`,title:`Remove the adjustment, so the page shows what the formula computes`,disabled:e.connection!==`connected`,on:{click:()=>this.events.onSetOffset(this.formulaId,0)}})]])}applyNowOrWhenChecked(){if(this.state==null)return!1;if(_e(this.state))this.events.onApplyWhenChecked(this.formulaId);else if(k(this.state)==null)this.events.onApply(this.formulaId);else return!1;return!0}chip(e){let t=e.count===0;return y(`button`,{class:t?`chip zero`:`chip`,title:(t?`${e.selectorText} matches nothing, so '${e.alias}' evaluates as null`:`${e.selectorText}${e.singular?` · singular`:``} · click to show it in the page`)+(e.warning==null?``:` · ${e.warning}`),on:{pointerenter:()=>this.events.onShowAlias(this.formulaId,e.alias),pointerleave:()=>this.events.onShowAlias(this.formulaId,null),focus:()=>this.events.onShowAlias(this.formulaId,e.alias),blur:()=>this.events.onShowAlias(this.formulaId,null),click:()=>this.events.onScrollTo(this.formulaId,e.alias)}},b(e.alias),` `,y(`span`,{class:`count`},`${e.count} element${e.count===1?``:`s`}`))}renderSuggestions(e){let t=this.fields.expression;this.suggestions.replaceChildren(...Pe(t.value,e).map(e=>y(`span`,{},y(`code`,{},e.name),` is not bound by the selector — did you mean `,y(`button`,{class:`link`,textContent:e.replacement,on:{click:()=>{for(let n of[...e.at].reverse())t.replace(n,n+e.name.length,e.replacement)}}}),`?`)))}showError(e,t,n){this.fields[e].setInvalid(n!=null),t.replaceChildren(...n==null?[]:this.problemLine(e,n))}problemLine(e,t){let n=t.span,r=y(`span`,{class:`msg`},t.message);return[y(`span`,{attrs:{"aria-hidden":`true`}},`⚠`),n==null?r:y(`button`,{class:`link`,title:`Go to it`,on:{click:()=>this.fields[e].select(n)}},r)]}revert(e){let t=this.state?.baseline[e],n=this.fields[e];t!=null&&n.value!==t&&n.replace(0,n.value.length,t)}buildHeader(){return y(`header`,{class:`card-head`},y(`span`,{class:`fx`,attrs:{"aria-hidden":`true`}},`ƒ`),this.title,this.summary,this.flag,this.sink,y(`div`,{class:`spacer`}),this.checkButton,this.applyButton,this.closeButton)}buildPane(e,t,n,r){let i=`${this.formulaId}-${e}-heading`,a=`${this.formulaId}-${e}-error`,o=this.fields[e].input;o.setAttribute(`aria-labelledby`,i),o.setAttribute(`aria-describedby`,a);let s=e===`selector`?this.selectorError:this.expressionError;return s.id=a,y(`div`,{class:`pane`},y(`h2`,{id:i},t,y(`span`,{class:`attr`},n)),this.fields[e].element,...r)}};function J(e){return(e??[]).flatMap(e=>e.span==null?[]:[e.span])}function ze(e){return e.type===`checkbox`||e.type===`radio`}var Be=new Set([`new-password`,`current-password`,`one-time-code`,`cc-number`,`cc-csc`,`cc-exp`,`cc-exp-month`,`cc-exp-year`]);function Ve(e){return e instanceof HTMLInputElement&&(e.type===`password`||e.type===`file`)?!0:e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement?(e.getAttribute(`autocomplete`)??``).split(/\s+/).some(e=>Be.has(e.toLowerCase())):!1}function He(e,{sensitive:t=!1}={}){let n=e instanceof HTMLOptionElement?e.closest(`select`):e;return n===null||!Ve(n)?!1:n instanceof HTMLInputElement&&n.type===`file`||!t}function Ue(e,t,n){t===`value`&&(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)?e.value=n??``:t===`checked`&&e instanceof HTMLInputElement&&ze(e)?e.checked=n!==null:t===`selected`&&e instanceof HTMLOptionElement&&(e.selected=n!==null)}function We(e,t){return t.shownAs===`text`?Ge(e,t.live??``):e.getAttribute(t.property)!==t.live&&(t.live===null?e.removeAttribute(t.property):e.setAttribute(t.property,t.live),!0)}function Ge(e,t){let n=e.firstChild;return n!==null&&n===e.lastChild&&n.nodeType===Node.TEXT_NODE?n.nodeValue!==t&&(n.nodeValue=t,!0):e.childNodes.length===0&&t===``?!1:(e.textContent=t,!0)}var Ke=new Set([`script`,`iframe`,`object`,`embed`,`link`,`style`,`base`,`meta`,`frame`,`frameset`,`portal`,`set`,`animate`,`animatemotion`,`animatetransform`,`discard`]);function qe(e){return Ke.has(e.toLowerCase())}var Je=new Set([`href`,`xlink:href`,`action`,`formaction`,`src`]),Ye=new Set([`srcdoc`,`autofocus`,`autoplay`,`ping`]);function Xe(e,t){let n=e.toLowerCase();return n.startsWith(`on`)||Ye.has(n)?!0:Je.has(n)&&/^\s*javascript:/i.test(t)}var Ze=`/*
 * The mirror's own marks, inside each root's shadow root beside the page's
 * stylesheets (preview.ts). Its class names are prefixed so the page's CSS,
 * which shares the shadow root, does not style them by accident. The editor's
 * custom properties (--match, --ok, ...) inherit in from the window.
 */
:host { display: block; }

.dfe-content { position: relative; }

[data-formula-editor-match] { outline: 2px solid var(--match); outline-offset: 2px; }
[data-formula-editor-writes] { outline: 2px dashed var(--ok); outline-offset: 2px; }
[data-formula-editor-match][data-formula-editor-dim] { outline-color: color-mix(in srgb, var(--match) 25%, transparent); }

.dfe-labels { position: absolute; inset: 0; pointer-events: none; }

.dfe-label {
    position: absolute;
    transform: translateY(calc(-100% - 4px));
    font: 10.5px/1.4 var(--mono);
    background: var(--match);
    color: #fff;
    padding: 0 4px;
    white-space: nowrap;
}

.dfe-label[data-formula-editor-dim] { opacity: .3; }

/* Without the page's styles, fields still read as fields. */
:host(.plain) input, :host(.plain) textarea, :host(.plain) select {
    font: inherit;
    padding: 2px 5px;
    border: 1px solid var(--line);
    background: var(--panel);
    color: var(--ink);
}
`,Y=`data-formula-editor-match`,X=`data-formula-editor-writes`,Z=`data-formula-editor-dim`,Qe=class{constructor(){this.element=y(`div`,{class:`preview-body`}),this.revision=-1,this.nodes=new Map,this.ids=new WeakMap,this.rendered=[],this.pageCss=``,this.pageStyles=!0,this.dimmedExcept=null,this.labelFrame=null,this.resizes=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>this.queueLabels()),window.addEventListener(`resize`,()=>this.queueLabels())}clear(){this.revision=-1,this.nodes.clear(),this.ids=new WeakMap,this.rendered=[],this.resizes?.disconnect(),this.element.replaceChildren()}render(e){this.clear(),this.revision=e.revision,this.element.replaceChildren(...e.roots.map(e=>this.renderRoot(e))),e.roots.length===0&&this.element.append(y(`div`,{class:`preview-foot`},`Nothing is selected.`)),this.queueLabels()}patch(e){if(e.revision===this.revision){for(let t of e.patches)this.applyPatch(t);this.queueLabels()}}setPageCss(e){this.pageCss=e;for(let e of this.rendered)this.styleRoot(e);this.queueLabels()}usePageStyles(e){this.pageStyles=e;for(let e of this.rendered)this.styleRoot(e);this.queueLabels()}focusAlias(e){this.dimmedExcept=e;for(let e of this.rendered)this.dim(e)}renderRoot(e){let t=y(`div`,{class:`mirror`,attrs:{inert:``}}),n=t.attachShadow({mode:`open`}),r=y(`style`),i=y(`div`,{class:`dfe-content`}),a=y(`div`,{class:`dfe-labels`});n.append(r,y(`style`,{textContent:Ze}),i);let o=this.build(e.tree);o!=null&&i.append(o),i.append(a);let s=[];for(let t of e.matches){let e=this.nodes.get(t.id);if(!(e instanceof Element))continue;let n=e.getAttribute(Y);e.setAttribute(Y,n==null?t.alias:`${n} ${t.alias}`),s.push({alias:t.alias,element:e})}if(e.hostId!=null){let t=this.nodes.get(e.hostId);t instanceof Element&&t.setAttribute(X,``)}let c={shadow:n,pageStyle:r,content:i,labels:a,matches:s};return this.rendered.push(c),this.resizes?.observe(i),this.styleRoot(c),this.dim(c),y(`div`,{class:`mirror-root`},y(`header`,{},y(`span`,{class:`root`},e.label),y(`span`,{class:`role`},et(e))),t)}styleRoot(e){e.pageStyle.textContent=this.pageStyles?this.pageCss:``,e.shadow.host.classList.toggle(`plain`,!this.pageStyles||this.pageCss===``)}dim(e){for(let{alias:t,element:n}of e.matches)n.toggleAttribute(Z,this.dimmedExcept!=null&&t!==this.dimmedExcept);for(let t of Array.from(e.labels.children)){let e=(t.textContent??``).split(`, `);t.toggleAttribute(Z,this.dimmedExcept!=null&&!e.includes(this.dimmedExcept))}}build(e){if(`text`in e){let t=document.createTextNode(e.text);return this.nodes.set(e.id,t),this.ids.set(t,e.id),t}let t;try{t=document.createElementNS(e.ns??`http://www.w3.org/1999/xhtml`,e.tag)}catch{return null}if(qe(t.localName))return null;for(let[n,r]of e.attrs)Q(t,n,r);for(let n of e.children){let e=this.build(n);e!=null&&t.append(e)}return this.nodes.set(e.id,t),this.ids.set(t,e.id),t}applyPatch(e){let t=this.nodes.get(e.id);if(t!=null&&(e.text!=null&&t instanceof CharacterData&&(t.data=e.text),t instanceof Element)){for(let[n,r]of e.attrs??[])r==null?t.removeAttribute(n):Q(t,n,r);e.children!=null&&(this.forget(t),t.replaceChildren(...e.children.flatMap(e=>this.build(e)??[]))),e.state!=null&&!He(t)&&(Ue(t,e.state.property,e.state.live),We(t,e.state))}}forget(e){let t=document.createTreeWalker(e);for(let e=t.nextNode();e!=null;e=t.nextNode()){let t=this.ids.get(e);t!=null&&this.nodes.get(t)===e&&this.nodes.delete(t)}}queueLabels(){this.labelFrame??=requestAnimationFrame(()=>{this.labelFrame=null;for(let e of this.rendered)$e(e);for(let e of this.rendered)this.dim(e)})}};function Q(e,t,n){if(!(Xe(t,n)||t.startsWith(`data-formula-editor-`)))try{e.setAttribute(t,n)}catch{}}function $e(e){let t=e.content.getBoundingClientRect(),n=new Map;for(let{alias:t,element:r}of e.matches)r.isConnected&&n.set(r,[...n.get(r)??[],t]);e.labels.replaceChildren(...[...n].map(([e,n])=>{let r=e.getBoundingClientRect();return y(`span`,{class:`dfe-label`,textContent:n.join(`, `),style:{left:`${r.left-t.left}px`,top:`${r.top-t.top}px`}})}))}function et(e){let t=e.matches.length,n=[...new Set(e.matches.map(e=>e.alias))].join(`, `),r=`${t} match${t===1?``:`es`}`,i=e.hostId==null?``:` · the formula writes here`;switch(e.role){case`scope`:return`pulled in as the scope of ${n} · ${r}${i}`;case`matched`:return`matched by ${n} · ${r}${i}`;case`host`:return`the formula lives here and writes here`}}var tt={connecting:`connecting to the page…`,connected:`connected to the page`,lost:`the page is not answering`,gone:`the page is gone: the text here is kept, but to apply it, click ƒ in the page again`,incompatible:`the page runs another version of the editor: reload the page`},nt=150,rt=600,it=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%3E%3Crect%20width%3D%2216%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%232d5cd4%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2212.5%22%20font-family%3D%22serif%22%20font-style%3D%22italic%22%20font-weight%3D%22700%22%20font-size%3D%2213%22%20fill%3D%22%23fff%22%20text-anchor%3D%22middle%22%3E%C6%92%3C%2Ftext%3E%3C%2Fsvg%3E`,at=class{constructor(e){this.post=e,this.states=new Map,this.cards=new Map,this.draftTimers=new Map,this.applyWhenChecked=new Map,this.stack=y(`div`,{class:`cards`}),this.connection=y(`span`,{class:`status`}),this.applyAllButton=y(`button`,{on:{click:()=>this.applyAll()}}),this.previewLabel=y(`span`,{class:`preview-for`}),this.announcer=y(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.announceTimer=null,this.announced=``,this.highlightToggle=y(`input`,{type:`checkbox`,checked:!0,on:{change:()=>this.post({kind:`highlight`,enabled:this.highlightToggle.checked})}}),this.pageStylesToggle=y(`input`,{type:`checkbox`,checked:!0,on:{change:()=>this.preview.usePageStyles(this.pageStylesToggle.checked)}}),this.preview=new Qe,this.focusedId=null,this.connectionState=`connecting`,this.nextRequestId=1,document.head.append(y(`style`,{textContent:xe}),y(`link`,{rel:`icon`,href:it})),document.body.append(this.buildTitleBar(),this.buildPanes(),this.announcer),document.addEventListener(`keydown`,e=>this.onKeydown(e)),this.setConnection(`connecting`)}welcome({highlight:e,builtins:t}){t!=null&&Ae(t),this.highlightToggle.checked=e,this.setConnection(`connected`)}setSession(e){if(this.states.get(e.formulaId)==null){let t=new Re(e.formulaId,{onEdit:(e,t)=>this.edit(e,t),onApply:e=>this.apply(e),onApplyWhenChecked:e=>{let t=this.states.get(e);t!=null&&(this.applyWhenChecked.set(e,t.draftSeq),t.sentSeq!==t.draftSeq&&this.flushDraft(e))},onCheck:e=>this.flushDraft(e),onApplyAll:()=>this.applyAll(),onFocus:e=>this.focus(e),onShowAlias:(e,t)=>{e===this.focusedId&&(this.preview.focusAlias(t),this.post({kind:`highlight-alias`,formulaId:e,alias:t}))},onScrollTo:(e,t)=>this.post({kind:`scroll-to`,formulaId:e,alias:t}),onClose:e=>this.close(e),onResolve:(e,t)=>this.change(e,e=>be(e,t)),onSetOffset:(e,t)=>this.post({kind:`set-offset`,formulaId:e,offset:t,requestId:this.nextRequestId++}),onResetToDefinition:e=>this.post({kind:`reset-to-definition`,formulaId:e,requestId:this.nextRequestId++})});this.cards.set(e.formulaId,t),this.stack.append(t.element),t.setText({selector:e.selector,expression:e.expression}),this.states.set(e.formulaId,{...he(e),connection:this.connectionState}),this.render(e.formulaId),this.updateTitle()}else this.change(e.formulaId,t=>j(t,e))}reveal(e){let t=this.cards.get(e);t!=null&&(this.focus(e),t.reveal())}setAnalysis(e){this.states.has(e.formulaId)&&(this.change(e.formulaId,t=>P(t,e)),this.applyWhenChecked.get(e.formulaId)===e.draftSeq&&(this.applyWhenChecked.delete(e.formulaId),this.apply(e.formulaId)))}committed(e){this.states.has(e.formulaId)&&this.change(e.formulaId,t=>ye(t,e.requestId,e.ok,e.error))}setMirror(e){e.formulaId===this.focusedId&&this.preview.render(e)}patchMirror(e){e.formulaId===this.focusedId&&this.preview.patch(e)}setPageStyles(e){this.preview.setPageCss(e)}setConnection(e){if(this.connectionState!==`incompatible`){this.connectionState=e,this.connection.replaceChildren(y(`span`,{class:e===`connected`?`dot`:`dot gone`}),tt[e]);for(let t of this.states.keys())this.change(t,t=>({...t,connection:e}));this.updateApplyAll()}}get connectionStatus(){return this.connectionState}get dirtyIds(){return[...this.states.values()].filter(e=>S(e)&&e.conflict==null).map(e=>e.formulaId)}apply(e){let t=this.states.get(e);t!=null&&A(t)&&this.commit(e)}commitAllDirty(){for(let e of this.dirtyIds)this.flushDraft(e),this.commit(e)}commit(e){let t=this.nextRequestId++,n=this.states.get(e);n!=null&&(this.post({kind:`commit`,formulaId:e,requestId:t,...n.text}),this.change(e,e=>F(e,t)))}applyAll(){for(let e of[...this.states.keys()])this.apply(e)}edit(e,t){this.applyWhenChecked.delete(e),this.change(e,e=>M(e,t));let n=this.draftTimers.get(e);n!=null&&clearTimeout(n);let r=this.states.get(e);r==null||w(r)||this.draftTimers.set(e,setTimeout(()=>this.flushDraft(e),nt))}flushDraft(e){let t=this.draftTimers.get(e);t!=null&&clearTimeout(t),this.draftTimers.delete(e);let n=this.states.get(e);n!=null&&(this.post({kind:`draft`,formulaId:e,draftSeq:n.draftSeq,...n.text,base:n.baseline}),this.change(e,N))}change(e,t){let n=this.states.get(e);if(n==null)return;let r=t(n);if(r===n)return;this.states.set(e,r);let i=this.cards.get(e),a=i!=null&&!m(r.text,i.text);a&&i.setText(r.text),(a||!m(r.baseline,n.baseline))&&this.flushDraft(e),this.render(e)}render(e){let t=this.states.get(e);t!=null&&this.cards.get(e)?.render(t),this.updateApplyAll(),this.updateTitle(),e===this.focusedId&&t!=null&&this.announce(t)}announce(e){let t=e.analysis;if(t==null||t.draftSeq!==e.draftSeq)return;let n=t.selectorError??t.expressionError,r=n==null?t.result==null?`does not evaluate: ${t.resultError}`:`result ${t.result}`:`error: ${n.message}`;this.announceTimer!=null&&clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{r!==this.announced&&(this.announced=r,this.announcer.textContent=`${e.label}: ${r}`)},rt)}onKeydown(e){if(!e.altKey||e.key!==`ArrowUp`&&e.key!==`ArrowDown`)return;let t=[...this.states.keys()];if(t.length===0)return;let n=t[((this.focusedId==null?-1:t.indexOf(this.focusedId))+(e.key===`ArrowDown`?1:t.length-1))%t.length];e.preventDefault(),this.reveal(n)}focus(e){if(this.focusedId!==e){this.focusedId=e;for(let t of this.states.keys())this.change(t,n=>n.focused===(t===e)?n:{...n,focused:t===e});this.previewLabel.textContent=this.states.get(e)?.label??``,this.preview.clear(),this.post({kind:`focus`,formulaId:e})}}close(e){let t=this.cards.get(e),n=this.states.get(e);if(t==null||n==null||S(n)&&!window.confirm(`${n.label} has changes that are not applied. Close it and lose them?`))return;t.element.remove(),this.cards.delete(e),this.states.delete(e);let r=this.draftTimers.get(e);if(r!=null&&clearTimeout(r),this.draftTimers.delete(e),this.post({kind:`close-formula`,formulaId:e}),this.focusedId===e){this.focusedId=null,this.preview.clear();let e=[...this.states.keys()].pop();e==null?this.previewLabel.textContent=``:this.focus(e)}this.updateTitle(),this.updateApplyAll(),this.states.size===0&&window.close()}updateTitle(){let e=[...this.states.values()],t=e.map(e=>e.label),n=e.some(S)?`• `:``;document.title=n+(t.length<=1?`ƒ ${t[0]??``}`.trim():`ƒ ${t[0]} +${t.length-1}`)}updateApplyAll(){let e=[...this.states.values()].filter(A).length;this.applyAllButton.disabled=e===0,this.applyAllButton.textContent=e>1?`Apply all (${e})`:`Apply all`}buildTitleBar(){return y(`div`,{class:`titlebar`},y(`span`,{class:`fx`},`ƒ`),y(`span`,{class:`target`},`data-formula`),y(`span`,{class:`hint`},`click another ƒ in the page to add it here`),y(`div`,{class:`spacer`}),this.connection,this.applyAllButton)}buildPanes(){return y(`div`,{class:`panes`},y(`div`,{class:`left`},this.stack),y(`div`,{class:`preview`},y(`div`,{class:`preview-head`},y(`h2`,{},`Pulled in from the page`,this.previewLabel),y(`label`,{},this.highlightToggle,`Highlight in the original window`),y(`label`,{},this.pageStylesToggle,`Page styles`)),this.preview.element,y(`div`,{class:`preview-foot`},`Live · values follow the page, for the `,b(`focused`),` formula. Editing here does nothing; only Apply changes the page.`)))}},$=2e3,ot=3*$;function st(){let e=document.getElementById(ee);if(e==null)return null;try{let t=JSON.parse(e.textContent??``);return typeof t?.sessionId==`string`?t:null}catch{return null}}function ct(){let e=st();if(e==null){document.body.textContent=`This window is opened from a page that uses data-formula.`;return}let t=new fe(e.sessionId,v),n=new MessageChannel;t.usePort(n.port1);let r=window.origin===`null`?`*`:window.origin,i=window.opener;i!=null&&(r!==`*`||lt(i))&&i.postMessage(ne(e.sessionId),r,[n.port2]);let a=new at(e=>t.post(e)),o=Date.now(),s=!1,c=()=>{a.commitAllDirty(),t.post({kind:`bye`})},l={welcome:e=>a.welcome(e),incompatible:()=>a.setConnection(`incompatible`),session:e=>a.setSession(e),reveal:e=>a.reveal(e.formulaId),analysis:e=>a.setAnalysis(e),mirror:e=>a.setMirror(e),patch:e=>a.patchMirror(e),styles:e=>a.setPageStyles(e.css),committed:e=>a.committed(e),pong:()=>{},"close-request":()=>{c(),s=!0,window.close()},closing:()=>a.setConnection(`gone`)};t.onMessage(e=>{o=Date.now(),a.connectionStatus===`lost`&&a.setConnection(`connected`),d(l,e)});let u=setInterval(()=>{document.visibilityState===`visible`&&(a.connectionStatus===`connected`&&Date.now()-o>ot&&a.setConnection(`lost`),t.post({kind:`ping`}))},$);document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&(o=Date.now())}),window.addEventListener(`pagehide`,()=>{clearInterval(u),s||c(),ut()}),t.post({kind:`hello`,supportedVersions:[4]})}function lt(e){try{return e.document,!0}catch{return!1}}function ut(){let e={width:window.outerWidth,height:window.outerHeight,left:window.screenX,top:window.screenY};try{localStorage.setItem(te,JSON.stringify(e))}catch{}}ct()})();