import{B as e,C as t,D as n,E as r,F as i,G as a,H as o,I as s,J as c,K as l,L as u,M as d,N as f,O as p,P as m,Q as h,R as g,S as ee,T as te,U as ne,V as _,W as re,X as v,Y as y,Z as ie,_ as ae,a as oe,at as se,b,c as ce,d as le,dt as x,et as ue,f as de,ft as S,g as fe,gt as pe,h as me,ht as C,it as he,j as ge,k as _e,l as ve,lt as ye,m as be,mt as w,n as xe,nt as T,o as Se,p as Ce,pt as we,q as Te,rt as Ee,s as De,t as Oe,tt as ke,u as Ae,ut as E,v as je,w as Me,x as D,y as O,z as k}from"./svg-canvas-Dxxvvl7A.js";import{a as A,o as Ne,t as Pe}from"./fetch-CfWGQsiN.js";import{o as Fe,r as Ie}from"./attributes-JykRKwu1.js";import{r as Le}from"./namespaces-Cv6EmzKd.js";import{E as Re,S as ze,_ as Be,a as Ve,d as He,g as Ue,h as We,l as Ge,m as j,p as M,r as Ke,s as qe,t as Je,w as N,x as Ye}from"./manifest-Dl1CKcVL.js";import{a as Xe,i as Ze,o as P,t as Qe}from"./command-BHan4F8-.js";var $e=class{inner;accept;constructor(e,t){this.inner=e,this.accept=t}canConvert(e,t){return this.accept(e)&&this.inner.canConvert(e,t)}canConvertSequence(e,t){return e.every(e=>this.accept(e))&&this.inner.canConvertSequence(e,t)}convert(e,t){return this.inner.convert(e,t)}convertSequence(e,t){return this.inner.convertSequence(e,t)}};function et(e,t={}){let n=t.registry??customElements,r=t.prefix??`mmr`,i=n!==customElements;A.sanitizerConfig=Ne(A.sanitizerConfig,Object.fromEntries(Object.entries(e.attributes).map(([e,t])=>[rt(e,r),t])));let o=e.elements.map(([e,t])=>[e,t,rt(t.name,r)]).filter(([,,e])=>n.get(e)==null).map(([t,o,s])=>we.define(t,{...o,name:s,registry:n,...r!=`mmr`&&e.templates?.[o.name]!=null?{template:e.templates[o.name](r)}:{},...i?{shadowOptions:{mode:`open`,customElementRegistry:n}}:{}}).then(e=>a(e,{prefix:r,registry:n})));return Promise.all(o).then(()=>void 0)}function tt(e,t={}){if(e.only==null)return null;let n=e.prefix??`mmr`,r=new Set,i=e=>{r.has(e)||(r.add(e),t[e]?.forEach(i))};return e.only.map(e=>it(e,n)).forEach(i),r}function nt(e,t,n={}){return et({...e,elements:e.elements.filter(([,e])=>t==null||t.has(e.name))},n)}function rt(e,t=`mmr`){return t+e.slice(3)}function it(e,t){return e.startsWith(`${t}-`)?`mmr`+e.slice(t.length):e}function F(e){let t=window.getComputedStyle(e);var n=e.getBoundingClientRect();let r=e=>e.split(` `).map(parseFloat),[i,a,o,s]=[t.paddingLeft,t.paddingTop,t.paddingRight,t.paddingBottom].map(at);return{columns:r(t.gridTemplateColumns),rows:r(t.gridTemplateRows),columnGap:at(t.columnGap),rowGap:at(t.rowGap),bounds:{clientX:n.x+i,clientY:n.y+a,clientWidth:n.width-i-o,clientHeight:n.height-a-s}}}function at(e){let t=parseFloat(e);return Number.isFinite(t)?t:0}var ot=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?[...e]:typeof e==`string`?e==``?[]:e.split(`,`).map(e=>parseFloat(e)).map(e=>Number.isFinite(e)?e:0):[]}},st=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?e:typeof e==`string`?e.split(`,`).map(e=>e.trim()).filter(e=>e!=``):[]}},ct=class extends g{constructor(...e){super(...e),this.menus=[],this.#e=null,this.drawn=``}#e;get contextMenu(){return this.#e}menusChanged(){this.render()}onConnect(){this.setAttribute(`role`,`menubar`),this.#e??(this.#e=re(this,`context-menu`),this.#e.setAttribute(`exportparts`,Ce.map(e=>e==`menu`?`menu: popup`:e).join(`, `)),this.shadowRoot.append(this.#e)),this.listen(this.bar,`keydown`,e=>this.handleKeydown(e)),this.render()}get buttons(){return Array.from(this.bar?.children??[])}render(){let e=this.menus.map(e=>`${e.id}:${e.label}`).join(`
`);if(this.bar==null||e==this.drawn)return;this.drawn=e;let t=this.buttons.find(e=>e.tabIndex==0)?.dataset.menu??this.menus[0]?.id,n=this.buttons.some(e=>e==this.shadowRoot.activeElement),r=this.menus.map(e=>{let n=document.createElement(`button`);return n.type=`button`,n.setAttribute(`role`,`menuitem`),n.setAttribute(`part`,`menu`),n.setAttribute(`aria-haspopup`,`menu`),n.setAttribute(`aria-expanded`,`false`),n.dataset.menu=e.id,n.textContent=e.label,n.tabIndex=e.id==t?0:-1,n.addEventListener(`click`,()=>this.toggle(n)),n.addEventListener(`pointerenter`,()=>{this.#e?.isOpen&&n.getAttribute(`aria-expanded`)!=`true`&&this.open(n)}),n});!r.some(e=>e.tabIndex==0)&&r[0]!=null&&(r[0].tabIndex=0),this.bar.replaceChildren(...r),n&&r.find(e=>e.tabIndex==0)?.focus()}moveTo(e){this.buttons.forEach(t=>t.tabIndex=t==e?0:-1),e.focus()}toggle(e){e.getAttribute(`aria-expanded`)==`true`?this.#e?.close():this.open(e)}async open(e){let t=this.menus.find(t=>t.id==e.dataset.menu);if(t==null||this.#e==null)return;this.moveTo(e);let n;e.setAttribute(`aria-expanded`,`true`);let r=await this.#e.show({items:t.items(),anchor:e,inside:e,onEdge:e=>n=e});if(e.setAttribute(`aria-expanded`,`false`),r!=null)this.$emit(`mmr-menu-choose`,{menu:t.id,id:r});else if(n!=null){let t=this.buttons,r=je(t,t.indexOf(e)+n);r!=null&&this.open(r)}}handleKeydown(e){let t=this.buttons,n=t.indexOf(e.target);if(n<0)return;let r={ArrowRight:n+1,ArrowLeft:n-1,Home:0,End:t.length-1}[e.key];if(r!=null)this.moveTo(je(t,r));else if(e.key==`ArrowDown`)this.open(t[n]);else return;e.preventDefault()}};k([pe,e(`design:type`,Array)],ct.prototype,`menus`,void 0);var lt={name:`mmr-menubar`,template:E`<div part="bar" ${x(`bar`)}></div>`,styles:S`
:host {
    display: block;
}

[part="bar"] {
    display: flex;
    flex-wrap: wrap;
}

[part="menu"] {
    font: inherit;
    padding: 2px 8px;
    border: 1px solid transparent;
    border-radius: 3px;
    background: none;
    color: inherit;
}

[part="menu"]:hover, [part="menu"][aria-expanded="true"] {
    background: color-mix(in srgb, ${O.accent} 20%, transparent);
}

[part="menu"]:focus-visible {
    outline: 2px solid ${O.accent};
    outline-offset: -2px;
}
`},ut=[[fe,ae],[be,me],[ct,lt]],dt={"mmr-menubar":[`mmr-context-menu`]};function ft(e={}){return nt({elements:ut,attributes:Ge},tt(e,dt),e)}var I=`mmr-context-menu`;function pt(e,t={}){return e==null||e.has(`mmr-context-menu`)?ft({...t,only:[I]}):Promise.resolve()}ft();var mt=[[Ae,le],[ce,ve]];function ht(e={}){return nt({elements:mt,attributes:qe},tt(e),e)}ht();function gt(e,t,n,r,i){let[a,o]=_t(e.clientX-t.bounds.clientX,e.clientWidth,t.columnGap,t.columns,n,i),[s,c]=_t(e.clientY-t.bounds.clientY,e.clientHeight,t.rowGap,t.rows,n,r);return[s,a,c,o]}function _t(e,t,n,r,i,a){let o=0,s=r.length,c=0,l=0,u=n/2;for(let a=0;a<r.length;a++){if(l<e)o=a,c=l;else if((i?e:c)+t<l){s=a;break}l+=r[a]+(a==0||a==r.length-1?u:n)}let d=i?e:c;if(!a){let n=d+t-l;if(n>=1){let e=r[r.length-1];s+=e>0?Math.ceil(n/e):1}else e>l&&(o+=1,s+=1)}return[o+1,s+1]}function vt(e,t,n,r,i){let a=gt(e,t,n,r,i),{bounds:o}=t;return{rowIndex:yt(e.clientY,o.clientY,o.clientHeight,t.rows.length,a[0]),columnIndex:yt(e.clientX,o.clientX,o.clientWidth,t.columns.length,a[1])}}function yt(e,t,n,r,i){return e<t?0:e>t+n?r+1:i}function bt(e,t,n,r){if(e<=0)return-r-n;let i=0;for(let r=0;r<e-1&&r<t.length;r++)i+=t[r]+n;return i}function xt(e=e=>e.after(te(e)),t=[`Mod+D`]){return{id:`copy`,get label(){return b.duplicate},icon:`copy`,run:e,...t==null?{}:{keys:t}}}function St(e=e=>e.remove(),t=[`Delete`,`Backspace`]){return{id:`delete`,get label(){return b.delete},icon:`delete`,run:e,hidesPanel:!0,...t==null?{}:{keys:t}}}var Ct={id:`add`,get label(){return b.add},icon:`add`,keys:[`Mod+Enter`],inContent:!0,run:(e,t)=>t.addItemFromTemplate(e==t?null:e)},wt=[xt(),St(void 0,[`Delete`,`Backspace`])],Tt=[...wt,Ct],Et=[Ct],Dt=new WeakMap;function Ot(e,t){let n=Dt.get(e);if(n==null){let r=e=>Object.assign(Object.defineProperties({},Object.getOwnPropertyDescriptors(e)),{isDisabled:()=>t(),when:()=>!t()}),[i,a]=wt,o=r(Ct),s=[r(i),a];n={item:s,itemWithAdd:[...s,o],addOnly:[o]},Dt.set(e,n)}return n}function kt(e,t,n,r){let i=r==null?{item:wt,itemWithAdd:Tt,addOnly:Et}:Ot(t,r);return e==t?n?i.addOnly:[]:n?i.itemWithAdd:i.item}function L(e,t){let n=e.actionsFor(t);return e.toggleLock==null||e.lockState?.(t)==null?n:[{id:`lock`,get label(){return b.lock},icon:`lock`,keys:[`Mod+Shift+L`],isPressed:t=>e.lockState?.(t)==1,run:t=>{e.toggleLock?.(t)}},...n]}function At(e,t){let n=t.items();return e.composedPath().find(e=>e instanceof Element&&n.includes(e))??(e.composedPath()[0]==t?t:null)}function jt(e){e=e.filter(e=>!B(e));let t=e.find(e=>e.getAttribute(`tabindex`)==`0`);e.forEach((e,n)=>{We(e);let r=e==t||t==null&&n==0?`0`:`-1`;e.getAttribute(`tabindex`)!=r&&e.setAttribute(`tabindex`,r)})}function R(e,t){for(let n of t)B(n)||(We(n),n.setAttribute(`tabindex`,n==e?`0`:`-1`));e instanceof HTMLElement&&e.focus()}function Mt(e,t,n){let r=e.items();return N(e,`move`,()=>e.moveItem(t,n))?(D(b.movedTo(r.indexOf(t)+n+1,r.length)),R(t,e.items()),!0):!1}function Nt(e){return{id:`move`,inContent:!0,keys:e<0?[`Alt+ArrowUp`,`Alt+ArrowLeft`]:[`Alt+ArrowDown`,`Alt+ArrowRight`],run:(t,n)=>{Mt(n,t,e)}}}function Pt(e,t){return{id:`focus`,keys:e,run:(e,n)=>{let r=n.items();R(je(r,t(r.indexOf(e),r.length)),r)}}}var z=()=>t.current?.held?t.current:null;function Ft(e){e.end(null),D(b.putBack)}async function It(e,t,n){if(e.putDownAfter==null)return;if(await e.putDownAfter(t)!=`handled`)return Ft(n);D(b.putDown);let r=e.items();r.includes(n.source)&&R(n.source,r)}var Lt=[Nt(-1),Nt(1),Pt([`ArrowUp`,`ArrowLeft`],e=>e-1),Pt([`ArrowDown`,`ArrowRight`],e=>e+1),Pt([`Home`],()=>0),Pt([`End`],(e,t)=>t-1),{id:`pick-up`,keys:[` `],when:()=>z()==null,run:(e,t)=>{t.pickUpItem?.(e)!=null&&D(b.pickedUp)}},{id:`put-down`,keys:[` `],when:()=>z()!=null,run:(e,t)=>{let n=z();n.source==e?Ft(n):It(t,e,n)}},{id:`put-back`,keys:[`Escape`],when:()=>z()!=null,run:()=>Ft(z())}];function Rt(e,t){if(e.defaultPrevented||o()||!zt(e,t))return!1;let n=At(e,t);if(n==null)return!1;let r=e.composedPath()[0]==n&&!B(n),i=L(t,n),a=[...n==t?[]:Lt,...i].filter(e=>(r||e.inContent)&&(i.includes(e)||(e.when?.(n)??!0)));if(!a.some(t=>P(e,t.keys??[])))return!1;e.preventDefault(),e.stopPropagation();let s=Xe(a,e,n);return s==null||(i.includes(s)?Vt(t,s,n):s.run(n,t)),!0}function zt(e,t){let n=e.composedPath();return n.find(e=>{if(!(e instanceof HTMLElement))return!1;let t=e;return typeof t.items==`function`&&typeof t.actionsFor==`function`&&(t.items().some(e=>n.includes(e))||t.actionsFor(e).length>0)})==t}function B(e){return p(e)||e.matches(`input, textarea, select, button, a[href], summary, audio[controls], video[controls], object, embed, iframe, [role="button"], [contenteditable]:not([contenteditable="false"])`)||[`-svg-canvas`,`-embed`,`-state-counter`].some(t=>e.localName.endsWith(t))}function Bt(e,t,n){return e.isConnected&&n.isConnected&&(n==e||e.items().includes(n))&&(!o()||e.commandsInFill==1)&&(t.when?.(n)??!0)&&!t.isDisabled?.(n)}function Vt(e,t,n){if(!Bt(e,t,n))return!1;if(t.managesChange)return t.run(n,e),!0;let r=e.items(),i=r.indexOf(n),a=N(e,t.id,()=>t.run(n,e)),o=e.items(),s=(a instanceof Element?a:Array.isArray(a)?a[0]:void 0)??o.find(e=>!r.includes(e))??(n.isConnected?void 0:o[i]??o[i-1]??e);return s instanceof HTMLElement&&(o.includes(s)?R(s,o):s.focus()),t.announcement==null?t.id==`lock`?D(e.lockState?.(n)?b.lock:b.unlock):t.id==`copy`||o.length>r.length?D(b.added):o.length<r.length&&D(b.removed):D(t.announcement()),!0}function Ht(e,t,n=At(e,t)){if(e.defaultPrevented||n==null||!zt(e,t)||o()&&!t.commandsInFill||e.composedPath()[0]!=n||B(n))return!1;let r=L(t,n);if(!r.some(t=>P(e,t.keys??[])))return!1;e.preventDefault(),e.stopPropagation();let i=Xe(r,e,n);return i!=null&&Vt(t,i,n),!0}function Ut(e,t){let n=At(e,t);if(e.defaultPrevented||o()||n==null||n==t||!zt(e,t)||e.composedPath()[0]!=n||B(n))return!1;let r=Xe(Lt.filter(e=>e.id==`focus`),e,n);return r!=null&&(e.preventDefault(),e.stopPropagation(),r.run(n,t),!0)}var V=new WeakMap,H=null;function U(e){return H?.host==e?H.menu:null}function Wt(e){return P(e,[`ContextMenu`,`Shift+F10`,`Ctrl+.`])}async function Gt(e,t,n,r=t){if(!e.isConnected||!t.isConnected||t!=e&&!e.items().includes(t)||o()&&!e.commandsInFill)return;let i=L(e,t);if(i.length==0||e.shadowRoot==null)return;H?.menu.close();let a=re(e,`context-menu`);a.setAttribute(`exportparts`,Ce.join(`, `)),e.shadowRoot.append(a),a.list.setAttribute(`aria-label`,b.controls),H={host:e,item:t,menu:a};let s=n=>L(e,t).find(e=>e.id==n.id&&e.label==n.label),c=n=>{let r=s(n);r!=null&&Vt(e,r,t)};try{let o=await a.show({...n==null?{anchor:r}:{anchor:r,...n},items:i.map((n,r)=>({...Ze(n,t),row:n.menuRow,rowLabel:n.menuRowLabel,text:n.menuText,drawing:n.drawing,id:`${r}`,get disabled(){let r=s(n);return r==null||!Bt(e,r,t)},...n.menuRow==null?{}:{onActivate:()=>c(n)}}))});if(o==null)return;let l=i[Number(o)];l!=null&&c(l)}finally{H?.menu==a&&(H=null),a.remove()}}var Kt=class{constructor(e,t=!0){this.host=e,this.manageFocus=t,this.connection=null,this.managed=new Map,this.previous=[],this.focused=null,this.observer=new MutationObserver(()=>this.refresh()),this.cancelPress=null,this.cancelClick=null}connect(){this.disconnect();let e=(this.connection=new AbortController).signal,t=this.host;t.addEventListener(`contextmenu`,e=>{let n=this.target(e);e.defaultPrevented||n==null||(e.preventDefault(),e.stopPropagation(),this.cancelPress?.(),Gt(t,n,{x:e.clientX,y:e.clientY},this.anchor(e,n)))},{signal:e}),t.addEventListener(`keydown`,e=>{if(e.defaultPrevented||!Wt(e))return;let n=this.target(e);n!=null&&(e.preventDefault(),e.stopPropagation(),e.repeat||Gt(t,n,void 0,this.anchor(e,n)))},{signal:e}),t.addEventListener(`pointerdown`,e=>this.longPress(e),{signal:e}),t.addEventListener(`focusin`,e=>{let n=t.items().filter(e=>!B(e)),r=n.find(t=>e.composedPath().includes(t));if(r!=null&&this.manageFocus&&!o()){this.focused=r;for(let e of n)this.write(e,`tabindex`,e==r?`0`:`-1`)}},{signal:e}),t.addEventListener(`focusout`,e=>{this.focused!=null&&e.relatedTarget instanceof Node&&!this.focused.contains(e.relatedTarget)&&U(t)==null&&(this.focused=null)},{signal:e}),this.observer.observe(t,{childList:!0}),ne(()=>{o()&&!t.commandsInFill&&U(t)?.close(),this.refresh()},e),this.refresh()}disconnect(){this.cancelPress?.(),this.cancelClick?.abort(),this.connection?.abort(),this.connection=null,this.observer.disconnect(),U(this.host)?.close();for(let e of this.managed.keys())this.restore(e);this.previous=[],this.focused=null}refresh(e){if(!this.connection)return;let t=this.host,n=this.manageFocus?(e??t.items()).filter(e=>!B(e)):[],r=V.get(t)==null||V.get(t)==this,i=n.length>0?n:this.manageFocus&&r?[t]:[];for(let e of this.managed.keys())i.includes(e)||this.restore(e);for(let e of i)this.remember(e,`tabindex`),e==t&&this.write(e,`tabindex`,o()?`-1`:`0`),B(e)||((!e.hasAttribute(`aria-keyshortcuts`)||this.managed.get(e)?.get(`aria-keyshortcuts`)===null)&&this.write(e,`aria-keyshortcuts`,[Qe({keys:[`ContextMenu`,`Shift+F10`,`Ctrl+.`]}),...L(t,e).map(Qe)].filter(Boolean).join(` `)),(!e.hasAttribute(`aria-description`)||this.managed.get(e)?.get(`aria-description`)===null)&&this.write(e,`aria-description`,b.itemHelp));if(o()?n.forEach(e=>this.write(e,`tabindex`,`-1`)):jt(n),H?.host==t&&!t.items().includes(H.item)&&H.item!=t&&H.menu.close(),this.focused!=null&&!n.includes(this.focused)){let e=this.previous.indexOf(this.focused),r=t.ownerDocument.activeElement;if(r==t.ownerDocument.body||r==t){let r=n[e]??n[e-1]??(o()?null:t);r instanceof HTMLElement&&r.focus()}this.focused=null}this.previous=n}remember(e,t){let n=V.get(e);n!=null&&n!=this&&n.restore(e),V.set(e,this);let r=this.managed.get(e);r??this.managed.set(e,r=new Map),r.has(t)||r.set(t,e.getAttribute(t))}write(e,t,n){this.remember(e,t),Ue(e,[t]),e.getAttribute(t)!=n&&e.setAttribute(t,n)}restore(e){for(let[t,n]of this.managed.get(e)??[])n==null?e.removeAttribute(t):e.setAttribute(t,n);this.managed.delete(e),V.get(e)==this&&V.delete(e)}target(e){let t=this.host;if(!zt(e,t)||o()&&!t.commandsInFill)return null;let n=e.composedPath();if(n.some(e=>e instanceof be))return null;let r=t.items(),i=n.find(e=>e instanceof Element&&r.includes(e))??t,a=n.slice(0,n.indexOf(i)),s=e instanceof KeyboardEvent&&P(e,`Ctrl+.`);return!t.commandsInFill&&!s&&[...a,i].some(e=>e instanceof Element&&(B(e)||e.localName.endsWith(`-svg-canvas`)))?null:L(t,i).length>0?i:null}anchor(e,t){return this.host.commandsInFill?e.composedPath().find(e=>e instanceof Element&&e.hasAttribute(`data-state`))??t:t}longPress(e){if(e.pointerType!=`touch`||e.defaultPrevented)return;let t=this.target(e);if(t==null)return;this.cancelPress?.();let n=this.anchor(e,t),r=new AbortController,i=setTimeout(()=>{r.abort(),this.cancelPress=null,Gt(this.host,t,{x:e.clientX,y:e.clientY},n),this.cancelClick?.abort();let i=this.cancelClick=new AbortController,a=AbortSignal.any([i.signal,this.connection.signal]);document.addEventListener(`click`,e=>{e.composedPath().includes(t)&&!e.composedPath().includes(U(this.host))&&(e.preventDefault(),e.stopImmediatePropagation()),i.abort()},{capture:!0,signal:a}),document.addEventListener(`pointerdown`,()=>i.abort(),{once:!0,signal:a})},500),a=t=>{t.pointerId==e.pointerId&&(t.type!=`pointermove`||Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)>10)&&this.cancelPress?.()};this.cancelPress=()=>{clearTimeout(i),r.abort(),this.cancelPress=null};for(let e of[`pointerup`,`pointermove`,`pointercancel`])document.addEventListener(e,a,{signal:r.signal})}},qt=[`grid-column-start`,`grid-column-end`,`grid-row-start`,`grid-row-end`];function W(e,{start:t=!0,end:n=!0}={}){(e instanceof HTMLElement||e instanceof SVGElement||e instanceof MathMLElement)&&(t&&(e.style.gridColumnStart=``,e.style.gridRowStart=``),n&&(e.style.gridColumnEnd=``,e.style.gridRowEnd=``))}function Jt(e,t,n,r,i){let a=0,o=0;for(let i=e;i<t.length&&a<r;i++)a+=t[i],i!=e&&(a+=n),o++;return o==0?Qt(r,i,n):(a<r&&(o+=Math.ceil((r-a-.5)/(i+n))),o)}function Yt(e){return e.style.gridRowStart!=``||e.style.gridColumnStart!=``}function Xt(e){let t=e.map(e=>{let t=e.style.width==``,n=e.style.height==``;return t&&(e.style.width=`max-content`),n&&(e.style.height=`max-content`),{element:e,width:t,height:n}}),n=e.map(e=>e.getBoundingClientRect());for(let{element:e,width:n,height:r}of t)n&&(e.style.width=``),r&&(e.style.height=``);return n}function Zt(e,{minColumnWidth:t,minRowHeight:n,columnGap:r,rowGap:i}){return{columnEnd:`span ${Qt(e.width,t,r)}`,rowEnd:`span ${Qt(e.height,n,i)}`}}function Qt(e,t,n){let r=Math.ceil((e+n-.5)/(t+n));return Math.max(1,r)}var G=u({pin:`Pin to position in cell`,cellMovedTo:(e,t)=>`Cell moved to position ${e} of ${t}`,movedIntoCell:e=>`Moved into cell ${e}`,cellDeleted:`Cell deleted`,cellCopied:`Cell copied`,cellOf:(e,t)=>`Cell ${e} of ${t}`}),$t=xt((e,t)=>t.handleCopyButton(e)),en={id:`pin`,get label(){return G.pin},icon:`pin`,isPressed:e=>Yt(e),run:(e,t)=>t.handlePinButton(e)},tn=[$t,St()],nn=[$t,St(),en],rn=[{...xt((e,t)=>t.copyContentOf(e),[`Mod+D`]),announcement:()=>G.cellCopied},{...St((e,t)=>t.deleteContentOf(e),[`Delete`,`Backspace`]),announcement:()=>G.cellDeleted}];async function an(e,t){try{let n=e.clipboardItems?.(t)??[t];await navigator.clipboard.write([new ClipboardItem({[h.html]:new Blob([n.map(e=>e.outerHTML).join(``)],{type:h.html}),[h.plain]:new Blob([n.map(e=>e.textContent??``).join(`
`)],{type:h.plain})})])}catch(t){ye(e,t)}}async function on(e,t){try{let n=await l(await navigator.clipboard.read());if(!e.isConnected||t!=e&&!e.items().includes(t)||o())return;let r=await e.pasteItems(n,t);r[0]!=null&&R(r[0],e.items())}catch(t){ye(e,t)}}var sn=[{id:`clipboard-copy`,get label(){return b.copy},icon:`copy`,keys:[`Mod+C`],managesChange:!0,when:()=>typeof navigator.clipboard?.write==`function`&&typeof ClipboardItem<`u`,run:(e,t)=>{an(t,e)}},{id:`paste`,get label(){return b.paste},icon:`paste`,keys:[`Mod+V`],managesChange:!0,when:()=>typeof navigator.clipboard?.read==`function`,run:(e,t)=>{on(t,e)}}],cn=new WeakMap;function ln(e,t,n){let r=cn.get(e);r??cn.set(e,r=new WeakMap);let i=r.get(n);if(i==null){let t={...sn[1],get label(){return b.paste},isDisabled:()=>e.full==1};i={item:[...n,sn[0],t],host:[...n,t]},r.set(n,i)}return t==e?i.host:i.item}var K={gridCellPadding:`--padding`,gridCellGap:`--grid-gap`,gridCellColumnWidth:`--grid-column-width`,gridCellRowHeight:`--grid-row-height`},un={column:{tracks:`columns`,gap:`columnGap`,size:`width`,start:`gridColumnStart`,end:`gridColumnEnd`},row:{tracks:`rows`,gap:`rowGap`,size:`height`,start:`gridRowStart`,end:`gridRowEnd`}};function dn(e,t,n,r,i,a){let{tracks:o,gap:s}=un[e];if(t!=null&&t!=0)return{start:t,span:Jt(t-1,n[o],n[s],r,i)};let c=Qt(r,i,n[s]);if(t==null)return{start:void 0,span:c};let l=1+a[e];return a[e]=Math.max(a[e],c),{start:l,span:c}}function fn(e,t,n,r){let i=0,a=0;for(;a<e.length;a++)if(e[a]!=0){if(i+=e[a],n+i>=r)break;i+=t}return a}function pn(e,t){return e!=null&&Math.abs(e.width-t.width)<.01&&Math.abs(e.height-t.height)<.01}var q=class extends g{constructor(...e){super(...e),this.locked=!1,this.slotSizeObserver=new ResizeObserver(()=>{document.timeline.currentTime!==this.relaidAt&&this.relayout()}),this.relaidAt=null,this.dropZone=null,this.resizeFrame=new i(()=>{this.relayout(),this.relaidAt=document.timeline.currentTime}),this.itemInteractions=new Kt(this),this.drawnSizes=new WeakMap,this.slotChangeTimeout=null}lockedChanged(){this.setState(_.locked,this.locked)}onDisconnect(){this.resizeFrame.cancel()}onConnect(){this.use(this.itemInteractions),this.listen(this,`keydown`,e=>{if(Ht(e,this)||Ut(e,this))return;let t=e.composedPath()[0];!e.defaultPrevented&&!this.fill&&P(e,`Escape`)&&t instanceof HTMLElement&&!B(t)&&this.items().includes(t)&&(e.preventDefault(),e.stopPropagation(),this.focus())}),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,de.resizing,()=>this.resizeFrame.schedule()),this.observe(this.slotSizeObserver,this),this.dropZone??=this.createDropZone(this.cellHost),this.use(this.dropZone),this.refreshPinnedState()}relayout(){this.recalculateGrid()}items(){return c(this.slotElement)}actionsFor(e){return e==this?[]:ln(this,e,this.holdsSingleElement()?tn:nn)}async pasteItems(e,t){let n=[];return await this.dropZone?.inputs(e,{validate:()=>this.isConnected&&!o()&&this.items().includes(t),before:()=>this.fixateSingleElementSpan(),resolveDrop:m(e=>{let r=Me(e,this.getRootNode({composed:!0}));for(let e of r)W(e,{end:!1}),e.slot=this.slotName??``,this.cellHost.adopt(e),t.after(e),j(e),t=e;return n.push(...r),!0})}),n}lockState(e){return e==this?null:this.holdsSingleElement()?this.locked:M(e)}holdsSingleElement(){return this.items().length==1}toggleLock(e){this.holdsSingleElement()?this.cellHost.toggleLockOf(this):Be(e)}handlePinButton(e){Yt(e)?this.unlockElement(e):this.lockElement(e),this.refreshPinnedState()}refreshPinnedState(){let e=this.items().some(e=>Yt(e));this.setState(_.hasPinned,e)}handleCopyButton(e){if(this.holdsSingleElement())return this.cellHost.copyContentOf(this);let t=te(e);return W(t,{end:!1}),e.after(t),t}fixateSingleElementSpan(){let e=this.items();if(e.length!=1)return;let t=e[0],{columnEnd:n,rowEnd:r}=Zt(t.getBoundingClientRect(),this.getGridParameters());t.style.gridColumnEnd=n,t.style.gridRowEnd=r,t.style.gridColumnStart=`1`,t.style.gridRowStart=`1`,this.slotElement.classList.remove(`one-element`)}lockElement(e){let t=e.getBoundingClientRect(),{columns:n,rows:r,columnGap:i,rowGap:a,bounds:o}=F(this.slotElement);e.style.gridColumnStart=`${fn(n,i,o.clientX,t.left)+1}`,e.style.gridRowStart=`${fn(r,a,o.clientY,t.top)+1}`}unlockElement(e){let t=this.items().filter(t=>!Yt(t)&&t!=e),n=e.getBoundingClientRect(),r=n.left+n.width,i=n.top+n.height,a=e=>Math.abs(e.right-r)+Math.abs(e.top-i),o=t.map(e=>({element:e,bbox:e.getBoundingClientRect()})).filter(({bbox:e})=>e.left>=r&&e.top>=n.top||e.top>n.top).reduce((e,t)=>e==null||a(t.bbox)<a(e.bbox)?t:e,void 0)?.element;o?o.before(e):this.cellHost.adopt(e),W(e,{end:!1})}recalculateGrid(){let e=this.getGridParameters(),t=this.items();if(t.length>1){let n=t.filter(e=>!Yt(e)),r=n.map(e=>e.getBoundingClientRect()),i=n.filter((e,t)=>!pn(this.drawnSizes.get(e),r[t])),a=Xt(i);i.forEach((t,n)=>{let{columnEnd:r,rowEnd:i}=Zt(a[n],e);t.style.gridColumnEnd!=r&&(t.style.gridColumnEnd=r),t.style.gridRowEnd!=i&&(t.style.gridRowEnd=i)});for(let e of i)this.drawnSizes.set(e,e.getBoundingClientRect())}else t.length==1&&W(t[0])}slotChanged(e){this.slotChangeTimeout??=setTimeout(()=>{this.slotChangeTimeout=null;let e=this.items();if(e.forEach(We),e.length<2){this.slotElement.classList.add(`one-element`);for(let t of e)W(t)}else this.slotElement.classList.remove(`one-element`);this.refreshPinnedState(),this.itemInteractions.refresh()},0)}handleDragStart(e){let t=He(e.composedPath())??e.composedPath()[0];if(t instanceof HTMLElement){let n=t,r=this.items().includes(t);if(r||t==this){if(this.locked&&this.holdsSingleElement()){e.preventDefault();return}this.internals.states.add(_.dragging)}r&&(this.cellHost.dragSource.handleDragStart(e,this,{content:n,source:this.slotElement,onLeave:e=>e.forEach(e=>W(e))})?.ended.then(()=>this.internals.states.delete(_.dragging)),e.stopPropagation())}}get slotName(){return this.querySelector(`slot`)?.name}handleDragEnd(e){this.internals.states.delete(_.dragging)}createDropZone(e){let t=e.cellPlaceholder;return new ee(this,this.internals,{handler:e.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>{this.internals.states.add(_.dragover),t.showInCell(e)},update:e=>t.paint(e),hide:()=>{this.internals.states.delete(_.dragover),t.hideInCell()},isVisible:()=>t.isVisible()})}async handleDrop(e){if(this.dropZone==null)return;let t={column:0,row:0},n=new Set;await this.dropZone.drop(e,{before:()=>{let t=this.items(),{minRowHeight:n,minColumnWidth:r}=this.getGridParameters();this.fixateSingleElementSpan();let{rowIndex:i,columnIndex:a,gridState:o}=this.calculatePlaceholderCell(e.clientX,e.clientY);return{slotElements:t,minRowHeight:n,minColumnWidth:r,rowIndex:i,columnIndex:a,gridState:o}},resolveDrop:m((e,{gridState:r,columnIndex:i,rowIndex:a,minColumnWidth:o,minRowHeight:s})=>{let c={gridState:r,minColumnWidth:o,minRowHeight:s,columnIndex:i,rowIndex:a};for(let i of e){n.add(i);let e=this.appendDropToGrid(i,c,t),a=e.columnStart==null?void 0:e.columnStart+e.columnSpan;c={...c,columnIndex:a!=null&&a<=r.columns.length?a:void 0,rowIndex:e.rowStart}}return!0}),after:({slotElements:e})=>{e=e.filter(e=>!n.has(e));for(let n of[`row`,`column`]){let r=un[n].start;if(t[n]>0)for(let i of e.filter(e=>e.style[r]))i.style[r]=`${parseInt(i.style[r])+t[n]}`}}})}appendDropToGrid(e,t,n){let{gridState:r}=t;e.slot=this.slotName??``,this.cellHost.adopt(e);let[i]=Xt([e]),a=(t,a,o)=>{let{size:s,start:c,end:l}=un[t],u=dn(t,a,r,i[s],o,n);return e.style[c]=u.start==null?``:`${u.start}`,e.style[l]=i[s]>0?`span ${u.span}`:``,u},o=a(`column`,t.columnIndex,t.minColumnWidth),s=a(`row`,t.rowIndex,t.minRowHeight);return j(e),{columnStart:o.start,columnSpan:o.span,rowStart:s.start}}getGridParameters(){let e=window.getComputedStyle(this.slotElement),t=parseFloat(e.getPropertyValue(K.gridCellColumnWidth));return{minRowHeight:parseFloat(e.getPropertyValue(K.gridCellRowHeight)),minColumnWidth:t,columnGap:parseFloat(e.columnGap),rowGap:parseFloat(e.rowGap)}}planDrop(e,t,n=F(this.slotElement)){let{rowIndex:r,columnIndex:i}=this.calculatePlaceholderCell(e,t,n),{width:a,height:o}=this.cellHost.cellPlaceholder.size();return{left:n.bounds.clientX+bt(i,n.columns,n.columnGap,a),top:n.bounds.clientY+bt(r,n.rows,n.rowGap,o)}}measureFineGrid(){if(!this.slotElement.classList.contains(`one-element`))return null;let[e]=this.items(),t=qt.map(t=>e.style.getPropertyValue(t));this.fixateSingleElementSpan();let n=F(this.slotElement);return qt.forEach((n,r)=>e.style.setProperty(n,t[r])),this.slotElement.classList.add(`one-element`),n}calculatePlaceholderCell(e,t,n=F(this.slotElement)){let{width:r,height:i}=this.cellHost.cellPlaceholder.size();return{gridState:n,...vt({clientX:e,clientY:t,clientWidth:r,clientHeight:i},n,!1,!1,!1)}}};k([w({attribute:Ie,mode:`boolean`}),e(`design:type`,Boolean)],q.prototype,`locked`,void 0);var mn={name:`mmr-dynamic-grid-cell`,template:E`
    <slot part="content" ${x(`slotElement`)} @slotchange="${(e,t)=>e.slotChanged(t.event)}"></slot>
    `,styles:S`
:host {
    ${K.gridCellPadding}: 10px;
    ${K.gridCellGap}: 10px;
    ${K.gridCellColumnWidth}: 10px;
    ${K.gridCellRowHeight}: 10px;
}

slot:hover {
    background: color-mix(in srgb, ${O.shade} 50%, transparent)
}

slot {
    grid-auto-flow: dense;
    grid-template-columns: repeat(auto-fit,  minmax(var(${K.gridCellColumnWidth}),auto));
    grid-template-rows: repeat(auto-fit,  minmax(var(${K.gridCellRowHeight}),auto));
    /*Past the one repetition an auto-height cell gets, rows are implicit: the same minimum, so they don't shrink under an item spanning them*/
    grid-auto-columns: minmax(var(${K.gridCellColumnWidth}),auto);
    grid-auto-rows: minmax(var(${K.gridCellRowHeight}),auto);
    /*Auto tracks would stretch over the free space, and each drop changes how much there is, moving the dropped item off the track its placeholder showed*/
    justify-content: start;
    align-content: start;
    display: grid;
    padding: var(${K.gridCellPadding});
    grid-gap: var(${K.gridCellGap});
}

slot.one-element{
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
}

:host {
    position: relative;
}

slot::slotted(:focus-visible) {
    outline: ${O.focusRing};
    outline-offset: -2px;
}

/*What a cell's state looks like: a lock in the corner of a locked cell, a pin on one holding pinned items, and the pinned items outlined*/
:host(:state(locked))::after,
:host(:state(has-pinned))::before {
    content: "";
    position: absolute;
    top: 3px;
    width: 14px;
    height: 14px;
    pointer-events: none;
    opacity: 0.7;
    background: center / contain no-repeat;
}

:host(:state(locked))::after {
    right: 3px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='5' y='11' width='14' height='10' rx='2'/%3E%3Cpath d='M8 11V7a4 4 0 0 1 8 0v4'/%3E%3C/svg%3E");
}

:host(:state(has-pinned))::before {
    left: 3px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 17v5'/%3E%3Cpath d='M8 3h8l-1 7 3 3H6l3-3z'/%3E%3C/svg%3E");
}

:host(:hover) slot::slotted([style*="grid-row-start"]),
:host(:hover) slot::slotted([style*="grid-column-start"]) {
    outline: 1px dashed ${O.accent};
    outline-offset: -1px;
}

@media (forced-colors: active) {
    slot::slotted(:focus-visible) { outline-color: Highlight; }
}

@media print {
    :host::before, :host::after {
        display: none;
    }
    slot::slotted(*) {
        outline: none !important;
    }
}

`},hn=[`block`,`flow-root`,`inline-block`,`list-item`,`table`,`inline-table`,`table-row-group`,`grid`,`inline-grid`],gn=e=>e.getBoundingClientRect();function _n(e,t,n,r,i=gn){let a,o;if(typeof e.computedStyleMap==`function`){let t=e.computedStyleMap();a=t.get(`display`)?.toString(),o=t.get(`flex-direction`)?.toString()}else{let t=window.getComputedStyle(e);a=t.display,o=t.flexDirection}let s=!0,c=!1,l=a!=null&&hn.includes(a);l?s=!1:(a==`flex`||a==`inline-flex`)&&((o==`row-reverse`||o==`column-reverse`)&&(c=!0),s=o?.startsWith(`row`)??!1);let u=e=>c?t[t.length-1-e]:t[e],d=vn(t,n,r,s,l,c,i),f=typeof d==`number`?u(d):void 0,p;if(typeof d==`number`){let e=i(f),{along:t}=J(e.left,e.top,e.width,e.height,s);p=J(n,r,0,0,s).along.start<=(t.start+t.end)/2?d-1:d}else p=d[0];let[m,h]=c?[u(p+1),u(p)]:[u(p),u(p+1)];return{previousElement:m,nextElement:h,...f?{hoveredElement:f}:{},flowDirectionX:s,reversedOrder:c}}function J(e,t,n,r,i){let a={start:e,end:e+n},o={start:t,end:t+r};return i?{along:a,across:o}:{along:o,across:a}}function vn(e,t,n,r,i,a=!1,o=gn){let s=0,c=e.length-1,l=c,u=J(t,n,0,0,r),d=s,f=c,p=t=>{let n=o(e[a?l-t:t]);return J(n.left,n.top,n.width,n.height,r)},m=(e,t)=>e.start<=t&&t<=e.end;for(;s<=c;){let e=s+Math.floor((c-s)/2),{along:t,across:n}=p(e);if(i&&m(t,u.along.start)){let n=e=>m(p(e).along,u.along.start);for(let t=e;t>=0&&n(t);t--)if(m(p(t).across,u.across.start))return t;for(let t=e+1;t<=l&&n(t);t++)if(m(p(t).across,u.across.start))return t;return u.along.start<=(t.start+t.end)/2?[e-1,e]:[e,e+1]}if(m(n,u.across.start)&&m(t,u.along.start))return e;!i&&n.end<u.across.start?s=e+1:!i&&u.across.start<n.start?c=e-1:t.end<u.along.start?s=e+1:u.along.start<t.start&&(c=e-1),s!=c&&(d=s,f=c)}return d<f?[d,f]:[f,d]}function yn(e,t){if(e instanceof HTMLElement&&e.offsetParent==t)return e;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();return{offsetLeft:n.left-r.left-t.clientLeft+t.scrollLeft,offsetTop:n.top-r.top-t.clientTop+t.scrollTop,offsetWidth:n.width,offsetHeight:n.height}}function bn(e,t,n,r,i){if(i&&(i==t||i==n)){let t=yn(i,e);return{left:t.offsetLeft,top:t.offsetTop,width:t.offsetWidth,height:t.offsetHeight}}let a=e=>J(e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight,r),o=t&&a(yn(t,e)),s=n&&a(yn(n,e)),{along:c,across:l}=J(0,0,e.offsetWidth,e.offsetHeight,r);o&&s?s.along.start<=o.along.start?(c={start:0,end:s.along.start},l=s.across):(c={start:o.along.end,end:s.along.start},l={start:Math.min(o.across.start,s.across.start),end:Math.max(o.across.end,s.across.end)}):o?(c={start:o.along.end,end:c.end},l=o.across):s&&(c={start:0,end:s.along.start},l=s.across);let[u,d]=r?[c,l]:[l,c];return{left:u.start,top:d.start,width:Math.max(5,u.end-u.start),height:Math.max(5,d.end-d.start)}}function xn(e){return e.reversedOrder?[e.nextElement,e.previousElement]:[e.previousElement,e.nextElement]}function Sn(e,t,n,r){_e(e,bn(t,...xn(n),n.flowDirectionX,r))}var Cn=3;function wn(e,t,n,r){let{left:i,top:a,width:o,height:s}=bn(t,...xn(n),n.flowDirectionX,r);n.flowDirectionX?(i=i+o/2-Cn/2,o=Cn):(a=a+s/2-Cn/2,s=Cn),_e(e,{left:i,top:a,width:o,height:s})}function Tn(e,t,n,r){let i=!1,a=t;for(let t of e)i=r(t,a,n)||i,a=t;return i}function En(e,t,n,r){return t==n||t==r?!1:(n==null?r==null?e.append(t):r.before(t):n.after(t),!0)}var Dn=class extends g{constructor(...e){super(...e),this.dragSource=new De,this.zone=null,this.maxItems=null,this.itemInteractions=new Kt(this)}get dropZone(){return this.zone??=new ee(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),update:e=>this.updateDropPlaceholder(e)})}get full(){return this.maxItems!=null&&this.items().length>=this.maxItems}hasRoomFor(e,t=!1){if(this.maxItems==null)return!0;let n=this.items(),r=t?e.length:e.filter(e=>!n.includes(e)).length;return n.length+r<=this.maxItems}onConnect(){this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,()=>this.handleDragEnd()),this.use(this.itemInteractions),this.listen(this,`keydown`,e=>Rt(e,this)),this.use(this.dropZone)}handleDragStart(e){return this.dragSource.handleDragStart(e,this)}handleDragEnd(){this.dropZone.hideDropPlaceholder()}takesDrop(e,t,n){return this.hasRoomFor(e,n)}async handleDrop(e){let t=this.dropGap(e);if(t==null)return;let n=d(e)==`copy`;await this.dropZone.drop(e,this.dropInto(t,n))}async pasteItems(e,t){let n=this.items(),r={previousElement:t==this?n.at(-1):t,nextElement:n[n.indexOf(t)+1],flowDirectionX:!1},i=[];return await this.dropZone.inputs(e,{validate:e=>this.isConnected&&!o()&&(t==this||this.items().includes(t))&&this.takesDrop(e,r,!1),resolveDrop:m(e=>{let t=Me(e,this.getRootNode()),n=Tn(t,r.previousElement,r.nextElement,(e,t,n)=>this.insertOne(e,t,n));return n&&i.push(...t),n})}),i}dropInto(e,t){let{previousElement:n,nextElement:r}=e;return{validate:n=>this.takesDrop(n,e,t),resolveDrop:m(e=>Tn(e,n,r,(e,t,n)=>this.insertOne(e,t,n)))}}pickUpItem(e){return e instanceof HTMLElement&&!M(e)?this.dragSource.hold(this,e):void 0}putDownAfter(e){let t=this.items(),n={previousElement:e,nextElement:t[t.indexOf(e)+1],flowDirectionX:!1};return this.dropTarget.handleHeld(this.dropZone,this.dropInto(n,!1))}updateDropPlaceholder(e){let t=this.dropGap(e);t!=null&&wn(this.placeholder,this,t,e.session?.content.root)}moveItem(e,t){return kn(this.items(),e,t)}moveItemAlong(e,t){return Mt(this,e,t)}removeItem(e){e.remove()}lockState(e){return e==this?null:M(e)}toggleLock(e){Be(e)}};k([w({attribute:`max-items`,converter:C}),e(`design:type`,Object)],Dn.prototype,`maxItems`,void 0);function On(e){e.hasAttribute(`draggable`)||j(e)}function kn(e,t,n){let r=e[e.indexOf(t)+n];return r==null||M(t)||M(r)?!1:(n>0?r.after(t):r.before(t),!0)}var An=E`
    <slot></slot>
    <div id="placeholder" ${x(`placeholder`)} part="placeholder insertion-marker"></div>
    `,jn=S`
#placeholder {
    position: absolute;
    display: none;
    pointer-events: none;
    background: ${O.accent};
    border-radius: 2px;
}

@media print {
    #placeholder {
        display: none !important;
    }
}

