(function(){"use strict";const u=n=>typeof n=="string",f=n=>typeof n=="number"&&Number.isFinite(n),R=n=>typeof n=="boolean";function m(n){return t=>t===void 0||n(t)}function et(n){return t=>t===null||n(t)}function O(...n){return t=>n.includes(t)}function x(n){return t=>Array.isArray(t)&&t.every(n)}function $(...n){return t=>Array.isArray(t)&&t.length===n.length&&n.every((e,s)=>e(t[s]))}function y(n){return t=>{if(typeof t!="object"||t===null)return!1;const e=t;return Object.entries(n).every(([s,i])=>i(e[s]))}}function nt(n){let t=null;return e=>(t??=n())(e)}function st(n,t){const e=t.kind;if(typeof e!="string"||!Object.hasOwn(n,e))return null;const s=n[e];return Object.entries(s).every(([i,o])=>o(t[i]))?t:null}function it(n,t){n[t.kind](t)}const T="data-formula-editor",C=2;function ot(n){return`${T}:${n}`}const rt="data-formula-editor-config",lt="data-formula-editor:window";function at(n){return{protocol:T,version:C,sessionId:n,kind:"port"}}function ct(n,t){if(typeof n!="object"||n===null)return!1;const e=n;return e.protocol===T&&f(e.version)&&e.sessionId===t}function dt(n,t){return!ct(n,t)||!f(n.seq)?!1:n.version===C||n.kind==="hello"||n.kind==="incompatible"}const ht=$(f,f),D=y({message:u,span:m(ht)}),ut=y({alias:u,selectorText:u,singular:R,count:f}),pt=y({start:f,end:f,cls:u}),ft=$(u,u),P=nt(()=>y({id:f,tag:u,ns:m(u),attrs:x(ft),children:x(_)})),mt=y({id:f,text:u}),_=n=>typeof n=="object"&&n!==null&&"text"in n?mt(n):P(n),gt=y({rootId:u,label:u,role:O("matched","scope","host"),tree:P,matches:x(y({alias:u,id:f})),hostId:m(f)}),bt=y({id:f,attrs:m(x($(u,et(u)))),text:m(u),value:m(u),children:m(x(_))}),xt={welcome:{version:f,highlight:R},incompatible:{hostVersion:f},session:{formulaId:u,label:u,property:u,sink:y({kind:O("property","attribute","denied"),name:u}),selector:u,expression:u},reveal:{formulaId:u},analysis:{formulaId:u,draftSeq:f,selectorError:m(D),expressionError:m(D),bindings:x(ut),tokens:m(x(pt)),result:m(u),resultDetail:m(u),resultError:m(u),page:m(u),offset:f,computed:m(u)},mirror:{formulaId:u,revision:f,roots:x(gt)},patch:{formulaId:u,revision:f,patches:x(bt)},styles:{css:u},committed:{formulaId:u,requestId:f,ok:R,error:m(u)},pong:{},"close-request":{},closing:{}};function yt(n,t){return dt(n,t)?st(xt,n):null}class vt{constructor(t,e){this.sessionId=t,this.accept=e,this.port=null,this.outgoingSeq=0,this.seenThrough=-1,this.seenAhead=new Set,this.listener=null,this.broadcast=kt(ot(t)),this.broadcast&&(this.broadcast.onmessage=s=>this.receive(s.data))}onMessage(t){this.listener=t}get hasPort(){return this.port!=null}usePort(t){this.port?.close(),this.port=t,t.onmessage=e=>this.receive(e.data),t.start()}post(t){const e={...t,protocol:T,version:C,sessionId:this.sessionId,seq:this.outgoingSeq++};try{this.broadcast?.postMessage(e)}catch{}try{this.port?.postMessage(e)}catch{}}close(){this.listener=null,this.broadcast&&(this.broadcast.onmessage=null,this.broadcast.close(),this.broadcast=null),this.port&&(this.port.onmessage=null,this.port.close(),this.port=null)}receive(t){const e=this.accept(t,this.sessionId);if(e==null)return;const s=e.seq;if(!(s<=this.seenThrough||this.seenAhead.has(s))){for(this.seenAhead.add(s);this.seenAhead.delete(this.seenThrough+1);)this.seenThrough++;this.listener?.(e)}}}function kt(n){if(typeof BroadcastChannel>"u")return null;try{return new BroadcastChannel(n)}catch{return null}}function l(n,t={},...e){const s=document.createElement(n),{class:i,style:o,attrs:r,on:d,...a}=t;if(i!=null&&(s.className=i),o!=null&&Object.assign(s.style,o),r!=null)for(const[h,c]of Object.entries(r))s.setAttribute(h,c);if(d!=null)for(const[h,c]of Object.entries(d))c!=null&&s.addEventListener(h,c);return Object.assign(s,a),s.append(...wt(e)),s}function wt(n){return n.filter(t=>t!=null&&t!==!1)}function M(n){return l("b",{},n)}function A(n,t){return n.selector===t.selector&&n.expression===t.expression}function j(n){return{selector:n.selector,expression:n.expression}}function Et(n){const t=j(n);return{formulaId:n.formulaId,label:n.label,sink:n.sink,text:t,baseline:t,conflict:null,draftSeq:0,analysis:null,lastResult:null,lastAliases:[],pending:null,commitError:null,focused:!1,connected:!0}}function S(n){return!A(n.text,n.baseline)}function I(n){return n.analysis!=null&&n.analysis.draftSeq===n.draftSeq}function St(n){return I(n)?n.analysis.selectorError==null&&n.analysis.expressionError==null:null}function N(n){if(!n.connected)return"The page is gone";if(n.sink.kind==="denied")return`The write policy does not permit '${n.sink.name}'`;if(n.pending!=null)return"Writing…";if(n.conflict!=null)return"The page changed: keep your edits or take the page's first";if(!S(n))return"Nothing has changed";const t=St(n);return t==null?"Checking…":t?null:"The draft does not parse"}function F(n){return N(n)==null}function At(n,t){const e=j(t),s={...n,label:t.label,sink:t.sink};return!S(n)||A(e,n.text)?A(e,n.text)?{...s,baseline:e,conflict:null}:q({...s,baseline:e,conflict:null},e):A(e,n.baseline)?s:{...s,conflict:e}}function q(n,t){return{...n,text:t,draftSeq:n.draftSeq+1,commitError:null}}function Tt(n,t){return t.draftSeq<(n.analysis?.draftSeq??-1)?n:{...n,analysis:t,lastResult:t.result??n.lastResult,lastAliases:t.selectorError==null?t.bindings.map(e=>e.alias):n.lastAliases}}function Ct(n,t){return{...n,pending:{requestId:t,text:n.text},commitError:null}}function It(n,t,e,s){return n.pending?.requestId!==t?n:e?{...n,baseline:n.pending.text,pending:null,commitError:null}:{...n,pending:null,commitError:s??"The page did not take the change"}}function Lt(n,t){return n.conflict==null?n:t==="page"?q({...n,baseline:n.conflict,conflict:null},n.conflict):{...n,baseline:n.conflict,conflict:null}}const Rt=`/*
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
.strip.error .msg { font-family: var(--mono); }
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

/* A picture of the page, never something to type into; the copy itself is styled in mirror.css */
.mirror { padding: 18px 10px 10px; pointer-events: none; user-select: text; overflow-x: auto; }

.preview-foot { color: var(--muted); font-size: 11.5px; padding-top: 2px; }

/* ---------- states added with the protocol's acknowledgements ---------- */

.strip.conflict { color: var(--ink); }
.strip.conflict:not(:empty) { padding: 6px 10px; border-bottom: 1px solid var(--line); background: var(--bg); }
.strip.offset button, .strip.conflict button { padding: 1px 8px; }
.card.checking .result .note { font-style: italic; }

.t-error { text-decoration: underline wavy var(--bad); text-underline-offset: 3px; }

/* ---------- a stack of cards, read at a glance ---------- */

/* Only the focused card is open; the rest show their result in the header. */
.card:not(.focused) > .pane, .card:not(.focused) > .strip.conflict { display: none; }
.card-head .summary { display: none; font-family: var(--mono); color: var(--muted); }
.card:not(.focused) .card-head .summary:not(:empty) { display: inline; }
.card:not(.focused) .card-head .summary::before { content: "= "; }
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
`,$t={"(":")","[":"]","{":"}","'":"'",'"':'"'},Mt=new Set([")","]","}"]);class H{constructor(t,e,s){this.tokenize=t,this.hostTokens=null,this.errorSpan=null,this.bracketMarks=[],this.backdrop=document.createElement("pre"),this.backdrop.setAttribute("aria-hidden","true"),this.input=document.createElement("textarea"),this.input.spellcheck=!1,this.input.rows=1,this.input.autocapitalize="off",this.input.setAttribute("autocomplete","off"),this.element=document.createElement("div"),this.element.className="field",this.element.append(this.backdrop,this.input),this.input.addEventListener("input",()=>{this.hostTokens=null,this.errorSpan=null,this.markBrackets(),this.render(),e(this.input.value)}),this.input.addEventListener("scroll",()=>{this.backdrop.scrollTop=this.input.scrollTop,this.backdrop.scrollLeft=this.input.scrollLeft});for(const i of["keyup","click","focus"])this.input.addEventListener(i,()=>this.markBrackets(!0));this.input.addEventListener("blur",()=>{this.bracketMarks=[],this.render()}),this.input.addEventListener("keydown",i=>this.onKeydown(i,s))}get value(){return this.input.value}set value(t){this.input.value!==t&&(this.input.value=t,this.hostTokens=null,this.errorSpan=null,this.render())}retokenizeWith(t){this.tokenize=t,this.render()}setAnalysis(t,e){this.hostTokens=t,this.errorSpan=e,this.render()}setInvalid(t){this.element.classList.toggle("invalid",t),this.input.setAttribute("aria-invalid",String(t))}focus(){this.input.focus()}select(t){this.input.focus(),this.input.setSelectionRange(t[0],Math.max(t[0],t[1]))}replace(t,e,s){this.input.focus(),this.input.setSelectionRange(t,e),V(this.input,s)}onKeydown(t,e){if(t.isComposing)return;if(t.key==="Enter"&&(t.ctrlKey||t.metaKey)){t.preventDefault(),e.onApplyAll();return}if(t.key==="Enter"&&!t.shiftKey&&!t.altKey){e.onEnter()&&t.preventDefault();return}if(t.key==="Escape"){t.preventDefault(),e.onRevert();return}if(t.ctrlKey||t.metaKey||t.altKey)return;const{selectionStart:s,selectionEnd:i,value:o}=this.input,r=o[i]??"";if((Mt.has(t.key)||t.key==="'"||t.key==='"')&&s===i&&r===t.key){t.preventDefault(),this.input.setSelectionRange(i+1,i+1),this.markBrackets(!0);return}const d=$t[t.key];if(d!=null&&s===i&&(r===""||/[\s)\]},]/.test(r))){const a=o[s-1]??"";if((t.key==="'"||t.key==='"')&&/[\p{L}\p{N}_]/u.test(a))return;t.preventDefault(),V(this.input,t.key+d),this.input.setSelectionRange(s+1,s+1)}}markBrackets(t=!1){const e=[],{selectionStart:s,selectionEnd:i,value:o}=this.input;if(s===i&&document.activeElement===this.input)for(const d of[s-1,s]){const a=Nt(o,d);if(a!=null){e.push({span:[d,d+1],cls:"t-bracket"},{span:[a,a+1],cls:"t-bracket"});break}}const r=e.length!==this.bracketMarks.length||e.some((d,a)=>d.span[0]!==this.bracketMarks[a].span[0]);this.bracketMarks=e,t&&r&&this.render()}render(){const t=this.input.value;let e=this.hostTokens==null?this.tokenize(t):qt(t,this.hostTokens);for(const s of this.bracketMarks)e=W(e,s.span,s.cls);this.errorSpan!=null&&(e=Bt(e,this.errorSpan)),this.backdrop.replaceChildren(...e.map(s=>{const i=document.createElement("span");return i.textContent=s.text,s.cls!==""&&(i.className=s.cls),i})),this.backdrop.append(document.createTextNode(`
`))}}function V(n,t){typeof document.execCommand=="function"&&document.execCommand("insertText",!1,t)||(n.setRangeText(t,n.selectionStart,n.selectionEnd,"end"),n.dispatchEvent(new Event("input",{bubbles:!0})))}function Nt(n,t){const e=n[t],s={"(":")","[":"]","{":"}"},i={")":"(","]":"[","}":"{"},o=e in s;if(!o&&!(e in i))return null;const r=[],d=o?1:-1;let a=null;for(let h=t;h>=0&&h<n.length;h+=d){const c=n[h];if(a!=null){c===a&&(a=null);continue}if(c==="'"||c==='"'){a=c;continue}if(o?c in s:c in i)r.push(c);else if((o?c in i:c in s)&&(r.pop(),r.length===0))return h}return null}function qt(n,t){const e=[];let s=0;for(const i of[...t].sort((o,r)=>o.start-r.start)){const o=Math.max(i.start,s),r=Math.min(i.end,n.length);r<=o||(o>s&&e.push({text:n.slice(s,o),cls:""}),e.push({text:n.slice(o,r),cls:i.cls}),s=r)}return s<n.length&&e.push({text:n.slice(s),cls:""}),e}function W(n,[t,e],s){const i=[];let o=0;for(const r of n){const d=o,a=o+r.text.length;if(o=a,a<=t||d>=e){i.push(r);continue}const h=[d,Math.max(d,t),Math.min(a,e),a];for(let c=0;c<3;c++){const b=r.text.slice(h[c]-d,h[c+1]-d);b!==""&&i.push({text:b,cls:c===1?`${r.cls} ${s}`.trim():r.cls})}}return i}function Bt(n,[t,e]){const s=n.reduce((i,o)=>i+o.text.length,0);return t>=s?[...n,{text:" ",cls:"t-error"}]:W(n,[t,e>t?e:t+1],"t-error")}function B(n,t){const e=n[t];let s=t+1;for(;s<n.length&&n[s]!==e;)s+=n[s]==="\\"?2:1;return Math.min(s+1,n.length)}function K(n,t,e){let s=t;for(;s<n.length&&e.test(n[s]);)s++;return s}const zt=new Set(["let","in","if","then","else","not","True","False","Nothing"]),U=new Set(["all","any","sum","average","mean","count","min","minimum","max","maximum","floor","ceil","ceiling","abs","round","length","head","at","elem"]),Ot=[...U];function Dt(n){return U.has(n.toLowerCase())}const G=/[\p{L}_][\p{L}\p{N}_']*/uy,X=/[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?/y;function z(n,t=[]){const e=new Set(t),s=[],i=[];let o=0,r=0,d=!1,a=null,h=null;const c=p=>e.has(p)||s.some(k=>k.names.has(p)),b=p=>d?"t-id":a!=null?(a.names.add(p),"t-binding"):c(p)?"t-binding":Dt(p)?"t-builtin":"t-unknown",g=(p,k)=>{i.push({text:p,cls:k}),p.trim()!==""&&(d=p===".")},tt=p=>{for(;s.length>0&&s[s.length-1].depth>=p;)s.pop()};for(;o<n.length;){const p=n[o];if(/\s/.test(p)){const v=o;o=K(n,o,/\s/),i.push({text:n.slice(v,o),cls:""});continue}if(p==="{"&&n[o+1]==="-"){const v=n.indexOf("-}",o+2),E=v===-1?n.length:v+2;i.push({text:n.slice(o,E),cls:"t-comment"}),o=E;continue}if(p==="'"||p==='"'){const v=o;o=B(n,o),g(n.slice(v,o),"t-str");continue}if(p==="@"&&(n[o+1]==="'"||n[o+1]==='"')){const v=o;o=B(n,o+1);const E=n.slice(v,o),pe=E.length>2&&E.endsWith(n[v+1]);g(E,b(E.slice(2,pe?-1:void 0)));continue}X.lastIndex=o;const k=X.exec(n);if(k!=null&&k.index===o){o+=k[0].length,g(k[0],"t-num");continue}G.lastIndex=o;const w=G.exec(n);if(w!=null&&w.index===o){if(o+=w[0].length,zt.has(w[0])){g(w[0],"t-kw"),w[0]==="let"&&(h={depth:r,names:new Set},a=h);continue}g(w[0],b(w[0]));continue}if(p==="\\"){a={depth:r,names:new Set},g(p,"t-kw"),o++;continue}if(p==="-"&&n[o+1]===">"){a!=null&&a!==h&&(s.push(a),a=null),g("->","t-punct"),o+=2;continue}if(p==="="&&a!=null&&a===h&&n[o+1]!=="="){s.push(h),a=null,h=null,g(p,"t-punct"),o++;continue}(p==="("||p==="[")&&r++,(p===")"||p==="]")&&(tt(r),r=Math.max(0,r-1)),p===","&&tt(r),g(p,"t-punct"),o++}return i}const Pt=2;function _t(n,t){const e=new Map;let s=0;for(const r of z(n,t))r.cls==="t-unknown"&&e.set(r.text,[...e.get(r.text)??[],s]),s+=r.text.length;const i=[...t,...Ot],o=[];for(const[r,d]of e){const a=jt(r,i);a!=null&&o.push({name:r,replacement:a,at:d})}return o}function jt(n,t){let e=null,s=Pt+1;for(const i of t){const o=Ft(n,i);o<s&&(e=i,s=o)}return e}function Ft(n,t){let e=Array.from({length:t.length+1},(s,i)=>i);for(let s=1;s<=n.length;s++){const i=[s];for(let o=1;o<=t.length;o++)i[o]=Math.min(e[o]+1,i[o-1]+1,e[o-1]+(n[s-1]===t[o-1]?0:1));e=i}return e[t.length]}const L=/(?:[\p{L}\p{N}_\\]|-(?!>))+/uy;function Ht(n){const t=[];let e=0,s=!1,i=!1;const o=(r,d)=>{t.push({text:n.slice(e,e+d),cls:r}),e+=d};for(;e<n.length;){const r=n[e];if(/\s/.test(r)){i=!1,o("",K(n,e,/\s/)-e);continue}if(r==="-"&&n[e+1]===">"){s=!0,i=!1,o("t-punct",2);continue}if(r===","){s=!1,i=!1,o("t-punct",1);continue}if(r==="!"){o("t-bang",1);continue}if(r==="@"){i=!0,o("t-alias",1);continue}if(r==="'"||r==='"'){o("t-str",B(n,e)-e);continue}if(r==="#"||r==="."||r===":"||r==="["||r==="]"||r==="("||r===")"||r==="="||r===">"||r==="+"||r==="~"){if(o(r==="#"?"t-sel-id":"t-punct",1),r==="#"){L.lastIndex=e;const h=L.exec(n);h!=null&&h.index===e&&o("t-sel-id",h[0].length)}continue}L.lastIndex=e;const d=L.exec(n);if(d!=null&&d.index===e){const a=d[0];let h="t-id";i||s?h="t-alias":(a==="closest"&&n[e+a.length]==="("||t.length>0&&t[t.length-1].text===":")&&(h="t-sel-fn"),o(h,a.length),i||(s=!1);continue}o("t-punct",1)}return t}class Vt{constructor(t,e){this.formulaId=t,this.events=e,this.title=l("span",{class:"card-target"}),this.summary=l("span",{class:"summary"}),this.sink=l("span",{class:"sink"}),this.applyButton=l("button",{class:"primary",textContent:"Apply",on:{click:()=>this.events.onApply(this.formulaId)}}),this.closeButton=l("button",{class:"close",textContent:"✕",on:{click:()=>this.events.onClose(this.formulaId)}}),this.conflictStrip=l("div",{class:"strip conflict"}),this.bindingStrip=l("div",{class:"strip"}),this.selectorError=l("div",{class:"strip error"}),this.expressionHint=l("div",{class:"strip"}),this.suggestions=l("div",{class:"strip suggestions"}),this.expressionError=l("div",{class:"strip error"}),this.commitError=l("div",{class:"strip error"}),this.resultValue=l("span",{class:"value"}),this.resultNote=l("span",{class:"note"}),this.offsetLine=l("div",{class:"strip offset"}),this.state=null,this.drawn=void 0;const s=()=>this.events.onEdit(this.formulaId,this.text),i=o=>({onEnter:()=>this.state==null||N(this.state)!=null?!1:(this.events.onApply(this.formulaId),!0),onApplyAll:()=>this.events.onApplyAll(),onRevert:()=>this.revert(o)});this.fields={selector:new H(Ht,s,i("selector")),expression:new H(o=>z(o),s,i("expression"))},this.element=l("section",{class:"card",on:{focusin:()=>this.events.onFocus(this.formulaId),pointerdown:()=>this.events.onFocus(this.formulaId)}},this.buildHeader(),this.conflictStrip,this.buildPane("selector","Selector","data-formula-selector-*",[this.bindingStrip,this.selectorError]),this.buildPane("expression","Expression","data-formula-expression-*",[this.expressionHint,this.suggestions,this.expressionError,l("div",{class:"result"},l("span",{class:"label"},"Result"),this.resultValue,this.resultNote),this.offsetLine,this.commitError]))}get text(){return{selector:this.fields.selector.value,expression:this.fields.expression.value}}setText(t){this.fields.selector.value=t.selector,this.fields.expression.value=t.expression}reveal(){this.element.scrollIntoView?.({block:"nearest"}),this.fields.selector.focus()}render(t){this.state=t,this.title.textContent=t.label,this.closeButton.title="Close this formula",this.closeButton.setAttribute("aria-label",`Close formula ${t.label}`),this.element.classList.toggle("focused",t.focused),this.element.classList.toggle("dirty",S(t));const e=t.sink.kind==="denied";this.sink.classList.toggle("denied",e),this.sink.replaceChildren(e?"cannot write ":"writes ",M(t.sink.name),e?" · not permitted":` · ${t.sink.kind}`);const s=N(t);this.applyButton.disabled=s!=null,this.applyButton.title=s??`Write these two attributes back to ${t.label}`,this.applyButton.textContent=t.pending!=null?"Writing…":"Apply",this.conflictStrip.replaceChildren(...t.conflict==null?[]:[l("span",{},"The page changed this formula meanwhile."),l("button",{textContent:"Use the page's",on:{click:()=>this.events.onResolve(this.formulaId,"page")}}),l("button",{textContent:"Keep mine",on:{click:()=>this.events.onResolve(this.formulaId,"mine")}})]),this.commitError.replaceChildren(...t.commitError==null?[]:[l("span",{},"⚠"),l("span",{class:"msg"},t.commitError)]),this.element.classList.toggle("checking",!I(t)),(t.analysis!==this.drawn||!I(t))&&this.renderAnalysis(t)}renderAnalysis(t){const e=t.analysis;this.drawn=e;const s=I(t),i=e?.bindings??[];this.bindingStrip.replaceChildren(...i.map(a=>this.chip(a))),this.showError("selector",this.selectorError,e?.selectorError),this.showError("expression",this.expressionError,e?.expressionError);const o=e?.selectorError!=null&&i.length===0&&t.lastAliases.length>0,r=o?t.lastAliases:i.map(a=>a.alias);this.fields.expression.retokenizeWith(a=>z(a,r)),s&&(this.fields.selector.setAnalysis(null,e?.selectorError?.span??null),this.fields.expression.setAnalysis(e?.tokens??null,e?.expressionError?.span??null)),this.expressionHint.replaceChildren(r.length===0?"the selector binds nothing yet":`binds ${r.join(", ")}${o?" (as the selector last parsed)":""}`),this.renderSuggestions(r),e?.result!=null?(this.resultValue.className="value",this.resultValue.textContent=e.result,this.resultValue.title=e.resultDetail??"",this.resultNote.textContent=s?e.page!=null&&!Wt(e.page,e.result)?`the page shows ${e.page}; Apply would change it`:"evaluated in the page, nothing written":"checking…"):(this.resultValue.className="value bad",this.resultValue.textContent=e?.resultError??"—",this.resultValue.title="",this.resultNote.textContent=t.lastResult==null?"":`last value that evaluated: ${t.lastResult}`),this.summary.textContent=e?.result??e?.resultError??"";const d=e?.offset??0;this.offsetLine.replaceChildren(...d===0?[]:[l("span",{},`computed ${e?.computed??"—"}, adjusted ${d>0?"+":""}${d} by an edit in the page`),l("button",{textContent:"Reset",title:"Remove the adjustment, so the page shows what the formula computes",disabled:!t.connected,on:{click:()=>this.events.onResetOffset(this.formulaId)}})])}chip(t){const e=t.count===0;return l("button",{class:e?"chip zero":"chip",title:e?`${t.selectorText} matches nothing, so '${t.alias}' evaluates as null`:`${t.selectorText}${t.singular?" · singular":""} · click to show it in the page`,on:{pointerenter:()=>this.events.onShowAlias(this.formulaId,t.alias),pointerleave:()=>this.events.onShowAlias(this.formulaId,null),focus:()=>this.events.onShowAlias(this.formulaId,t.alias),blur:()=>this.events.onShowAlias(this.formulaId,null),click:()=>this.events.onScrollTo(this.formulaId,t.alias)}},M(t.alias)," ",l("span",{class:"count"},`${t.count} element${t.count===1?"":"s"}`))}renderSuggestions(t){const e=this.fields.expression;this.suggestions.replaceChildren(..._t(e.value,t).map(s=>l("span",{},l("code",{},s.name)," is not bound by the selector — did you mean ",l("button",{class:"link",textContent:s.replacement,on:{click:()=>{for(const i of[...s.at].reverse())e.replace(i,i+s.name.length,s.replacement)}}}),"?")))}showError(t,e,s){if(this.fields[t].setInvalid(s!=null),s==null){e.replaceChildren();return}const i=s.span,o=l("span",{class:"msg"},s.message);e.replaceChildren(l("span",{attrs:{"aria-hidden":"true"}},"⚠"),i==null?o:l("button",{class:"link",title:"Go to the error",on:{click:()=>this.fields[t].select(i)}},o))}revert(t){const e=this.state?.baseline[t],s=this.fields[t];e==null||s.value===e||s.replace(0,s.value.length,e)}buildHeader(){return l("header",{class:"card-head"},l("span",{class:"fx",attrs:{"aria-hidden":"true"}},"ƒ"),this.title,this.summary,this.sink,l("div",{class:"spacer"}),this.applyButton,this.closeButton)}buildPane(t,e,s,i){const o=`${this.formulaId}-${t}-heading`,r=`${this.formulaId}-${t}-error`,d=this.fields[t].input;d.setAttribute("aria-labelledby",o),d.setAttribute("aria-describedby",r);const a=t==="selector"?this.selectorError:this.expressionError;return a.id=r,l("div",{class:"pane"},l("h2",{id:o},e,l("span",{class:"attr"},s)),this.fields[t].element,...i)}}function Wt(n,t){return n===t||`'${n}'`===t||n.trim()!==""&&Number(n)===Number(t)}function Kt(n,t){if(n instanceof HTMLInputElement){if(Ut(n)){n.checked=t==="true",n.toggleAttribute("checked",n.checked);return}n.value=t,n.setAttribute("value",t)}else if(n instanceof HTMLTextAreaElement)n.value=t,n.textContent=t;else if(n instanceof HTMLSelectElement){n.value=t;for(const e of Array.from(n.options))e.toggleAttribute("selected",e.selected)}}function Ut(n){return n.type==="checkbox"||n.type==="radio"}const Gt=new Set(["script","iframe","object","embed","link","style","base","meta","frame","frameset","portal"]);function Xt(n){return Gt.has(n.toLowerCase())}const Yt=new Set(["href","xlink:href","action","formaction","src"]);function Jt(n,t){const e=n.toLowerCase();return e.startsWith("on")||e==="srcdoc"||e==="autofocus"?!0:Yt.has(e)&&/^\s*javascript:/i.test(t)}const Qt=`/*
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
`,Zt="http://www.w3.org/1999/xhtml",Y="data-formula-editor-match",te="data-formula-editor-writes",J="data-formula-editor-dim";class ee{constructor(){this.element=l("div",{class:"preview-body"}),this.revision=-1,this.nodes=new Map,this.rendered=[],this.pageCss="",this.pageStyles=!0,this.dimmedExcept=null,this.labelFrame=null,window.addEventListener("resize",()=>this.queueLabels())}clear(){this.revision=-1,this.nodes.clear(),this.rendered=[],this.element.replaceChildren()}render(t){this.clear(),this.revision=t.revision,this.element.replaceChildren(...t.roots.map(e=>this.renderRoot(e))),t.roots.length===0&&this.element.append(l("div",{class:"preview-foot"},"Nothing is selected.")),this.queueLabels()}patch(t){if(t.revision===this.revision){for(const e of t.patches)this.applyPatch(e);this.queueLabels()}}setPageCss(t){this.pageCss=t;for(const e of this.rendered)this.styleRoot(e);this.queueLabels()}usePageStyles(t){this.pageStyles=t;for(const e of this.rendered)this.styleRoot(e);this.queueLabels()}focusAlias(t){this.dimmedExcept=t;for(const e of this.rendered)this.dim(e)}renderRoot(t){const e=l("div",{class:"mirror",attrs:{inert:""}}),s=e.attachShadow({mode:"open"}),i=l("style"),o=l("div",{class:"dfe-content"}),r=l("div",{class:"dfe-labels"});s.append(i,l("style",{textContent:Qt}),o);const d=this.build(t.tree);d!=null&&o.append(d),o.append(r);const a=[];for(const c of t.matches){const b=this.nodes.get(c.id);if(!(b instanceof Element))continue;const g=b.getAttribute(Y);b.setAttribute(Y,g==null?c.alias:`${g} ${c.alias}`),a.push({alias:c.alias,element:b})}if(t.hostId!=null){const c=this.nodes.get(t.hostId);c instanceof Element&&c.setAttribute(te,"")}const h={shadow:s,pageStyle:i,content:o,labels:r,matches:a};return this.rendered.push(h),this.styleRoot(h),this.dim(h),l("div",{class:"mirror-root"},l("header",{},l("span",{class:"root"},t.label),l("span",{class:"role"},se(t))),e)}styleRoot(t){t.pageStyle.textContent=this.pageStyles?this.pageCss:"",t.shadow.host.classList.toggle("plain",!this.pageStyles||this.pageCss==="")}dim(t){for(const{alias:e,element:s}of t.matches)s.toggleAttribute(J,this.dimmedExcept!=null&&e!==this.dimmedExcept);for(const e of Array.from(t.labels.children)){const s=(e.textContent??"").split(", ");e.toggleAttribute(J,this.dimmedExcept!=null&&!s.includes(this.dimmedExcept))}}build(t){if("text"in t){const s=document.createTextNode(t.text);return this.nodes.set(t.id,s),s}if(Xt(t.tag))return null;let e;try{e=document.createElementNS(t.ns??Zt,t.tag)}catch{return null}for(const[s,i]of t.attrs)Q(e,s,i);for(const s of t.children){const i=this.build(s);i!=null&&e.append(i)}return this.nodes.set(t.id,e),e}applyPatch(t){const e=this.nodes.get(t.id);if(e!=null&&(t.text!=null&&e instanceof CharacterData&&(e.data=t.text),e instanceof Element)){for(const[s,i]of t.attrs??[])i==null?e.removeAttribute(s):Q(e,s,i);t.children!=null&&(this.forget(e),e.replaceChildren(...t.children.flatMap(s=>this.build(s)??[]))),t.value!=null&&Kt(e,t.value)}}forget(t){const e=new Set,s=document.createTreeWalker(t);for(let i=s.nextNode();i!=null;i=s.nextNode())e.add(i);for(const[i,o]of this.nodes)e.has(o)&&this.nodes.delete(i)}queueLabels(){this.labelFrame==null&&(this.labelFrame=requestAnimationFrame(()=>{this.labelFrame=null;for(const t of this.rendered)ne(t);for(const t of this.rendered)this.dim(t)}))}}function Q(n,t,e){if(!(Jt(t,e)||t.startsWith("data-formula-editor-")))try{n.setAttribute(t,e)}catch{}}function ne(n){const t=n.content.getBoundingClientRect(),e=new Map;for(const{alias:s,element:i}of n.matches)i.isConnected&&e.set(i,[...e.get(i)??[],s]);n.labels.replaceChildren(...[...e].map(([s,i])=>{const o=s.getBoundingClientRect();return l("span",{class:"dfe-label",textContent:i.join(", "),style:{left:`${o.left-t.left}px`,top:`${o.top-t.top}px`}})}))}function se(n){const t=n.matches.length,e=[...new Set(n.matches.map(o=>o.alias))].join(", "),s=`${t} match${t===1?"":"es"}`,i=n.hostId!=null?" · the formula writes here":"";switch(n.role){case"scope":return`pulled in as the scope of ${e} · ${s}${i}`;case"matched":return`matched by ${e} · ${s}${i}`;case"host":return"the formula lives here and writes here"}}const ie={connecting:"connecting to the page…",connected:"connected to the page",lost:"the page is not answering",gone:"the page is gone: the text here is kept, but to apply it, click ƒ in the page again",incompatible:"the page runs another version of the editor: reload the page"},oe=150,re=600,le=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="3" fill="#2d5cd4"/><text x="8" y="12.5" font-family="serif" font-style="italic" font-weight="700" font-size="13" fill="#fff" text-anchor="middle">ƒ</text></svg>')}`;class ae{constructor(t){this.post=t,this.states=new Map,this.cards=new Map,this.draftTimers=new Map,this.stack=l("div",{class:"cards"}),this.connection=l("span",{class:"status"}),this.applyAllButton=l("button",{on:{click:()=>this.applyAll()}}),this.previewLabel=l("span",{class:"preview-for"}),this.announcer=l("div",{class:"visually-hidden",attrs:{"aria-live":"polite",role:"status"}}),this.announceTimer=null,this.announced="",this.highlightToggle=l("input",{type:"checkbox",checked:!0,on:{change:()=>this.post({kind:"highlight",enabled:this.highlightToggle.checked})}}),this.pageStylesToggle=l("input",{type:"checkbox",checked:!0,on:{change:()=>this.preview.usePageStyles(this.pageStylesToggle.checked)}}),this.preview=new ee,this.focusedId=null,this.connectionState="connecting",this.nextRequestId=1,document.head.append(l("style",{textContent:Rt}),l("link",{rel:"icon",href:le})),document.body.append(this.buildTitleBar(),this.buildPanes(),this.announcer),document.addEventListener("keydown",e=>this.onKeydown(e)),this.setConnection("connecting")}welcome(t){this.highlightToggle.checked=t,this.setConnection("connected")}setSession(t){if(this.states.get(t.formulaId)==null){const s=new Vt(t.formulaId,{onEdit:(i,o)=>this.edit(i,o),onApply:i=>this.apply(i),onApplyAll:()=>this.applyAll(),onFocus:i=>this.focus(i),onShowAlias:(i,o)=>{i===this.focusedId&&(this.preview.focusAlias(o),this.post({kind:"highlight-alias",formulaId:i,alias:o}))},onScrollTo:(i,o)=>this.post({kind:"scroll-to",formulaId:i,alias:o}),onClose:i=>this.close(i),onResolve:(i,o)=>this.change(i,r=>Lt(r,o)),onResetOffset:i=>this.post({kind:"reset-offset",formulaId:i,requestId:this.nextRequestId++})});this.cards.set(t.formulaId,s),this.stack.append(s.element),s.setText({selector:t.selector,expression:t.expression}),this.states.set(t.formulaId,{...Et(t),connected:this.connected}),this.render(t.formulaId),this.updateTitle()}else this.change(t.formulaId,s=>At(s,t))}reveal(t){const e=this.cards.get(t);e!=null&&(this.focus(t),e.reveal())}setAnalysis(t){this.states.has(t.formulaId)&&this.change(t.formulaId,e=>Tt(e,t))}committed(t){this.states.has(t.formulaId)&&this.change(t.formulaId,e=>It(e,t.requestId,t.ok,t.error))}setMirror(t){t.formulaId===this.focusedId&&this.preview.render(t)}patchMirror(t){t.formulaId===this.focusedId&&this.preview.patch(t)}setPageStyles(t){this.preview.setPageCss(t)}setConnection(t){if(this.connectionState!=="incompatible"){this.connectionState=t,this.connection.replaceChildren(l("span",{class:t==="connected"?"dot":"dot gone"}),ie[t]);for(const e of this.states.keys())this.change(e,s=>({...s,connected:this.connected}));this.updateApplyAll()}}get connectionStatus(){return this.connectionState}get dirtyIds(){return[...this.states.values()].filter(t=>S(t)&&t.conflict==null).map(t=>t.formulaId)}apply(t){const e=this.states.get(t);e==null||!F(e)||this.commit(t)}commitAllDirty(){for(const t of this.dirtyIds)this.flushDraft(t),this.commit(t)}get connected(){return this.connectionState==="connected"}commit(t){const e=this.nextRequestId++,s=this.states.get(t);s!=null&&(this.post({kind:"commit",formulaId:t,requestId:e,...s.text}),this.change(t,i=>Ct(i,e)))}applyAll(){for(const t of[...this.states.keys()])this.apply(t)}edit(t,e){this.change(t,i=>q(i,e));const s=this.draftTimers.get(t);s!=null&&clearTimeout(s),this.draftTimers.set(t,setTimeout(()=>this.flushDraft(t),oe))}flushDraft(t){const e=this.draftTimers.get(t);e!=null&&clearTimeout(e),this.draftTimers.delete(t);const s=this.states.get(t);s!=null&&this.post({kind:"draft",formulaId:t,draftSeq:s.draftSeq,...s.text})}change(t,e){const s=this.states.get(t);if(s==null)return;const i=e(s);if(i===s)return;this.states.set(t,i);const o=this.cards.get(t);o!=null&&!A(i.text,o.text)&&(o.setText(i.text),this.flushDraft(t)),this.render(t)}render(t){const e=this.states.get(t);e!=null&&this.cards.get(t)?.render(e),this.updateApplyAll(),this.updateTitle(),t===this.focusedId&&e!=null&&this.announce(e)}announce(t){const e=t.analysis;if(e==null||e.draftSeq!==t.draftSeq)return;const s=e.selectorError??e.expressionError,i=s!=null?`error: ${s.message}`:e.result!=null?`result ${e.result}`:`does not evaluate: ${e.resultError}`;this.announceTimer!=null&&clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{i!==this.announced&&(this.announced=i,this.announcer.textContent=`${t.label}: ${i}`)},re)}onKeydown(t){if(!t.altKey||t.key!=="ArrowUp"&&t.key!=="ArrowDown")return;const e=[...this.states.keys()];if(e.length===0)return;const s=this.focusedId==null?-1:e.indexOf(this.focusedId),i=e[(s+(t.key==="ArrowDown"?1:e.length-1))%e.length];t.preventDefault(),this.reveal(i)}focus(t){if(this.focusedId!==t){this.focusedId=t;for(const e of this.states.keys())this.change(e,s=>s.focused===(e===t)?s:{...s,focused:e===t});this.previewLabel.textContent=this.states.get(t)?.label??"",this.preview.clear(),this.post({kind:"focus",formulaId:t})}}close(t){const e=this.cards.get(t),s=this.states.get(t);if(e==null||s==null||S(s)&&!window.confirm(`${s.label} has changes that are not applied. Close it and lose them?`))return;e.element.remove(),this.cards.delete(t),this.states.delete(t);const i=this.draftTimers.get(t);if(i!=null&&clearTimeout(i),this.draftTimers.delete(t),this.post({kind:"close-formula",formulaId:t}),this.focusedId===t){this.focusedId=null,this.preview.clear();const o=[...this.states.keys()].pop();o!=null?this.focus(o):this.previewLabel.textContent=""}this.updateTitle(),this.updateApplyAll(),this.states.size===0&&window.close()}updateTitle(){const t=[...this.states.values()],e=t.map(i=>i.label),s=t.some(S)?"• ":"";document.title=s+(e.length<=1?`ƒ ${e[0]??""}`.trim():`ƒ ${e[0]} +${e.length-1}`)}updateApplyAll(){const t=[...this.states.values()].filter(F).length;this.applyAllButton.disabled=t===0,this.applyAllButton.textContent=t>1?`Apply all (${t})`:"Apply all"}buildTitleBar(){return l("div",{class:"titlebar"},l("span",{class:"fx"},"ƒ"),l("span",{class:"target"},"data-formula"),l("span",{class:"hint"},"click another ƒ in the page to add it here"),l("div",{class:"spacer"}),this.connection,this.applyAllButton)}buildPanes(){return l("div",{class:"panes"},l("div",{class:"left"},this.stack),l("div",{class:"preview"},l("div",{class:"preview-head"},l("h2",{},"Pulled in from the page",this.previewLabel),l("label",{},this.highlightToggle,"Highlight in the original window"),l("label",{},this.pageStylesToggle,"Page styles")),this.preview.element,l("div",{class:"preview-foot"},"Live · values follow the page, for the ",M("focused")," formula. Editing here does nothing; only Apply changes the page.")))}}const Z=2e3,ce=3*Z;function de(){const n=document.getElementById(rt);if(n==null)return null;try{const t=JSON.parse(n.textContent??"");return typeof t?.sessionId=="string"?t:null}catch{return null}}function he(){const n=de();if(n==null){document.body.textContent="This window is opened from a page that uses data-formula.";return}const t=new vt(n.sessionId,yt),e=new MessageChannel;t.usePort(e.port1);const s=window.origin!=="null"?window.origin:"*";window.opener?.postMessage(at(n.sessionId),s,[e.port2]);const i=new ae(c=>t.post(c));let o=Date.now(),r=!1;const d=()=>{i.commitAllDirty(),t.post({kind:"bye"})},a={welcome:c=>i.welcome(c.highlight),incompatible:()=>i.setConnection("incompatible"),session:c=>i.setSession(c),reveal:c=>i.reveal(c.formulaId),analysis:c=>i.setAnalysis(c),mirror:c=>i.setMirror(c),patch:c=>i.patchMirror(c),styles:c=>i.setPageStyles(c.css),committed:c=>i.committed(c),pong:()=>{},"close-request":()=>{d(),r=!0,window.close()},closing:()=>i.setConnection("gone")};t.onMessage(c=>{o=Date.now(),i.connectionStatus==="lost"&&i.setConnection("connected"),it(a,c)});const h=setInterval(()=>{document.visibilityState==="visible"&&(i.connectionStatus==="connected"&&Date.now()-o>ce&&i.setConnection("lost"),t.post({kind:"ping"}))},Z);window.addEventListener("pagehide",()=>{clearInterval(h),r||d(),ue()}),t.post({kind:"hello",supportedVersions:[C]})}function ue(){const n={width:window.outerWidth,height:window.outerHeight,left:window.screenX,top:window.screenY};try{localStorage.setItem(lt,JSON.stringify(n))}catch{}}he()})();
