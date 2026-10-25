import{$ as e,A as t,C as n,Ct as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as ee,P as te,Q as ne,R as re,S as ie,St as h,T as g,U as ae,V as oe,W as se,X as _,Y as v,Z as y,_ as ce,_t as b,a as le,at as ue,b as de,bt as fe,c as pe,ct as me,d as he,dt as ge,et as _e,f as ve,ft as ye,g as be,gt as xe,h as Se,it as Ce,j as x,k as S,l as we,lt as C,m as Te,n as Ee,nt as w,o as De,p as Oe,q as ke,rt as T,s as Ae,st as je,t as Me,tt as Ne,u as Pe,ut as Fe,v as Ie,vt as E,w as Le,x as Re,xt as D,y as ze,yt as O,z as Be}from"./svg-canvas-B3pM1qxx.js";import{a as k,o as Ve,t as He}from"./fetch-CfWGQsiN.js";import{r as Ue}from"./attributes-JykRKwu1.js";import{r as We}from"./namespaces-Cv6EmzKd.js";import{C as A,T as Ge,a as Ke,b as qe,g as Je,h as j,l as Ye,m as M,p as N,r as Xe,s as Ze,t as Qe,x as $e}from"./manifest-BEHd8GSm.js";import{a as et,o as tt}from"./command-BHan4F8-.js";var nt=class{inner;accept;constructor(e,t){this.inner=e,this.accept=t}canConvert(e,t){return this.accept(e)&&this.inner.canConvert(e,t)}canConvertSequence(e,t){return e.every(e=>this.accept(e))&&this.inner.canConvertSequence(e,t)}convert(e,t){return this.inner.convert(e,t)}convertSequence(e,t){return this.inner.convertSequence(e,t)}};function rt(t,n={}){let r=n.registry??customElements,i=n.prefix??`mmr`,a=r!==customElements;k.sanitizerConfig=Ve(k.sanitizerConfig,Object.fromEntries(Object.entries(t.attributes).map(([e,t])=>[it(e,i),t])));let o=t.elements.map(([e,t])=>[e,t,it(t.name,i)]).filter(([,,e])=>r.get(e)==null).map(([n,o,s])=>fe.define(n,{...o,name:s,registry:r,...i!=`mmr`&&t.templates?.[o.name]!=null?{template:t.templates[o.name](i)}:{},...a?{shadowOptions:{mode:`open`,customElementRegistry:r}}:{}}).then(t=>e(t,{prefix:i,registry:r})));return Promise.all(o).then(()=>void 0)}function P(e,t={}){if(e.only==null)return null;let n=e.prefix??`mmr`,r=new Set,i=e=>{r.has(e)||(r.add(e),t[e]?.forEach(i))};return e.only.map(e=>at(e,n)).forEach(i),r}function F(e,t,n={}){return rt({...e,elements:e.elements.filter(([,e])=>t==null||t.has(e.name))},n)}function it(e,t=`mmr`){return t+e.slice(3)}function at(e,t){return e.startsWith(`${t}-`)?`mmr`+e.slice(t.length):e}function I(e){let t=window.getComputedStyle(e);var n=e.getBoundingClientRect();let r=e=>e.split(` `).map(parseFloat),[i,a,o,s]=[t.paddingLeft,t.paddingTop,t.paddingRight,t.paddingBottom].map(ot);return{columns:r(t.gridTemplateColumns),rows:r(t.gridTemplateRows),columnGap:ot(t.columnGap),rowGap:ot(t.rowGap),bounds:{clientX:n.x+i,clientY:n.y+a,clientWidth:n.width-i-o,clientHeight:n.height-a-s}}}function ot(e){let t=parseFloat(e);return Number.isFinite(t)?t:0}var st=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?[...e]:typeof e==`string`?e==``?[]:e.split(`,`).map(e=>parseFloat(e)).map(e=>Number.isFinite(e)?e:0):[]}},ct=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?e:typeof e==`string`?e.split(`,`).map(e=>e.trim()).filter(e=>e!=``):[]}},lt=class extends u{constructor(...e){super(...e),this.menus=[],this.#e=null,this.drawn=``}#e;get contextMenu(){return this.#e}menusChanged(){this.render()}onConnect(){this.setAttribute(`role`,`menubar`),this.#e??(this.#e=ne(this,`context-menu`),this.#e.setAttribute(`exportparts`,Oe.map(e=>e==`menu`?`menu: popup`:e).join(`, `)),this.shadowRoot.append(this.#e)),this.listen(this.bar,`keydown`,e=>this.handleKeydown(e)),this.render()}get buttons(){return Array.from(this.bar?.children??[])}render(){let e=this.menus.map(e=>`${e.id}:${e.label}`).join(`
`);if(this.bar==null||e==this.drawn)return;this.drawn=e;let t=this.buttons.find(e=>e.tabIndex==0)?.dataset.menu??this.menus[0]?.id,n=this.buttons.some(e=>e==this.shadowRoot.activeElement),r=this.menus.map(e=>{let n=document.createElement(`button`);return n.type=`button`,n.setAttribute(`role`,`menuitem`),n.setAttribute(`part`,`menu`),n.setAttribute(`aria-haspopup`,`menu`),n.setAttribute(`aria-expanded`,`false`),n.dataset.menu=e.id,n.textContent=e.label,n.tabIndex=e.id==t?0:-1,n.addEventListener(`click`,()=>this.toggle(n)),n.addEventListener(`pointerenter`,()=>{this.#e?.isOpen&&n.getAttribute(`aria-expanded`)!=`true`&&this.open(n)}),n});!r.some(e=>e.tabIndex==0)&&r[0]!=null&&(r[0].tabIndex=0),this.bar.replaceChildren(...r),n&&r.find(e=>e.tabIndex==0)?.focus()}moveTo(e){this.buttons.forEach(t=>t.tabIndex=t==e?0:-1),e.focus()}toggle(e){e.getAttribute(`aria-expanded`)==`true`?this.#e?.close():this.open(e)}async open(e){let t=this.menus.find(t=>t.id==e.dataset.menu);if(t==null||this.#e==null)return;this.moveTo(e);let n;e.setAttribute(`aria-expanded`,`true`);let r=await this.#e.show({items:t.items(),anchor:e,inside:e,onEdge:e=>n=e});if(e.setAttribute(`aria-expanded`,`false`),r!=null)this.$emit(`mmr-menu-choose`,{menu:t.id,id:r});else if(n!=null){let t=this.buttons,r=ee(t,t.indexOf(e)+n);r!=null&&this.open(r)}}handleKeydown(e){let t=this.buttons,n=t.indexOf(e.target);if(n<0)return;let r={ArrowRight:n+1,ArrowLeft:n-1,Home:0,End:t.length-1}[e.key];if(r!=null)this.moveTo(ee(t,r));else if(e.key==`ArrowDown`)this.open(t[n]);else return;e.preventDefault()}};v([r,_(`design:type`,Array)],lt.prototype,`menus`,void 0);var ut={name:`mmr-menubar`,template:b`<div part="bar" ${E(`bar`)}></div>`,styles:O`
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
    background: color-mix(in srgb, ${S.accent} 20%, transparent);
}

[part="menu"]:focus-visible {
    outline: 2px solid ${S.accent};
    outline-offset: -2px;
}
`},dt=[[ce,ze],[Te,Se],[lt,ut]],ft={"mmr-menubar":[`mmr-context-menu`]};function pt(e={}){return F({elements:dt,attributes:Ye},P(e,ft),e)}var L=`mmr-draggable-control-panel`;function mt(e,t={}){return e==null||e.has(`mmr-draggable-control-panel`)?pt({...t,only:[L]}):Promise.resolve()}pt();var ht=[[Pe,he],[pe,we]];function gt(e={}){return F({elements:ht,attributes:Ze},P(e),e)}gt();function _t(e,t,n,r,i){let[a,o]=vt(e.clientX-t.bounds.clientX,e.clientWidth,t.columnGap,t.columns,n,i),[s,c]=vt(e.clientY-t.bounds.clientY,e.clientHeight,t.rowGap,t.rows,n,r);return[s,a,c,o]}function vt(e,t,n,r,i,a){let o=0,s=r.length,c=0,l=0,u=n/2;for(let a=0;a<r.length;a++){if(l<e)o=a,c=l;else if((i?e:c)+t<l){s=a;break}l+=r[a]+(a==0||a==r.length-1?u:n)}let d=i?e:c;if(!a){let n=d+t-l;if(n>=1){let e=r[r.length-1];s+=e>0?Math.ceil(n/e):1}else e>l&&(o+=1,s+=1)}return[o+1,s+1]}function yt(e,t,n,r,i){let a=_t(e,t,n,r,i),{bounds:o}=t;return{rowIndex:bt(e.clientY,o.clientY,o.clientHeight,t.rows.length,a[0]),columnIndex:bt(e.clientX,o.clientX,o.clientWidth,t.columns.length,a[1])}}function bt(e,t,n,r,i){return e<t?0:e>t+n?r+1:i}function xt(e,t,n,r){if(e<=0)return-r-n;let i=0;for(let r=0;r<e-1&&r<t.length;r++)i+=t[r]+n;return i}function St(e=e=>e.after(o(e)),n){return{id:`copy`,get label(){return t.copy},icon:`copy`,run:e,...n==null?{}:{keys:n}}}function R(e=e=>e.remove(),n){return{id:`delete`,get label(){return t.delete},icon:`delete`,run:e,hidesPanel:!0,...n==null?{}:{keys:n}}}var Ct={id:`add`,get label(){return t.add},icon:`add`,keys:[`Mod+Enter`],inContent:!0,run:(e,t)=>t.addItemFromTemplate(e==t?null:e)},wt=[St(),R(void 0,[`Delete`,`Backspace`])],Tt=[...wt,Ct],Et=[Ct],Dt=new WeakMap;function Ot(e,t){let n=Dt.get(e);if(n==null){let r=e=>Object.assign(Object.defineProperties({},Object.getOwnPropertyDescriptors(e)),{isDisabled:()=>t(),when:()=>!t()}),[i,a]=wt,o=r(Ct),s=[r(i),a];n={item:s,itemWithAdd:[...s,o],addOnly:[o]},Dt.set(e,n)}return n}function kt(e,t,n,r){let i=r==null?{item:wt,itemWithAdd:Tt,addOnly:Et}:Ot(t,r);return e==t?n?i.addOnly:[]:n?i.itemWithAdd:i.item}function At(e,t){let n=t.items();return e.composedPath().find(e=>e instanceof Element&&n.includes(e))??null}function z(e){let t=e.find(e=>e.getAttribute(`tabindex`)==`0`);e.forEach((e,n)=>{j(e);let r=e==t||t==null&&n==0?`0`:`-1`;e.getAttribute(`tabindex`)!=r&&e.setAttribute(`tabindex`,r)})}function B(e,t){for(let n of t)j(n),n.setAttribute(`tabindex`,n==e?`0`:`-1`);e instanceof HTMLElement&&e.focus()}function jt(e,n,r){let i=e.items();return A(e,`move`,()=>e.moveItem(n,r))?(x(t.movedTo(i.indexOf(n)+r+1,i.length)),B(n,e.items()),!0):!1}function Mt(e){return{id:`move`,inContent:!0,keys:e<0?[`Alt+ArrowUp`,`Alt+ArrowLeft`]:[`Alt+ArrowDown`,`Alt+ArrowRight`],run:(t,n)=>{jt(n,t,e)}}}function V(e,t){return{id:`focus`,keys:e,run:(e,n)=>{let r=n.items();B(ee(r,t(r.indexOf(e),r.length)),r)}}}var H=()=>m.current?.held?m.current:null;function Nt(e){e.end(null),x(t.putBack)}async function Pt(e,n,r){if(e.putDownAfter==null)return;if(await e.putDownAfter(n)!=`handled`)return Nt(r);x(t.putDown);let i=e.items();i.includes(r.source)&&B(r.source,i)}var Ft=[Mt(-1),Mt(1),V([`ArrowUp`,`ArrowLeft`],e=>e-1),V([`ArrowDown`,`ArrowRight`],e=>e+1),V([`Home`],()=>0),V([`End`],(e,t)=>t-1),{id:`pick-up`,keys:[` `],when:()=>H()==null,run:(e,n)=>{n.pickUpItem?.(e)!=null&&x(t.pickedUp)}},{id:`put-down`,keys:[` `],when:()=>H()!=null,run:(e,t)=>{let n=H();n.source==e?Nt(n):Pt(t,e,n)}},{id:`put-back`,keys:[`Escape`],when:()=>H()!=null,run:()=>Nt(H())}];function It(e,t){let n=At(e,t);if(n==null)return!1;let r=e.composedPath()[0]==n&&!re(n),i=t.actionsFor(n),a=et([...Ft,...i].filter(e=>r||e.inContent),e,n);return a!=null&&(e.preventDefault(),i.includes(a)?Lt(t,a,n):a.run(n,t),!0)}function Lt(e,n,r){let i=e.items(),a=i.indexOf(r);A(e,n.id,()=>n.run(r,e));let o=e.items(),s=o.find(e=>!i.includes(e))??(r.isConnected?void 0:o[a]??o[a-1]);s!=null&&B(s,o),o.length!=i.length&&x(o.length>i.length?t.added:t.removed),g(e)}var Rt=500,zt=10;function Bt(e,t,n=t.items()){let r=a(e,n);return r==t?null:r}function Vt(e){return e.key==`.`&&e.ctrlKey||e.key==`ContextMenu`}function Ht(e){let t=Re(e)?.target??null;return t??ie(),t}function Ut(e,t,n){let r=Ht(e);return r instanceof HTMLElement?n.handleDragStart(e,t,{content:r,source:r}):n.handleDragStart(e,t)}function Wt(e,t){if(e.composedPath().some(e=>e instanceof ce))return;let n=Bt(e,t);n!=null&&i(t,n)}function Gt(e,t){if(!Vt(e))return!1;let n=Bt(e,t);return n!=null&&(e.preventDefault(),i(t,n)?.focusFirst(),!0)}function Kt(e,t){if(e.pointerType!=`touch`)return;let n=Bt(e,t);if(n==null)return;let r=new AbortController,a=setTimeout(()=>{r.abort(),i(t,n);let e=new AbortController;document.addEventListener(`pointerdown`,r=>{Ie()==n?r.composedPath().some(e=>e==n||e==de(t))||(ie(),e.abort()):e.abort()},{capture:!0,signal:e.signal})},Rt),o=t=>{let{pointerId:n,clientX:i,clientY:o,type:s}=t;n!=e.pointerId||s==`pointermove`&&Math.hypot(i-e.clientX,o-e.clientY)<=zt||(clearTimeout(a),r.abort())};for(let e of[`pointerup`,`pointermove`,`pointercancel`])t.addEventListener(e,o,{signal:r.signal})}function qt(e,t){if(e.buttons!=0)return;let r=t.items(),i=Bt(e,t,r);i==null?(r.length==0||de(t)?.target==t)&&t.actionsFor(t).length>0?(Le(t,t,e),e.stopPropagation()):n(t):(Le(t,i,e),e.stopPropagation())}var Jt=[`grid-column-start`,`grid-column-end`,`grid-row-start`,`grid-row-end`];function U(e,{start:t=!0,end:n=!0}={}){(e instanceof HTMLElement||e instanceof SVGElement||e instanceof MathMLElement)&&(t&&(e.style.gridColumnStart=``,e.style.gridRowStart=``),n&&(e.style.gridColumnEnd=``,e.style.gridRowEnd=``))}function Yt(e,t,n,r,i){let a=0,o=0;for(let i=e;i<t.length&&a<r;i++)a+=t[i],i!=e&&(a+=n),o++;return o==0?Qt(r,i,n):(a<r&&(o+=Math.ceil((r-a-.5)/(i+n))),o)}function W(e){return e.style.gridRowStart!=``||e.style.gridColumnStart!=``}function Xt(e){let t=e.map(e=>{let t=e.style.width==``,n=e.style.height==``;return t&&(e.style.width=`max-content`),n&&(e.style.height=`max-content`),{element:e,width:t,height:n}}),n=e.map(e=>e.getBoundingClientRect());for(let{element:e,width:n,height:r}of t)n&&(e.style.width=``),r&&(e.style.height=``);return n}function Zt(e,{minColumnWidth:t,minRowHeight:n,columnGap:r,rowGap:i}){return{columnEnd:`span ${Qt(e.width,t,r)}`,rowEnd:`span ${Qt(e.height,n,i)}`}}function Qt(e,t,n){let r=Math.ceil((e+n-.5)/(t+n));return Math.max(1,r)}var G=ke({pin:`Pin to position in cell`,cellMovedTo:(e,t)=>`Cell moved to position ${e} of ${t}`,movedIntoCell:e=>`Moved into cell ${e}`,cellDeleted:`Cell deleted`,cellCopied:`Cell copied`,cellOf:(e,t)=>`Cell ${e} of ${t}`}),$t=St((e,t)=>t.handleCopyButton(e)),en={id:`pin`,get label(){return G.pin},icon:`pin`,isPressed:e=>W(e),run:(e,t)=>t.handlePinButton(e)},tn=[$t,R()],nn=[$t,R(),en],rn=[St((e,t)=>t.copyContentOf(e),[`Mod+D`]),R((e,t)=>t.deleteContentOf(e),[`Delete`,`Backspace`])],K={gridCellPadding:`--padding`,gridCellGap:`--grid-gap`,gridCellColumnWidth:`--grid-column-width`,gridCellRowHeight:`--grid-row-height`},an={column:{tracks:`columns`,gap:`columnGap`,size:`width`,start:`gridColumnStart`,end:`gridColumnEnd`},row:{tracks:`rows`,gap:`rowGap`,size:`height`,start:`gridRowStart`,end:`gridRowEnd`}};function on(e,t,n,r,i,a){let{tracks:o,gap:s}=an[e];if(t!=null&&t!=0)return{start:t,span:Yt(t-1,n[o],n[s],r,i)};let c=Qt(r,i,n[s]);if(t==null)return{start:void 0,span:c};let l=1+a[e];return a[e]=Math.max(a[e],c),{start:l,span:c}}function sn(e,t,n,r){let i=0,a=0;for(;a<e.length;a++)if(e[a]!=0){if(i+=e[a],n+i>=r)break;i+=t}return a}function cn(e,t){return e!=null&&Math.abs(e.width-t.width)<.01&&Math.abs(e.height-t.height)<.01}var q=class extends u{constructor(...e){super(...e),this.locked=!1,this.slotSizeObserver=new ResizeObserver(()=>{document.timeline.currentTime!==this.relaidAt&&this.relayout()}),this.relaidAt=null,this.dropZone=null,this.resizeFrame=new s(()=>{this.relayout(),this.relaidAt=document.timeline.currentTime}),this.drawnSizes=new WeakMap,this.slotChangeTimeout=null}lockedChanged(){this.setState(y.locked,this.locked)}onDisconnect(){this.resizeFrame.cancel()}onConnect(){this.listen(this,`mouseover`,e=>this.handleMouseOver(e)),this.listen(this,`mouseleave`,e=>this.handleMouseLeave(e)),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,ve.resizing,()=>this.resizeFrame.schedule()),this.observe(this.slotSizeObserver,this),this.dropZone??=this.createDropZone(this.cellHost),this.use(this.dropZone),this.refreshPinnedState()}handleMouseOver(e){qt(e,this)}relayout(){this.recalculateGrid(),g(this)}items(){return Ne(this.slotElement)}actionsFor(e){return e==this?[]:this.holdsSingleElement()?tn:nn}lockState(e){return e==this?null:this.holdsSingleElement()?this.locked:N(e)}holdsSingleElement(){return this.items().length==1}toggleLock(e){this.holdsSingleElement()?this.cellHost.toggleLockOf(this):Je(e)}handlePinButton(e){W(e)?this.unlockElement(e):this.lockElement(e),this.refreshPinnedState(),g(this)}refreshPinnedState(){let e=this.items().some(e=>W(e));this.setState(y.hasPinned,e)}handleCopyButton(e){if(this.holdsSingleElement()){this.cellHost.copyContentOf(this);return}let t=o(e);U(t,{end:!1}),e.after(t)}fixateSingleElementSpan(){let e=this.items();if(e.length!=1)return;let t=e[0],{columnEnd:n,rowEnd:r}=Zt(t.getBoundingClientRect(),this.getGridParameters());t.style.gridColumnEnd=n,t.style.gridRowEnd=r,t.style.gridColumnStart=`1`,t.style.gridRowStart=`1`,this.slotElement.classList.remove(`one-element`)}handleMouseLeave(e){n(this)}lockElement(e){let t=e.getBoundingClientRect(),{columns:n,rows:r,columnGap:i,rowGap:a,bounds:o}=I(this.slotElement);e.style.gridColumnStart=`${sn(n,i,o.clientX,t.left)+1}`,e.style.gridRowStart=`${sn(r,a,o.clientY,t.top)+1}`}unlockElement(e){let t=this.items().filter(t=>!W(t)&&t!=e),n=e.getBoundingClientRect(),r=n.left+n.width,i=n.top+n.height,a=e=>Math.abs(e.right-r)+Math.abs(e.top-i),o=t.map(e=>({element:e,bbox:e.getBoundingClientRect()})).filter(({bbox:e})=>e.left>=r&&e.top>=n.top||e.top>n.top).reduce((e,t)=>e==null||a(t.bbox)<a(e.bbox)?t:e,void 0)?.element;o?o.before(e):this.cellHost.adopt(e),U(e,{end:!1})}recalculateGrid(){let e=this.getGridParameters(),t=this.items();if(t.length>1){let n=t.filter(e=>!W(e)),r=n.map(e=>e.getBoundingClientRect()),i=n.filter((e,t)=>!cn(this.drawnSizes.get(e),r[t])),a=Xt(i);i.forEach((t,n)=>{let{columnEnd:r,rowEnd:i}=Zt(a[n],e);t.style.gridColumnEnd!=r&&(t.style.gridColumnEnd=r),t.style.gridRowEnd!=i&&(t.style.gridRowEnd=i)});for(let e of i)this.drawnSizes.set(e,e.getBoundingClientRect())}else t.length==1&&U(t[0])}slotChanged(e){this.slotChangeTimeout??=setTimeout(()=>{this.slotChangeTimeout=null;let e=this.items();if(e.forEach(j),e.length<2){this.slotElement.classList.add(`one-element`);for(let t of e)U(t)}else this.slotElement.classList.remove(`one-element`);this.refreshPinnedState(),g(this)},0)}handleDragStart(e){let t=Ht(e)??e.composedPath()[0];if(t instanceof HTMLElement){let n=t,r=this.items().includes(t);if(r||t==this){if(this.locked&&this.holdsSingleElement()){e.preventDefault();return}this.internals.states.add(y.dragging)}r&&(this.cellHost.dragSource.handleDragStart(e,this,{content:n,source:this.slotElement,onLeave:e=>e.forEach(e=>U(e))})?.ended.then(()=>this.internals.states.delete(y.dragging)),e.stopPropagation())}}get slotName(){return this.querySelector(`slot`)?.name}handleDragEnd(e){this.internals.states.delete(y.dragging)}createDropZone(e){let t=e.cellPlaceholder;return new p(this,this.internals,{handler:e.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>{this.internals.states.add(y.dragover),t.showInCell(e)},update:e=>t.paint(e),hide:()=>{this.internals.states.delete(y.dragover),t.hideInCell()},isVisible:()=>t.isVisible()})}async handleDrop(e){if(this.dropZone==null)return;let t={column:0,row:0},n=new Set;await this.dropZone.drop(e,{before:()=>{let t=this.items(),{minRowHeight:n,minColumnWidth:r}=this.getGridParameters();this.fixateSingleElementSpan();let{rowIndex:i,columnIndex:a,gridState:o}=this.calculatePlaceholderCell(e.clientX,e.clientY);return{slotElements:t,minRowHeight:n,minColumnWidth:r,rowIndex:i,columnIndex:a,gridState:o}},resolveDrop:se((e,{gridState:r,columnIndex:i,rowIndex:a,minColumnWidth:o,minRowHeight:s})=>{let c={gridState:r,minColumnWidth:o,minRowHeight:s,columnIndex:i,rowIndex:a};for(let i of e){n.add(i);let e=this.appendDropToGrid(i,c,t),a=e.columnStart==null?void 0:e.columnStart+e.columnSpan;c={...c,columnIndex:a!=null&&a<=r.columns.length?a:void 0,rowIndex:e.rowStart}}return!0}),after:({slotElements:e})=>{e=e.filter(e=>!n.has(e));for(let n of[`row`,`column`]){let r=an[n].start;if(t[n]>0)for(let i of e.filter(e=>e.style[r]))i.style[r]=`${parseInt(i.style[r])+t[n]}`}}})}appendDropToGrid(e,t,n){let{gridState:r}=t;e.slot=this.slotName??``,this.cellHost.adopt(e);let[i]=Xt([e]),a=(t,a,o)=>{let{size:s,start:c,end:l}=an[t],u=on(t,a,r,i[s],o,n);return e.style[c]=u.start==null?``:`${u.start}`,e.style[l]=i[s]>0?`span ${u.span}`:``,u},o=a(`column`,t.columnIndex,t.minColumnWidth),s=a(`row`,t.rowIndex,t.minRowHeight);return M(e),{columnStart:o.start,columnSpan:o.span,rowStart:s.start}}getGridParameters(){let e=window.getComputedStyle(this.slotElement),t=parseFloat(e.getPropertyValue(K.gridCellColumnWidth));return{minRowHeight:parseFloat(e.getPropertyValue(K.gridCellRowHeight)),minColumnWidth:t,columnGap:parseFloat(e.columnGap),rowGap:parseFloat(e.rowGap)}}planDrop(e,t,n=I(this.slotElement)){let{rowIndex:r,columnIndex:i}=this.calculatePlaceholderCell(e,t,n),{width:a,height:o}=this.cellHost.cellPlaceholder.size();return{left:n.bounds.clientX+xt(i,n.columns,n.columnGap,a),top:n.bounds.clientY+xt(r,n.rows,n.rowGap,o)}}measureFineGrid(){if(!this.slotElement.classList.contains(`one-element`))return null;let[e]=this.items(),t=Jt.map(t=>e.style.getPropertyValue(t));this.fixateSingleElementSpan();let n=I(this.slotElement);return Jt.forEach((n,r)=>e.style.setProperty(n,t[r])),this.slotElement.classList.add(`one-element`),n}calculatePlaceholderCell(e,t,n=I(this.slotElement)){let{width:r,height:i}=this.cellHost.cellPlaceholder.size();return{gridState:n,...yt({clientX:e,clientY:t,clientWidth:r,clientHeight:i},n,!1,!1,!1)}}};v([D({attribute:Ue,mode:`boolean`}),_(`design:type`,Boolean)],q.prototype,`locked`,void 0);var ln={name:`mmr-dynamic-grid-cell`,template:b`
    <slot part="content" ${E(`slotElement`)} @slotchange="${(e,t)=>e.slotChanged(t.event)}"></slot>
    `,styles:O`
:host {
    ${K.gridCellPadding}: 10px;
    ${K.gridCellGap}: 10px;
    ${K.gridCellColumnWidth}: 10px;
    ${K.gridCellRowHeight}: 10px;
}

slot:hover {
    background: color-mix(in srgb, ${S.shade} 50%, transparent)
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

/*What a cell's state looks like: a lock in the corner of a locked cell, a pin on one holding pinned items while hovered, and the pinned items outlined*/
:host(:state(locked))::after,
:host(:state(has-pinned):hover)::before {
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

:host(:state(has-pinned):hover)::before {
    left: 3px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 17v5'/%3E%3Cpath d='M8 3h8l-1 7 3 3H6l3-3z'/%3E%3C/svg%3E");
}

:host(:hover) slot::slotted([style*="grid-row-start"]),
:host(:hover) slot::slotted([style*="grid-column-start"]) {
    outline: 1px dashed ${S.accent};
    outline-offset: -1px;
}

@media print {
    :host::before, :host::after {
        display: none;
    }
    slot::slotted(*) {
        outline: none !important;
    }
}

`},un=[`block`,`flow-root`,`inline-block`,`list-item`,`table`,`inline-table`,`table-row-group`,`grid`,`inline-grid`],dn=e=>e.getBoundingClientRect();function fn(e,t,n,r,i=dn){let a,o;if(typeof e.computedStyleMap==`function`){let t=e.computedStyleMap();a=t.get(`display`)?.toString(),o=t.get(`flex-direction`)?.toString()}else{let t=window.getComputedStyle(e);a=t.display,o=t.flexDirection}let s=!0,c=!1,l=a!=null&&un.includes(a);l?s=!1:(a==`flex`||a==`inline-flex`)&&((o==`row-reverse`||o==`column-reverse`)&&(c=!0),s=o?.startsWith(`row`)??!1);let u=e=>c?t[t.length-1-e]:t[e],d=pn(t,n,r,s,l,c,i),f=typeof d==`number`?u(d):void 0,p;if(typeof d==`number`){let e=i(f),{along:t}=J(e.left,e.top,e.width,e.height,s);p=J(n,r,0,0,s).along.start<=(t.start+t.end)/2?d-1:d}else p=d[0];let[m,ee]=c?[u(p+1),u(p)]:[u(p),u(p+1)];return{previousElement:m,nextElement:ee,...f?{hoveredElement:f}:{},flowDirectionX:s,reversedOrder:c}}function J(e,t,n,r,i){let a={start:e,end:e+n},o={start:t,end:t+r};return i?{along:a,across:o}:{along:o,across:a}}function pn(e,t,n,r,i,a=!1,o=dn){let s=0,c=e.length-1,l=c,u=J(t,n,0,0,r),d=s,f=c,p=t=>{let n=o(e[a?l-t:t]);return J(n.left,n.top,n.width,n.height,r)},m=(e,t)=>e.start<=t&&t<=e.end;for(;s<=c;){let e=s+Math.floor((c-s)/2),{along:t,across:n}=p(e);if(i&&m(t,u.along.start)){let n=e=>m(p(e).along,u.along.start);for(let t=e;t>=0&&n(t);t--)if(m(p(t).across,u.across.start))return t;for(let t=e+1;t<=l&&n(t);t++)if(m(p(t).across,u.across.start))return t;return u.along.start<=(t.start+t.end)/2?[e-1,e]:[e,e+1]}if(m(n,u.across.start)&&m(t,u.along.start))return e;!i&&n.end<u.across.start?s=e+1:!i&&u.across.start<n.start?c=e-1:t.end<u.along.start?s=e+1:u.along.start<t.start&&(c=e-1),s!=c&&(d=s,f=c)}return d<f?[d,f]:[f,d]}function mn(e,t){if(e instanceof HTMLElement&&e.offsetParent==t)return e;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();return{offsetLeft:n.left-r.left-t.clientLeft+t.scrollLeft,offsetTop:n.top-r.top-t.clientTop+t.scrollTop,offsetWidth:n.width,offsetHeight:n.height}}function hn(e,t,n,r,i){if(i&&(i==t||i==n)){let t=mn(i,e);return{left:t.offsetLeft,top:t.offsetTop,width:t.offsetWidth,height:t.offsetHeight}}let a=e=>J(e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight,r),o=t&&a(mn(t,e)),s=n&&a(mn(n,e)),{along:c,across:l}=J(0,0,e.offsetWidth,e.offsetHeight,r);o&&s?s.along.start<=o.along.start?(c={start:0,end:s.along.start},l=s.across):(c={start:o.along.end,end:s.along.start},l={start:Math.min(o.across.start,s.across.start),end:Math.max(o.across.end,s.across.end)}):o?(c={start:o.along.end,end:c.end},l=o.across):s&&(c={start:0,end:s.along.start},l=s.across);let[u,d]=r?[c,l]:[l,c];return{left:u.start,top:d.start,width:Math.max(5,u.end-u.start),height:Math.max(5,d.end-d.start)}}function gn(e){return e.reversedOrder?[e.nextElement,e.previousElement]:[e.previousElement,e.nextElement]}function _n(e,t,n,r){Be(e,hn(t,...gn(n),n.flowDirectionX,r))}var vn=3;function yn(e,t,n,r){let{left:i,top:a,width:o,height:s}=hn(t,...gn(n),n.flowDirectionX,r);n.flowDirectionX?(i=i+o/2-vn/2,o=vn):(a=a+s/2-vn/2,s=vn),Be(e,{left:i,top:a,width:o,height:s})}function bn(e,t,n,r){let i=!1,a=t;for(let t of e)i=r(t,a,n)||i,a=t;return i}function xn(e,t,n,r){return t==n||t==r?!1:(n==null?r==null?e.append(t):r.before(t):n.after(t),!0)}var Sn=class extends u{constructor(...e){super(...e),this.dragSource=new Ae,this.zone=null,this.maxItems=null}get dropZone(){return this.zone??=new p(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),update:e=>this.updateDropPlaceholder(e)})}get full(){return this.maxItems!=null&&this.items().length>=this.maxItems}hasRoomFor(e,t=!1){if(this.maxItems==null)return!0;let n=this.items(),r=t?e.length:e.filter(e=>!n.includes(e)).length;return n.length+r<=this.maxItems}onConnect(){this.listen(this,`mouseover`,e=>this.handleMouseOver(e)),this.listen(this,`mouseleave`,()=>this.handleMouseLeave()),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,()=>this.handleDragEnd()),this.listen(this,`keydown`,e=>Gt(e,this)||It(e,this)),this.listen(this,`focusin`,e=>Wt(e,this)),this.listen(this,`pointerdown`,e=>Kt(e,this)),this.use(this.dropZone)}handleDragStart(e){return Ut(e,this,this.dragSource)}handleMouseOver(e){qt(e,this)}handleMouseLeave(){n(this)}handleDragEnd(){this.dropZone.hideDropPlaceholder()}takesDrop(e,t,n){return this.hasRoomFor(e,n)}async handleDrop(e){let t=this.dropGap(e);if(t==null)return;let n=c(e)==`copy`;await this.dropZone.drop(e,this.dropInto(t,n))}dropInto(e,t){let{previousElement:n,nextElement:r}=e;return{validate:n=>this.takesDrop(n,e,t),resolveDrop:se(e=>bn(e,n,r,(e,t,n)=>this.insertOne(e,t,n)))}}pickUpItem(e){return e instanceof HTMLElement&&!N(e)?this.dragSource.hold(this,e):void 0}putDownAfter(e){let t=this.items(),n={previousElement:e,nextElement:t[t.indexOf(e)+1],flowDirectionX:!1};return this.dropTarget.handleHeld(this.dropZone,this.dropInto(n,!1))}updateDropPlaceholder(e){let t=this.dropGap(e);t!=null&&yn(this.placeholder,this,t,e.session?.content.root)}moveItem(e,t){return wn(this.items(),e,t)}moveItemAlong(e,t){return jt(this,e,t)}removeItem(e){e.remove()}lockState(e){return e==this?null:N(e)}toggleLock(e){Je(e)}};v([D({attribute:`max-items`,converter:h}),_(`design:type`,Object)],Sn.prototype,`maxItems`,void 0);function Cn(e){e.hasAttribute(`draggable`)||M(e)}function wn(e,t,n){let r=e[e.indexOf(t)+n];return r==null||N(t)||N(r)?!1:(n>0?r.after(t):r.before(t),!0)}var Tn=b`
    <slot></slot>
    <div id="placeholder" ${E(`placeholder`)} part="placeholder insertion-marker"></div>
    `,En=O`
#placeholder {
    position: absolute;
    display: none;
    pointer-events: none;
    background: ${S.accent};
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
`,Y={gridCellPadding:`--cell-padding`,gridCellGap:`--cell-grid-gap`,gridCellDragoverBackground:`--cell-dragover-background`},Dn={width:50,height:50},X=class e extends u{acceptChanged(){this.dropTarget.parser=T.get(w.htmlFlow).accepting(this.accept)}columnsChanged(){this.applyColumns()}applyColumns(){this.grid?.style.setProperty(`--mmr-grid-columns`,`${Math.max(1,Math.floor(this.columns??1))}`)}constructor(){super(),this.dropTarget=new De(T.get(w.htmlFlow),T.converter(w.htmlFlow)),this.accept=null,this.dragSource=new Ae,this.dropZone=new p(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>this.showPlaceholder(e),update:e=>this.paintPlaceholder(e),hide:()=>this.removePlaceholder(),isVisible:()=>this.placeholderIsVisible()}),this.cellPlaceholder={showInCell:e=>{this.showPlaceholder(e),this.placeholder.classList.add(`dragging`)},hideInCell:()=>{this.placeholder.classList.remove(`dragging`),this.forgetDrag()},paint:e=>this.paintPlaceholder(e),isVisible:()=>this.placeholderIsVisible(),size:()=>({width:parseFloat(this.placeholder.style.width),height:parseFloat(this.placeholder.style.height)})},this.order=[],this.locked=[],this.direction=`row`,this.reverse=!1,this.justify=`space-between`,this.columns=null,this.hover=new s(e=>this.handleMouseMove(e)),this.indexed=null,this.slotIndex=1,this.showPlaceholderTimeout=null,this.dragMetrics=null,this.forgetMetrics=()=>{this.dragMetrics=null},this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null,this.childrenObserver=new MutationObserver(t=>this.withSlotsIndexed(()=>{for(let n of t)if(n.target instanceof e)for(let e of n.addedNodes)n.target.appendNodeInSlot(e)})),this.gridObserver=new MutationObserver(()=>{this.markFirstAndLastCells(),this.refreshTabStops(),this.order=this.slots().map(e=>e.name)})}markFirstAndLastCells(){let e=Array.from(this.grid.children);e.forEach((t,n)=>{t.part.toggle(`first`,n==0),t.part.toggle(`last`,n==e.length-1)})}handleMouseMove(e){let t=a(e,this.getCells());if(!(t instanceof q)){n(this);return}if(t.holdsSingleElement()){n(this);return}let r=Ie();(r==null||r instanceof q&&r.cellHost==this)&&i(this,t)}items(){return this.getCells()}actionsFor(e){return e instanceof q?rn:[]}lockState(e){return e instanceof q?e.locked:null}toggleLock(e){e instanceof q&&this.toggleLockOf(e)}copyCell(e){let t=this.resolveCell(e);if(t==null)return null;let n=A(this,`copy`,()=>this.copyContentOf(t));return x(G.cellCopied),this.focusCell(n),n}deleteCell(e){let t=this.resolveCell(e);if(t==null)return!1;let n=this.getCells(),r=n.indexOf(t),i=n[r+1]??n[r-1];return A(this,`delete`,()=>this.deleteContentOf(t)),x(G.cellDeleted),i!=null&&this.focusCell(i),!0}toggleCellLock(e){let t=this.resolveCell(e);return t==null?null:A(this,`lock`,()=>this.toggleLockOf(t))}copyContentOf(e){return this.insertItem(te(e.items()),e)}deleteContentOf(e){for(let t of e.items())t.remove()}handleMouseLeave(e){n(this)}adopt(e){this.append(e)}toggleLockOf(e){return e.locked=!e.locked,this.locked=this.getCells().filter(e=>e.locked).map(e=>e.slotName).filter(e=>e!=null),g(this),e.locked}lockedChanged(e,t){this.applyLockedCells()}applyLockedCells(){if(this.grid)for(let e of this.getCells())this.applyLockedState(e)}applyLockedState(e){let t=e.slotName;e.locked=t!=null&&this.locked.includes(t),e.setAttribute(`draggable`,e.locked||this.fill?`false`:`true`)}onModeChange(){this.applyLockedCells()}orderChanged(e,t){(e==null||t==null||e?.length!=t?.length||e.some((e,n)=>e!=t[n]))&&this.sortSlotsByOrder()}appendNodeInSlot(e){if(e instanceof Element){if(e.localName==`template`)return;if(e.slot==``&&(e.slot=this.generateSlotName()),this.findSlot(e.slot)==null){let{cell:t}=this.createSlot(e.slot);this.grid.insertBefore(t,this.cellAfterInOrder(e.slot))}}}cellAfterInOrder(e){if(!this.order.includes(e))return null;let t=new Set(this.order.slice(this.order.indexOf(e)+1));return this.getCells().find(e=>t.has(e.slotName))??null}findSlot(e){return this.indexed==null?this.slots().find(t=>t.name==e):this.indexed.slots.get(e)}indexSlots(){return{slots:new Map(this.slots().map(e=>[e.name,e])),reserved:new Set([...this.locked,...this.order])}}withSlotsIndexed(e){if(this.indexed!=null)return e();this.indexed=this.indexSlots();try{e()}finally{this.indexed=null}}createSlot(e){let t=document.createElement(`slot`);t.addEventListener(`slotchange`,this.slotChanged),t.name=e,this.indexed?.slots.set(e,t);let n=ne(this,`dynamic-grid-cell`);return n.appendChild(t),this.applyLockedState(n),n.cellHost=this,n.part.add(`cell`),n.tabIndex=-1,n.setAttribute(`role`,`group`),n.setAttribute(`exportparts`,be.join(`, `)),{cell:n,slot:t}}slotChanged(e){On(this)}slots(){return Array.from(this.grid.querySelectorAll(`slot`))}generateSlotName(){let{slots:e,reserved:t}=this.indexed??this.indexSlots(),n;do n=`slot${this.slotIndex++}`;while(e.has(n)||t.has(n));return n}placeholderIsVisible(){return this.internals.states.has(y.dragover)||this.placeholder.classList.contains(`dragging`)}showPlaceholder(e){this.showPlaceholderTimeout??=setTimeout(()=>{this.showPlaceholderTimeout=null,this.internals.states.add(y.dragover),this.paintPlaceholder(e)},20),this.setPlaceholderSizeToContent(e,this.placeholder)}metricsOf(e){this.dragMetrics??=new Map;let t=this.dragMetrics.get(e);return t??(t={rect:e.getBoundingClientRect(),fineGrid:e.measureFineGrid()},this.dragMetrics.set(e,t)),t}paintPlaceholder(e){let{clientX:t,clientY:n,currentTarget:r}=e;if(this.lastClientX==t&&this.lastClientY==n&&this.lastTarget==r)return;this.lastClientX=t,this.lastClientY=n,this.lastTarget=r;let i=this.planGap(t,n),{hoveredElement:a}=i;a&&r==a?this.showGridCellPlaceholder(a,t,n):a==null?_n(this.placeholder,this,i,e.session?.source):this.removePlaceholder()}planGap(e,t){return fn(this.grid,this.getCells(),e,t,e=>this.metricsOf(e).rect)}getCells(){return Array.from(this.grid.childNodes)}cellFor(e){let t=e;if(e instanceof Element){let n=e;for(;n!=null&&n.parentElement!=this;)n=n.parentElement;t=n?.slot??``}return t==``?null:this.getCells().find(e=>e.slotName==t)??null}resolveCell(e){return e instanceof q?e:this.cellFor(e)}showGridCellPlaceholder(e,t,n){let{rect:r,fineGrid:i}=this.metricsOf(e),a=e.planDrop(t,n,i??void 0);this.placeholder.style.left=`${a.left-r.left+e.offsetLeft}px`,this.placeholder.style.top=`${a.top-r.top+e.offsetTop}px`}removePlaceholder(){this.placeholder.classList.contains(`dragging`)||this.forgetDrag(),this.showPlaceholderTimeout!=null&&clearTimeout(this.showPlaceholderTimeout),this.showPlaceholderTimeout=null,this.internals.states.delete(y.dragover)}forgetDrag(){this.dragMetrics=null,this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null}async handleDrop(e){let{previousElement:t}=this.planGap(e.clientX,e.clientY);await this.dropZone.drop(e,{resolveDrop:se(e=>this.insertItem(e,t)!=null)})}cellOf(e){for(let t of e.composedPath()){if(t instanceof q&&t.cellHost==this)return t;if(t instanceof Element&&t.parentElement==this)return this.cellFor(t)}return null}handleKeydown(e){let t=this.cellOf(e);if(t==null)return;let n=this.getCells(),r=n.indexOf(t),a=e.composedPath()[0]==t,o=(e.key==`ArrowRight`||e.key==`ArrowDown`?1:e.key==`ArrowLeft`||e.key==`ArrowUp`?-1:0)*(this.reverse?-1:1);if(Vt(e)){a&&!t.holdsSingleElement()&&(e.preventDefault(),i(this,t)?.focusFirst());return}if(o!=0&&e.altKey&&e.shiftKey){this.moveItemToNeighbour(e,t,r,o);return}a&&(o!=0&&e.altKey?(e.preventDefault(),this.moveCell(t,o)):o!=0&&!e.ctrlKey&&!e.metaKey?(e.preventDefault(),this.focusCell(n[(r+o+n.length)%n.length])):e.key==`Enter`?this.enterCell(e,t):this.runCellAction(e,t))}moveItemToNeighbour(e,t,n,r){let i=e.composedPath().find(e=>e instanceof HTMLElement&&e.parentElement==this),a=this.getCells()[n+r],o=i!=null&&(N(i)||t.locked&&t.holdsSingleElement());if(i==null||a==null||o)return;e.preventDefault();let s=a.slotName,c=+(r>0&&t.items().length==1);A(this,`move`,()=>{i.slot=s,U(i)}),x(G.movedIntoCell(n+r+1-c))}enterCell(e,t){let n=t.items().map(e=>e.matches(`input, textarea, select, button, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable]`)?e:e.querySelector(l)).find(e=>e instanceof HTMLElement);n!=null&&(e.preventDefault(),n.focus())}runCellAction(e,t){if(!rn.some(t=>tt(e,t.keys??[])))return;e.preventDefault();let n=et(rn,e,t);n?.id==`delete`?this.deleteCell(t):n?.id==`copy`&&this.copyCell(t)}moveItemAlong(e,t){return e instanceof q&&this.moveCell(e,t)}moveCell(e,t){let n=this.resolveCell(e),r=this.getCells(),i=n==null?void 0:r[r.indexOf(n)+t];return n==null||i==null||n.locked||i.locked?!1:(A(this,`move`,()=>wn(r,n,t)),x(G.cellMovedTo(r.indexOf(n)+t+1,r.length)),this.focusCell(n),!0)}focusCell(e){let t=this.resolveCell(e);t!=null&&B(t,this.getCells())}refreshTabStops(){let e=this.getCells();z(e),e.forEach((t,n)=>t.setAttribute(`aria-label`,G.cellOf(n+1,e.length)))}insertItem(e,t){let n=this.generateSlotName(),{cell:r}=this.createSlot(n);t?t.after(r):this.grid.prepend(r);for(let t of e)t.slot=n,this.append(t);return r}handleDragStart(e){let t=Ht(e)??e.composedPath()[0];if(t instanceof q&&!t.locked){let n=t.querySelector(`slot`);n&&this.dragSource.handleDragStart(e,this,{content:n,source:t,onLeave:(e,t)=>{t!=this&&e.forEach(e=>U(e))}})}}onConnect(){this.applyColumns(),this.listen(this,`mousemove`,e=>this.hover.schedule(e.composedPath())),this.listen(this,`mouseleave`,e=>this.handleMouseLeave(e)),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this,`focusin`,e=>{let t=this.cellOf(e);t!=null&&e.composedPath()[0]==t&&!t.holdsSingleElement()&&i(this,t)}),this.listen(document,`scroll`,this.forgetMetrics,{capture:!0}),this.listen(window,`resize`,this.forgetMetrics),this.use(this.dropZone),this.sortSlotsByOrder(),this.observe(this.childrenObserver,this,{childList:!0,subtree:!1}),this.observe(this.gridObserver,this.grid,{subtree:!1,childList:!0}),this.withSlotsIndexed(()=>{for(let e of this.childNodes)this.appendNodeInSlot(e)}),this.markFirstAndLastCells(),this.refreshTabStops()}sortSlotsByOrder(){if(this.order&&this.order.length>0&&this.grid){let e;this.withSlotsIndexed(()=>{for(let t of this.order){let n=this.findSlot(t)?.parentElement??this.createSlot(t).cell;e==null?n!=this.grid.firstElementChild&&this.grid.prepend(n):e.nextElementSibling!=n&&e.after(n),e=n}}),this.slots().forEach(On)}}setPlaceholderSizeToContent(e,t){let{width:n,height:r}=e.session?.content.sizeHint()??ge(e.types)??Dn;t.style.width=`${Math.max(10,n)}px`,t.style.height=`${Math.max(10,r)}px`}};v([D,_(`design:type`,Object)],X.prototype,`accept`,void 0),v([D({converter:ct}),_(`design:type`,Array)],X.prototype,`order`,void 0),v([D({converter:ct}),_(`design:type`,Array)],X.prototype,`locked`,void 0),v([D,_(`design:type`,String)],X.prototype,`direction`,void 0),v([D({mode:`boolean`}),_(`design:type`,Boolean)],X.prototype,`reverse`,void 0),v([D,_(`design:type`,String)],X.prototype,`justify`,void 0),v([D({converter:h}),_(`design:type`,Object)],X.prototype,`columns`,void 0);function On(e){e.assignedElements().length==0&&e.parentElement instanceof q&&e.parentElement.remove()}var kn={name:`mmr-dynamic-grid`,template:b`
<div id="grid" ${E(`grid`)} part="grid"></div>
<div id="placeholder" ${E(`placeholder`)} part="placeholder"></div>
    `,styles:[O`
:host {
    display: block;
}
`,O`
:host {
    ${Y.gridCellPadding}: 10px;
    ${Y.gridCellGap}: 10px;
    ${Y.gridCellDragoverBackground}: ${S.shade};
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
`,O`
:host {
    position: relative;
}

#placeholder {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
    background: ${S.dropFill};
}

:host(:state(dragover)) #placeholder,
#placeholder.dragging {
    visibility: visible;
}

#grid > :focus-visible {
    outline: ${S.focusRing};
    outline-offset: -2px;
}