:host(:state(dragover)) #placeholder {
    display: block;
}
`,Y={gridCellPadding:`--cell-padding`,gridCellGap:`--cell-grid-gap`,gridCellDragoverBackground:`--cell-dragover-background`},Mn={width:50,height:50},X=class e extends g{acceptChanged(){this.dropTarget.parser=v.get(y.htmlFlow).accepting(this.accept)}columnsChanged(){this.applyColumns()}applyColumns(){this.grid?.style.setProperty(`--mmr-grid-columns`,`${Math.max(1,Math.floor(this.columns??1))}`)}constructor(){super(),this.dropTarget=new Se(v.get(y.htmlFlow),v.converter(y.htmlFlow)),this.accept=null,this.dragSource=new De,this.dropZone=new ee(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>this.showPlaceholder(e),update:e=>this.paintPlaceholder(e),hide:()=>this.removePlaceholder(),isVisible:()=>this.placeholderIsVisible()}),this.cellPlaceholder={showInCell:e=>{this.showPlaceholder(e),this.placeholder.classList.add(`dragging`)},hideInCell:()=>{this.placeholder.classList.remove(`dragging`),this.forgetDrag()},paint:e=>this.paintPlaceholder(e),isVisible:()=>this.placeholderIsVisible(),size:()=>({width:parseFloat(this.placeholder.style.width),height:parseFloat(this.placeholder.style.height)})},this.order=[],this.locked=[],this.direction=`row`,this.reverse=!1,this.justify=`space-between`,this.columns=null,this.itemInteractions=new Kt(this),this.indexed=null,this.slotIndex=1,this.showPlaceholderTimeout=null,this.dragMetrics=null,this.forgetMetrics=()=>{this.dragMetrics=null},this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null,this.childrenObserver=new MutationObserver(t=>this.withSlotsIndexed(()=>{for(let n of t)if(n.target instanceof e)for(let e of n.addedNodes)n.target.appendNodeInSlot(e)})),this.gridObserver=new MutationObserver(()=>{this.markFirstAndLastCells(),this.refreshTabStops(),this.order=this.slots().map(e=>e.name)})}markFirstAndLastCells(){let e=Array.from(this.grid.children);e.forEach((t,n)=>{t.part.toggle(`first`,n==0),t.part.toggle(`last`,n==e.length-1)})}items(){return this.getCells()}actionsFor(e){return ln(this,e,e instanceof q?rn:[])}clipboardItems(e){return e instanceof q?e.items():[]}async pasteItems(e,t){let n=[];return await this.dropZone.inputs(e,{validate:()=>this.isConnected&&!o()&&(t==this||this.items().includes(t)),resolveDrop:m(e=>{let r=Me(e,this.getRootNode());return r.forEach(e=>W(e)),n.push(this.insertItem(r,t==this?this.getCells().at(-1):t)),!0})}),n}lockState(e){return e instanceof q?e.locked:null}toggleLock(e){e instanceof q&&this.toggleLockOf(e)}copyCell(e){let t=this.resolveCell(e);if(t==null)return null;let n=N(this,`copy`,()=>this.copyContentOf(t));return D(G.cellCopied),this.focusCell(n),n}deleteCell(e){let t=this.resolveCell(e);if(t==null)return!1;let n=this.getCells(),r=n.indexOf(t),i=n[r+1]??n[r-1];return N(this,`delete`,()=>this.deleteContentOf(t)),D(G.cellDeleted),i!=null&&this.focusCell(i),!0}toggleCellLock(e){let t=this.resolveCell(e);return t==null?null:N(this,`lock`,()=>this.toggleLockOf(t))}copyContentOf(e){return this.insertItem(Me(e.items()),e)}deleteContentOf(e){for(let t of e.items())t.remove();e.remove()}adopt(e){this.append(e)}toggleLockOf(e){return e.locked=!e.locked,this.locked=this.getCells().filter(e=>e.locked).map(e=>e.slotName).filter(e=>e!=null),e.locked}lockedChanged(e,t){this.applyLockedCells()}applyLockedCells(){if(this.grid)for(let e of this.getCells())this.applyLockedState(e)}applyLockedState(e){let t=e.slotName;e.locked=t!=null&&this.locked.includes(t),e.setAttribute(`draggable`,e.locked||this.fill?`false`:`true`)}onModeChange(){this.applyLockedCells()}orderChanged(e,t){(e==null||t==null||e?.length!=t?.length||e.some((e,n)=>e!=t[n]))&&this.sortSlotsByOrder()}appendNodeInSlot(e){if(e instanceof Element){if(e.localName==`template`)return;if(e.slot==``&&(e.slot=this.generateSlotName()),this.findSlot(e.slot)==null){let{cell:t}=this.createSlot(e.slot);this.grid.insertBefore(t,this.cellAfterInOrder(e.slot))}}}cellAfterInOrder(e){if(!this.order.includes(e))return null;let t=new Set(this.order.slice(this.order.indexOf(e)+1));return this.getCells().find(e=>t.has(e.slotName))??null}findSlot(e){return this.indexed==null?this.slots().find(t=>t.name==e):this.indexed.slots.get(e)}indexSlots(){return{slots:new Map(this.slots().map(e=>[e.name,e])),reserved:new Set([...this.locked,...this.order])}}withSlotsIndexed(e){if(this.indexed!=null)return e();this.indexed=this.indexSlots();try{e()}finally{this.indexed=null}}createSlot(e){let t=document.createElement(`slot`);t.addEventListener(`slotchange`,this.slotChanged),t.name=e,this.indexed?.slots.set(e,t);let n=re(this,`dynamic-grid-cell`);return n.appendChild(t),this.applyLockedState(n),n.cellHost=this,n.part.add(`cell`),n.tabIndex=-1,n.setAttribute(`role`,`group`),n.setAttribute(`exportparts`,Ce.join(`, `)),{cell:n,slot:t}}slotChanged(e){Nn(this)}slots(){return Array.from(this.grid.querySelectorAll(`slot`))}generateSlotName(){let{slots:e,reserved:t}=this.indexed??this.indexSlots(),n;do n=`slot${this.slotIndex++}`;while(e.has(n)||t.has(n));return n}placeholderIsVisible(){return this.internals.states.has(_.dragover)||this.placeholder.classList.contains(`dragging`)}showPlaceholder(e){this.showPlaceholderTimeout??=setTimeout(()=>{this.showPlaceholderTimeout=null,this.internals.states.add(_.dragover),this.paintPlaceholder(e)},20),this.setPlaceholderSizeToContent(e,this.placeholder)}metricsOf(e){this.dragMetrics??=new Map;let t=this.dragMetrics.get(e);return t??(t={rect:e.getBoundingClientRect(),fineGrid:e.measureFineGrid()},this.dragMetrics.set(e,t)),t}paintPlaceholder(e){let{clientX:t,clientY:n,currentTarget:r}=e;if(this.lastClientX==t&&this.lastClientY==n&&this.lastTarget==r)return;this.lastClientX=t,this.lastClientY=n,this.lastTarget=r;let i=this.planGap(t,n),{hoveredElement:a}=i;a&&r==a?this.showGridCellPlaceholder(a,t,n):a==null?Sn(this.placeholder,this,i,e.session?.source):this.removePlaceholder()}planGap(e,t){return _n(this.grid,this.getCells(),e,t,e=>this.metricsOf(e).rect)}getCells(){return Array.from(this.grid.childNodes)}cellFor(e){let t=e;if(e instanceof Element){let n=e;for(;n!=null&&n.parentElement!=this;)n=n.parentElement;t=n?.slot??``}return t==``?null:this.getCells().find(e=>e.slotName==t)??null}resolveCell(e){return e instanceof q?e:this.cellFor(e)}showGridCellPlaceholder(e,t,n){let{rect:r,fineGrid:i}=this.metricsOf(e),a=e.planDrop(t,n,i??void 0);this.placeholder.style.left=`${a.left-r.left+e.offsetLeft}px`,this.placeholder.style.top=`${a.top-r.top+e.offsetTop}px`}removePlaceholder(){this.placeholder.classList.contains(`dragging`)||this.forgetDrag(),this.showPlaceholderTimeout!=null&&clearTimeout(this.showPlaceholderTimeout),this.showPlaceholderTimeout=null,this.internals.states.delete(_.dragover)}forgetDrag(){this.dragMetrics=null,this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null}async handleDrop(e){let{previousElement:t}=this.planGap(e.clientX,e.clientY);await this.dropZone.drop(e,{resolveDrop:m(e=>this.insertItem(e,t)!=null)})}cellOf(e){for(let t of e.composedPath()){if(t instanceof q&&t.cellHost==this)return t;if(t instanceof Element&&t.parentElement==this)return this.cellFor(t)}return null}handleKeydown(e){if(e.defaultPrevented||o()||e.isComposing)return;let t=this.cellOf(e);if(t==null)return;let n=this.getCells(),r=n.indexOf(t),i=e.composedPath()[0]==t,a=(e.key==`ArrowRight`||e.key==`ArrowDown`?1:e.key==`ArrowLeft`||e.key==`ArrowUp`?-1:0)*(this.reverse?-1:1);if(a!=0&&e.altKey&&e.shiftKey){this.moveItemToNeighbour(e,t,r,a);return}if(i){if(P(e,[`Home`,`End`])){e.preventDefault(),this.focusCell(e.key==`Home`?n[0]:n[n.length-1]);return}Ht(e,this,t)||(a!=0&&e.altKey?(e.preventDefault(),this.moveCell(t,a)):a!=0&&!e.ctrlKey&&!e.metaKey?(e.preventDefault(),this.focusCell(n[(r+a+n.length)%n.length])):e.key==`Enter`&&this.enterCell(e,t))}}moveItemToNeighbour(e,t,n,r){let i=e.composedPath().find(e=>e instanceof HTMLElement&&e.parentElement==this),a=this.getCells()[n+r],o=i!=null&&(M(i)||t.locked&&t.holdsSingleElement());if(i==null||a==null||o)return;e.preventDefault();let s=a.slotName,c=+(r>0&&t.items().length==1);N(this,`move`,()=>{i.slot=s,W(i)}),D(G.movedIntoCell(n+r+1-c))}enterCell(e,t){let n=t.items().map(e=>e instanceof HTMLElement&&e.hasAttribute(`tabindex`)||e.matches(`input, textarea, select, button, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable]`)?e:e.querySelector(r)).find(e=>e instanceof HTMLElement);n!=null&&(e.preventDefault(),n.focus())}moveItemAlong(e,t){return e instanceof q&&this.moveCell(e,t)}moveCell(e,t){let n=this.resolveCell(e),r=this.getCells(),i=n==null?void 0:r[r.indexOf(n)+t];return n==null||i==null||n.locked||i.locked?!1:(N(this,`move`,()=>kn(r,n,t)),D(G.cellMovedTo(r.indexOf(n)+t+1,r.length)),this.focusCell(n),!0)}focusCell(e){let t=this.resolveCell(e);t!=null&&R(t,this.getCells())}refreshTabStops(){let e=this.getCells();this.itemInteractions.refresh(e),e.forEach((t,n)=>t.setAttribute(`aria-label`,G.cellOf(n+1,e.length)))}insertItem(e,t){let n=this.generateSlotName(),{cell:r}=this.createSlot(n);t?t.after(r):this.grid.prepend(r);for(let t of e)t.slot=n,this.append(t);return r}handleDragStart(e){let t=e.composedPath()[0];if(t instanceof q&&!t.locked){let n=t.querySelector(`slot`);n&&this.dragSource.handleDragStart(e,this,{content:n,source:t,onLeave:(e,t)=>{t!=this&&e.forEach(e=>W(e))}})}}onConnect(){this.applyColumns(),this.use(this.itemInteractions),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(document,`scroll`,this.forgetMetrics,{capture:!0}),this.listen(window,`resize`,this.forgetMetrics),this.use(this.dropZone),this.sortSlotsByOrder(),this.observe(this.childrenObserver,this,{childList:!0,subtree:!1}),this.observe(this.gridObserver,this.grid,{subtree:!1,childList:!0}),this.withSlotsIndexed(()=>{for(let e of this.childNodes)this.appendNodeInSlot(e)}),this.markFirstAndLastCells(),this.refreshTabStops()}sortSlotsByOrder(){if(this.order&&this.order.length>0&&this.grid){let e;this.withSlotsIndexed(()=>{for(let t of this.order){let n=this.findSlot(t)?.parentElement??this.createSlot(t).cell;e==null?n!=this.grid.firstElementChild&&this.grid.prepend(n):e.nextElementSibling!=n&&e.after(n),e=n}}),this.slots().forEach(Nn)}}setPlaceholderSizeToContent(e,t){let{width:n,height:r}=e.session?.content.sizeHint()??he(e.types)??Mn;t.style.width=`${Math.max(10,n)}px`,t.style.height=`${Math.max(10,r)}px`}};k([w,e(`design:type`,Object)],X.prototype,`accept`,void 0),k([w({converter:st}),e(`design:type`,Array)],X.prototype,`order`,void 0),k([w({converter:st}),e(`design:type`,Array)],X.prototype,`locked`,void 0),k([w,e(`design:type`,String)],X.prototype,`direction`,void 0),k([w({mode:`boolean`}),e(`design:type`,Boolean)],X.prototype,`reverse`,void 0),k([w,e(`design:type`,String)],X.prototype,`justify`,void 0),k([w({converter:C}),e(`design:type`,Object)],X.prototype,`columns`,void 0);function Nn(e){e.assignedElements().length==0&&e.parentElement instanceof q&&e.parentElement.remove()}var Pn={name:`mmr-dynamic-grid`,template:E`
<div id="grid" ${x(`grid`)} part="grid"></div>
<div id="placeholder" ${x(`placeholder`)} part="placeholder"></div>
    `,styles:[S`
