(function(){"use strict";const d=n=>typeof n=="string",m=n=>typeof n=="number"&&Number.isFinite(n),A=n=>typeof n=="boolean";function g(n){return t=>t===void 0||n(t)}function it(n){return t=>t===null||n(t)}function W(...n){return t=>n.includes(t)}function x(n){return t=>Array.isArray(t)&&t.every(n)}function $(...n){return t=>Array.isArray(t)&&t.length===n.length&&n.every((e,s)=>e(t[s]))}function v(n){return t=>{if(typeof t!="object"||t===null)return!1;const e=t;return Object.entries(n).every(([s,i])=>i(e[s]))}}function ot(n){let t=null;return e=>(t??=n())(e)}function rt(n,t){const e=t.kind;if(typeof e!="string"||!Object.hasOwn(n,e))return null;const s=n[e];return Object.entries(s).every(([i,o])=>o(t[i]))?t:null}function lt(n,t){n[t.kind](t)}const C="data-formula-editor",I=2;function at(n){return`${C}:${n}`}const ct="data-formula-editor-config",dt="data-formula-editor:window";function T(n,t){return n.selector===t.selector&&n.expression===t.expression}function ht(n){return{protocol:C,version:I,sessionId:n,kind:"port"}}function ut(n,t){if(typeof n!="object"||n===null)return!1;const e=n;return e.protocol===C&&m(e.version)&&e.sessionId===t}function pt(n,t){return!ut(n,t)||!m(n.seq)?!1:n.version===I||n.kind==="hello"||n.kind==="incompatible"}const ft=$(m,m),L=v({message:d,span:g(ft)}),gt=v({alias:d,selectorText:d,singular:A,count:m,warning:g(d)}),mt=v({start:m,end:m,cls:d}),bt=$(d,d),_=ot(()=>v({id:m,tag:d,ns:g(d),attrs:x(bt),children:x(j)})),xt=v({id:m,text:d}),j=n=>typeof n=="object"&&n!==null&&"text"in n?xt(n):_(n),vt=v({rootId:d,label:d,role:W("matched","scope","host"),tree:_,matches:x(v({alias:d,id:m})),hostId:g(m)}),yt=v({id:m,attrs:g(x($(d,it(d)))),text:g(d),value:g(d),children:g(x(j))}),wt={welcome:{version:m,highlight:A},incompatible:{hostVersion:m},session:{formulaId:d,label:d,property:d,sink:v({kind:W("property","attribute","denied"),name:d}),selector:d,expression:d,gone:g(A)},reveal:{formulaId:d},analysis:{formulaId:d,draftSeq:m,selectorError:g(L),expressionError:g(L),selectorWarnings:g(x(L)),expressionWarnings:g(x(L)),bindings:x(gt),tokens:g(x(mt)),result:g(d),resultDetail:g(d),resultError:g(d),page:g(d),offset:m,computed:g(d)},mirror:{formulaId:d,revision:m,roots:x(vt)},patch:{formulaId:d,revision:m,patches:x(yt)},styles:{css:d},committed:{formulaId:d,requestId:m,ok:A,error:g(d)},pong:{},"close-request":{},closing:{}};function kt(n,t){return pt(n,t)?rt(wt,n):null}class St{constructor(t,e){this.sessionId=t,this.accept=e,this.port=null,this.outgoingSeq=0,this.seenThrough=-1,this.seenAhead=new Set,this.listener=null,this.broadcast=Et(at(t)),this.broadcast&&(this.broadcast.onmessage=s=>this.receive(s.data))}onMessage(t){this.listener=t}get hasPort(){return this.port!=null}usePort(t){this.port?.close(),this.port=t,t.onmessage=e=>this.receive(e.data),t.start()}post(t){const e={...t,protocol:C,version:I,sessionId:this.sessionId,seq:this.outgoingSeq++};try{this.broadcast?.postMessage(e)}catch{}try{this.port?.postMessage(e)}catch{}}close(){this.listener=null,this.broadcast&&(this.broadcast.onmessage=null,this.broadcast.close(),this.broadcast=null),this.port&&(this.port.onmessage=null,this.port.close(),this.port=null)}receive(t){const e=this.accept(t,this.sessionId);if(e==null)return;const s=e.seq;if(!(s<=this.seenThrough||this.seenAhead.has(s))){for(this.seenAhead.add(s);this.seenAhead.delete(this.seenThrough+1);)this.seenThrough++;this.listener?.(e)}}}function Et(n){if(typeof BroadcastChannel>"u")return null;try{return new BroadcastChannel(n)}catch{return null}}function r(n,t={},...e){const s=document.createElement(n),{class:i,style:o,attrs:l,on:a,...c}=t;if(i!=null&&(s.className=i),o!=null&&Object.assign(s.style,o),l!=null)for(const[h,f]of Object.entries(l))s.setAttribute(h,f);if(a!=null)for(const[h,f]of Object.entries(a))f!=null&&s.addEventListener(h,f);return Object.assign(s,c),s.append(...Tt(e)),s}function Tt(n){return n.filter(t=>t!=null&&t!==!1)}function N(n){return r("b",{},n)}function F(n){return{selector:n.selector,expression:n.expression}}function At(n){const t=F(n);return{formulaId:n.formulaId,label:n.label,sink:n.sink,gone:n.gone===!0,text:t,baseline:t,conflict:null,draftSeq:0,analysis:null,lastResult:null,lastAliases:[],pending:null,commitError:null,focused:!1,connection:"connected"}}function S(n){return!T(n.text,n.baseline)}function R(n){return n.analysis!=null&&n.analysis.draftSeq===n.draftSeq}function Ct(n){return R(n)?n.analysis.selectorError==null&&n.analysis.expressionError==null:null}function z(n){if(n.connection==="lost")return"The page is not answering";if(n.connection!=="connected")return"The page is gone";if(n.gone)return"The element is no longer in the page";if(n.sink.kind==="denied")return`The write policy does not permit '${n.sink.name}'`;if(n.pending!=null)return"Writing…";if(n.conflict!=null)return"The page changed: keep your edits or take the page's first";if(!S(n))return"Nothing has changed";const t=Ct(n);return t==null?"Checking…":t?null:"The draft does not parse"}function H(n){return z(n)==null}function It(n,t){const e=F(t),s={...n,label:t.label,sink:t.sink,gone:t.gone===!0};return!S(n)||T(e,n.text)?T(e,n.text)?{...s,baseline:e,conflict:null}:O({...s,baseline:e,conflict:null},e):T(e,n.baseline)?s:{...s,conflict:e}}function O(n,t){return{...n,text:t,draftSeq:n.draftSeq+1,commitError:null}}function Lt(n,t){return t.draftSeq<(n.analysis?.draftSeq??-1)?n:{...n,analysis:t,lastResult:t.result??n.lastResult,lastAliases:t.selectorError==null?t.bindings.map(e=>e.alias):n.lastAliases}}function Rt(n,t){return{...n,pending:{requestId:t,text:n.text},commitError:null}}function Mt(n,t,e,s){return n.pending?.requestId!==t?n:e?{...n,baseline:n.pending.text,pending:null,commitError:null}:{...n,pending:null,commitError:s??"The page did not take the change"}}function $t(n,t){return n.conflict==null?n:t==="page"?O({...n,baseline:n.conflict,conflict:null},n.conflict):{...n,baseline:n.conflict,conflict:null}}const Nt=`/*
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
`,zt={"(":")","[":"]","{":"}","'":"'",'"':'"'},U=new Set([")","]","}"]);class V{constructor(t,e,s){this.tokenize=t,this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.bracketMarks=[],this.backdrop=r("pre",{attrs:{"aria-hidden":"true"}}),this.input=r("textarea",{spellcheck:!1,rows:1,autocapitalize:"off",attrs:{autocomplete:"off"}}),this.element=r("div",{class:"field"},this.backdrop,this.input),this.input.addEventListener("input",()=>{this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.markBrackets(),this.render(),e(this.input.value)}),this.input.addEventListener("scroll",()=>{this.backdrop.scrollTop=this.input.scrollTop,this.backdrop.scrollLeft=this.input.scrollLeft});for(const i of["keyup","click","focus"])this.input.addEventListener(i,()=>this.markBrackets(!0));this.input.addEventListener("blur",()=>{this.bracketMarks=[],this.render()}),this.input.addEventListener("keydown",i=>this.onKeydown(i,s))}get value(){return this.input.value}set value(t){this.input.value!==t&&(this.input.value=t,this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.render())}retokenizeWith(t){this.tokenize=t,this.render()}setAnalysis(t,e,s=[]){this.hostTokens=t,this.errorSpan=e,this.warningSpans=s,this.render()}setInvalid(t){this.element.classList.toggle("invalid",t),this.input.setAttribute("aria-invalid",String(t))}focus(){this.input.focus()}select(t){this.input.focus(),this.input.setSelectionRange(t[0],Math.max(t[0],t[1]))}replace(t,e,s){this.input.focus(),this.input.setSelectionRange(t,e),K(this.input,s)}onKeydown(t,e){if(t.isComposing)return;if(t.key==="Enter"&&(t.ctrlKey||t.metaKey)){t.preventDefault(),e.onApplyAll();return}if(t.key==="Enter"&&!t.shiftKey&&!t.altKey){e.onEnter()&&t.preventDefault();return}if(t.key==="Escape"){t.preventDefault(),e.onRevert();return}if(t.ctrlKey||t.metaKey||t.altKey)return;const{selectionStart:s,selectionEnd:i,value:o}=this.input,l=o[i]??"";if((U.has(t.key)||t.key==="'"||t.key==='"')&&s===i&&l===t.key){t.preventDefault(),this.input.setSelectionRange(i+1,i+1),this.markBrackets(!0);return}const a=zt[t.key];if(a!=null&&s===i&&(l===""||/[\s)\]},]/.test(l))){const c=o[s-1]??"";if((t.key==="'"||t.key==='"')&&/[\p{L}\p{N}_]/u.test(c))return;t.preventDefault(),K(this.input,t.key+a),this.input.setSelectionRange(s+1,s+1)}}markBrackets(t=!1){const e=[],{selectionStart:s,selectionEnd:i,value:o}=this.input;if(s===i&&document.activeElement===this.input){const a=this.tokenize(o);for(const c of[s-1,s]){const h=Ot(a,c);if(h!=null){e.push({span:[c,c+1],cls:"t-bracket"},{span:[h,h+1],cls:"t-bracket"});break}}}const l=e.length!==this.bracketMarks.length||e.some((a,c)=>a.span[0]!==this.bracketMarks[c].span[0]);this.bracketMarks=e,t&&l&&this.render()}render(){const t=this.input.value;let e=this.hostTokens==null?this.tokenize(t):qt(t,this.hostTokens);for(const s of this.bracketMarks)e=B(e,s.span,s.cls);for(const s of this.warningSpans)e=B(e,s,"t-warning");this.errorSpan!=null&&(e=Bt(e,this.errorSpan)),this.backdrop.replaceChildren(...e.map(s=>r("span",{class:s.cls||void 0},s.text)),`
`)}}function K(n,t){typeof document.execCommand=="function"&&document.execCommand("insertText",!1,t)||(n.setRangeText(t,n.selectionStart,n.selectionEnd,"end"),n.dispatchEvent(new Event("input",{bubbles:!0})))}const q=new Set(["(","[","{"]);function Ot(n,t){const e=[];let s=0;for(const a of n)a.cls==="t-punct"&&(q.has(a.text)||U.has(a.text))&&e.push({char:a.text,at:s}),s+=a.text.length;const i=e.findIndex(a=>a.at===t);if(i<0)return null;const o=q.has(e[i].char);let l=0;for(let a=i;a>=0&&a<e.length;a+=o?1:-1)if(l+=q.has(e[a].char)===o?1:-1,l===0)return e[a].at;return null}function qt(n,t){const e=[];let s=0;for(const i of[...t].sort((o,l)=>o.start-l.start)){const o=Math.max(i.start,s),l=Math.min(i.end,n.length);l<=o||(o>s&&e.push({text:n.slice(s,o),cls:""}),e.push({text:n.slice(o,l),cls:i.cls}),s=l)}return s<n.length&&e.push({text:n.slice(s),cls:""}),e}function B(n,[t,e],s){const i=[];let o=0;for(const l of n){const a=o,c=o+l.text.length;if(o=c,c<=t||a>=e){i.push(l);continue}const h=[a,Math.max(a,t),Math.min(c,e),c];for(let f=0;f<3;f++){const u=l.text.slice(h[f]-a,h[f+1]-a);u!==""&&i.push({text:u,cls:f===1?`${l.cls} ${s}`.trim():l.cls})}}return i}function Bt(n,[t,e]){const s=n.reduce((i,o)=>i+o.text.length,0);return t>=s?[...n,{text:" ",cls:"t-error"}]:B(n,[t,e>t?e:t+1],"t-error")}function D(n,t){const e=n[t];let s=t+1;for(;s<n.length&&n[s]!==e;)s+=n[s]==="\\"?2:1;return Math.min(s+1,n.length)}function G(n,t,e){let s=t;for(;s<n.length&&e.test(n[s]);)s++;return s}const Dt=new Set(["let","in","if","then","else","not","True","False","Nothing"]),X=new Set(["all","any","sum","average","mean","count","min","minimum","max","maximum","floor","ceil","ceiling","abs","round","length","head","at","elem"]),Pt=[...X];function Wt(n){return X.has(n.toLowerCase())}const Y=/[\p{L}_][\p{L}\p{N}_']*/uy,J=/[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?/y;function P(n,t=[]){const e=new Set(t),s=[],i=[];let o=0,l=0,a=!1,c=null,h=null;const f=p=>e.has(p)||s.some(w=>w.names.has(p)),u=p=>a?"t-id":c!=null?(c.names.add(p),"t-binding"):f(p)?"t-binding":Wt(p)?"t-builtin":"t-unknown",b=(p,w)=>{i.push({text:p,cls:w}),p.trim()!==""&&(a=p===".")},st=p=>{for(;s.length>0&&s[s.length-1].depth>=p;)s.pop()};for(;o<n.length;){const p=n[o];if(/\s/.test(p)){const y=o;o=G(n,o,/\s/),i.push({text:n.slice(y,o),cls:""});continue}if(p==="{"&&n[o+1]==="-"){const y=n.indexOf("-}",o+2),E=y===-1?n.length:y+2;i.push({text:n.slice(o,E),cls:"t-comment"}),o=E;continue}if(p==="'"||p==='"'){const y=o;o=D(n,o),b(n.slice(y,o),"t-str");continue}if(p==="@"&&(n[o+1]==="'"||n[o+1]==='"')){const y=o;o=D(n,o+1);const E=n.slice(y,o),be=E.length>2&&E.endsWith(n[y+1]);b(E,u(E.slice(2,be?-1:void 0)));continue}J.lastIndex=o;const w=J.exec(n);if(w!=null&&w.index===o){o+=w[0].length,b(w[0],"t-num");continue}Y.lastIndex=o;const k=Y.exec(n);if(k!=null&&k.index===o){if(o+=k[0].length,Dt.has(k[0])){b(k[0],"t-kw"),k[0]==="let"&&(h={depth:l,names:new Set},c=h);continue}b(k[0],u(k[0]));continue}if(p==="\\"){c={depth:l,names:new Set},b(p,"t-kw"),o++;continue}if(p==="-"&&n[o+1]===">"){c!=null&&c!==h&&(s.push(c),c=null),b("->","t-punct"),o+=2;continue}if(p==="="&&c!=null&&c===h&&n[o+1]!=="="){s.push(h),c=null,h=null,b(p,"t-punct"),o++;continue}(p==="("||p==="[")&&l++,(p===")"||p==="]")&&(st(l),l=Math.max(0,l-1)),p===","&&st(l),b(p,"t-punct"),o++}return i}const _t=2;function jt(n,t){const e=new Map;let s=0;for(const l of P(n,t))l.cls==="t-unknown"&&e.set(l.text,[...e.get(l.text)??[],s]),s+=l.text.length;const i=[...t,...Pt],o=[];for(const[l,a]of e){const c=Ft(l,i);c!=null&&o.push({name:l,replacement:c,at:a})}return o}function Ft(n,t){let e=null,s=_t+1;for(const i of t){const o=Ht(n,i);o<s&&(e=i,s=o)}return e}function Ht(n,t){let e=Array.from({length:t.length+1},(s,i)=>i);for(let s=1;s<=n.length;s++){const i=[s];for(let o=1;o<=t.length;o++)i[o]=Math.min(e[o]+1,i[o-1]+1,e[o-1]+(n[s-1]===t[o-1]?0:1));e=i}return e[t.length]}const M=/(?:[\p{L}\p{N}_\\]|-(?!>))+/uy;function Ut(n){const t=[];let e=0,s=!1,i=!1;const o=(l,a)=>{t.push({text:n.slice(e,e+a),cls:l}),e+=a};for(;e<n.length;){const l=n[e];if(/\s/.test(l)){i=!1,o("",G(n,e,/\s/)-e);continue}if(l==="-"&&n[e+1]===">"){s=!0,i=!1,o("t-punct",2);continue}if(l===","){s=!1,i=!1,o("t-punct",1);continue}if(l==="!"){o("t-bang",1);continue}if(l==="@"){i=!0,o("t-alias",1);continue}if(l==="'"||l==='"'){o("t-str",D(n,e)-e);continue}if(l==="#"||l==="."||l===":"||l==="["||l==="]"||l==="("||l===")"||l==="="||l===">"||l==="+"||l==="~"){if(o(l==="#"?"t-sel-id":"t-punct",1),l==="#"){M.lastIndex=e;const h=M.exec(n);h!=null&&h.index===e&&o("t-sel-id",h[0].length)}continue}M.lastIndex=e;const a=M.exec(n);if(a!=null&&a.index===e){const c=a[0];let h="t-id";i||s?h="t-alias":(c==="closest"&&n[e+c.length]==="("||t.length>0&&t[t.length-1].text===":")&&(h="t-sel-fn"),o(h,c.length),i||(s=!1);continue}o("t-punct",1)}return t}class Vt{constructor(t,e){this.formulaId=t,this.events=e,this.title=r("span",{class:"card-target"}),this.summary=r("span",{class:"summary"}),this.flag=r("span",{class:"flag"}),this.sink=r("span",{class:"sink"}),this.applyButton=r("button",{class:"primary",textContent:"Apply",on:{click:()=>this.events.onApply(this.formulaId)}}),this.closeButton=r("button",{class:"close",textContent:"✕",on:{click:()=>this.events.onClose(this.formulaId)}}),this.conflictStrip=r("div",{class:"strip conflict"}),this.bindingStrip=r("div",{class:"strip"}),this.selectorError=r("div",{class:"strip error"}),this.selectorWarnings=r("div",{class:"strip warning"}),this.expressionHint=r("div",{class:"strip"}),this.suggestions=r("div",{class:"strip suggestions"}),this.expressionError=r("div",{class:"strip error"}),this.expressionWarnings=r("div",{class:"strip warning"}),this.commitError=r("div",{class:"strip error"}),this.resultValue=r("span",{class:"value"}),this.resultNote=r("span",{class:"note"}),this.offsetLine=r("div",{class:"strip offset"}),this.state=null,this.drawn=void 0;const s=()=>this.events.onEdit(this.formulaId,this.text),i=o=>({onEnter:()=>this.state==null||z(this.state)!=null?!1:(this.events.onApply(this.formulaId),!0),onApplyAll:()=>this.events.onApplyAll(),onRevert:()=>this.revert(o)});this.fields={selector:new V(Ut,s,i("selector")),expression:new V(o=>P(o),s,i("expression"))},this.element=r("section",{class:"card",on:{focusin:()=>this.events.onFocus(this.formulaId),pointerdown:()=>this.events.onFocus(this.formulaId)}},this.buildHeader(),this.conflictStrip,this.buildPane("selector","Selector","data-formula-selector-*",[this.bindingStrip,this.selectorError,this.selectorWarnings]),this.buildPane("expression","Expression","data-formula-expression-*",[this.expressionHint,this.suggestions,this.expressionError,this.expressionWarnings,r("div",{class:"result"},r("span",{class:"label"},"Result"),this.resultValue,this.resultNote),this.offsetLine,this.commitError]))}get text(){return{selector:this.fields.selector.value,expression:this.fields.expression.value}}setText(t){this.fields.selector.value=t.selector,this.fields.expression.value=t.expression}reveal(){this.element.scrollIntoView?.({block:"nearest"}),this.fields.selector.focus()}render(t){this.state=t,this.title.textContent=t.label,this.closeButton.title="Close this formula",this.closeButton.setAttribute("aria-label",`Close formula ${t.label}`),this.element.classList.toggle("focused",t.focused),this.element.classList.toggle("dirty",S(t));const e=t.sink.kind==="denied";this.sink.classList.toggle("denied",e),this.sink.replaceChildren(e?"cannot write ":"writes ",N(t.sink.name),e?" · not permitted":` · ${t.sink.kind}`);const s=z(t);this.applyButton.disabled=s!=null,this.applyButton.title=s??`Write these two attributes back to ${t.label}`,this.applyButton.textContent=t.pending!=null?"Writing…":"Apply",this.conflictStrip.replaceChildren(...t.conflict==null?[]:[r("span",{},"The page changed this formula meanwhile."),r("button",{textContent:"Use the page's",on:{click:()=>this.events.onResolve(this.formulaId,"page")}}),r("button",{textContent:"Keep mine",on:{click:()=>this.events.onResolve(this.formulaId,"mine")}})]),this.commitError.replaceChildren(...t.commitError==null?[]:[r("span",{},"⚠"),r("span",{class:"msg"},t.commitError)]);const i=t.conflict!=null?["page changed","The page changed this formula meanwhile"]:t.commitError!=null?["not applied",t.commitError]:null;this.flag.textContent=i==null?"":`⚠ ${i[0]}`,this.flag.title=i?.[1]??"",this.element.classList.toggle("checking",!R(t)),(t.analysis!==this.drawn||!R(t))&&this.renderAnalysis(t)}renderAnalysis(t){const e=t.analysis;this.drawn=e;const s=R(t),i=e?.bindings??[];this.bindingStrip.replaceChildren(...i.map(c=>this.chip(c))),this.showError("selector",this.selectorError,e?.selectorError),this.showError("expression",this.expressionError,e?.expressionError),this.selectorWarnings.replaceChildren(...(e?.selectorWarnings??[]).flatMap(c=>this.problemLine("selector",c))),this.expressionWarnings.replaceChildren(...(e?.expressionWarnings??[]).flatMap(c=>this.problemLine("expression",c)));const o=e?.selectorError!=null&&i.length===0&&t.lastAliases.length>0,l=o?t.lastAliases:i.map(c=>c.alias);this.fields.expression.retokenizeWith(c=>P(c,l)),s&&(this.fields.selector.setAnalysis(null,e?.selectorError?.span??null,Q(e?.selectorWarnings)),this.fields.expression.setAnalysis(e?.tokens??null,e?.expressionError?.span??null,Q(e?.expressionWarnings))),this.expressionHint.replaceChildren(l.length===0?"the selector binds nothing yet":`binds ${l.join(", ")}${o?" (as the selector last parsed)":""}`),this.renderSuggestions(l),e?.result!=null?(this.resultValue.className="value",this.resultValue.textContent=e.result,this.resultValue.title=e.resultDetail??"",this.resultNote.textContent=s?e.page!=null&&S(t)?`the page shows ${e.page}; Apply would change it`:"evaluated in the page, nothing written":"checking…"):(this.resultValue.className="value bad",this.resultValue.textContent=e?.resultError??"—",this.resultValue.title="",this.resultNote.textContent=t.lastResult==null?"":`last value that evaluated: ${t.lastResult}`),this.summary.textContent=e?.result??e?.resultError??"";const a=e?.offset??0;this.offsetLine.replaceChildren(...a===0?[]:[r("span",{},`computed ${e?.computed??"—"}, adjusted ${a>0?"+":""}${a} by an edit in the page`),r("button",{textContent:"Reset",title:"Remove the adjustment, so the page shows what the formula computes",disabled:t.connection!=="connected",on:{click:()=>this.events.onResetOffset(this.formulaId)}})])}chip(t){const e=t.count===0;return r("button",{class:e?"chip zero":"chip",title:(e?`${t.selectorText} matches nothing, so '${t.alias}' evaluates as null`:`${t.selectorText}${t.singular?" · singular":""} · click to show it in the page`)+(t.warning==null?"":` · ${t.warning}`),on:{pointerenter:()=>this.events.onShowAlias(this.formulaId,t.alias),pointerleave:()=>this.events.onShowAlias(this.formulaId,null),focus:()=>this.events.onShowAlias(this.formulaId,t.alias),blur:()=>this.events.onShowAlias(this.formulaId,null),click:()=>this.events.onScrollTo(this.formulaId,t.alias)}},N(t.alias)," ",r("span",{class:"count"},`${t.count} element${t.count===1?"":"s"}`))}renderSuggestions(t){const e=this.fields.expression;this.suggestions.replaceChildren(...jt(e.value,t).map(s=>r("span",{},r("code",{},s.name)," is not bound by the selector — did you mean ",r("button",{class:"link",textContent:s.replacement,on:{click:()=>{for(const i of[...s.at].reverse())e.replace(i,i+s.name.length,s.replacement)}}}),"?")))}showError(t,e,s){this.fields[t].setInvalid(s!=null),e.replaceChildren(...s==null?[]:this.problemLine(t,s))}problemLine(t,e){const s=e.span,i=r("span",{class:"msg"},e.message);return[r("span",{attrs:{"aria-hidden":"true"}},"⚠"),s==null?i:r("button",{class:"link",title:"Go to it",on:{click:()=>this.fields[t].select(s)}},i)]}revert(t){const e=this.state?.baseline[t],s=this.fields[t];e==null||s.value===e||s.replace(0,s.value.length,e)}buildHeader(){return r("header",{class:"card-head"},r("span",{class:"fx",attrs:{"aria-hidden":"true"}},"ƒ"),this.title,this.summary,this.flag,this.sink,r("div",{class:"spacer"}),this.applyButton,this.closeButton)}buildPane(t,e,s,i){const o=`${this.formulaId}-${t}-heading`,l=`${this.formulaId}-${t}-error`,a=this.fields[t].input;a.setAttribute("aria-labelledby",o),a.setAttribute("aria-describedby",l);const c=t==="selector"?this.selectorError:this.expressionError;return c.id=l,r("div",{class:"pane"},r("h2",{id:o},e,r("span",{class:"attr"},s)),this.fields[t].element,...i)}}function Q(n){return(n??[]).flatMap(t=>t.span==null?[]:[t.span])}function Kt(n,t){if(n instanceof HTMLInputElement){if(Xt(n))return;if(Gt(n)){n.checked=t==="true",n.toggleAttribute("checked",n.checked);return}n.value=t,n.setAttribute("value",t)}else if(n instanceof HTMLTextAreaElement)n.value=t,n.textContent=t;else if(n instanceof HTMLSelectElement){n.value=t;for(const e of Array.from(n.options))e.toggleAttribute("selected",e.selected)}}function Gt(n){return n.type==="checkbox"||n.type==="radio"}function Xt(n){return n.type==="password"||n.type==="file"}const Yt=new Set(["script","iframe","object","embed","link","style","base","meta","frame","frameset","portal","set","animate","animatemotion","animatetransform","discard"]);function Jt(n){return Yt.has(n.toLowerCase())}const Qt=new Set(["href","xlink:href","action","formaction","src"]),Zt=new Set(["srcdoc","autofocus","autoplay","ping"]);function te(n,t){const e=n.toLowerCase();return e.startsWith("on")||Zt.has(e)?!0:Qt.has(e)&&/^\s*javascript:/i.test(t)}const ee=`/*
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
`,ne="http://www.w3.org/1999/xhtml",Z="data-formula-editor-match",se="data-formula-editor-writes",tt="data-formula-editor-dim";class ie{constructor(){this.element=r("div",{class:"preview-body"}),this.revision=-1,this.nodes=new Map,this.rendered=[],this.pageCss="",this.pageStyles=!0,this.dimmedExcept=null,this.labelFrame=null,this.resizes=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>this.queueLabels()),window.addEventListener("resize",()=>this.queueLabels())}clear(){this.revision=-1,this.nodes.clear(),this.rendered=[],this.resizes?.disconnect(),this.element.replaceChildren()}render(t){this.clear(),this.revision=t.revision,this.element.replaceChildren(...t.roots.map(e=>this.renderRoot(e))),t.roots.length===0&&this.element.append(r("div",{class:"preview-foot"},"Nothing is selected.")),this.queueLabels()}patch(t){if(t.revision===this.revision){for(const e of t.patches)this.applyPatch(e);this.queueLabels()}}setPageCss(t){this.pageCss=t;for(const e of this.rendered)this.styleRoot(e);this.queueLabels()}usePageStyles(t){this.pageStyles=t;for(const e of this.rendered)this.styleRoot(e);this.queueLabels()}focusAlias(t){this.dimmedExcept=t;for(const e of this.rendered)this.dim(e)}renderRoot(t){const e=r("div",{class:"mirror",attrs:{inert:""}}),s=e.attachShadow({mode:"open"}),i=r("style"),o=r("div",{class:"dfe-content"}),l=r("div",{class:"dfe-labels"});s.append(i,r("style",{textContent:ee}),o);const a=this.build(t.tree);a!=null&&o.append(a),o.append(l);const c=[];for(const f of t.matches){const u=this.nodes.get(f.id);if(!(u instanceof Element))continue;const b=u.getAttribute(Z);u.setAttribute(Z,b==null?f.alias:`${b} ${f.alias}`),c.push({alias:f.alias,element:u})}if(t.hostId!=null){const f=this.nodes.get(t.hostId);f instanceof Element&&f.setAttribute(se,"")}const h={shadow:s,pageStyle:i,content:o,labels:l,matches:c};return this.rendered.push(h),this.resizes?.observe(o),this.styleRoot(h),this.dim(h),r("div",{class:"mirror-root"},r("header",{},r("span",{class:"root"},t.label),r("span",{class:"role"},re(t))),e)}styleRoot(t){t.pageStyle.textContent=this.pageStyles?this.pageCss:"",t.shadow.host.classList.toggle("plain",!this.pageStyles||this.pageCss==="")}dim(t){for(const{alias:e,element:s}of t.matches)s.toggleAttribute(tt,this.dimmedExcept!=null&&e!==this.dimmedExcept);for(const e of Array.from(t.labels.children)){const s=(e.textContent??"").split(", ");e.toggleAttribute(tt,this.dimmedExcept!=null&&!s.includes(this.dimmedExcept))}}build(t){if("text"in t){const s=document.createTextNode(t.text);return this.nodes.set(t.id,s),s}if(Jt(t.tag))return null;let e;try{e=document.createElementNS(t.ns??ne,t.tag)}catch{return null}for(const[s,i]of t.attrs)et(e,s,i);for(const s of t.children){const i=this.build(s);i!=null&&e.append(i)}return this.nodes.set(t.id,e),e}applyPatch(t){const e=this.nodes.get(t.id);if(e!=null&&(t.text!=null&&e instanceof CharacterData&&(e.data=t.text),e instanceof Element)){for(const[s,i]of t.attrs??[])i==null?e.removeAttribute(s):et(e,s,i);t.children!=null&&(this.forget(e),e.replaceChildren(...t.children.flatMap(s=>this.build(s)??[]))),t.value!=null&&Kt(e,t.value)}}forget(t){const e=new Set,s=document.createTreeWalker(t);for(let i=s.nextNode();i!=null;i=s.nextNode())e.add(i);for(const[i,o]of this.nodes)e.has(o)&&this.nodes.delete(i)}queueLabels(){this.labelFrame==null&&(this.labelFrame=requestAnimationFrame(()=>{this.labelFrame=null;for(const t of this.rendered)oe(t);for(const t of this.rendered)this.dim(t)}))}}function et(n,t,e){if(!(te(t,e)||t.startsWith("data-formula-editor-")))try{n.setAttribute(t,e)}catch{}}function oe(n){const t=n.content.getBoundingClientRect(),e=new Map;for(const{alias:s,element:i}of n.matches)i.isConnected&&e.set(i,[...e.get(i)??[],s]);n.labels.replaceChildren(...[...e].map(([s,i])=>{const o=s.getBoundingClientRect();return r("span",{class:"dfe-label",textContent:i.join(", "),style:{left:`${o.left-t.left}px`,top:`${o.top-t.top}px`}})}))}function re(n){const t=n.matches.length,e=[...new Set(n.matches.map(o=>o.alias))].join(", "),s=`${t} match${t===1?"":"es"}`,i=n.hostId!=null?" · the formula writes here":"";switch(n.role){case"scope":return`pulled in as the scope of ${e} · ${s}${i}`;case"matched":return`matched by ${e} · ${s}${i}`;case"host":return"the formula lives here and writes here"}}const le={connecting:"connecting to the page…",connected:"connected to the page",lost:"the page is not answering",gone:"the page is gone: the text here is kept, but to apply it, click ƒ in the page again",incompatible:"the page runs another version of the editor: reload the page"},ae=150,ce=600,de=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3" fill="#2d5cd4"/><text x="8" y="12.5" font-family="serif" font-style="italic" font-weight="700" font-size="13" fill="#fff" text-anchor="middle">ƒ</text></svg>')}`;class he{constructor(t){this.post=t,this.states=new Map,this.cards=new Map,this.draftTimers=new Map,this.stack=r("div",{class:"cards"}),this.connection=r("span",{class:"status"}),this.applyAllButton=r("button",{on:{click:()=>this.applyAll()}}),this.previewLabel=r("span",{class:"preview-for"}),this.announcer=r("div",{class:"visually-hidden",attrs:{"aria-live":"polite",role:"status"}}),this.announceTimer=null,this.announced="",this.highlightToggle=r("input",{type:"checkbox",checked:!0,on:{change:()=>this.post({kind:"highlight",enabled:this.highlightToggle.checked})}}),this.pageStylesToggle=r("input",{type:"checkbox",checked:!0,on:{change:()=>this.preview.usePageStyles(this.pageStylesToggle.checked)}}),this.preview=new ie,this.focusedId=null,this.connectionState="connecting",this.nextRequestId=1,document.head.append(r("style",{textContent:Nt}),r("link",{rel:"icon",href:de})),document.body.append(this.buildTitleBar(),this.buildPanes(),this.announcer),document.addEventListener("keydown",e=>this.onKeydown(e)),this.setConnection("connecting")}welcome(t){this.highlightToggle.checked=t,this.setConnection("connected")}setSession(t){if(this.states.get(t.formulaId)==null){const s=new Vt(t.formulaId,{onEdit:(i,o)=>this.edit(i,o),onApply:i=>this.apply(i),onApplyAll:()=>this.applyAll(),onFocus:i=>this.focus(i),onShowAlias:(i,o)=>{i===this.focusedId&&(this.preview.focusAlias(o),this.post({kind:"highlight-alias",formulaId:i,alias:o}))},onScrollTo:(i,o)=>this.post({kind:"scroll-to",formulaId:i,alias:o}),onClose:i=>this.close(i),onResolve:(i,o)=>this.change(i,l=>$t(l,o)),onResetOffset:i=>this.post({kind:"reset-offset",formulaId:i,requestId:this.nextRequestId++})});this.cards.set(t.formulaId,s),this.stack.append(s.element),s.setText({selector:t.selector,expression:t.expression}),this.states.set(t.formulaId,{...At(t),connection:this.connectionState}),this.render(t.formulaId),this.updateTitle()}else this.change(t.formulaId,s=>It(s,t))}reveal(t){const e=this.cards.get(t);e!=null&&(this.focus(t),e.reveal())}setAnalysis(t){this.states.has(t.formulaId)&&this.change(t.formulaId,e=>Lt(e,t))}committed(t){this.states.has(t.formulaId)&&this.change(t.formulaId,e=>Mt(e,t.requestId,t.ok,t.error))}setMirror(t){t.formulaId===this.focusedId&&this.preview.render(t)}patchMirror(t){t.formulaId===this.focusedId&&this.preview.patch(t)}setPageStyles(t){this.preview.setPageCss(t)}setConnection(t){if(this.connectionState!=="incompatible"){this.connectionState=t,this.connection.replaceChildren(r("span",{class:t==="connected"?"dot":"dot gone"}),le[t]);for(const e of this.states.keys())this.change(e,s=>({...s,connection:t}));this.updateApplyAll()}}get connectionStatus(){return this.connectionState}get dirtyIds(){return[...this.states.values()].filter(t=>S(t)&&t.conflict==null).map(t=>t.formulaId)}apply(t){const e=this.states.get(t);e==null||!H(e)||this.commit(t)}commitAllDirty(){for(const t of this.dirtyIds)this.flushDraft(t),this.commit(t)}commit(t){const e=this.nextRequestId++,s=this.states.get(t);s!=null&&(this.post({kind:"commit",formulaId:t,requestId:e,...s.text}),this.change(t,i=>Rt(i,e)))}applyAll(){for(const t of[...this.states.keys()])this.apply(t)}edit(t,e){this.change(t,i=>O(i,e));const s=this.draftTimers.get(t);s!=null&&clearTimeout(s),this.draftTimers.set(t,setTimeout(()=>this.flushDraft(t),ae))}flushDraft(t){const e=this.draftTimers.get(t);e!=null&&clearTimeout(e),this.draftTimers.delete(t);const s=this.states.get(t);s!=null&&this.post({kind:"draft",formulaId:t,draftSeq:s.draftSeq,...s.text})}change(t,e){const s=this.states.get(t);if(s==null)return;const i=e(s);if(i===s)return;this.states.set(t,i);const o=this.cards.get(t);o!=null&&!T(i.text,o.text)&&(o.setText(i.text),this.flushDraft(t)),this.render(t)}render(t){const e=this.states.get(t);e!=null&&this.cards.get(t)?.render(e),this.updateApplyAll(),this.updateTitle(),t===this.focusedId&&e!=null&&this.announce(e)}announce(t){const e=t.analysis;if(e==null||e.draftSeq!==t.draftSeq)return;const s=e.selectorError??e.expressionError,i=s!=null?`error: ${s.message}`:e.result!=null?`result ${e.result}`:`does not evaluate: ${e.resultError}`;this.announceTimer!=null&&clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{i!==this.announced&&(this.announced=i,this.announcer.textContent=`${t.label}: ${i}`)},ce)}onKeydown(t){if(!t.altKey||t.key!=="ArrowUp"&&t.key!=="ArrowDown")return;const e=[...this.states.keys()];if(e.length===0)return;const s=this.focusedId==null?-1:e.indexOf(this.focusedId),i=e[(s+(t.key==="ArrowDown"?1:e.length-1))%e.length];t.preventDefault(),this.reveal(i)}focus(t){if(this.focusedId!==t){this.focusedId=t;for(const e of this.states.keys())this.change(e,s=>s.focused===(e===t)?s:{...s,focused:e===t});this.previewLabel.textContent=this.states.get(t)?.label??"",this.preview.clear(),this.post({kind:"focus",formulaId:t})}}close(t){const e=this.cards.get(t),s=this.states.get(t);if(e==null||s==null||S(s)&&!window.confirm(`${s.label} has changes that are not applied. Close it and lose them?`))return;e.element.remove(),this.cards.delete(t),this.states.delete(t);const i=this.draftTimers.get(t);if(i!=null&&clearTimeout(i),this.draftTimers.delete(t),this.post({kind:"close-formula",formulaId:t}),this.focusedId===t){this.focusedId=null,this.preview.clear();const o=[...this.states.keys()].pop();o!=null?this.focus(o):this.previewLabel.textContent=""}this.updateTitle(),this.updateApplyAll(),this.states.size===0&&window.close()}updateTitle(){const t=[...this.states.values()],e=t.map(i=>i.label),s=t.some(S)?"• ":"";document.title=s+(e.length<=1?`ƒ ${e[0]??""}`.trim():`ƒ ${e[0]} +${e.length-1}`)}updateApplyAll(){const t=[...this.states.values()].filter(H).length;this.applyAllButton.disabled=t===0,this.applyAllButton.textContent=t>1?`Apply all (${t})`:"Apply all"}buildTitleBar(){return r("div",{class:"titlebar"},r("span",{class:"fx"},"ƒ"),r("span",{class:"target"},"data-formula"),r("span",{class:"hint"},"click another ƒ in the page to add it here"),r("div",{class:"spacer"}),this.connection,this.applyAllButton)}buildPanes(){return r("div",{class:"panes"},r("div",{class:"left"},this.stack),r("div",{class:"preview"},r("div",{class:"preview-head"},r("h2",{},"Pulled in from the page",this.previewLabel),r("label",{},this.highlightToggle,"Highlight in the original window"),r("label",{},this.pageStylesToggle,"Page styles")),this.preview.element,r("div",{class:"preview-foot"},"Live · values follow the page, for the ",N("focused")," formula. Editing here does nothing; only Apply changes the page.")))}}const nt=2e3,ue=3*nt;function pe(){const n=document.getElementById(ct);if(n==null)return null;try{const t=JSON.parse(n.textContent??"");return typeof t?.sessionId=="string"?t:null}catch{return null}}function fe(){const n=pe();if(n==null){document.body.textContent="This window is opened from a page that uses data-formula.";return}const t=new St(n.sessionId,kt),e=new MessageChannel;t.usePort(e.port1);const s=window.origin!=="null"?window.origin:"*",i=window.opener;i!=null&&(s!=="*"||ge(i))&&i.postMessage(ht(n.sessionId),s,[e.port2]);const o=new he(u=>t.post(u));let l=Date.now(),a=!1;const c=()=>{o.commitAllDirty(),t.post({kind:"bye"})},h={welcome:u=>o.welcome(u.highlight),incompatible:()=>o.setConnection("incompatible"),session:u=>o.setSession(u),reveal:u=>o.reveal(u.formulaId),analysis:u=>o.setAnalysis(u),mirror:u=>o.setMirror(u),patch:u=>o.patchMirror(u),styles:u=>o.setPageStyles(u.css),committed:u=>o.committed(u),pong:()=>{},"close-request":()=>{c(),a=!0,window.close()},closing:()=>o.setConnection("gone")};t.onMessage(u=>{l=Date.now(),o.connectionStatus==="lost"&&o.setConnection("connected"),lt(h,u)});const f=setInterval(()=>{document.visibilityState==="visible"&&(o.connectionStatus==="connected"&&Date.now()-l>ue&&o.setConnection("lost"),t.post({kind:"ping"}))},nt);document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(l=Date.now())}),window.addEventListener("pagehide",()=>{clearInterval(f),a||c(),me()}),t.post({kind:"hello",supportedVersions:[I]})}function ge(n){try{return n.document,!0}catch{return!1}}function me(){const n={width:window.outerWidth,height:window.outerHeight,left:window.screenX,top:window.screenY};try{localStorage.setItem(dt,JSON.stringify(n))}catch{}}fe()})();