@media print {
    #placeholder {
        display: none !important;
    }
}`]};function An(e){let t=Mn(e??``).map(e=>e.trim()).filter(e=>e!=``),n=e=>jn.test(e);return{mimeTypes:t.filter(n),likeTemplate:t.includes(`template`),selectors:t.filter(e=>!n(e)&&e!=`template`)}}var jn=/^[\w.+-]+\/[\w.+*-]+$/;function Mn(e){let t=[``],n=0,r=null;for(let i of e){if(r!=null)r=i==r?null:r;else if(i==`"`||i==`'`)r=i;else if(`([`.includes(i))n++;else if(`)]`.includes(i))n--;else if(i==`,`&&n==0){t.push(``);continue}t[t.length-1]+=i}return t}function Nn(e,t){try{return e.matches(t)}catch{return!1}}function Pn(e,t){let n=t?.content.firstElementChild;return n!=null&&e.localName==n.localName&&Array.from(n.classList).every(t=>e.classList.contains(t))}var Fn=class extends De{constructor(e,t,n){super(e,t),this.takes=n}acceptsDrag(e,t){return super.acceptsDrag(e,t)?e==null||this.takes([].concat(e.peek(t,!1)),!1):!1}canHandleDrop(e,t){if(!super.canHandleDrop(e,t))return!1;let n=m.of(e.dataTransfer);return n==null||c(e)!=`copy`||this.takes([].concat(n.peek(t.element,!1)),!0)}},In=class extends Sn{constructor(...e){super(...e),this.dropTarget=new Fn(T.get(w.htmlFlow),new nt(T.converter(w.htmlFlow),e=>this.acceptsElement(e)),(e,t)=>this.takesItems(e,t)),this.accept=null,this.acceptRules=An(null),this.itemObserver=new MutationObserver(e=>{let t=this.getElements();e.flatMap(e=>Array.from(e.addedNodes)).filter(e=>t.includes(e)).forEach(e=>Cn(e)),z(t)})}acceptChanged(){this.acceptRules=An(this.accept);let{mimeTypes:e}=this.acceptRules;this.dropTarget.parser=T.get(w.htmlFlow).accepting(e.length==0?null:e.join(`,`))}acceptsElement(e){let{likeTemplate:t,selectors:n}=this.acceptRules;return!t&&n.length==0||t&&Pn(e,this.getItemTemplate())||n.some(t=>Nn(e,t))}takesItems(e,t=!1){return e.every(e=>this.acceptsElement(e))&&this.hasRoomFor(e,t)}onConnect(){super.onConnect(),this.getElements().forEach(Cn),z(this.getElements()),this.observe(this.itemObserver,this,{childList:!0})}items(){return this.getElements()}actionsFor(e){return kt(e,this,this.getItemTemplate()!=null,()=>this.full)}getItemTemplate(){return this.querySelector(`:scope > template`)}addItemFromTemplate(e){let t=this.getItemTemplate()?.content.firstElementChild;if(t==null||this.full)return[];let n=t.cloneNode(!0);return n.slot=``,M(n),e!=null&&e.parentElement==this?e.after(n):this.append(n),g(this),[n]}takesDrop(e,t,n){return this.takesItems(e,n)}insertOne(e,t,n){return this.insertElement(e,t,n)}insertElement(e,t,n){return xn(this,e,t,n)?(e.slot=``,M(e),!0):!1}dropGap(e){return fn(this,this.getElements(),e.clientX,e.clientY)}getElements(){let e=[];for(let t of this.childNodes)t instanceof Element&&!(t instanceof HTMLTemplateElement)&&e.push(t);return e}};v([D,_(`design:type`,Object)],In.prototype,`accept`,void 0);var Ln={name:`mmr-block`,template:Tn,styles:[En,O`
:host {
    display: block;
    position: relative;
    
    /*Set a height so we can still drop things into the :host*/
    min-height: 10px;
    min-width: 10px;
}