:host {
    display: block;
}
`,S`
:host {
    ${Y.gridCellPadding}: 10px;
    ${Y.gridCellGap}: 10px;
    ${Y.gridCellDragoverBackground}: ${O.shade};
}

/*The cells, the only children of the grid, by no name of theirs, which a prefix changes*/
#grid > * {
    ${K.gridCellPadding}: var(${Y.gridCellPadding});
    ${K.gridCellGap}: var(${Y.gridCellGap});
    ${K.gridCellColumnWidth}: var(--cell-track-width, 10px);
    ${K.gridCellRowHeight}: var(--cell-track-height, 10px);
}

#grid > :state(dragover) slot::slotted(*){
    background: var(${Y.gridCellDragoverBackground})
}

#grid > * {
    overflow: auto;
}

#grid > [draggable="true"] {
    cursor: grab;
}

#grid {
    max-width: inherit;
    max-height: inherit;
    min-width: inherit;
    min-height: inherit;
}

#grid {
    display: flex;
    flex-flow: row wrap;
    justify-content: space-between;
    align-content: flex-start;
    column-gap: 10px;
    row-gap: 0px;
}

#grid > * {
    flex: 0 1 auto;
}

/*The layout attributes, see direction, reverse, justify and columns*/
:host([direction="column"]) #grid {
    flex-direction: column;
}

