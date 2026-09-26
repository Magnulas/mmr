const m="data-formula-editor";function z(n){return`${m}:${n}`}const S="data-formula-editor-config";function M(n,t){if(typeof n!="object"||n===null)return!1;const e=n;return e.protocol===m&&e.version===1&&e.sessionId===t&&typeof e.seq=="number"}const O=new Set(["session","analysis","mirror","values","closing"]);function F(n,t){if(!M(n,t))return null;const e=n.kind;return typeof e=="string"&&O.has(e)?n:null}function P(n){return{protocol:m,version:1,sessionId:n,kind:"port"}}class R{constructor(t,e){this.sessionId=t,this.accept=e,this.port=null,this.outgoingSeq=0,this.seenThrough=-1,this.seenAhead=new Set,this.listener=null,this.broadcast=B(z(t)),this.broadcast&&(this.broadcast.onmessage=o=>this.receive(o.data))}onMessage(t){this.listener=t}usePort(t){this.port?.close(),this.port=t,t.onmessage=e=>this.receive(e.data),t.start()}post(t){const e={...t,protocol:m,version:1,sessionId:this.sessionId,seq:this.outgoingSeq++};try{this.broadcast?.postMessage(e)}catch{}try{this.port?.postMessage(e)}catch{}}close(){this.listener=null,this.broadcast&&(this.broadcast.onmessage=null,this.broadcast.close(),this.broadcast=null),this.port&&(this.port.onmessage=null,this.port.close(),this.port=null)}receive(t){const e=this.accept(t,this.sessionId);if(e==null)return;const o=e.seq;if(!(o<=this.seenThrough||this.seenAhead.has(o))){for(this.seenAhead.add(o);this.seenAhead.delete(this.seenThrough+1);)this.seenThrough++;this.listener?.(e)}}}function B(n){if(typeof BroadcastChannel>"u")return null;try{return new BroadcastChannel(n)}catch{return null}}class k{constructor(t,e){this.tokenize=t,this.backdrop=document.createElement("pre"),this.backdrop.setAttribute("aria-hidden","true"),this.input=document.createElement("textarea"),this.input.spellcheck=!1,this.input.rows=1,this.input.autocapitalize="off",this.input.setAttribute("autocomplete","off"),this.element=document.createElement("div"),this.element.className="field",this.element.append(this.backdrop,this.input),this.input.addEventListener("input",()=>{this.render(),e(this.input.value)}),this.input.addEventListener("scroll",()=>{this.backdrop.scrollTop=this.input.scrollTop,this.backdrop.scrollLeft=this.input.scrollLeft})}get value(){return this.input.value}set value(t){this.input.value!==t&&(this.input.value=t,this.render())}retokenizeWith(t){this.tokenize=t,this.render()}setInvalid(t){this.element.classList.toggle("invalid",t)}focus(){this.input.focus()}render(){this.backdrop.replaceChildren(...this.tokenize(this.input.value).map(t=>{const e=document.createElement("span");return e.textContent=t.text,t.cls!==""&&(e.className=t.cls),e})),this.backdrop.append(document.createTextNode(`
`))}}const V=new Set(["let","in","if","then","else","not","True","False"]),D=new Set(["sum","SUM","average","AVERAGE","mean","count","COUNT","length","min","MIN","minimum","max","MAX","maximum","head","at","floor","ceil","round","abs"]),w=/[\p{L}_][\p{L}\p{N}_]*/uy,y=/[0-9]+(\.[0-9]+)?/y;function E(n,t=[]){const e=new Set(t),o=[];let i=0,r=!1,s=null;const l=(c,d)=>{o.push({text:c,cls:d}),c.trim()!==""&&(r=c===".")};for(;i<n.length;){const c=n[i];if(/\s/.test(c)){const u=i;for(;i<n.length&&/\s/.test(n[i]);)i++;o.push({text:n.slice(u,i),cls:""});continue}if(c==="'"||c==='"'){const u=i++;for(;i<n.length&&n[i]!==c;)i+=n[i]==="\\"?2:1;i=Math.min(i+1,n.length),l(n.slice(u,i),"t-str");continue}if(c==="@"&&(n[i+1]==="'"||n[i+1]==='"')){const u=n[i+1],T=i;for(i+=2;i<n.length&&n[i]!==u;)i+=n[i]==="\\"?2:1;i=Math.min(i+1,n.length);const v=n.slice(T,i),L=v.slice(2,-1);l(v,C(L,e,r,s!=null));continue}y.lastIndex=i;const d=y.exec(n);if(d!=null&&d.index===i){i+=d[0].length,l(d[0],"t-num");continue}w.lastIndex=i;const p=w.exec(n);if(p!=null&&p.index===i){if(i+=p[0].length,V.has(p[0])){l(p[0],"t-kw"),p[0]==="let"?s="let":p[0]==="in"&&(s=null);continue}s!=null&&e.add(p[0]),l(p[0],C(p[0],e,r,s!=null));continue}if(c==="\\"){s="lambda",l(c,"t-kw"),i++;continue}if(c==="-"&&n[i+1]===">"){s==="lambda"&&(s=null),l("->","t-punct"),i+=2;continue}if(c==="="&&s==="let"){s=null,l(c,"t-punct"),i++;continue}l(c,"t-punct"),i++}return o}function C(n,t,e,o){return e?"t-id":o||t.has(n)?"t-binding":D.has(n)?"t-builtin":"t-unknown"}const f=/[\p{L}\p{N}_\-\\]+/uy;function H(n){const t=[];let e=0,o=!1,i=!1;const r=(s,l)=>{t.push({text:n.slice(e,e+l),cls:s}),e+=l};for(;e<n.length;){const s=n[e];if(/\s/.test(s)){i=!1,r("",1);continue}if(s==="-"&&n[e+1]===">"){o=!0,i=!1,r("t-punct",2);continue}if(s===","){o=!1,i=!1,r("t-punct",1);continue}if(s==="!"){r("t-bang",1);continue}if(s==="@"){i=!0,r("t-alias",1);continue}if(s==="'"||s==='"'){const c=e++;for(;e<n.length&&n[e]!==s;)e+=n[e]==="\\"?2:1;e=Math.min(e+1,n.length),t.push({text:n.slice(c,e),cls:"t-str"});continue}if(s==="#"||s==="."||s===":"||s==="["||s==="]"||s==="("||s===")"||s==="="||s===">"||s==="+"||s==="~"){if(r(s==="#"?"t-sel-id":"t-punct",1),s==="#"){f.lastIndex=e;const d=f.exec(n);d!=null&&d.index===e&&r("t-sel-id",d[0].length)}continue}f.lastIndex=e;const l=f.exec(n);if(l!=null&&l.index===e){const c=l[0];let d="t-id";i||o?d="t-alias":(c==="closest"&&n[e+c.length]==="("||t.length>0&&t[t.length-1].text===":")&&(d="t-sel-fn"),r(d,c.length),i||(o=!1);continue}r("t-punct",1)}return t}const $=150;class q{constructor(t,e){this.formulaId=t,this.callbacks=e,this.element=document.createElement("section"),this.title=a("span","card-target"),this.sink=a("span","sink"),this.applyButton=document.createElement("button"),this.bindingStrip=a("div","strip"),this.selectorError=a("div","strip error"),this.expressionHint=a("div","strip"),this.expressionError=a("div","strip error"),this.resultValue=a("span","value"),this.resultNote=a("span","note"),this.committed={selector:"",expression:""},this.lastResult=null,this.parses=!0,this.connected=!0,this.draftTimer=null,this.selectorField=new k(H,()=>this.queueDraft()),this.expressionField=new k(o=>E(o),()=>this.queueDraft()),this.element.className="card",this.element.append(this.buildHeader(),this.buildSelectorPane(),this.buildExpressionPane()),this.element.addEventListener("focusin",()=>this.callbacks.onFocus(this.formulaId)),this.element.addEventListener("pointerdown",()=>this.callbacks.onFocus(this.formulaId))}get label(){return this.title.textContent??""}setSession(t){this.title.textContent=t.label,this.sink.classList.toggle("denied",t.sink.kind==="denied"),this.sink.replaceChildren(h(t.sink.kind==="denied"?"cannot write ":"writes "),g(t.sink.name),h(t.sink.kind==="denied"?" · not permitted":` · ${t.sink.kind}`)),this.committed={selector:t.selector,expression:t.expression},this.selectorField.value=t.selector,this.expressionField.value=t.expression,this.lastResult=null,this.updateApply()}setAnalysis(t){this.bindingStrip.replaceChildren(...t.bindings.map(o=>{const i=a("span",o.count===0?"chip zero":"chip"),r=a("span","count");return r.textContent=`${o.count} element${o.count===1?"":"s"}`,i.append(g(o.alias),h(" "),r),i.title=o.selectorText+(o.singular?" · singular":""),i})),I(this.selectorError,t.selectorError),this.selectorField.setInvalid(t.selectorError!=null),I(this.expressionError,t.expressionError),this.expressionField.setInvalid(t.expressionError!=null);const e=t.bindings.map(o=>o.alias);this.expressionField.retokenizeWith(o=>E(o,e)),this.expressionHint.replaceChildren(h(e.length===0?"the selector binds nothing yet":`binds ${e.join(", ")}`)),t.result!=null?(this.lastResult=t.result,this.resultValue.className="value",this.resultValue.textContent=t.result,this.resultNote.textContent="evaluated in the page, nothing written"):(this.resultValue.className="value bad",this.resultValue.textContent=t.resultError??"—",this.resultNote.textContent=this.lastResult==null?"":`last value that evaluated: ${this.lastResult}`),this.parses=t.selectorError==null&&t.expressionError==null,this.updateApply()}setConnected(t){this.connected=t,this.updateApply()}setFocused(t){this.element.classList.toggle("focused",t)}get draft(){return{selector:this.selectorField.value,expression:this.expressionField.value}}get dirty(){const t=this.draft;return t.selector!==this.committed.selector||t.expression!==this.committed.expression}get appliable(){return this.parses&&this.connected&&this.dirty}markCommitted(){this.committed=this.draft,this.updateApply()}reveal(){this.element.scrollIntoView?.({block:"nearest"}),this.selectorField.focus()}queueDraft(){this.updateApply(),this.callbacks.onEdit(),this.draftTimer!=null&&clearTimeout(this.draftTimer),this.draftTimer=setTimeout(()=>{this.draftTimer=null,this.callbacks.onDraft(this.formulaId)},$)}updateApply(){this.applyButton.disabled=!this.appliable,this.applyButton.title=this.parses?this.connected?this.dirty?`Write these two attributes back to ${this.title.textContent}`:"Nothing has changed":"The page is gone":"The draft does not parse"}buildHeader(){const t=a("header","card-head"),e=a("span","fx");e.textContent="ƒ",this.applyButton.className="primary",this.applyButton.textContent="Apply",this.applyButton.addEventListener("click",()=>this.callbacks.onApply(this.formulaId));const o=document.createElement("button");return o.className="close",o.textContent="✕",o.title="Close this formula",o.addEventListener("click",()=>this.callbacks.onClose(this.formulaId)),t.append(e,this.title,this.sink,a("div","spacer"),this.applyButton,o),t}buildSelectorPane(){return A("Selector","data-formula-selector-*",[this.selectorField.element,this.bindingStrip,this.selectorError])}buildExpressionPane(){const t=a("div","result"),e=a("span","label");return e.textContent="Result",t.append(e,this.resultValue,this.resultNote),A("Expression","data-formula-expression-*",[this.expressionField.element,this.expressionHint,this.expressionError,t])}}function A(n,t,e){const o=document.createElement("div");o.className="pane";const i=document.createElement("h2"),r=a("span","attr");return r.textContent=t,i.append(h(n),r),o.append(i,...e),o}function I(n,t){if(t==null){n.replaceChildren();return}const e=document.createElement("span");e.textContent="⚠";const o=a("span","msg");o.textContent=t,n.replaceChildren(e,o)}function a(n,t){const e=document.createElement(n);return e.className=t,e}function h(n){return document.createTextNode(n)}function g(n){const t=document.createElement("b");return t.textContent=n,t}function b(n,t){let e=n;for(const o of t){const i=e.children[o];if(!(i instanceof Element))return null;e=i}return e}const _="script, iframe, object, embed, link, style, base, meta";function U(n){for(const t of Array.from(n.querySelectorAll(_)))t.remove();N(n)}function N(n){for(const t of Array.from(n.attributes))t.name.toLowerCase().startsWith("on")&&n.removeAttribute(t.name);for(const t of Array.from(n.children))N(t)}class W{constructor(){this.element=document.createElement("div"),this.revision=-1,this.roots=new Map,this.element.className="preview-body"}clear(){this.revision=-1,this.roots.clear(),this.element.replaceChildren()}render(t){if(this.revision=t.revision,this.roots.clear(),this.element.replaceChildren(...t.roots.map(e=>this.renderRoot(e))),t.roots.length===0){const e=document.createElement("div");e.className="preview-foot",e.textContent="Nothing is selected.",this.element.append(e)}}applyValues(t){if(t.revision===this.revision)for(const e of t.updates){const o=this.roots.get(e.rootId);if(o==null)continue;const i=b(o,e.path);i!=null&&G(i,e.value)}}renderRoot(t){const e=document.createElement("div");e.className="mirror-root";const o=document.createElement("header"),i=document.createElement("span");i.className="root",i.textContent=t.label;const r=document.createElement("span");r.className="role",r.textContent=t.matches.length>0?`${t.matches.length} match${t.matches.length===1?"":"es"}`:t.hostPath!=null?"writes here":"no match",o.append(i,r);const s=document.createElement("div");s.className="mirror";const l=j(t.html);if(l!=null){s.append(l),this.roots.set(t.rootId,l);for(const c of t.matches){const d=b(l,c.path);d!=null&&(d.classList.add("match"),d.setAttribute("data-alias",c.alias))}t.hostPath!=null&&b(l,t.hostPath)?.classList.add("writes")}return e.append(o,s),e}}function j(n){const e=new DOMParser().parseFromString(n,"text/html").body.firstElementChild;return e==null?null:(U(e),document.importNode(e,!0))}function G(n,t){if(n instanceof HTMLInputElement){if(n.type==="checkbox"||n.type==="radio"){n.checked=t==="true";return}n.value=t,n.setAttribute("value",t);return}n instanceof HTMLTextAreaElement&&(n.value=t,n.textContent=t)}const J=`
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

    --tok-punct: #8a8a90;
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

.t-punct   { color: var(--tok-punct); }
.t-id      { color: var(--tok-id); }
.t-binding { color: var(--tok-binding); font-weight: 600; }
.t-builtin { color: var(--tok-builtin); }
.t-num     { color: var(--tok-number); }
.t-str     { color: var(--tok-string); }
.t-kw      { color: var(--tok-keyword); }
.t-alias   { color: var(--tok-alias); }
.t-sel-id  { color: var(--tok-binding); font-weight: 600; }
.t-sel-fn  { color: var(--tok-keyword); }
.t-bang    { color: var(--tok-alias); font-weight: 600; }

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

/* A picture of the page, never something to type into */
.mirror { padding: 10px; pointer-events: none; user-select: text; overflow-x: auto; }

.mirror input, .mirror textarea, .mirror select {
    font: inherit;
    padding: 2px 5px;
    border: 1px solid var(--line);
    background: var(--panel);
    color: var(--ink);
}

.match { outline: 2px solid var(--match); outline-offset: 2px; position: relative; }

.match::after {
    content: attr(data-alias);
    position: absolute;
    left: 0;
    bottom: calc(100% + 4px);
    font: 10.5px/1.4 var(--mono);
    background: var(--match);
    color: #fff;
    padding: 0 4px;
    white-space: nowrap;
}

.writes { outline: 2px dashed var(--ok); outline-offset: 2px; }

.preview-foot { color: var(--muted); font-size: 11.5px; padding-top: 2px; }
`;class K{constructor(t){this.callbacks=t,this.cards=new Map,this.stack=a("div","cards"),this.connection=a("span","status"),this.applyAllButton=document.createElement("button"),this.previewLabel=a("span","preview-for"),this.preview=new W,this.focusedId=null;const e=document.createElement("style");e.textContent=J,document.head.append(e),document.body.append(this.buildTitleBar(),this.buildPanes()),this.setConnection(!0)}setSession(t){let e=this.cards.get(t.formulaId);e==null&&(e=new q(t.formulaId,{onEdit:()=>this.updateApplyAll(),onDraft:o=>{const i=this.cards.get(o)?.draft;i!=null&&this.callbacks.onDraft(o,i.selector,i.expression)},onApply:o=>this.apply(o),onFocus:o=>this.focus(o),onClose:o=>this.close(o)}),this.cards.set(t.formulaId,e),this.stack.append(e.element)),e.setSession(t),this.focus(t.formulaId),e.reveal(),this.updateTitle(),this.updateApplyAll()}setAnalysis(t){this.cards.get(t.formulaId)?.setAnalysis(t),this.updateApplyAll()}setMirror(t){t.formulaId===this.focusedId&&this.preview.render(t)}applyValues(t){t.formulaId===this.focusedId&&this.preview.applyValues(t)}setConnection(t){this.connection.replaceChildren();const e=a("span",t?"dot":"dot gone");this.connection.append(e,h(t?"connected to the page":"the page is gone"));for(const o of this.cards.values())o.setConnected(t);this.updateApplyAll()}get dirtyCards(){return[...this.cards.values()].filter(t=>t.appliable)}apply(t){const e=this.cards.get(t);if(e==null||!e.appliable)return;const o=e.draft;this.callbacks.onApply(t,o.selector,o.expression),e.markCommitted(),this.updateApplyAll()}focus(t){if(this.focusedId!==t){this.focusedId=t;for(const[e,o]of this.cards)o.setFocused(e===t);this.previewLabel.textContent=x(this.cards.get(t)),this.preview.clear(),this.callbacks.onFocus(t)}}close(t){const e=this.cards.get(t);if(e!=null){if(e.element.remove(),this.cards.delete(t),this.callbacks.onClose(t),this.focusedId===t){this.focusedId=null,this.preview.clear();const o=[...this.cards.keys()].pop();o!=null?this.focus(o):this.previewLabel.textContent=""}this.updateTitle(),this.updateApplyAll(),this.cards.size===0&&window.close()}}updateTitle(){const t=[...this.cards.values()][0];document.title=this.cards.size<=1?`ƒ ${x(t)}`.trim():`ƒ ${x(t)} +${this.cards.size-1}`}updateApplyAll(){const t=this.dirtyCards.length;this.applyAllButton.disabled=t===0,this.applyAllButton.textContent=t>1?`Apply all (${t})`:"Apply all"}buildTitleBar(){const t=a("div","titlebar"),e=a("span","fx");e.textContent="ƒ";const o=a("span","target");o.textContent="data-formula",this.applyAllButton.addEventListener("click",()=>{for(const r of this.dirtyCards)this.apply(r.formulaId)});const i=a("span","hint");return i.textContent="click another ƒ in the page to add it here",t.append(e,o,i,a("div","spacer"),this.connection,this.applyAllButton),t}buildPanes(){const t=a("div","panes"),e=a("div","left");e.append(this.stack);const o=a("div","preview"),i=a("div","preview-head"),r=document.createElement("h2");r.append(h("Pulled in from the page"),this.previewLabel);const s=document.createElement("label"),l=document.createElement("input");l.type="checkbox",l.checked=!0,l.addEventListener("change",()=>this.callbacks.onHighlight(l.checked)),s.append(l,h("Highlight in the original window")),i.append(r,s);const c=a("div","preview-foot");return c.append(h("Live · values follow the page, for the "),g("focused"),h(" formula. Editing here does nothing; only Apply changes the page.")),o.append(i,this.preview.element,c),t.append(e,o),t}}function x(n){return n?.label??""}function X(){const n=document.getElementById(S);if(n==null)return null;try{const t=JSON.parse(n.textContent??"");return typeof t?.sessionId=="string"?t:null}catch{return null}}function Q(){const n=X();if(n==null){document.body.textContent="This window is opened from a page that uses data-formula.";return}const t=new R(n.sessionId,F),e=new MessageChannel;t.usePort(e.port1),window.opener?.postMessage(P(n.sessionId),"*",[e.port2]);const o=new K({onDraft:(i,r,s)=>t.post({kind:"draft",formulaId:i,selector:r,expression:s}),onApply:(i,r,s)=>t.post({kind:"commit",formulaId:i,selector:r,expression:s}),onFocus:i=>t.post({kind:"focus",formulaId:i}),onClose:i=>t.post({kind:"close-formula",formulaId:i}),onHighlight:i=>t.post({kind:"highlight",enabled:i})});t.onMessage(i=>{switch(i.kind){case"session":o.setSession(i);return;case"analysis":o.setAnalysis(i);return;case"mirror":o.setMirror(i);return;case"values":o.applyValues(i);return;case"closing":o.setConnection(!1);return}}),window.addEventListener("pagehide",()=>{for(const i of o.dirtyCards)o.apply(i.formulaId);t.post({kind:"bye"})}),t.post({kind:"hello"})}Q();export{Q as boot};