::slotted(:focus-visible) {
    outline: ${S.focusRing};
}
`]},Rn=class extends Sn{acceptChanged(){this.dropTarget.parser=T.get(w.tableRows).accepting(this.accept)}constructor(){super(),this.dropTarget=new De(T.get(w.tableRows),T.converter(w.tableRows)),this.accept=null,this.observer=new MutationObserver(e=>{let t=e.flatMap(e=>Array.from(e.addedNodes).flatMap(Un)),n=e.some(e=>Array.from(e.removedNodes).some(e=>Un(e).length>0));if(t.length==0&&!n)return;let r=this.getRows(),i=new Set(r);t.filter(e=>i.has(e)).forEach(Cn),z(r)})}handleMouseOver(e){this.findTable()==null?n(this):super.handleMouseOver(e)}items(){return this.getRows()}actionsFor(e){return kt(e,this,this.getRowTemplate()!=null,()=>this.full)}getRowTemplate(e){return(e==null?null:Array.from(e.children).find(e=>e instanceof HTMLTemplateElement)??null)??this.querySelector(`:scope > template`)}addItemFromTemplate(e){let t=this.findTable(),n=e instanceof HTMLTableRowElement&&e.parentElement instanceof HTMLTableSectionElement?e.parentElement:null,r=this.getRowTemplate(n??(t==null?null:Wn(t))),i=Array.from(r?.content.querySelectorAll(`tr`)??[]).map(e=>e.cloneNode(!0));if(i.length==0||this.maxItems!=null&&this.items().length+i.length>this.maxItems)return[];if(n!=null&&e!=null)e.after(...i);else{if(t==null)return[];Gn(t).append(...i)}return i.forEach(M),g(this),i}takesDrop(e,t,n){let r=t.previousElement??t.nextElement;return e.every(e=>e instanceof HTMLTableRowElement&&(r==null||e==r||Kn(e,r)))&&super.takesDrop(e,t,n)}insertOne(e,t,n){return e instanceof HTMLTableRowElement&&this.insertRow(e,t,n)}insertRow(e,t,n){if(!(e instanceof HTMLTableRowElement))return!1;let r=t??n;if(r==null){let t=this.findTable();if(t==null)return!1;Gn(t).append(e)}else if(r!=e&&!Kn(e,r)||!xn(this,e,t,n))return!1;return e.slot=``,!0}dropGap(e){let t=this.findTable();if(t==null)return null;let n=this.getRows(),r=f(this,e.clientX,e.clientY)[0]?.closest(`thead, tfoot`);if(r!=null&&this.contains(r)){let e=Array.from(t.tBodies);if(r.localName==`thead`){let t=e.find(e=>r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)??e[0],n=Bn(t)[0];return{previousElement:n==null?Vn(t):void 0,nextElement:n,flowDirectionX:!1,reversedOrder:!1}}let n=Array.from(e).reverse().find(e=>r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_PRECEDING)??e.at(-1);return{previousElement:Bn(n).at(-1)??Vn(n),nextElement:void 0,flowDirectionX:!1,reversedOrder:!1}}return fn(t,n,e.clientX,e.clientY)}getRows(){let e=this.findTable();return e==null?[]:Array.from(e.tBodies).flatMap(e=>Bn(e))}getTable(){let e=this.findTable();if(e==null)throw Error(`mmr-table: no <table> in the host`);return e}findTable(){return this.querySelector(`table`)}onConnect(){super.onConnect(),this.getRows().forEach(Cn),z(this.getRows()),this.observe(this.observer,this,{subtree:!0,childList:!0})}};v([D,_(`design:type`,Object)],Rn.prototype,`accept`,void 0);var zn={name:`mmr-table`,template:Tn,styles:[En,O`
:host {
    display: block;
    position: relative;
}
`]};function Bn(e){return e==null?[]:Array.from(e.rows).filter(e=>!Hn(e))}function Vn(e){return e?.rows[e.rows.length-1]}function Hn(e){for(let t of e.cells)if(t.localName!=`th`)return!1;return e.cells.length>0}function Un(e){return e instanceof HTMLTableRowElement?[e]:e instanceof Element?Array.from(e.querySelectorAll(`tr`)):[]}function Wn(e){return e.tBodies.item(e.tBodies.length-1)}function Gn(e){return Wn(e)??e.createTBody()}function Kn(e,t){let n=e=>Array.from(e.cells).reduce((e,t)=>e+t.colSpan,0);return n(e)==n(t)}var qn=[[q,ln],[X,kn],[In,Ln],[Rn,zn]],Jn={"mmr-dynamic-grid":[`mmr-dynamic-grid-cell`,L],"mmr-dynamic-grid-cell":[L],"mmr-block":[L],"mmr-table":[L]};function Yn(e={}){let t=P(e,Jn);return mt(t,e).then(()=>F({elements:qn,attributes:Ke},t,e))}Yn();var Z=ke({counterBox:(e,t,n)=>`${e} – state ${t} of ${n}`,counterIncrement:e=>`Add one to state ${e}`,counterDecrement:e=>`Take one from state ${e}`,addImage:`Add an image: drop one here or click to choose a file`,dropOrClickImage:`Drop or click to add an image`,imageLinked:`The image could not be copied, so it is linked`,emptyState:`State 1`}),Xn=class extends oe{constructor(...e){super(...e),this.takenType=null}acceptsDrag(e,t){return e==null||!t.contains(e.content.root)}acceptsLinkDrop(){return!0}internalDrop(e,t,n){if(!(e.host instanceof Q))return;let r=e.host,{src:i,type:a}=r;if(i!=null)return{items:[i],claim:()=>e.claim(),sourceDone:e.sourceDone,take:()=>(this.takenType=a,n||r.setContent(null),[i])}}},Zn={fromView:e=>e==`link`||e==`inline`?e:`auto`,toView:e=>e==`auto`?null:e},Qn=400;function $n(e){return e!=null&&(C(e)!=`embed`||e==`application/pdf`)}var Q=class extends u{constructor(...e){super(...e),this.dragSource=new Ae,this.dropTarget=new Xn(T.get(w.embedUrl)),this.accept=null,this.label=null,this.srcAttribute=null,this.typeAttribute=null,this.fit=null,this.focusAt=null,this.zoom=null,this.zooming=new qe(this,Qn),this.embedPolicy=`auto`,this.imageMaxSize=null,this.applying=!1,this.confirmed=null,this.ownTabStop=!1,this.dropZone=new p(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e)})}acceptChanged(){this.dropTarget.parser=T.get(w.embedUrl).accepting(this.accept)}labelChanged(){this.applyLabel()}applyLabel(){let e=this.firstElementChild;e instanceof HTMLImageElement?e.alt=this.label??``:this.label==null?e?.removeAttribute(`aria-label`):e?.setAttribute(`aria-label`,this.label)}srcAttributeChanged(){this.applyAttributes()}typeAttributeChanged(){this.applyAttributes()}focusAtChanged(){this.applyFraming()}zoomChanged(){this.applyFraming()}applyFraming(){let e=this.firstElementChild;e instanceof HTMLElement&&(e.style.objectPosition=this.focusAt??``,e.style.transformOrigin=this.focusAt??``,e.style.transform=this.zoom==null||this.zoom==1?``:`scale(${this.zoom})`)}handleFramePointerDown(e){if(!e.altKey||e.button!=0||this.src==null)return;e.preventDefault();let t={x:e.clientX,y:e.clientY,focus:this.focusPoint()},{width:n,height:r}=this.getBoundingClientRect(),i=new $e(this,`embed`);d(e,e=>{i.touch();let a=nr(t.focus.x-(e.clientX-t.x)/Math.max(1,n)*100),o=nr(t.focus.y-(e.clientY-t.y)/Math.max(1,r)*100);this.focusAt=`${Math.round(a)}% ${Math.round(o)}%`},()=>i.end())}handleWheel(e){e.altKey&&this.src!=null&&(e.preventDefault(),this.zoomBy(Math.exp(-e.deltaY*.002)))}zoomBy(e){this.zooming.touch(`embed`);let t=Math.min(8,Math.max(1,(this.zoom??1)*e)),n=Math.round(t*100)/100;this.zoom=n==1?null:n}handleFrameKey(e){let t={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key],n={"+":1.25,"=":1.25,"-":.8}[e.key];if(!e.altKey||t==null&&n==null&&e.key!=`0`)return!1;if(e.preventDefault(),this.zooming.touch(`embed`),n!=null)this.zoomBy(n);else if(t!=null){let{x:e,y:n}=this.focusPoint();this.focusAt=`${nr(e+t[0])}% ${nr(n+t[1])}%`}else this.zoom=null,this.focusAt=null;return!0}focusPoint(){let[e,t]=(this.focusAt??`50% 50%`).split(/\s+/).map(e=>parseFloat(e));return{x:Number.isFinite(e)?e:50,y:Number.isFinite(t)?t:50}}imageMaxSizeChanged(){this.dropTarget.imagePolicy=ae(this.imageMaxSize)}inlines(e){return this.embedPolicy==`inline`||this.embedPolicy==`auto`&&e==`copy`}async fetchDataUrl(e){return k.allowUrl(e,`fetch`)?Fe(e,this.dropTarget.imagePolicy).catch(()=>null):null}applyAttributes(){if(this.applying||!this.$fastController.isConnected)return;let e=this.getAttribute(`src`);e==null?this.whileApplying(()=>this.updateView()):this.setContent(e,this.getAttribute(`type`)??this.type)}setContent(e,t=null){t==null&&e?.startsWith(`data:`)&&(t=me(e)||null);let n=e!=null&&!k.allowUrl(e,C(t)==`img`?`image`:`embed`);return n&&xe(this,Error(`mmr-embed: refused to embed ${e.substring(0,40)}`)),this.whileApplying(()=>{this.storeType(t),this.showSrc(n?null:e),this.updateView()}),!n}changeContent(e,t){let n=[this.src,this.type];this.setContent(e,t),(this.src!=n[0]||this.type!=n[1])&&this.fireChange()}fireChange(){this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}whileApplying(e){this.applying=!0;try{e()}finally{this.applying=!1}}get src(){return(this.firstElementChild??this).getAttribute(`src`)||null}set src(e){this.setContent(e,this.type)}showSrc(e){if(e!=null&&(C(this.type)!=`embed`||this.mayEmbed(e))){this.ensureEmbedableExists(e),this.removeAttribute(`src`);return}this.firstElementChild?.remove(),this.setAttributeToProp(e,`src`),e!=null&&this.learnType(e)}mayEmbed(e){return this.type==`application/pdf`?e.startsWith(`data:`)?me(e)==`application/pdf`:this.confirmed?.src==e&&this.confirmed.type==this.type:!1}learnType(e){k.allowUrl(e,`fetch`)&&fetch(e,{...He,method:`HEAD`}).then(t=>{let n=t.headers.get(`content-type`),r=n==null?null:ye(n)?.mimeType??n;if(this.src==e&&r!=null&&$n(r)){if(new URL(t.url||e,document.baseURI).origin==location.origin)this.confirmed={src:e,type:r};else if(C(r)==`embed`)return;this.setContent(e,r)}}).catch(()=>{})}setAttributeToProp(e,t){e?this.getAttribute(t)!=e&&this.setAttribute(t,e):this.removeAttribute(t)}get type(){let e=this.firstElementChild;return this.getAttribute(`type`)??(e instanceof HTMLEmbedElement&&e.type||null)}set type(e){this.src==null?this.storeType(e):this.type!=e&&this.setContent(this.src,e)}storeType(e){if(this.type==e)return;let t=this.firstElementChild;t instanceof HTMLEmbedElement&&C(e)==`embed`?(e?t.type=e:t.removeAttribute(`type`),this.removeAttribute(`type`)):this.setAttributeToProp(e,`type`)}ensureEmbedableExists(e){let t=this.firstElementChild,n=C(this.type),r=t?.localName==n?t:je(n);return r instanceof HTMLEmbedElement&&this.type&&(r.setAttribute(`type`,this.type),this.removeAttribute(`type`)),r.getAttribute(`src`)!=e&&r.setAttribute(`src`,e),r.parentElement??(this.append(r),t&&t.remove()),this.applyLabel(),r}updateView(){if(this.src==null)for(let e of Array.from(this.childNodes))e.remove();let e=this.firstElementChild==null;this.setState(y.empty,e),this.applyFraming(),!e&&!this.hasAttribute(`tabindex`)?(j(this),this.tabIndex=0,this.ownTabStop=!0):e&&this.ownTabStop&&(this.removeAttribute(`tabindex`),this.ownTabStop=!1)}handleDragStart(e){let t=this.dragSource.handleDragStart(e,this),{src:n,type:r}=this;t?.ended.then(()=>{this.src!=n&&this.fireChange()}),e.dataTransfer&&r&&n&&!e.dataTransfer.types.includes(r)&&e.dataTransfer.setData(r,n)}async handlePaste(e){let t=e.clipboardData?.getData(`text/plain`).trim()??``;await this.dropZone.paste(e,this.dropCallbacks(`none`))==`ignored`&&/^https?:\/\/\S+$/.test(t)&&await this.dropZone.inputs([{kind:`string`,type:ue.uriList,data:t}],this.dropCallbacks(`none`),{label:`paste`})}handleDragEnd(e){this.dropZone.hideDropPlaceholder(),this.setState(y.dragging,!1),e.stopPropagation()}async handleDrop(e){await this.dropZone.drop(e,this.dropCallbacks(c(e,e.dataTransfer?.dropEffect??`move`)))}dropCallbacks(e){return{resolveDrop:t=>{let n=t.kind==`internal`?this.dropTarget.takenType??void 0:t.mimeType?.mimeType,r=Array.isArray(t.data)?t.data[0]:t.data;if(t.kind!=`internal`&&(n==ue.uriList||n==ue.mozUrl)){let e=Ce(r,n)[0];if(e==null)return!1;r=e.url,n=void 0}return!URL.canParse(r)&&!r.startsWith(`data:`)&&(r=tr(r,n)),r.startsWith(`data:`)&&(n=me(r)),/^https?:/.test(r)&&this.inlines(e)&&this.fetchDataUrl(r).then(e=>{e==null?x(Z.imageLinked):this.src==r&&A(this,`embed`,()=>this.changeContent(e.dataUrl,e.type||n||null))}),this.changeContent(r,n??null),this.firstElementChild!=null&&(j(this.firstElementChild),this.firstElementChild.setAttribute(`draggable`,`true`)),t.kind==`internal`}}}onConnect(){this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this,`paste`,e=>void this.handlePaste(e)),this.listen(this,`pointerdown`,e=>this.handleFramePointerDown(e)),this.listen(this,`wheel`,e=>this.handleWheel(e),{passive:!1});let e=e=>t=>{t.target==this.firstElementChild&&this.setState(y.empty,!e)};this.listen(this,`error`,e(!1),{capture:!0}),this.listen(this,`load`,e(!0),{capture:!0}),this.listen(this,`loadedmetadata`,e(!0),{capture:!0}),this.use(this.dropZone),this.applyAttributes()}onDisconnect(){this.zooming.end()}openPicker(e){e instanceof KeyboardEvent&&e.key!=`Enter`&&e.key!=` `||(e?.preventDefault(),this.picker.accept=this.accept??``,this.picker.value=``,this.picker.click())}async handlePicked(){let e=this.picker.files?.[0];e!=null&&await this.takeFile(e)}async takeFile(e){return this.dropZone.inputs(_e([e]),this.dropCallbacks(`none`),{label:`embed`})}handleKeydown(e){this.src==null||e.composedPath()[0]!=this||this.handleFrameKey(e)||(e.key==`Delete`||e.key==`Backspace`?(e.preventDefault(),A(this,`embed`,()=>this.changeContent(null,null))):this.openPicker(e))}};v([D,_(`design:type`,Object)],Q.prototype,`accept`,void 0),v([D,_(`design:type`,Object)],Q.prototype,`label`,void 0),v([D({attribute:`src`,mode:`fromView`}),_(`design:type`,Object)],Q.prototype,`srcAttribute`,void 0),v([D({attribute:`type`,mode:`fromView`}),_(`design:type`,Object)],Q.prototype,`typeAttribute`,void 0),v([D,_(`design:type`,Object)],Q.prototype,`fit`,void 0),v([D({attribute:`focus`}),_(`design:type`,Object)],Q.prototype,`focusAt`,void 0),v([D({converter:h}),_(`design:type`,Object)],Q.prototype,`zoom`,void 0),v([D({attribute:`embed-policy`,converter:Zn}),_(`design:type`,Object)],Q.prototype,`embedPolicy`,void 0),v([D({attribute:`image-max-size`,converter:h}),_(`design:type`,Object)],Q.prototype,`imageMaxSize`,void 0);var er={name:`mmr-embed`,template:b`<slot></slot>
<div id="empty" ${E(`emptyPrompt`)} part="empty" role="button" tabindex="0" aria-label="${()=>Z.addImage}"
    @click="${(e,t)=>e.openPicker(t.event)}" @keydown="${(e,t)=>e.openPicker(t.event)}">${()=>Z.dropOrClickImage}</div>