:host([reverse]) #grid {
    flex-direction: row-reverse;
    flex-wrap: wrap-reverse;
}

:host([reverse][direction="column"]) #grid {
    flex-direction: column-reverse;
}

:host([justify="start"]) #grid {
    justify-content: flex-start;
}

:host([justify="center"]) #grid {
    justify-content: center;
}

:host([columns]) #grid > * {
    flex: 0 0 calc((100% - (var(--mmr-grid-columns) - 1) * 10px) / var(--mmr-grid-columns));
}

/*A screen narrower than 600px gets one column of cells, each as wide as the grid, whatever the columns*/
@media (max-width: 600px) {
    #grid > *, :host([columns]) #grid > * {
        flex: 0 0 100%;
        min-width: 0;
    }
}
`,S`
:host {
    position: relative;
}

#placeholder {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
    background: ${O.dropFill};
}

:host(:state(dragover)) #placeholder,
#placeholder.dragging {
    visibility: visible;
}

#grid > :focus-visible {
    outline: ${O.focusRing};
    outline-offset: -2px;
}

@media (forced-colors: active) {
    #grid > :focus-visible { outline-color: Highlight; }
}

@media print {
    #grid > :focus-visible { outline: none !important; }
    #placeholder {
        display: none !important;
    }
}`]};function Fn(e){let t=Ln(e??``).map(e=>e.trim()).filter(e=>e!=``),n=e=>In.test(e);return{mimeTypes:t.filter(n),likeTemplate:t.includes(`template`),selectors:t.filter(e=>!n(e)&&e!=`template`)}}var In=/^[\w.+-]+\/[\w.+*-]+$/;function Ln(e){let t=[``],n=0,r=null;for(let i of e){if(r!=null)r=i==r?null:r;else if(i==`"`||i==`'`)r=i;else if(`([`.includes(i))n++;else if(`)]`.includes(i))n--;else if(i==`,`&&n==0){t.push(``);continue}t[t.length-1]+=i}return t}function Rn(e,t){try{return e.matches(t)}catch{return!1}}function zn(e,t){let n=t?.content.firstElementChild;return n!=null&&e.localName==n.localName&&Array.from(n.classList).every(t=>e.classList.contains(t))}var Bn=class extends Se{constructor(e,t,n){super(e,t),this.takes=n}acceptsDrag(e,t){return super.acceptsDrag(e,t)?e==null||this.takes([].concat(e.peek(t,!1)),!1):!1}canHandleDrop(e,n){if(!super.canHandleDrop(e,n))return!1;let r=t.of(e.dataTransfer);return r==null||d(e)!=`copy`||this.takes([].concat(r.peek(n.element,!1)),!0)}},Vn=class extends Dn{constructor(...e){super(...e),this.dropTarget=new Bn(v.get(y.htmlFlow),new $e(v.converter(y.htmlFlow),e=>this.acceptsElement(e)),(e,t)=>this.takesItems(e,t)),this.accept=null,this.acceptRules=Fn(null),this.itemObserver=new MutationObserver(e=>{let t=this.getElements();e.flatMap(e=>Array.from(e.addedNodes)).filter(e=>t.includes(e)).forEach(e=>On(e)),this.itemInteractions.refresh(t)})}acceptChanged(){this.acceptRules=Fn(this.accept);let{mimeTypes:e}=this.acceptRules;this.dropTarget.parser=v.get(y.htmlFlow).accepting(e.length==0?null:e.join(`,`))}acceptsElement(e){let{likeTemplate:t,selectors:n}=this.acceptRules;return!t&&n.length==0||t&&zn(e,this.getItemTemplate())||n.some(t=>Rn(e,t))}takesItems(e,t=!1){return e.every(e=>this.acceptsElement(e))&&this.hasRoomFor(e,t)}onConnect(){super.onConnect(),this.getElements().forEach(On),this.itemInteractions.refresh(),this.observe(this.itemObserver,this,{childList:!0})}items(){return this.getElements()}actionsFor(e){return ln(this,e,kt(e,this,this.getItemTemplate()!=null,()=>this.full))}getItemTemplate(){return this.querySelector(`:scope > template`)}addItemFromTemplate(e){let t=this.getItemTemplate()?.content.firstElementChild;if(t==null||this.full)return[];let n=t.cloneNode(!0);return n.slot=``,j(n),e!=null&&e.parentElement==this?e.after(n):this.append(n),[n]}takesDrop(e,t,n){return this.takesItems(e,n)}insertOne(e,t,n){return this.insertElement(e,t,n)}insertElement(e,t,n){return En(this,e,t,n)?(e.slot=``,j(e),!0):!1}dropGap(e){return _n(this,this.getElements(),e.clientX,e.clientY)}getElements(){let e=[];for(let t of this.childNodes)t instanceof Element&&!(t instanceof HTMLTemplateElement)&&e.push(t);return e}};k([w,e(`design:type`,Object)],Vn.prototype,`accept`,void 0);var Hn={name:`mmr-block`,template:An,styles:[jn,S`
:host {
    display: block;
    position: relative;
    
    /*Set a height so we can still drop things into the :host*/
    min-height: 10px;
    min-width: 10px;
}

::slotted(:focus-visible) {
    outline: ${O.focusRing};
}

@media (forced-colors: active) {
    ::slotted(:focus-visible) { outline-color: Highlight; }
}

@media print {
    ::slotted(:focus-visible) { outline: none !important; }
}
`]},Un=class extends Dn{acceptChanged(){this.dropTarget.parser=v.get(y.tableRows).accepting(this.accept)}constructor(){super(),this.dropTarget=new Se(v.get(y.tableRows),v.converter(y.tableRows)),this.accept=null,this.observer=new MutationObserver(e=>{let t=e.flatMap(e=>Array.from(e.addedNodes).flatMap(Jn)),n=e.some(e=>Array.from(e.removedNodes).some(e=>Jn(e).length>0));if(t.length==0&&!n)return;let r=this.getRows(),i=new Set(r);t.filter(e=>i.has(e)).forEach(On),this.itemInteractions.refresh(r)})}items(){return this.getRows()}actionsFor(e){return ln(this,e,kt(e,this,this.getRowTemplate()!=null,()=>this.full))}getRowTemplate(e){return(e==null?null:Array.from(e.children).find(e=>e instanceof HTMLTemplateElement)??null)??this.querySelector(`:scope > template`)}addItemFromTemplate(e){let t=this.findTable(),n=e instanceof HTMLTableRowElement&&e.parentElement instanceof HTMLTableSectionElement?e.parentElement:null,r=this.getRowTemplate(n??(t==null?null:Yn(t))),i=Array.from(r?.content.querySelectorAll(`tr`)??[]).map(e=>e.cloneNode(!0));if(i.length==0||this.maxItems!=null&&this.items().length+i.length>this.maxItems)return[];if(n!=null&&e!=null)e.after(...i);else{if(t==null)return[];Xn(t).append(...i)}return i.forEach(j),i}takesDrop(e,t,n){let r=t.previousElement??t.nextElement;return e.every(e=>e instanceof HTMLTableRowElement&&(r==null||e==r||Zn(e,r)))&&super.takesDrop(e,t,n)}insertOne(e,t,n){return e instanceof HTMLTableRowElement&&this.insertRow(e,t,n)}insertRow(e,t,n){if(!(e instanceof HTMLTableRowElement))return!1;let r=t??n;if(r==null){let t=this.findTable();if(t==null)return!1;Xn(t).append(e)}else if(r!=e&&!Zn(e,r)||!En(this,e,t,n))return!1;return e.slot=``,!0}dropGap(e){let t=this.findTable();if(t==null)return null;let r=this.getRows(),i=n(this,e.clientX,e.clientY)[0]?.closest(`thead, tfoot`);if(i!=null&&this.contains(i)){let e=Array.from(t.tBodies);if(i.localName==`thead`){let t=e.find(e=>i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)??e[0],n=Gn(t)[0];return{previousElement:n==null?Kn(t):void 0,nextElement:n,flowDirectionX:!1,reversedOrder:!1}}let n=Array.from(e).reverse().find(e=>i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_PRECEDING)??e.at(-1);return{previousElement:Gn(n).at(-1)??Kn(n),nextElement:void 0,flowDirectionX:!1,reversedOrder:!1}}return _n(t,r,e.clientX,e.clientY)}getRows(){let e=this.findTable();return e==null?[]:Array.from(e.tBodies).flatMap(e=>Gn(e))}getTable(){let e=this.findTable();if(e==null)throw Error(`mmr-table: no <table> in the host`);return e}findTable(){return this.querySelector(`table`)}onConnect(){super.onConnect(),this.getRows().forEach(On),this.itemInteractions.refresh(),this.observe(this.observer,this,{subtree:!0,childList:!0})}};k([w,e(`design:type`,Object)],Un.prototype,`accept`,void 0);var Wn={name:`mmr-table`,template:An,styles:[jn,S`
:host {
    display: block;
    position: relative;
}
`]};function Gn(e){return e==null?[]:Array.from(e.rows).filter(e=>!qn(e))}function Kn(e){return e?.rows[e.rows.length-1]}function qn(e){for(let t of e.cells)if(t.localName!=`th`)return!1;return e.cells.length>0}function Jn(e){return e instanceof HTMLTableRowElement?[e]:e instanceof Element?Array.from(e.querySelectorAll(`tr`)):[]}function Yn(e){return e.tBodies.item(e.tBodies.length-1)}function Xn(e){return Yn(e)??e.createTBody()}function Zn(e,t){let n=e=>Array.from(e.cells).reduce((e,t)=>e+t.colSpan,0);return n(e)==n(t)}var Qn=[[q,mn],[X,Pn],[Vn,Hn],[Un,Wn]],$n={"mmr-dynamic-grid":[`mmr-dynamic-grid-cell`,I],"mmr-dynamic-grid-cell":[I],"mmr-block":[I],"mmr-table":[I]};function er(e={}){let t=tt(e,$n);return pt(t,e).then(()=>nt({elements:Qn,attributes:Ve},t,e))}er();var Z=u({counterBox:(e,t,n)=>`${e} – state ${t} of ${n}`,counterIncrement:(e,t)=>`Add one to ${t??`state ${e}`}`,counterDecrement:(e,t)=>`Take one from ${t??`state ${e}`}`,addImage:`Add an image: drop one here or click to choose a file`,dropOrClickImage:`Drop or click to add an image`,imageLinked:`The image could not be copied, so it is linked`,emptyState:`State 1`}),tr=class extends ge{constructor(...e){super(...e),this.takenType=null}acceptsDrag(e,t){return e==null||!t.contains(e.content.root)}acceptsLinkDrop(){return!0}internalDrop(e,t,n){if(!(e.host instanceof Q))return;let r=e.host,{src:i,type:a}=r;if(i!=null)return{items:[i],claim:()=>e.claim(),sourceDone:e.sourceDone,take:()=>(this.takenType=a,n||r.setContent(null),[i])}}},nr={fromView:e=>e==`link`||e==`inline`?e:`auto`,toView:e=>e==`auto`?null:e},rr=400;function ir(e){return e!=null&&(T(e)!=`embed`||e==`application/pdf`)}var Q=class extends g{constructor(...e){super(...e),this.dragSource=new De,this.dropTarget=new tr(v.get(y.embedUrl)),this.accept=null,this.label=null,this.srcAttribute=null,this.typeAttribute=null,this.fit=null,this.focusAt=null,this.zoom=null,this.zooming=new Ye(this,rr),this.embedPolicy=`auto`,this.imageMaxSize=null,this.applying=!1,this.confirmed=null,this.ownTabStop=!1,this.dropZone=new ee(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e)})}acceptChanged(){this.dropTarget.parser=v.get(y.embedUrl).accepting(this.accept)}labelChanged(){this.applyLabel()}applyLabel(){let e=this.firstElementChild;e instanceof HTMLImageElement?e.alt=this.label??``:this.label==null?e?.removeAttribute(`aria-label`):e?.setAttribute(`aria-label`,this.label)}srcAttributeChanged(){this.applyAttributes()}typeAttributeChanged(){this.applyAttributes()}focusAtChanged(){this.applyFraming()}zoomChanged(){this.applyFraming()}applyFraming(){let e=this.firstElementChild;e instanceof HTMLElement&&(e.style.objectPosition=this.focusAt??``,e.style.transformOrigin=this.focusAt??``,e.style.transform=this.zoom==null||this.zoom==1?``:`scale(${this.zoom})`)}handleFramePointerDown(e){if(!e.altKey||e.button!=0||this.src==null)return;e.preventDefault();let t={x:e.clientX,y:e.clientY,focus:this.focusPoint()},{width:n,height:r}=this.getBoundingClientRect(),i=new ze(this,`embed`);s(e,e=>{i.touch();let a=sr(t.focus.x-(e.clientX-t.x)/Math.max(1,n)*100),o=sr(t.focus.y-(e.clientY-t.y)/Math.max(1,r)*100);this.focusAt=`${Math.round(a)}% ${Math.round(o)}%`},()=>i.end())}handleWheel(e){e.altKey&&this.src!=null&&(e.preventDefault(),this.zoomBy(Math.exp(-e.deltaY*.002)))}zoomBy(e){this.zooming.touch(`embed`);let t=Math.min(8,Math.max(1,(this.zoom??1)*e)),n=Math.round(t*100)/100;this.zoom=n==1?null:n}handleFrameKey(e){let t={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key],n={"+":1.25,"=":1.25,"-":.8}[e.key];if(!e.altKey||t==null&&n==null&&e.key!=`0`)return!1;if(e.preventDefault(),this.zooming.touch(`embed`),n!=null)this.zoomBy(n);else if(t!=null){let{x:e,y:n}=this.focusPoint();this.focusAt=`${sr(e+t[0])}% ${sr(n+t[1])}%`}else this.zoom=null,this.focusAt=null;return!0}focusPoint(){let[e,t]=(this.focusAt??`50% 50%`).split(/\s+/).map(e=>parseFloat(e));return{x:Number.isFinite(e)?e:50,y:Number.isFinite(t)?t:50}}imageMaxSizeChanged(){this.dropTarget.imagePolicy=f(this.imageMaxSize)}inlines(e){return this.embedPolicy==`inline`||this.embedPolicy==`auto`&&e==`copy`}async fetchDataUrl(e){return A.allowUrl(e,`fetch`)?Ee(e,this.dropTarget.imagePolicy).catch(()=>null):null}applyAttributes(){if(this.applying||!this.$fastController.isConnected)return;let e=this.getAttribute(`src`);e==null?this.whileApplying(()=>this.updateView()):this.setContent(e,this.getAttribute(`type`)??this.type)}setContent(e,t=null){t==null&&e?.startsWith(`data:`)&&(t=ke(e)||null);let n=e!=null&&!A.allowUrl(e,T(t)==`img`?`image`:`embed`);return n&&ye(this,Error(`mmr-embed: refused to embed ${e.substring(0,40)}`)),this.whileApplying(()=>{this.storeType(t),this.showSrc(n?null:e),this.updateView()}),!n}changeContent(e,t){let n=[this.src,this.type];this.setContent(e,t),(this.src!=n[0]||this.type!=n[1])&&this.fireChange()}fireChange(){this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}whileApplying(e){this.applying=!0;try{e()}finally{this.applying=!1}}get src(){return(this.firstElementChild??this).getAttribute(`src`)||null}set src(e){this.setContent(e,this.type)}showSrc(e){if(e!=null&&(T(this.type)!=`embed`||this.mayEmbed(e))){this.ensureEmbedableExists(e),this.removeAttribute(`src`);return}this.firstElementChild?.remove(),this.setAttributeToProp(e,`src`),e!=null&&this.learnType(e)}mayEmbed(e){return this.type==`application/pdf`?e.startsWith(`data:`)?ke(e)==`application/pdf`:this.confirmed?.src==e&&this.confirmed.type==this.type:!1}learnType(e){A.allowUrl(e,`fetch`)&&fetch(e,{...Pe,method:`HEAD`}).then(t=>{let n=t.headers.get(`content-type`),r=n==null?null:se(n)?.mimeType??n;if(this.src==e&&r!=null&&ir(r)){if(new URL(t.url||e,document.baseURI).origin==location.origin)this.confirmed={src:e,type:r};else if(T(r)==`embed`)return;this.setContent(e,r)}}).catch(()=>{})}setAttributeToProp(e,t){e?this.getAttribute(t)!=e&&this.setAttribute(t,e):this.removeAttribute(t)}get type(){let e=this.firstElementChild;return this.getAttribute(`type`)??(e instanceof HTMLEmbedElement&&e.type||null)}set type(e){this.src==null?this.storeType(e):this.type!=e&&this.setContent(this.src,e)}storeType(e){if(this.type==e)return;let t=this.firstElementChild;t instanceof HTMLEmbedElement&&T(e)==`embed`?(e?t.type=e:t.removeAttribute(`type`),this.removeAttribute(`type`)):this.setAttributeToProp(e,`type`)}ensureEmbedableExists(e){let t=this.firstElementChild,n=T(this.type),r=t?.localName==n?t:ue(n);return r instanceof HTMLEmbedElement&&this.type&&(r.setAttribute(`type`,this.type),this.removeAttribute(`type`)),r.getAttribute(`src`)!=e&&r.setAttribute(`src`,e),r.parentElement??(this.append(r),t&&t.remove()),this.applyLabel(),r}updateView(){if(this.src==null)for(let e of Array.from(this.childNodes))e.remove();let e=this.firstElementChild==null;this.setState(_.empty,e),this.applyFraming(),!e&&!this.hasAttribute(`tabindex`)?(We(this),this.tabIndex=0,this.ownTabStop=!0):e&&this.ownTabStop&&(this.removeAttribute(`tabindex`),this.ownTabStop=!1)}handleDragStart(e){let t=this.dragSource.handleDragStart(e,this),{src:n,type:r}=this;t?.ended.then(()=>{this.src!=n&&this.fireChange()}),e.dataTransfer&&r&&n&&!e.dataTransfer.types.includes(r)&&e.dataTransfer.setData(r,n)}async handlePaste(e){let t=e.clipboardData?.getData(`text/plain`).trim()??``;await this.dropZone.paste(e,this.dropCallbacks(`none`))==`ignored`&&/^https?:\/\/\S+$/.test(t)&&await this.dropZone.inputs([{kind:`string`,type:h.uriList,data:t}],this.dropCallbacks(`none`),{label:`paste`})}handleDragEnd(e){this.dropZone.hideDropPlaceholder(),this.setState(_.dragging,!1),e.stopPropagation()}async handleDrop(e){await this.dropZone.drop(e,this.dropCallbacks(d(e,e.dataTransfer?.dropEffect??`move`)))}dropCallbacks(e){return{resolveDrop:t=>{let n=t.kind==`internal`?this.dropTarget.takenType??void 0:t.mimeType?.mimeType,r=Array.isArray(t.data)?t.data[0]:t.data;if(t.kind!=`internal`&&(n==h.uriList||n==h.mozUrl)){let e=ie(r,n)[0];if(e==null)return!1;r=e.url,n=void 0}return!URL.canParse(r)&&!r.startsWith(`data:`)&&(r=or(r,n)),r.startsWith(`data:`)&&(n=ke(r)),/^https?:/.test(r)&&this.inlines(e)&&this.fetchDataUrl(r).then(e=>{e==null?D(Z.imageLinked):this.src==r&&N(this,`embed`,()=>this.changeContent(e.dataUrl,e.type||n||null))}),this.changeContent(r,n??null),this.firstElementChild!=null&&(We(this.firstElementChild),this.firstElementChild.setAttribute(`draggable`,`true`)),t.kind==`internal`}}}onConnect(){this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this,`paste`,e=>void this.handlePaste(e)),this.listen(this,`pointerdown`,e=>this.handleFramePointerDown(e)),this.listen(this,`wheel`,e=>this.handleWheel(e),{passive:!1});let e=e=>t=>{t.target==this.firstElementChild&&this.setState(_.empty,!e)};this.listen(this,`error`,e(!1),{capture:!0}),this.listen(this,`load`,e(!0),{capture:!0}),this.listen(this,`loadedmetadata`,e(!0),{capture:!0}),this.use(this.dropZone),this.applyAttributes()}onDisconnect(){this.zooming.end()}openPicker(e){e instanceof KeyboardEvent&&e.key!=`Enter`&&e.key!=` `||(e?.preventDefault(),this.picker.accept=this.accept??``,this.picker.value=``,this.picker.click())}async handlePicked(){let e=this.picker.files?.[0];e!=null&&await this.takeFile(e)}async takeFile(e){return this.dropZone.inputs(Te([e]),this.dropCallbacks(`none`),{label:`embed`})}handleKeydown(e){this.src==null||e.composedPath()[0]!=this||this.handleFrameKey(e)||(e.key==`Delete`||e.key==`Backspace`?(e.preventDefault(),N(this,`embed`,()=>this.changeContent(null,null))):this.openPicker(e))}};k([w,e(`design:type`,Object)],Q.prototype,`accept`,void 0),k([w,e(`design:type`,Object)],Q.prototype,`label`,void 0),k([w({attribute:`src`,mode:`fromView`}),e(`design:type`,Object)],Q.prototype,`srcAttribute`,void 0),k([w({attribute:`type`,mode:`fromView`}),e(`design:type`,Object)],Q.prototype,`typeAttribute`,void 0),k([w,e(`design:type`,Object)],Q.prototype,`fit`,void 0),k([w({attribute:`focus`}),e(`design:type`,Object)],Q.prototype,`focusAt`,void 0),k([w({converter:C}),e(`design:type`,Object)],Q.prototype,`zoom`,void 0),k([w({attribute:`embed-policy`,converter:nr}),e(`design:type`,Object)],Q.prototype,`embedPolicy`,void 0),k([w({attribute:`image-max-size`,converter:C}),e(`design:type`,Object)],Q.prototype,`imageMaxSize`,void 0);var ar={name:`mmr-embed`,template:E`<slot></slot>
<div id="empty" ${x(`emptyPrompt`)} part="empty" role="button" tabindex="0" aria-label="${()=>Z.addImage}"
    @click="${(e,t)=>e.openPicker(t.event)}" @keydown="${(e,t)=>e.openPicker(t.event)}">${()=>Z.dropOrClickImage}</div>