<input id="picker" ${E(`picker`)} type="file" hidden @change="${e=>e.handlePicked()}">`,styles:O`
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
    outline: ${S.focusRing};
}

@media print {
    #empty {
        display: none;
    }
}

:host(:state(dragover)) {
    background: ${S.dropFill};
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
`};function tr(e,t){return t==ue.svg?(/<svg\b[^>]*\sxmlns\s*=/i.test(e)||(e=e.replace(`<svg`,`<svg xmlns="${We.svg}"`)),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`):`data:${t};charset=utf-8,${encodeURIComponent(e)}`}var nr=e=>Math.min(100,Math.max(0,e)),rr=1e3,ir=5e4,ar=e=>Math.min(rr,Math.max(0,e));function or(e){let t=e.content.firstElementChild,n=t?[t,...t.querySelectorAll(`*`)]:[];if(t&&n.length<=200&&!n.some(e=>e.localName.includes(`-`)))return t.cloneNode(!0);let r=document.createElement(`span`);return r.textContent=Z.emptyState,r}var sr={fromView:e=>Array.isArray(e)?e.map(ar):typeof e==`number`?[ar(e)]:e==null||e==``?[10]:String(e).split(`,`).map(e=>parseInt(e.trim())).filter(Number.isFinite).map(ar),toView:e=>Array.isArray(e)?e.join(`,`):`${e}`},$=class extends u{constructor(...e){super(...e),this.maxes=[10],this.min=null,this.value=[],this.columns=null,this.label=null,this.name=null,this.editStructure=!1,this.nStates=0,this.templateObserver=new MutationObserver(()=>this.updateView()),this.labelledStates=0,this.actions=null,this.disabled=!1,this.formDisabled=!1}static{this.formAssociated=!0}get max(){return this.maxes[0]??10}set max(e){this.maxes=[e,...this.maxes.slice(1)]}maxesChanged(){this.applyLimits()||this.updateView()}minChanged(){this.applyLimits()}labelChanged(e){(e!=null||this.label!=null)&&this.reflectLabel(this.label)}columnsChanged(e,t){this.updateColumns()}updateColumns(){this.isConnected&&(this.columns&&this.columns>0?(this.style.setProperty(`--mmr-counter-flow`,`row`),this.style.setProperty(`--mmr-counter-columns`,`repeat(${ar(this.columns)}, 1fr)`)):(this.style.removeProperty(`--mmr-counter-flow`),this.style.removeProperty(`--mmr-counter-columns`)))}onKeyDown(e){if(!(this.isDisabled||this.handleBoxKey(e))){if(Vt(e)){if(this.actionsFor(this).length==0)return;e.preventDefault(),i(this,this)?.focusFirst();return}(e.key==`-`||e.key==`+`)&&(this.editStructure||e.ctrlKey&&e.altKey)&&(e.preventDefault(),A(this,`counter`,()=>this.changeStructure(e.key,e.ctrlKey&&!e.altKey)))}}boxes(){return Array.from(this.shadowRoot?.children??[]).filter(e=>e instanceof HTMLElement&&e.hasAttribute(`data-state`))}handleBoxKey(e){let t=this.boxes(),n=e.composedPath()[0],r=t.findIndex(e=>e==n);if(r<0)return!1;let i=n=>{e.preventDefault();let r=t[Math.max(0,Math.min(t.length-1,n))];t.forEach(e=>e.tabIndex=e==r?0:-1),r.focus()};switch(e.key){case`ArrowRight`:case`ArrowDown`:return i(r+1),!0;case`ArrowLeft`:case`ArrowUp`:return i(r-1),!0;case`Home`:return i(0),!0;case`End`:return i(t.length-1),!0;case`Enter`:case` `:return e.preventDefault(),this.onClick(new MouseEvent(`click`,{ctrlKey:e.shiftKey||e.ctrlKey}),t[r]),!0}return!1}refreshBoxAccess(){let e=this.boxes();e.length>0&&!e.some(e=>e.tabIndex==0)&&(e[0].tabIndex=0),this.labelledStates!=this.nStates&&(this.labelledStates=this.nStates,e.forEach((e,t)=>this.labelBox(e,t)))}labelBox(e,t){e.setAttribute(`aria-label`,Z.counterBox(t+1,Number(e.getAttribute(`data-state`))+1,this.nStates))}items(){return[]}actionsFor(e){return e==this?this.actions??=this.buildActions():[]}buildActions(){let e=this.getStateTemplates();return this.isDisabled||e.length<3?[]:e.map((e,t)=>({template:e,state:t})).slice(1).reverse().flatMap(({template:e,state:t})=>{let n=e=>this.constrained(this.stepped(t,e)),r=e=>()=>this.commitValue(n(e)),i=e=>()=>n(e)[t-1]==(this.value[t-1]??0);return[{id:`decrement`,get label(){return Z.counterDecrement(t+1)},icon:`subtract`,run:r(-1),isDisabled:i(-1)},{id:`increment`,get label(){return Z.counterIncrement(t+1)},icon:`add`,run:r(1),isDisabled:i(1),drawing:()=>or(e)}]})}stepped(e,t){let n=Math.max(0,Math.min(this.max,(this.value[e-1]??0)+t));return Array.from({length:Math.max(this.value.length,e)},(t,r)=>{let i=this.value[r]??0;return r==e-1?n:r<e-1?Math.max(i,n):Math.min(i,n)})}commitValue(e){this.setAttribute(`value`,st.toView(e)),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}submitValue(){this.internals.setFormValue?.(this.value.join(`,`))}constrained(e){let t=[...e];return this.min!=null&&(t[0]??0)<this.min&&(t[0]=this.min),t.map((e,t)=>Math.min(e,this.max,t>0?this.maxes[t]??this.max:this.max))}applyLimits(){if(!this.$fastController.isConnected)return!1;let e=this.constrained(this.value);return e.join()!=this.value.join()&&(this.value=e,this.setAttribute(`value`,st.toView(e)),!0)}disabledChanged(){this.applyDisabled()}get isDisabled(){return this.disabled||this.formDisabled}formDisabledCallback(e){this.formDisabled=e,this.applyDisabled()}applyDisabled(){this.actions=null,this.internals.ariaDisabled=this.isDisabled?`true`:null,this.setState(y.disabled,this.isDisabled)}formStateRestoreCallback(e){typeof e==`string`&&(this.setAttribute(`value`,e),this.submitValue())}formResetCallback(){this.authoredValue==null?this.removeAttribute(`value`):this.setAttribute(`value`,this.authoredValue),this.submitValue()}changeStructure(e,t){if(e==`-`&&t){if(this.columns==null){this.max=Math.max(1,this.max-1);return}let e=this.columns-1;e>=1&&(this.max=Math.max(this.max-I(this).rows.length,1)),this.columns=Math.max(1,e);return}if(e==`-`){let e=Math.max(1,this.max-1);this.columns!=null&&e<this.columns&&(this.columns=e>1?e:null),this.max=e;return}if(t){let e=I(this).rows.length;this.columns!=null&&e!=1?(this.max+=e,this.columns++):this.max==1?(this.columns=2,this.max=4):(this.columns=this.max,this.max*=2);return}this.max++}valueChanged(e,t){this.applyLimits()||(this.updateView(),this.$fastController.isConnected&&this.submitValue())}updateView(){if(this.actions=null,this.$fastController.isConnected&&this.shadowRoot){let e=this.getStateTemplates();if(this.nStates=e.length,this.nStates<1){this.boxes().forEach(e=>e.remove());return}let t=e.map(or),n=Math.max(...t.map(e=>2+e.querySelectorAll(`*`).length)),r=Math.min(this.max,Math.floor(ir/n)),i=Math.min(this.nStates-1,this.value.length),a=this.boxes();for(let e=0;e<r;e++){let n=a[e],r=0,o=e+1;for(let e=i;e>0;e--)if(this.value[e-1]>=o){r=e;break}i=r;let s=!0;if(n&&(s=n.getAttribute(`data-state`)!=r.toString()),s){let i=this.createBox(t[r],r,e);if(n){let e=this.shadowRoot.activeElement==n;i.tabIndex=n.tabIndex,n.replaceWith(i),e&&i.focus()}else this.shadowRoot.append(i);n=i}}for(let e=r;e<a.length;e++)a[e].remove();this.refreshBoxAccess()}}createBox(e,t,n){let r=e.cloneNode(!0),i=r instanceof HTMLElement?r:document.createElement(`div`);return i!=r&&i.append(r),i.setAttribute(`data-state`,t.toString()),i.setAttribute(`part`,`value-${n}`),i.setAttribute(`data-value`,`${n+1}`),i.setAttribute(`title`,`${n+1}`),i.setAttribute(`role`,`button`),i.tabIndex=-1,this.labelBox(i,n),i}getStateTemplates(){return Array.from(this.querySelectorAll(`template`))}onConnect(){this.authoredValue===void 0&&(this.authoredValue=this.getAttribute(`value`)),this.listen(this,`keydown`,e=>this.onKeyDown(e),{capture:!0}),this.listen(this.shadowRoot,`click`,e=>{let t=this.boxes().find(t=>e.composedPath().includes(t));t&&!this.isDisabled&&this.onClick(e,t)},{capture:!0}),this.listen(this,`mouseover`,e=>qt(e,this)),this.listen(this,`mouseleave`,()=>n(this)),this.hasAttribute(`role`)||this.setAttribute(`role`,`group`),this.label!=null&&this.setAttribute(`aria-label`,this.label),this.updateColumns(),this.applyLimits(),this.updateView(),this.submitValue(),this.observe(this.templateObserver,this,{childList:!0,subtree:!1})}onClick(e,t){let n=parseInt(t.getAttribute(`data-state`)),r=parseInt(t.getAttribute(`data-value`));e.preventDefault();let i=[...this.value];if(this.nStates<3)i[0]=(n+1)%this.nStates==0?r-1:r;else{let t=e.ctrlKey?n-1:n+1;if(t>=this.nStates){let e=i[n-1];t=i.findLastIndex((t,n)=>t>e)+1}else t<0&&(t=this.nStates-1);if(t>=n)for(let e=n;e<t;e++)i[e]=r;else for(let e=t;e<n;e++)i[e]=r-1}this.commitValue(this.constrained(i))}};v([D({attribute:`max`,converter:sr}),_(`design:type`,Array)],$.prototype,`maxes`,void 0),v([D({converter:h}),_(`design:type`,Object)],$.prototype,`min`,void 0),v([D({converter:st}),_(`design:type`,Array)],$.prototype,`value`,void 0),v([D({converter:h}),_(`design:type`,Object)],$.prototype,`columns`,void 0),v([D,_(`design:type`,Object)],$.prototype,`label`,void 0),v([D,_(`design:type`,Object)],$.prototype,`name`,void 0),v([D({attribute:`edit-structure`,mode:`boolean`}),_(`design:type`,Boolean)],$.prototype,`editStructure`,void 0),v([D({mode:`boolean`}),_(`design:type`,Boolean)],$.prototype,`disabled`,void 0),v([Ge(`counter`),_(`design:type`,Function),_(`design:paramtypes`,[typeof MouseEvent>`u`?Object:MouseEvent,typeof Element>`u`?Object:Element]),_(`design:returntype`,void 0)],$.prototype,`onClick`,null);var cr={name:`mmr-state-counter`,styles:O`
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
`},lr=[[Q,er],[$,cr]],ur={"mmr-state-counter":[L]};function dr(e={}){k.judgesOwnUrls.add(it(`mmr-embed`,e.prefix));let t=P(e,ur);return mt(t,e).then(()=>F({elements:lr,attributes:Xe},t,e))}dr();function fr(e={}){return gt(e).then(()=>pt({...e,only:[`mmr-context-menu`]})).then(()=>rt({elements:[[Me,Ee]],attributes:Qe,templates:{"mmr-svg-canvas":le}},e))}fr();export{In as Block,Te as ContextMenu,ce as ControlPanel,ce as DraggableControlPanel,X as DynamicGrid,Q as Embed,Pe as ResizeHandle,pe as RotationHandle,$ as StateCounter,Me as SvgCanvas,Rn as Table};