<input id="picker" ${x(`picker`)} type="file" hidden @change="${e=>e.handlePicked()}">`,styles:S`
:host {
    display: block;
    position: relative;
    overflow: hidden;
    min-width: 50px;
    min-height: 50px;
}

/*The prompt of an embed with nothing to show, which takes a click for the picker*/
#empty {
    display: none;
    position: absolute;
    inset: 0;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 4px;
    font: 12px system-ui, sans-serif;
    color: color-mix(in srgb, CanvasText 60%, transparent);
    border: 1px dashed color-mix(in srgb, CanvasText 30%, transparent);
    cursor: pointer;
    user-select: none;
}

:host(:state(empty)) #empty {
    display: flex;
}

#empty:focus-visible, :host(:focus-visible) {
    outline: ${O.focusRing};
}

@media print {
    #empty {
        display: none;
    }
}

:host(:state(dragover)) {
    background: ${O.dropFill};
}

::slotted(img),
::slotted(embed),
::slotted(video),
::slotted(audio) {
    max-width: 100%;
    max-height: 100%;
}

/*Without fit an image or a video is shown whole, whichever way it and the embed are oriented, see fit*/
:host(:not([fit])) ::slotted(img), :host(:not([fit])) ::slotted(video) {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

/*How the image fills the embed, see fit*/
:host([fit="contain"]) ::slotted(*), :host([fit="cover"]) ::slotted(*), :host([fit="fill"]) ::slotted(*) {
    width: 100%;
    height: 100%;
}

:host([fit="contain"]) ::slotted(*) {
    object-fit: contain;
}

:host([fit="cover"]) ::slotted(*) {
    object-fit: cover;
}

:host([fit="fill"]) ::slotted(*) {
    object-fit: fill;
}

:host([fit="content"]) {
    width: max-content;
    height: max-content;
}

:host([fit="content"]) ::slotted(*) {
    max-width: none;
    max-height: none;
}

::slotted(embed),
::slotted(audio) {
    width: 100%;
}

::slotted(embed) {
    height: 100%;
}
`};function or(e,t){return t==h.svg?(/<svg\b[^>]*\sxmlns\s*=/i.test(e)||(e=e.replace(`<svg`,`<svg xmlns="${Le.svg}"`)),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`):`data:${t};charset=utf-8,${encodeURIComponent(e)}`}var sr=e=>Math.min(100,Math.max(0,e)),cr=1e3,lr=5e4,ur=e=>Math.min(cr,Math.max(0,e));function dr(e){let t=e.content.firstElementChild,n=t?[t,...t.querySelectorAll(`*`)]:[];if(t&&n.length<=200&&!n.some(e=>e.localName.includes(`-`)))return t.cloneNode(!0);let r=document.createElement(`span`);return r.textContent=Z.emptyState,r}var fr={fromView:e=>Array.isArray(e)?e.map(ur):typeof e==`number`?[ur(e)]:e==null||e==``?[10]:String(e).split(`,`).map(e=>parseInt(e.trim())).filter(Number.isFinite).map(ur),toView:e=>Array.isArray(e)?e.join(`,`):`${e}`},$=class extends g{constructor(...e){super(...e),this.maxes=[10],this.min=null,this.value=[],this.columns=null,this.label=null,this.name=null,this.editStructure=!1,this.nStates=0,this.templateObserver=new MutationObserver(()=>this.updateView()),this.labelledStates=0,this.commandsInFill=!0,this.itemInteractions=new Kt(this,!1),this.actions=null,this.disabled=!1,this.formDisabled=!1}static{this.formAssociated=!0}get max(){return this.maxes[0]??10}set max(e){this.maxes=[e,...this.maxes.slice(1)]}maxesChanged(){this.applyLimits()||this.updateView()}minChanged(){this.applyLimits()}labelChanged(e){(e!=null||this.label!=null)&&this.reflectLabel(this.label)}columnsChanged(e,t){this.updateColumns()}updateColumns(){this.isConnected&&(this.columns&&this.columns>0?(this.style.setProperty(`--mmr-counter-flow`,`row`),this.style.setProperty(`--mmr-counter-columns`,`repeat(${ur(this.columns)}, 1fr)`)):(this.style.removeProperty(`--mmr-counter-flow`),this.style.removeProperty(`--mmr-counter-columns`)))}onKeyDown(e){e.defaultPrevented||this.isDisabled||this.handleBoxKey(e)||(e.key==`-`||e.key==`+`)&&(this.editStructure||e.ctrlKey&&e.altKey)&&(e.preventDefault(),N(this,`counter`,()=>this.changeStructure(e.key,e.ctrlKey&&!e.altKey)))}boxes(){return Array.from(this.shadowRoot?.children??[]).filter(e=>e instanceof HTMLElement&&e.hasAttribute(`data-state`))}handleBoxKey(e){let t=this.boxes(),n=e.composedPath()[0],r=t.findIndex(e=>e==n);if(r<0)return!1;let i=n=>{e.preventDefault();let r=t[Math.max(0,Math.min(t.length-1,n))];t.forEach(e=>e.tabIndex=e==r?0:-1),r.focus()};switch(e.key){case`ArrowRight`:case`ArrowDown`:return i(r+1),!0;case`ArrowLeft`:case`ArrowUp`:return i(r-1),!0;case`Home`:return i(0),!0;case`End`:return i(t.length-1),!0;case`Enter`:case` `:return e.preventDefault(),this.onClick(new MouseEvent(`click`,{ctrlKey:e.shiftKey||e.ctrlKey}),t[r]),!0}return!1}refreshBoxAccess(){let e=this.boxes();e.length>0&&!e.some(e=>e.tabIndex==0)&&(e[0].tabIndex=0),this.labelledStates!=this.nStates&&(this.labelledStates=this.nStates,e.forEach((e,t)=>this.labelBox(e,t)))}labelBox(e,t){e.setAttribute(`aria-label`,Z.counterBox(t+1,Number(e.getAttribute(`data-state`))+1,this.nStates))}items(){return[]}actionsFor(e){return e==this?this.actions??=this.buildActions():[]}buildActions(){let e=this.getStateTemplates();return this.isDisabled||e.length<3?[]:e.map((e,t)=>({template:e,state:t})).slice(1).flatMap(({template:e,state:t})=>{let n=()=>e.getAttribute(`label`)?.trim()||void 0,r=e=>this.constrained(this.stepped(t,e)),i=e=>()=>this.commitValue(r(e)),a=e=>()=>{let n=r(e);return n[t-1]==(this.value[t-1]??0)||e==-1&&n.some((e,n)=>n>=t&&e!=(this.value[n]??0))};return[{id:`decrement`,menuRow:`${t}`,get menuRowLabel(){return n()},menuText:`←`,get label(){return Z.counterDecrement(t+1,n())},icon:`subtract`,run:i(-1),isDisabled:a(-1)},{id:`increment`,menuRow:`${t}`,menuText:`→`,get label(){return Z.counterIncrement(t+1,n())},icon:`add`,run:i(1),isDisabled:a(1),drawing:()=>dr(e)}]})}stepped(e,t){let n=Math.max(0,Math.min(this.max,(this.value[e-1]??0)+t));return Array.from({length:Math.max(this.value.length,e)},(t,r)=>{let i=this.value[r]??0;return r==e-1?n:r<e-1?Math.max(i,n):Math.min(i,n)})}commitValue(e){this.setAttribute(`value`,ot.toView(e)),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}submitValue(){this.internals.setFormValue?.(this.value.join(`,`))}constrained(e){let t=[...e];return this.min!=null&&(t[0]??0)<this.min&&(t[0]=this.min),t.map((e,t)=>Math.min(e,this.max,t>0?this.maxes[t]??this.max:this.max))}applyLimits(){if(!this.$fastController.isConnected)return!1;let e=this.constrained(this.value);return e.join()!=this.value.join()&&(this.value=e,this.setAttribute(`value`,ot.toView(e)),!0)}disabledChanged(){this.applyDisabled()}get isDisabled(){return this.disabled||this.formDisabled}formDisabledCallback(e){this.formDisabled=e,this.applyDisabled()}applyDisabled(){this.actions=null,this.internals.ariaDisabled=this.isDisabled?`true`:null,this.setState(_.disabled,this.isDisabled)}formStateRestoreCallback(e){typeof e==`string`&&(this.setAttribute(`value`,e),this.submitValue())}formResetCallback(){this.authoredValue==null?this.removeAttribute(`value`):this.setAttribute(`value`,this.authoredValue),this.submitValue()}changeStructure(e,t){if(e==`-`&&t){if(this.columns==null){this.max=Math.max(1,this.max-1);return}let e=this.columns-1;e>=1&&(this.max=Math.max(this.max-F(this).rows.length,1)),this.columns=Math.max(1,e);return}if(e==`-`){let e=Math.max(1,this.max-1);this.columns!=null&&e<this.columns&&(this.columns=e>1?e:null),this.max=e;return}if(t){let e=F(this).rows.length;this.columns!=null&&e!=1?(this.max+=e,this.columns++):this.max==1?(this.columns=2,this.max=4):(this.columns=this.max,this.max*=2);return}this.max++}valueChanged(e,t){this.applyLimits()||(this.updateView(),this.$fastController.isConnected&&this.submitValue())}updateView(){if(this.actions=null,this.$fastController.isConnected&&this.shadowRoot){let e=this.getStateTemplates();if(this.nStates=e.length,this.nStates<1){this.boxes().forEach(e=>e.remove());return}let t=e.map(dr),n=Math.max(...t.map(e=>2+e.querySelectorAll(`*`).length)),r=Math.min(this.max,Math.floor(lr/n)),i=Math.min(this.nStates-1,this.value.length),a=this.boxes();for(let e=0;e<r;e++){let n=a[e],r=0,o=e+1;for(let e=i;e>0;e--)if(this.value[e-1]>=o){r=e;break}i=r;let s=!0;if(n&&(s=n.getAttribute(`data-state`)!=r.toString()),s){let i=this.createBox(t[r],r,e);if(n){let e=this.shadowRoot.activeElement==n;i.tabIndex=n.tabIndex,U(this)?.replaceAnchor(n,i),n.replaceWith(i),e&&i.focus()}else this.shadowRoot.append(i);n=i}}for(let e=r;e<a.length;e++)a[e].remove();this.refreshBoxAccess()}}createBox(e,t,n){let r=e.cloneNode(!0),i=r instanceof HTMLElement?r:document.createElement(`div`);return i!=r&&i.append(r),i.setAttribute(`data-state`,t.toString()),i.setAttribute(`part`,`value-${n}`),i.setAttribute(`data-value`,`${n+1}`),i.setAttribute(`title`,`${n+1}`),i.setAttribute(`role`,`button`),i.tabIndex=-1,this.labelBox(i,n),i}getStateTemplates(){return Array.from(this.querySelectorAll(`template`))}onConnect(){this.authoredValue===void 0&&(this.authoredValue=this.getAttribute(`value`)),this.listen(this,`keydown`,e=>this.onKeyDown(e),{capture:!0}),this.listen(this.shadowRoot,`click`,e=>{let t=this.boxes().find(t=>e.composedPath().includes(t));t&&!this.isDisabled&&this.onClick(e,t)},{capture:!0}),this.use(this.itemInteractions),this.hasAttribute(`role`)||this.setAttribute(`role`,`group`),this.label!=null&&this.setAttribute(`aria-label`,this.label),this.updateColumns(),this.applyLimits(),this.updateView(),this.submitValue(),this.observe(this.templateObserver,this,{childList:!0,subtree:!1})}onClick(e,t){let n=parseInt(t.getAttribute(`data-state`)),r=parseInt(t.getAttribute(`data-value`));e.preventDefault();let i=[...this.value];if(this.nStates<3)i[0]=(n+1)%this.nStates==0?r-1:r;else{let t=e.ctrlKey?n-1:n+1;if(t>=this.nStates){let e=i[n-1];t=i.findLastIndex((t,n)=>t>e)+1}else t<0&&(t=this.nStates-1);if(t>=n)for(let e=n;e<t;e++)i[e]=r;else for(let e=t;e<n;e++)i[e]=r-1}this.commitValue(this.constrained(i))}};k([w({attribute:`max`,converter:fr}),e(`design:type`,Array)],$.prototype,`maxes`,void 0),k([w({converter:C}),e(`design:type`,Object)],$.prototype,`min`,void 0),k([w({converter:ot}),e(`design:type`,Array)],$.prototype,`value`,void 0),k([w({converter:C}),e(`design:type`,Object)],$.prototype,`columns`,void 0),k([w,e(`design:type`,Object)],$.prototype,`label`,void 0),k([w,e(`design:type`,Object)],$.prototype,`name`,void 0),k([w({attribute:`edit-structure`,mode:`boolean`}),e(`design:type`,Boolean)],$.prototype,`editStructure`,void 0),k([w({mode:`boolean`}),e(`design:type`,Boolean)],$.prototype,`disabled`,void 0),k([Re(`counter`),e(`design:type`,Function),e(`design:paramtypes`,[typeof MouseEvent>`u`?Object:MouseEvent,typeof Element>`u`?Object:Element]),e(`design:returntype`,void 0)],$.prototype,`onClick`,null);var pr={name:`mmr-state-counter`,styles:S`
:host {
    display: grid;
    /*One row of boxes, or so many to a row with columns, see updateColumns*/
    grid-auto-flow: var(--mmr-counter-flow, column);
    grid-template-columns: var(--mmr-counter-columns, none);
}

/*The display above would otherwise win over the hidden attribute's*/
:host([hidden]) {
    display: none;
}

:host > [data-state] {
    display: inline-block;
    margin: auto
}
`},mr=class extends g{onConnect(){this.toggleAttribute(Fe,!0),this.hasAttribute(`contenteditable`)||this.setAttribute(`contenteditable`,`plaintext-only`),this.hasAttribute(`role`)||this.setAttribute(`role`,`textbox`),this.hasAttribute(`aria-multiline`)||this.setAttribute(`aria-multiline`,`true`)}},hr={name:`mmr-textarea`,template:E`<slot></slot>`,styles:S`
:host {
    display: block;
    white-space: pre-wrap;
    min-height: 1em;
}

:host([hidden]) {
    display: none;
}
`},gr=[[Q,ar],[$,pr],[mr,hr]],_r={"mmr-state-counter":[I]};function vr(e={}){A.judgesOwnUrls.add(rt(`mmr-embed`,e.prefix));let t=tt(e,_r);return pt(t,e).then(()=>nt({elements:gr,attributes:Ke},t,e))}vr();function yr(e={}){return ht(e).then(()=>ft({...e,only:[`mmr-context-menu`]})).then(()=>et({elements:[[Oe,xe]],attributes:Je,templates:{"mmr-svg-canvas":oe}},e))}yr();export{Vn as Block,be as ContextMenu,fe as ControlPanel,fe as DraggableControlPanel,X as DynamicGrid,Q as Embed,Ae as ResizeHandle,ce as RotationHandle,$ as StateCounter,Oe as SvgCanvas,Un as Table,mr as Textarea};