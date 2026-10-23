import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as ee,L as te,M as d,N as f,O as ne,P as re,R as ie,S as ae,St as oe,T as se,V as ce,W as p,X as le,Y as m,Z as ue,_ as de,_t as h,a as fe,b as pe,bt as g,c as me,ct as he,d as ge,dt as _,et as _e,f as ve,ft as v,g as ye,gt as y,h as be,ht as b,j as x,k as S,l as C,lt as w,m as xe,mt as Se,n as Ce,nt as we,o as T,p as Te,pt as Ee,q as De,rt as Oe,s as E,st as ke,t as Ae,tt as je,u as Me,ut as D,v as Ne,vt as Pe,w as Fe,x as Ie,xt as Le,y as Re,yt as O,z as ze}from"./svg-canvas-QMGDJhv8.js";import{C as k,T as Be,b as Ve,c as He,o as A,r as Ue,s as j,t as We,x as Ge}from"./manifest-DmoUxrWZ.js";import{c as Ke,l as qe}from"./script-attributes-Cmw-XiM3.js";import{a as Je,n as M,r as Ye}from"./policy-slUs9nJY.js";import{r as Xe}from"./attributes-BvAJZcxB.js";import{r as Ze}from"./namespaces-Cv6EmzKd.js";import{n as Qe,t as $e}from"./fetch-DrbVwyG6.js";var et=class{inner;accept;constructor(e,t){this.inner=e,this.accept=t}canConvert(e,t){return this.accept(e)&&this.inner.canConvert(e,t)}canConvertSequence(e,t){return e.every(e=>this.accept(e))&&this.inner.canConvertSequence(e,t)}convert(e,t){return this.inner.convert(e,t)}convertSequence(e,t){return this.inner.convertSequence(e,t)}};function N(e){let t=window.getComputedStyle(e);var n=e.getBoundingClientRect();let r=P(t.columnGap),i=P(t.rowGap);return{columns:t.gridTemplateColumns.split(` `).map(e=>parseFloat(e)),rows:t.gridTemplateRows.split(` `).map(e=>parseFloat(e)),columnGap:r,rowGap:i,bounds:{clientX:n.x+P(t.paddingLeft),clientY:n.y+P(t.paddingTop),clientWidth:n.width-P(t.paddingLeft)-P(t.paddingRight),clientHeight:n.height-P(t.paddingTop)-P(t.paddingBottom)}}}function P(e){let t=parseFloat(e);return(Number.isNaN(t)||!Number.isFinite(t))&&(t=0),t}function tt(e,t,n,r,i){let[a,o]=nt(e.clientX-t.bounds.clientX,e.clientWidth,t.columnGap,t.columns,n,i),[s,c]=nt(e.clientY-t.bounds.clientY,e.clientHeight,t.rowGap,t.rows,n,r);return[s,a,c,o]}function nt(e,t,n,r,i,a){let o=0,s=r.length,c=0,l=0,u=n/2;for(let a=0;a<r.length;a++){if(l<e)o=a,c=l;else if((i?e:c)+t<l){s=a;break}l+=r[a]+(a==0||a==r.length-1?u:n)}let ee=i?e:c;if(!a){let n=ee+t-l;if(n>=1){let e=r[r.length-1];s+=e>0?Math.ceil(n/e):1}else e>l&&(o+=1,s+=1)}return[o+1,s+1]}function rt(e,t,n,r,i){let a=e.clientX,o=e.clientY,s=tt(e,t,n,r,i),c;c=o<t.bounds.clientY?0:o>t.bounds.clientY+t.bounds.clientHeight?t.rows.length+1:s[0];let l;return l=a<t.bounds.clientX?0:a>t.bounds.clientX+t.bounds.clientWidth?t.columns.length+1:s[1],{rowIndex:c,columnIndex:l}}function it(e,t,n,r){if(e<=0)return-r-n;let i=0;for(let r=0;r<e-1&&r<t.length;r++)i+=t[r]+n;return i}var at=500;function F(e){return e.key==`.`&&e.ctrlKey||e.key==`ContextMenu`}function I(e){let t=i(e)?.target??null;return t??ne(),t}function ot(e,t,n){let r=I(e);return r instanceof HTMLElement?n.handleDragStart(e,t,{content:r,source:r}):n.handleDragStart(e,t)}function st(e,t){if(e.composedPath().some(e=>e instanceof r))return;let n=d(e,t.items());n!=null&&n!=t&&f(t,n)}function ct(e,t){if(!F(e))return!1;let n=d(e,t.items());return n==null||n==t?!1:(e.preventDefault(),f(t,n)?.focusFirst(),!0)}function lt(e,t){if(e.pointerType!=`touch`)return;let n=d(e,t.items());if(n==null||n==t)return;let r=new AbortController,i=setTimeout(()=>{r.abort(),f(t,n),document.addEventListener(`pointerdown`,e=>{e.composedPath().some(e=>e==n||e==a(t))||ne()},{once:!0,capture:!0})},at),o=()=>{clearTimeout(i),r.abort()};for(let e of[`pointerup`,`pointermove`,`pointercancel`])t.addEventListener(e,o,{signal:r.signal})}function L(e,n){if(e.buttons!=0)return;let r=n.items(),i=d(e,r);i!=null&&i!=n?(t(n,i,e),e.stopPropagation()):(r.length==0||a(n)?.target==n)&&n.actionsFor(n).length>0?(t(n,n,e),e.stopPropagation()):S(n)}function ut(e=e=>e.after(ye(e)),t){return{id:`copy`,get label(){return s.copy},icon:`copy`,run:e,...t==null?{}:{keys:t}}}function R(e=e=>e.remove(),t){return{id:`delete`,get label(){return s.delete},icon:`delete`,run:e,hidesPanel:!0,...t==null?{}:{keys:t}}}var dt={id:`add`,get label(){return s.add},icon:`add`,keys:[`Mod+Enter`],inContent:!0,run:(e,t)=>t.addItemFromTemplate(e==t?null:e)},ft=[ut(),R(void 0,[`Delete`,`Backspace`])],pt=[...ft,dt],mt=[dt];function ht(e,t,n){return e==t?n?mt:[]:n?pt:ft}var gt=[`grid-column-start`,`grid-column-end`,`grid-row-start`,`grid-row-end`];function z(e,{start:t=!0,end:n=!0}={}){(e instanceof HTMLElement||e instanceof SVGElement||e instanceof MathMLElement)&&(t&&(e.style.gridColumnStart=``,e.style.gridRowStart=``),n&&(e.style.gridColumnEnd=``,e.style.gridRowEnd=``))}function _t(e,t,n,r,i){let a=0,o=0;for(let i=e;i<t.length&&a<r;i++)a+=t[i],i!=e&&(a+=n),o++;return a<r&&(o+=V(r-a,i,n)),o}function B(e){return e.style.gridRowStart!=``||e.style.gridColumnStart!=``}function vt(e){let t=e.map(e=>{let t=e.style.width==``,n=e.style.height==``;return t&&(e.style.width=`max-content`),n&&(e.style.height=`max-content`),{element:e,width:t,height:n}}),n=e.map(e=>e.getBoundingClientRect());for(let{element:e,width:n,height:r}of t)n&&(e.style.width=``),r&&(e.style.height=``);return n}function yt(e,{minColumnWidth:t,minRowHeight:n,columnGap:r,rowGap:i}){return{columnEnd:`span ${V(e.width,t,r)}`,rowEnd:`span ${V(e.height,n,i)}`}}function V(e,t,n){let r=Math.floor(e/(t+n))+1;return(r-1)*(t+n)+t>e&&r--,Math.max(1,r)}var bt=ut((e,t)=>t.handleCopyButton(e)),xt={id:`pin`,get label(){return s.pin},icon:`pin`,isPressed:e=>B(e),run:(e,t)=>t.handlePinButton(e)},St=[bt,R()],Ct=[bt,R(),xt],wt=[ut((e,t)=>t.copyCell(e),[`Mod+D`]),R((e,t)=>t.deleteCell(e),[`Delete`,`Backspace`])],H={gridCellPadding:`--padding`,gridCellGap:`--grid-gap`,gridCellColumnWidth:`--grid-column-width`,gridCellRowHeight:`--grid-row-height`},Tt={column:{tracks:`columns`,gap:`columnGap`,size:`width`,start:`gridColumnStart`,end:`gridColumnEnd`},row:{tracks:`rows`,gap:`rowGap`,size:`height`,start:`gridRowStart`,end:`gridRowEnd`}};function Et(e,t,n,r,i,a){let{tracks:o,gap:s}=Tt[e];if(t!=null&&t!=0)return{start:t,span:_t(t-1,n[o],n[s],r,i)};let c=V(r,i,n[s]);if(t==null)return{start:void 0,span:c};let l=1+a[e];return a[e]=Math.max(a[e],c),{start:l,span:c}}function Dt(e,t,n,r){let i=0,a=0;for(;a<e.length;a++)if(e[a]!=0){if(i+=e[a],n+i>=r)break;i+=t}return a}var U=class extends w{constructor(...e){super(...e),this.locked=!1,this.slotSizeObserver=new ResizeObserver(()=>{this.recalculateGrid(),this.refreshOverlayElements()}),this.dropZone=null,this.resizeFrame=new re(()=>{this.recalculateGrid(),this.refreshOverlayElements()}),this.slotChangeTimeout=null}lockedChanged(){this.setState(v.locked,this.locked)}onDisconnect(){this.resizeFrame.cancel()}onConnect(){this.listen(this,`mouseover`,e=>this.handleMouseOver(e)),this.listen(this,`mouseleave`,e=>this.handleMouseLeave(e)),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,Re.EVENTS.resizing,()=>this.resizeFrame.schedule()),this.observe(this.slotSizeObserver,this),this.dropZone??=this.createDropZone(this.cellHost),this.use(this.dropZone),this.refreshPinnedState()}handleMouseOver(e){L(e,this)}refreshOverlayElements(){x(this)}items(){return De(this.slotElement)}actionsFor(e){return e==this?[]:this.holdsSingleElement()?St:Ct}lockState(e){return e==this?null:this.holdsSingleElement()?this.locked:A(e)}holdsSingleElement(){return this.items().length==1}toggleLock(e){this.holdsSingleElement()?this.cellHost.toggleCellLock(this):He(e,!A(e))}handlePinButton(e){B(e)?this.unlockElement(e):this.lockElement(e),this.refreshPinnedState(),this.refreshOverlayElements()}refreshPinnedState(){let e=this.items().some(e=>B(e));this.setState(v.hasPinned,e)}handleCopyButton(e){if(this.holdsSingleElement()){this.cellHost.copyCell(this);return}let t=ye(e);z(t,{end:!1}),e.after(t)}fixateSingleElementSpan(){let e=this.items();if(e.length!=1)return;let t=e[0],{columnEnd:n,rowEnd:r}=yt(t.getBoundingClientRect(),this.getGridParameters());t.style.gridColumnEnd=n,t.style.gridRowEnd=r,t.style.gridColumnStart=`1`,t.style.gridRowStart=`1`,this.slotElement.classList.remove(`one-element`)}handleMouseLeave(e){S(this)}lockElement(e){let t=e.getBoundingClientRect(),{columns:n,rows:r,columnGap:i,rowGap:a,bounds:o}=N(this.slotElement);e.style.gridColumnStart=`${Dt(n,i,o.clientX,t.left)+1}`,e.style.gridRowStart=`${Dt(r,a,o.clientY,t.top)+1}`}unlockElement(e){let t=this.items().filter(t=>!B(t)&&t!=e),n=e.getBoundingClientRect(),r=n.left+n.width,i=n.top+n.height,a=e=>Math.abs(e.right-r)+Math.abs(e.top-i),o=t.map(e=>({element:e,bbox:e.getBoundingClientRect()})).filter(({bbox:e})=>e.left>=r&&e.top>=n.top||e.top>n.top).reduce((e,t)=>e==null||a(t.bbox)<a(e.bbox)?t:e,void 0)?.element;o?o.before(e):this.cellHost.adopt(e),z(e,{end:!1})}recalculateGrid(){let e=this.getGridParameters(),t=this.items();if(t.length>1){let n=t.filter(e=>!B(e)),r=vt(n);n.forEach((t,n)=>{let{columnEnd:i,rowEnd:a}=yt(r[n],e);t.style.gridColumnEnd!=i&&(t.style.gridColumnEnd=i),t.style.gridRowEnd!=a&&(t.style.gridRowEnd=a)})}else t.length==1&&z(t[0])}slotChanged(e){this.slotChangeTimeout??=setTimeout(()=>{this.slotChangeTimeout=null;let e=this.items();if(e.length<2){this.slotElement.classList.add(`one-element`);for(let t of e)z(t)}else this.slotElement.classList.remove(`one-element`);this.refreshPinnedState(),this.refreshOverlayElements()},0)}handleDragStart(e){let t=I(e)??e.composedPath()[0];if(t instanceof HTMLElement){let n=t,r=this.items().includes(t);if(r||t==this){if(this.locked&&this.holdsSingleElement()){e.preventDefault();return}this.internals.states.add(v.dragging)}r&&(this.cellHost.dragSource.handleDragStart(e,this,{content:n,source:this.slotElement,onLeave:e=>e.forEach(e=>z(e))}),e.stopPropagation())}}get slotName(){return this.querySelector(`slot`)?.name}handleDragEnd(e){this.internals.states.delete(v.dragging)}createDropZone(e){let t=e.cellPlaceholder;return new C(this,this.internals,{handler:e.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>{this.internals.states.add(v.dragover),t.showInCell(e)},update:e=>t.paint(e),hide:()=>{this.internals.states.delete(v.dragover),t.hideInCell()},isVisible:()=>t.isVisible()})}async handleDrop(e){if(this.dropZone==null)return;let t={column:0,row:0},n=new Set;await this.cellHost.dropTarget.handleDrop(e,this.dropZone,{before:()=>{let t=this.items(),{minRowHeight:n,minColumnWidth:r}=this.getGridParameters();this.fixateSingleElementSpan();let{rowIndex:i,columnIndex:a,gridState:o}=this.calculatePlaceholderCell(e.clientX,e.clientY);return{slotElements:t,minRowHeight:n,minColumnWidth:r,rowIndex:i,columnIndex:a,gridState:o}},resolveDrop:Te((e,{gridState:r,columnIndex:i,rowIndex:a,minColumnWidth:o,minRowHeight:s})=>{let c={gridState:r,minColumnWidth:o,minRowHeight:s,columnIndex:i,rowIndex:a};for(let i of e){n.add(i);let e=this.appendDropToGrid(i,c,t),a=e.columnStart==null?void 0:e.columnStart+e.columnSpan;c={...c,columnIndex:a!=null&&a<=r.columns.length?a:void 0,rowIndex:e.rowStart}}return!0}),after:({slotElements:e})=>{e=e.filter(e=>!n.has(e));for(let n of[`row`,`column`]){let r=Tt[n].start;if(t[n]>0)for(let i of e.filter(e=>e.style[r]))i.style[r]=`${parseInt(i.style[r])+t[n]}`}}})}appendDropToGrid(e,t,n){let{gridState:r}=t,i=e.getBoundingClientRect();e.slot=this.slotName??``;let a=(t,a,o)=>{let{size:s,start:c,end:l}=Tt[t],u=Et(t,a,r,i[s],o,n);return e.style[c]=u.start==null?``:`${u.start}`,e.style[l]=i[s]>0?`span ${u.span}`:``,u},o=a(`column`,t.columnIndex,t.minColumnWidth),s=a(`row`,t.rowIndex,t.minRowHeight);return this.cellHost.adopt(e),j(e),{columnStart:o.start,columnSpan:o.span,rowStart:s.start}}getGridParameters(){let e=window.getComputedStyle(this.slotElement),t=parseFloat(e.getPropertyValue(H.gridCellColumnWidth));return{minRowHeight:parseFloat(e.getPropertyValue(H.gridCellRowHeight)),minColumnWidth:t,columnGap:parseFloat(e.columnGap),rowGap:parseFloat(e.rowGap)}}planDrop(e,t,n=N(this.slotElement)){let{rowIndex:r,columnIndex:i}=this.calculatePlaceholderCell(e,t,n),{width:a,height:o}=this.cellHost.cellPlaceholder.size();return{left:n.bounds.clientX+it(i,n.columns,n.columnGap,a),top:n.bounds.clientY+it(r,n.rows,n.rowGap,o)}}measureFineGrid(){if(!this.slotElement.classList.contains(`one-element`))return null;let[e]=this.items(),t=gt.map(t=>e.style.getPropertyValue(t));this.fixateSingleElementSpan();let n=N(this.slotElement);return gt.forEach((n,r)=>e.style.setProperty(n,t[r])),this.slotElement.classList.add(`one-element`),n}calculatePlaceholderCell(e,t,n=N(this.slotElement)){let{width:r,height:i}=this.cellHost.cellPlaceholder.size();return{gridState:n,...rt({clientX:e,clientY:t,clientWidth:r,clientHeight:i},n,!1,!1,!1)}}};D([O({attribute:Xe,mode:`boolean`}),_(`design:type`,Boolean)],U.prototype,`locked`,void 0);var Ot={name:`mmr-dynamic-grid-cell`,template:b`
    <slot part="content" ${y(`slotElement`)} @slotchange="${(e,t)=>e.slotChanged(t.event)}"></slot>
    `,styles:h`
:host {
    ${H.gridCellPadding}: 10px;
    ${H.gridCellGap}: 10px;
    ${H.gridCellColumnWidth}: 10px;
    ${H.gridCellRowHeight}: 10px;
}

slot:hover {
    background: color-mix(in srgb, ${p.shade} 50%, transparent)
}

slot {
    grid-auto-flow: dense;
    grid-template-columns: repeat(auto-fit,  minmax(var(${H.gridCellColumnWidth}),auto));
    grid-template-rows: repeat(auto-fit,  minmax(var(${H.gridCellRowHeight}),auto));
    display: grid;
    padding: var(${H.gridCellPadding});
    grid-gap: var(${H.gridCellGap});
}

slot.one-element{
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
}

:host {
    position: relative;
}

/*What a cell's state looks like (P-GRID-1): a lock in the corner of a locked cell, a pin on one holding pinned items while hovered, and the pinned items outlined*/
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
    outline: 1px dashed ${p.accent};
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

`},kt=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?e:typeof e==`string`?e.split(`,`).map(e=>e.trim()).filter(e=>e!=``):[]}};function At(e,t){let n=t.items();return e.composedPath().find(e=>e instanceof Element&&n.includes(e))??null}function W(e){let t=e.find(e=>e.getAttribute(`tabindex`)==`0`);e.forEach((e,n)=>{let r=e==t||t==null&&n==0?`0`:`-1`;e.getAttribute(`tabindex`)!=r&&e.setAttribute(`tabindex`,r)})}function G(e,t){for(let n of t)n.setAttribute(`tabindex`,n==e?`0`:`-1`);e instanceof HTMLElement&&e.focus()}function jt(e,t,n){let r=e.items();return k(e,`move`,()=>e.moveItem(t,n))?(E(s.movedTo(r.indexOf(t)+n+1,r.length)),G(t,e.items()),!0):!1}function Mt(e){return{id:`move`,inContent:!0,keys:e<0?[`Alt+ArrowUp`,`Alt+ArrowLeft`]:[`Alt+ArrowDown`,`Alt+ArrowRight`],run:(t,n)=>{jt(n,t,e)}}}function Nt(e){return{id:`focus`,keys:e<0?[`ArrowUp`,`ArrowLeft`]:[`ArrowDown`,`ArrowRight`],run:(t,n)=>{let r=n.items();G(r[(r.indexOf(t)+e+r.length)%r.length],r)}}}var Pt=[Mt(-1),Mt(1),Nt(-1),Nt(1)];function Ft(e,t){let n=At(e,t);if(n==null)return!1;let r=e.composedPath()[0]==n&&!ze(n),i=t.actionsFor(n),a=Ke([...Pt,...i].filter(e=>r||e.inContent),e,n);return a!=null&&(e.preventDefault(),i.includes(a)?It(t,a,n):a.run(n,t),!0)}function It(e,t,n){let r=e.items(),i=r.indexOf(n);k(e,t.id,()=>t.run(n,e));let a=e.items(),o=a.find(e=>!r.includes(e))??(n.isConnected?void 0:a[i]??a[i-1]);o!=null&&G(o,a),a.length!=r.length&&E(a.length>r.length?s.added:s.removed)}var Lt=class extends w{constructor(...e){super(...e),this.dragSource=new me,this.zone=null}get dropZone(){return this.zone??=new C(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),update:e=>this.updateDropPlaceholder(e)})}onConnect(){this.listen(this,`mouseover`,e=>this.handleMouseOver(e)),this.listen(this,`mouseleave`,()=>this.handleMouseLeave()),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,()=>this.handleDragEnd()),this.listen(this,`keydown`,e=>ct(e,this)||Ft(e,this)),this.listen(this,`focusin`,e=>st(e,this)),this.listen(this,`pointerdown`,e=>lt(e,this)),this.use(this.dropZone)}handleDragStart(e){return ot(e,this,this.dragSource)}handleMouseOver(e){L(e,this)}handleMouseLeave(){S(this)}handleDragEnd(){this.dropZone.hideDropPlaceholder(),this.internals.states.delete(v.dragging)}takesDrop(e,t){return!0}async handleDrop(e){let t=this.dropGap(e);if(t==null)return;let{previousElement:n,nextElement:r}=t;await this.dropTarget.handleDrop(e,this.dropZone,{validate:e=>this.takesDrop(e,t),resolveDrop:Te(e=>ie(e,n,r,(e,t,n)=>this.insertOne(e,t,n)))})}updateDropPlaceholder(e){let t=this.dropGap(e);t!=null&&ce(this.placeholder,this,t,e.session?.content.root)}moveItem(e,t){return Rt(this.items(),e,t)}moveItemAlong(e,t){return jt(this,e,t)}removeItem(e){e.remove()}lockState(e){return e==this?null:A(e)}toggleLock(e){He(e,!A(e))}};function Rt(e,t,n){let r=e[e.indexOf(t)+n];return r==null||A(t)||A(r)?!1:(n>0?r.after(t):r.before(t),!0)}var zt=b`
    <slot></slot>
    <div id="placeholder" ${y(`placeholder`)} part="placeholder insertion-marker"></div>
    `,Bt=h`
#placeholder {
    position: absolute;
    display: none;
    pointer-events: none;
    background: ${p.accent};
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
`,K={gridCellPadding:`--cell-padding`,gridCellGap:`--cell-grid-gap`,gridCellDragoverBackground:`--cell-dragover-background`},Vt={width:50,height:50},q=class e extends w{acceptChanged(){this.dropTarget.parser=m.get(u.htmlFlow).accepting(this.accept)}columnsChanged(){this.applyColumns()}applyColumns(){this.grid?.style.setProperty(`--mmr-grid-columns`,`${Math.max(1,Math.floor(this.columns??1))}`)}constructor(){super(),this.dropTarget=new T(m.get(u.htmlFlow),m.converter(u.htmlFlow)),this.accept=null,this.dragSource=new me,this.dropZone=new C(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>this.showPlaceholder(e),update:e=>this.paintPlaceholder(e),hide:()=>this.removePlaceholder(),isVisible:()=>this.placeholderIsVisible()}),this.cellPlaceholder={showInCell:e=>{this.showPlaceholder(e),this.placeholder.classList.add(`dragging`)},hideInCell:()=>this.placeholder.classList.remove(`dragging`),paint:e=>this.paintPlaceholder(e),isVisible:()=>this.placeholderIsVisible(),size:()=>({width:parseFloat(this.placeholder.style.width),height:parseFloat(this.placeholder.style.height)})},this.order=[],this.locked=[],this.direction=`row`,this.reverse=!1,this.justify=`space-between`,this.columns=null,this.hover=new re(e=>this.handleMouseMove(e)),this.slotIndex=1,this.showPlaceholderTimeout=null,this.dragMetrics=null,this.forgetMetrics=()=>{this.dragMetrics=null},this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null,this.childrenObserver=new MutationObserver(t=>{for(let n of t)if(n.target instanceof e)for(let e of n.addedNodes)n.target.appendNodeInSlot(e)}),this.gridObserver=new MutationObserver(()=>{this.markFirstAndLastCells(),this.refreshTabStops(),this.order=Array.from(this.grid.querySelectorAll(`slot`)).map(e=>e.name)})}markFirstAndLastCells(){let e=Array.from(this.grid.children);e.forEach((t,n)=>{t.part.toggle(`first`,n==0),t.part.toggle(`last`,n==e.length-1)})}handleMouseMove(e){let t=d(e,this.getCells());if(!(t instanceof U)){S(this);return}if(t.holdsSingleElement()){S(this);return}let n=Fe();(n==null||n instanceof U&&n.cellHost==this)&&f(this,t)}items(){return this.getCells()}actionsFor(e){return e instanceof U?wt:[]}lockState(e){return e instanceof U?e.locked:null}toggleLock(e){e instanceof U&&this.toggleCellLock(e)}copyCell(e){let t=this.resolveCell(e);return t==null?null:this.insertItem(be(t.items()),t)}deleteCell(e){for(let t of this.resolveCell(e)?.items()??[])t.remove()}handleMouseLeave(e){S(this)}adopt(e){this.append(e)}toggleCellLock(e){let t=this.resolveCell(e);t!=null&&(t.locked=!t.locked,this.locked=this.getCells().filter(e=>e.locked).map(e=>e.slotName).filter(e=>e!=null),x(this))}lockedChanged(e,t){this.applyLockedCells()}applyLockedCells(){if(this.grid)for(let e of this.getCells())this.applyLockedState(e)}applyLockedState(e){let t=e.slotName;e.locked=t!=null&&this.locked.includes(t),e.setAttribute(`draggable`,e.locked||this.fill?`false`:`true`)}onModeChange(){this.applyLockedCells()}orderChanged(e,t){(e==null||t==null||e?.length!=t?.length||e.some((e,n)=>e!=t[n]))&&this.sortSlotsByOrder()}appendNodeInSlot(e){if(e instanceof Element){if(e.localName==`template`)return;if(e.slot==``&&(e.slot=this.generateSlotName()),this.findSlot(e.slot)==null){let{cell:t}=this.createSlot(e.slot);this.grid.insertBefore(t,this.cellAfterInOrder(e.slot))}}}cellAfterInOrder(e){if(!this.order.includes(e))return null;let t=this.order.slice(this.order.indexOf(e)+1);return this.getCells().find(e=>t.includes(e.slotName))??null}findSlot(e){return Array.from(this.grid.querySelectorAll(`slot`)).find(t=>t.name==e)}createSlot(e){let t=document.createElement(`slot`);t.addEventListener(`slotchange`,this.slotChanged),t.name=e;let n=Ee(this,`dynamic-grid-cell`);return n.appendChild(t),this.applyLockedState(n),n.cellHost=this,n.part.add(`cell`),n.tabIndex=-1,n.setAttribute(`role`,`group`),n.setAttribute(`exportparts`,ae.join(`, `)),{cell:n,slot:t}}slotChanged(e){this.assignedElements().length==0&&this.parentElement instanceof U&&this.parentElement.remove()}generateSlotName(){let e=Array.from(this.grid.querySelectorAll(`slot`)),t=new Set(e.map(e=>e.name)),n;do n=`slot${this.slotIndex++}`;while(t.has(n));return n}placeholderIsVisible(){return this.internals.states.has(v.dragover)||this.placeholder.classList.contains(`dragging`)}showPlaceholder(e){this.showPlaceholderTimeout??=setTimeout(()=>{this.showPlaceholderTimeout=null,this.internals.states.add(v.dragover),this.paintPlaceholder(e)},20),this.setPlaceholderSizeToContent(e,this.placeholder)}metricsOf(e){this.dragMetrics??=new Map;let t=this.dragMetrics.get(e);return t??(t={rect:e.getBoundingClientRect(),fineGrid:e.measureFineGrid()},this.dragMetrics.set(e,t)),t}paintPlaceholder(e){let{clientX:t,clientY:r,currentTarget:i}=e;if(this.lastClientX==t&&this.lastClientY==r&&this.lastTarget==i)return;this.lastClientX=t,this.lastClientY=r,this.lastTarget=i;let{previousElement:a,nextElement:o,hoveredElement:s,flowDirectionX:c}=this.planGap(t,r);s&&i==s?this.showGridCellPlaceholder(s,t,r):s==null?n(this.placeholder,this,{previousElement:a,nextElement:o,flowDirectionX:c},e.session?.source):this.removePlaceholder()}planGap(e,t){return c(this.grid,this.getCells(),e,t,e=>this.metricsOf(e).rect)}getCells(){return Array.from(this.grid.childNodes)}cellFor(e){let t=e;if(e instanceof Element){let n=e;for(;n!=null&&n.parentElement!=this;)n=n.parentElement;t=n?.slot??``}return t==``?null:this.getCells().find(e=>e.slotName==t)??null}resolveCell(e){return e instanceof U?e:this.cellFor(e)}showGridCellPlaceholder(e,t,n){let{rect:r,fineGrid:i}=this.metricsOf(e),a=e.planDrop(t,n,i??void 0);this.placeholder.style.left=`${a.left-r.left+e.offsetLeft}px`,this.placeholder.style.top=`${a.top-r.top+e.offsetTop}px`}removePlaceholder(){this.dragMetrics=null,this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null,this.showPlaceholderTimeout!=null&&clearTimeout(this.showPlaceholderTimeout),this.showPlaceholderTimeout=null,this.internals.states.delete(v.dragover)}async handleDrop(e){let{previousElement:t,nextElement:n,reversedOrder:r}=this.planGap(e.clientX,e.clientY);await this.dropTarget.handleDrop(e,this.dropZone,{resolveDrop:Te(e=>this.insertItem(e,r?n:t)!=null)})}cellOf(e){for(let t of e.composedPath()){if(t instanceof U&&t.cellHost==this)return t;if(t instanceof Element&&t.parentElement==this)return this.cellFor(t)}return null}handleKeydown(e){let t=this.cellOf(e);if(t==null)return;let n=this.getCells(),r=n.indexOf(t),i=e.composedPath()[0]==t,a=e.key==`ArrowRight`||e.key==`ArrowDown`?1:e.key==`ArrowLeft`||e.key==`ArrowUp`?-1:0;if(F(e)){i&&!t.holdsSingleElement()&&(e.preventDefault(),f(this,t)?.focusFirst());return}if(a!=0&&e.altKey&&e.shiftKey){let t=e.composedPath().find(e=>e instanceof HTMLElement&&e.parentElement==this),i=n[r+a];if(t!=null&&i!=null){e.preventDefault();let n=i.slotName;k(this,`move`,()=>{t.slot=n,z(t)}),E(s.movedIntoCell(r+a+1))}return}if(i){if(a!=0&&e.altKey)e.preventDefault(),this.moveCell(t,a);else if(a!=0&&!e.ctrlKey&&!e.metaKey)e.preventDefault(),this.focusCell(n[(r+a+n.length)%n.length]);else if(e.key==`Enter`){let n=t.items().map(e=>e.matches(`input, textarea, select, button, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable]`)?e:e.querySelector(o)).find(e=>e instanceof HTMLElement);n!=null&&(e.preventDefault(),n.focus())}else{if(!wt.some(t=>qe(e,t.keys??[])))return;e.preventDefault();let i=Ke(wt,e,t);if(i==null)return;let a=n[r+1]??n[r-1];k(this,i.id,()=>i.run(t,this));let o=i.id==`delete`;E(o?s.cellDeleted:s.cellCopied),o&&a!=null&&this.focusCell(a)}}}moveItemAlong(e,t){return e instanceof U&&this.moveCell(e,t)}moveCell(e,t){let n=this.resolveCell(e),r=this.getCells(),i=n==null?void 0:r[r.indexOf(n)+t];return n==null||i==null||n.locked||i.locked?!1:(k(this,`move`,()=>Rt(r,n,t)),E(s.cellMovedTo(r.indexOf(n)+t+1,r.length)),this.focusCell(n),!0)}focusCell(e){let t=this.resolveCell(e);t!=null&&G(t,this.getCells())}refreshTabStops(){let e=this.getCells();W(e),e.forEach((t,n)=>t.setAttribute(`aria-label`,s.cellOf(n+1,e.length)))}insertItem(e,t){let n=this.generateSlotName(),{cell:r}=this.createSlot(n);t?t.after(r):this.grid.prepend(r);for(let t of e)t.slot=n,this.append(t);return r}handleDragStart(e){let t=I(e)??e.composedPath()[0];if(t instanceof U&&!t.locked){let n=t.querySelector(`slot`);n&&this.dragSource.handleDragStart(e,this,{content:n,source:t,onLeave:(e,t)=>{t!=this&&e.forEach(e=>z(e))}})}}onConnect(){this.applyColumns(),this.listen(this,`mousemove`,e=>this.hover.schedule(e.composedPath())),this.listen(this,`mouseleave`,e=>this.handleMouseLeave(e)),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this,`focusin`,e=>{let t=this.cellOf(e);t!=null&&e.composedPath()[0]==t&&!t.holdsSingleElement()&&f(this,t)}),this.listen(document,`scroll`,this.forgetMetrics,{capture:!0}),this.listen(window,`resize`,this.forgetMetrics),this.use(this.dropZone),this.sortSlotsByOrder(),this.observe(this.childrenObserver,this,{childList:!0,subtree:!1}),this.observe(this.gridObserver,this.grid,{subtree:!1,childList:!0});for(let e of this.childNodes)this.appendNodeInSlot(e);this.markFirstAndLastCells(),this.refreshTabStops()}sortSlotsByOrder(){if(this.order&&this.order.length>0&&this.grid){let e;for(let t of this.order){let n=this.findSlot(t);n??=this.createSlot(t).slot,n.parentElement&&(e?.parentElement?e.parentElement.nextElementSibling!=n.parentElement&&e.parentElement.after(n.parentElement):n.parentElement!=this.grid.firstElementChild&&this.grid.insertBefore(n.parentElement,this.grid.firstElementChild),e=n)}for(let e of this.grid.querySelectorAll(`slot`))e.assignedElements().length==0&&e.parentElement instanceof U&&e.parentElement.remove()}}setPlaceholderSizeToContent(e,t){let{width:n,height:r}=e.session?.content.sizeHint()??je(e.types)??Vt;t.style.width=`${Math.max(10,n)}px`,t.style.height=`${Math.max(10,r)}px`}};D([O,_(`design:type`,Object)],q.prototype,`accept`,void 0),D([O({converter:kt}),_(`design:type`,Array)],q.prototype,`order`,void 0),D([O({converter:kt}),_(`design:type`,Array)],q.prototype,`locked`,void 0),D([O,_(`design:type`,String)],q.prototype,`direction`,void 0),D([O({mode:`boolean`}),_(`design:type`,Boolean)],q.prototype,`reverse`,void 0),D([O,_(`design:type`,String)],q.prototype,`justify`,void 0),D([O({converter:g}),_(`design:type`,Object)],q.prototype,`columns`,void 0);var Ht={name:`mmr-dynamic-grid`,template:b`
<div id="grid" ${y(`grid`)} part="grid"></div>
<div id="placeholder" ${y(`placeholder`)} part="placeholder"></div>
    `,styles:[h`
:host {
    display: block;
}
`,h`
:host {
    ${K.gridCellPadding}: 10px;
    ${K.gridCellGap}: 10px;
    ${K.gridCellDragoverBackground}: ${p.shade};
}

/*The cells, the only children of the grid, by no name of theirs, which a prefix changes*/
#grid > * {
    ${H.gridCellPadding}: var(${K.gridCellPadding});
    ${H.gridCellGap}: var(${K.gridCellGap});
    ${H.gridCellColumnWidth}: var(--cell-track-width, 10px);
    ${H.gridCellRowHeight}: var(--cell-track-height, 10px);
}

#grid > :state(dragover) slot::slotted(*){
    background: var(${K.gridCellDragoverBackground})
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

/*The layout attributes (P-GRID-4), see direction, reverse, justify and columns*/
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
`,h`
:host {
    position: relative;
}

#placeholder {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
    background: ${p.dropFill};
}

:host(:state(dragover)) #placeholder,
#placeholder.dragging {
    visibility: visible;
}

#grid > :focus-visible {
    outline: ${p.focusRing};
    outline-offset: -2px;
}

@media print {
    #placeholder {
        display: none !important;
    }
}`]};function Ut(e){let t=(e??``).split(`,`).map(e=>e.trim()).filter(e=>e!=``);return{mimeTypes:t.filter(e=>e.includes(`/`)),likeTemplate:t.includes(`template`),selectors:t.filter(e=>!e.includes(`/`)&&e!=`template`)}}function Wt(e,t){let n=t?.content.firstElementChild;return n!=null&&e.localName==n.localName&&Array.from(n.classList).every(t=>e.classList.contains(t))}var Gt=class extends T{constructor(e,t,n){super(e,t),this.takes=n}acceptsDrag(e,t){if(!super.acceptsDrag(e,t))return!1;let n=xe.of(e);return n==null||this.takes([].concat(n.peek(t,!1)),t)}},J=class extends Lt{constructor(...e){super(...e),this.dropTarget=new Gt(m.get(u.htmlFlow),new et(m.converter(u.htmlFlow),e=>this.acceptsElement(e)),e=>this.takesItems(e)),this.accept=null,this.maxItems=null,this.itemObserver=new MutationObserver(()=>W(this.getElements()))}acceptChanged(){let{mimeTypes:e}=Ut(this.accept);this.dropTarget.parser=m.get(u.htmlFlow).accepting(e.length==0?null:e.join(`,`))}get full(){return this.maxItems!=null&&this.getElements().length>=this.maxItems}acceptsElement(e){let{likeTemplate:t,selectors:n}=Ut(this.accept);return!t&&n.length==0||t&&Wt(e,this.getItemTemplate())||n.some(t=>e.matches(t))}takesItems(e){if(!e.every(e=>this.acceptsElement(e)))return!1;if(this.maxItems==null)return!0;let t=this.getElements(),n=e.filter(e=>!t.includes(e)).length;return t.length+n<=this.maxItems}onConnect(){super.onConnect(),W(this.getElements()),this.observe(this.itemObserver,this,{childList:!0})}items(){return this.getElements()}actionsFor(e){return ht(e,this,this.getItemTemplate()!=null).map(e=>e.id==`add`||e.id==`copy`?{...e,isDisabled:()=>this.full,when:()=>!this.full}:e)}getItemTemplate(){return this.querySelector(`:scope > template`)}addItemFromTemplate(e){let t=this.getItemTemplate()?.content.firstElementChild;if(t==null||this.full)return[];let n=t.cloneNode(!0);return n.slot=``,j(n),e!=null&&e.parentElement==this?e.after(n):this.append(n),x(this),[n]}takesDrop(e){return this.takesItems(e)}insertOne(e,t,n){return this.insertElement(e,t,n)}insertElement(e,t,n){return te(this,e,t,n)?(e.slot=``,j(e),!0):!1}dropGap(e){return c(this,this.getElements(),e.clientX,e.clientY)}getElements(){let e=[];for(let t of this.childNodes)t instanceof Element&&!(t instanceof HTMLTemplateElement)&&e.push(t);return e}};D([O,_(`design:type`,Object)],J.prototype,`accept`,void 0),D([O({attribute:`max-items`,converter:g}),_(`design:type`,Object)],J.prototype,`maxItems`,void 0);var Kt={name:`mmr-block`,template:zt,styles:[Bt,h`
:host {
    display: block;
    position: relative;
    
    /*Set a height so we can still drop things into the :host*/
    min-height: 10px;
    min-width: 10px;
}

::slotted(:focus-visible) {
    outline: ${p.focusRing};
}
`]},qt=class extends Lt{acceptChanged(){this.dropTarget.parser=m.get(u.tableRows).accepting(this.accept)}constructor(){super(),this.dropTarget=new T(m.get(u.tableRows),m.converter(u.tableRows)),this.accept=null,this.observer=new MutationObserver(e=>{let t=this.getRows(),n=!1;for(let r of e){for(let e of r.addedNodes)for(let r of Qt(e))n=!0,t.includes(r)&&$t(r);n||=Array.from(r.removedNodes).some(e=>Qt(e).length>0)}n&&W(t)})}handleMouseOver(e){this.findTable()==null?S(this):super.handleMouseOver(e)}items(){return this.getRows()}actionsFor(e){return ht(e,this,this.getRowTemplate()!=null)}getRowTemplate(e){return(e==null?null:Array.from(e.children).find(e=>e instanceof HTMLTemplateElement)??null)??this.querySelector(`:scope > template`)}addItemFromTemplate(e){let t=this.findTable(),n=e instanceof HTMLTableRowElement&&e.parentElement instanceof HTMLTableSectionElement?e.parentElement:null,r=this.getRowTemplate(n??(t==null?null:en(t))),i=Array.from(r?.content.querySelectorAll(`tr`)??[]).map(e=>e.cloneNode(!0));if(i.length==0)return[];if(n!=null&&e!=null)e.after(...i);else{if(t==null)return[];tn(t).append(...i)}return i.forEach(j),x(this),i}takesDrop(e,t){let n=t.previousElement??t.nextElement;return e.every(e=>e instanceof HTMLTableRowElement&&(n==null||e==n||nn(e,n)))}insertOne(e,t,n){return e instanceof HTMLTableRowElement&&this.insertRow(e,t,n)}insertRow(e,t,n){if(!(e instanceof HTMLTableRowElement))return!1;let r=t??n;if(r==null){let t=this.findTable();if(t==null)return!1;tn(t).append(e)}else if(r!=e&&!nn(e,r)||!te(this,e,t,n))return!1;return e.slot=``,!0}dropGap(e){if(this.findTable()==null)return null;let t=this.getRows(),n=l(this,e.clientX,e.clientY)[0]?.closest(`thead, tfoot`);if(n!=null&&this.contains(n)){let e=Array.from(this.getTable().tBodies);if(n.localName==`thead`){let t=e.find(e=>n.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)??e[0],r=Yt(t)[0];return{previousElement:r==null?Xt(t):void 0,nextElement:r,flowDirectionX:!1,reversedOrder:!1}}let t=Array.from(e).reverse().find(e=>n.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_PRECEDING)??e.at(-1);return{previousElement:Yt(t).at(-1)??Xt(t),nextElement:void 0,flowDirectionX:!1,reversedOrder:!1}}return c(this.getTable(),t,e.clientX,e.clientY)}getRows(){let e=this.findTable();return e==null?[]:Array.from(e.tBodies).flatMap(e=>Yt(e))}getTable(){let e=this.findTable();if(e==null)throw Error(`mmr-table: no <table> in the host`);return e}findTable(){return this.querySelector(`table`)}onConnect(){super.onConnect(),this.getRows().forEach($t),W(this.getRows()),this.observe(this.observer,this,{subtree:!0,childList:!0})}};D([O,_(`design:type`,Object)],qt.prototype,`accept`,void 0);var Jt={name:`mmr-table`,template:zt,styles:[Bt,h`
:host {
    display: block;
    position: relative;
}
`]};function Yt(e){return e==null?[]:Array.from(e.rows).filter(e=>!Zt(e))}function Xt(e){return e?.rows[e.rows.length-1]}function Zt(e){return e.cells.length>0&&Array.from(e.cells).every(e=>e.localName==`th`)}function Qt(e){return e instanceof HTMLTableRowElement?[e]:e instanceof Element?Array.from(e.querySelectorAll(`tr`)):[]}function $t(e){e.hasAttribute(`draggable`)||j(e)}function en(e){return e.tBodies.item(e.tBodies.length-1)}function tn(e){return en(e)??e.createTBody()}function nn(e,t){let n=e=>Array.from(e.cells).reduce((e,t)=>e+t.colSpan,0);return n(e)==n(t)}var rn=class extends Me{acceptsDrag(e,t){let n=xe.of(e);return n==null||!t.contains(n.content.root)}acceptsLinkDrop(){return!0}internalDrop(e,t,n){let r=xe.of(e);if(r==null||!(r.host instanceof X))return;let i=r.host,a=i.src;if(a!=null)return{items:[a],claim:()=>r.claim(),sourceDone:r.sourceDone,take:()=>(n||i.setContent(null,null),[a])}}},an=400;function on(e){return e!=null&&(Y(e)!=`embed`||e==`application/pdf`)}function Y(e){return e?.startsWith(`image/`)?`img`:e?.startsWith(`video/`)?`video`:e?.startsWith(`audio/`)?`audio`:`embed`}var X=class extends w{constructor(...e){super(...e),this.dragSource=new me,this.dropTarget=new rn(m.get(u.embedUrl)),this.accept=null,this.label=null,this.srcAttribute=null,this.typeAttribute=null,this.fit=null,this.focusAt=null,this.zoom=null,this.zooming=new Ve(this,an),this.embedPolicy=`auto`,this.imageMaxSize=null,this.applying=!1,this.confirmed=null,this.dropZone=new C(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e)})}acceptChanged(){this.dropTarget.parser=m.get(u.embedUrl).accepting(this.accept)}labelChanged(){this.applyLabel()}applyLabel(){let e=this.firstElementChild;e instanceof HTMLImageElement?e.alt=this.label??``:this.label==null?e?.removeAttribute(`aria-label`):e?.setAttribute(`aria-label`,this.label)}srcAttributeChanged(){this.applyAttributes()}focusAtChanged(){this.applyFraming()}zoomChanged(){this.applyFraming()}applyFraming(){let e=this.firstElementChild;e instanceof HTMLElement&&(e.style.objectPosition=this.focusAt??``,e.style.transformOrigin=this.focusAt??``,e.style.transform=this.zoom==null||this.zoom==1?``:`scale(${this.zoom})`)}handleFramePointerDown(e){if(!e.altKey||e.button!=0||this.src==null)return;e.preventDefault();let t={x:e.clientX,y:e.clientY,focus:this.focusPoint()},{width:n,height:r}=this.getBoundingClientRect(),i=new Ge(this,`embed`);Ie(`pointer`,e=>{i.touch();let a=ln(t.focus.x-(e.clientX-t.x)/Math.max(1,n)*100),o=ln(t.focus.y-(e.clientY-t.y)/Math.max(1,r)*100);this.focusAt=`${Math.round(a)}% ${Math.round(o)}%`},()=>i.end())}handleWheel(e){if(!e.altKey||this.src==null)return;e.preventDefault(),this.zooming.touch(`embed`);let t=Math.min(8,Math.max(1,(this.zoom??1)*Math.exp(-e.deltaY*.002)));this.zoom=Math.round(t*100)/100==1?null:Math.round(t*100)/100}focusPoint(){let[e,t]=(this.focusAt??`50% 50%`).split(/\s+/).map(e=>parseFloat(e));return{x:Number.isFinite(e)?e:50,y:Number.isFinite(t)?t:50}}imageMaxSizeChanged(){this.dropTarget.imagePolicy=ve(this.imageMaxSize)}inlines(e){return this.embedPolicy==`inline`||this.embedPolicy==`auto`&&e==`copy`}async fetchDataUrl(e){if(!M.allowUrl(e,`fetch`))return null;try{let t=await Qe(await fetch(e,$e),Oe.DEFAULT_MAX_DATAURL_BYTES),n=new File([t],``,{type:t.type}),r=this.dropTarget.imagePolicy===void 0?M.image:this.dropTarget.imagePolicy;return Y(n.type)==`img`&&(n=await Je(n,r)),{dataUrl:(await he(n,`dataurl`)).replace(/^data:[^;,]*/,`data:${n.type}`),type:n.type}}catch{return null}}typeAttributeChanged(){this.applyAttributes()}applyAttributes(){if(this.applying||!this.$fastController.isConnected)return;let e=this.getAttribute(`src`);e==null?this.whileApplying(()=>this.updateView()):this.setContent(e,this.getAttribute(`type`)??this.type)}setContent(e,t){t==null&&e?.startsWith(`data:`)&&(t=dn(e)||null);let n=e!=null&&!M.allowUrl(e,Y(t)==`img`?`image`:`embed`);return n&&ke(this,Error(`mmr-embed: refused to embed ${e.substring(0,40)}`)),this.whileApplying(()=>{this.type=t,this.src=n?null:e,this.updateView()}),!n}changeContent(e,t){let n=[this.src,this.type];this.setContent(e,t),(this.src!=n[0]||this.type!=n[1])&&this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}whileApplying(e){this.applying=!0;try{e()}finally{this.applying=!1}}get src(){if(this.firstElementChild){let e=this.firstElementChild.src;return e==``?null:e}let e=this.getAttribute(`src`);return e==``?null:e}set src(e){if(e!=null&&(Y(this.type)!=`embed`||this.mayEmbed(e))){this.ensureEmbedableExists(e),this.removeAttribute(`src`);return}this.firstElementChild?.remove(),this.setAttributeToProp(e,`src`),e!=null&&this.learnType(e)}mayEmbed(e){return this.type==`application/pdf`?e.startsWith(`data:`)?dn(e)==`application/pdf`:this.confirmed?.src==e&&this.confirmed.type==this.type:!1}learnType(e){M.allowUrl(e,`fetch`)&&fetch(e,{...$e,method:`HEAD`}).then(t=>{let n=t.headers.get(`content-type`),r=n==null?null:we(n)?.mimeType??n;if(this.src==e&&r!=null&&on(r)){if(new URL(t.url||e,document.baseURI).origin==location.origin)this.confirmed={src:e,type:r};else if(Y(r)==`embed`)return;this.setContent(e,r)}}).catch(()=>{})}setAttributeToProp(e,t){e?this.getAttribute(t)!=e&&this.setAttribute(t,e):this.removeAttribute(t)}get type(){if(this.firstElementChild){let e=this.firstElementChild;if(e instanceof HTMLEmbedElement){let t=e.type;return t==``?null:t}}return this.getAttribute(`type`)}set type(e){if(this.type==e)return;let t;this.firstElementChild&&(t=this.firstElementChild),t instanceof HTMLEmbedElement?(e?t.type=e:t.removeAttribute(`type`),this.removeAttribute(`type`)):this.setAttributeToProp(e,`type`)}ensureEmbedableExists(e){let t=this.firstElementChild,n=Y(this.type),r=t?.localName==n?t:un(n);return r instanceof HTMLEmbedElement&&this.type&&r.setAttribute(`type`,this.type),r.getAttribute(`src`)!=e&&r.setAttribute(`src`,e),r.parentElement??(this.append(r),t&&t.remove()),this.applyLabel(),r}updateView(){if(this.src==null){for(let e of Array.from(this.childNodes))e.remove();this.internals.states.add(v.empty)}else{let e=this.firstElementChild;if(e==null){this.internals.states.add(v.empty);return}if(this.internals.states.delete(v.empty),e.style.height=``,e.style.width=``,this.applyFraming(),this.fit!=null)return;requestAnimationFrame(()=>{let e=this.firstElementChild;e!=null&&(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)&&(e.width<e.height?e.style.height=`100%`:e.style.width=`100%`)})}}handleDragStart(e){let t=this.dragSource.handleDragStart(e,this),n=this.src;if(t?.ended.then(()=>{this.src!=n&&this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),e.dataTransfer){let t=this.type,n=this.src;t&&n&&(e.dataTransfer.types.includes(t)||e.dataTransfer.setData(t,n))}}handleDragEnd(e){this.dropZone.hideDropPlaceholder(),this.internals.states.delete(v.dragging),e.stopPropagation()}async handleDrop(e){await this.dropTarget.handleDrop(e,this.dropZone,this.dropCallbacks(ge(e,e.dataTransfer?.dropEffect??`move`)))}dropCallbacks(e){return{resolveDrop:t=>{let n=t.kind==`internal`?void 0:t.mimeType?.mimeType,r=Array.isArray(t.data)?t.data[0]:t.data;if(t.kind!=`internal`&&(n==ue.uriList||n==ue.mozUrl)){let e=le(r,n)[0];if(e==null)return!1;r=e.url}return!URL.canParse(r)&&!r.startsWith(`data:`)&&(r=cn(r,n)),r.startsWith(`data:`)&&(n=dn(r)),/^https?:/.test(r)&&this.inlines(e)&&this.fetchDataUrl(r).then(e=>{e==null?E(s.imageLinked):this.src!=null&&URL.canParse(this.src)&&new URL(this.src).href==new URL(r).href&&k(this,`embed`,()=>this.changeContent(e.dataUrl,e.type||n||null))}),this.changeContent(r,n??null),this.firstElementChild?.setAttribute(`draggable`,`true`),t.kind==`internal`}}}onConnect(){this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this,`pointerdown`,e=>this.handleFramePointerDown(e)),this.listen(this,`wheel`,e=>this.handleWheel(e),{passive:!1}),this.use(this.dropZone),this.applyAttributes()}openPicker(e){e instanceof KeyboardEvent&&e.key!=`Enter`&&e.key!=` `||(e?.preventDefault(),this.picker.accept=this.accept??``,this.picker.value=``,this.picker.click())}async handlePicked(){let e=this.picker.files?.[0];e!=null&&await this.takeFile(e)}async takeFile(e){return this.dropTarget.handleInputs(ee([e]),this.dropZone,this.dropCallbacks(`none`),void 0,`embed`)}handleKeydown(e){(e.key==`Delete`||e.key==`Backspace`)&&this.src!=null&&e.composedPath()[0]==this&&(e.preventDefault(),k(this,`embed`,()=>this.changeContent(null,null)))}};D([O,_(`design:type`,Object)],X.prototype,`accept`,void 0),D([O,_(`design:type`,Object)],X.prototype,`label`,void 0),D([O({attribute:`src`,mode:`fromView`}),_(`design:type`,Object)],X.prototype,`srcAttribute`,void 0),D([O({attribute:`type`,mode:`fromView`}),_(`design:type`,Object)],X.prototype,`typeAttribute`,void 0),D([O,_(`design:type`,Object)],X.prototype,`fit`,void 0),D([O({attribute:`focus`}),_(`design:type`,Object)],X.prototype,`focusAt`,void 0),D([O({converter:g}),_(`design:type`,Object)],X.prototype,`zoom`,void 0),D([O({attribute:`embed-policy`}),_(`design:type`,String)],X.prototype,`embedPolicy`,void 0),D([O({attribute:`image-max-size`,converter:g}),_(`design:type`,Object)],X.prototype,`imageMaxSize`,void 0);var sn={name:`mmr-embed`,template:b`<slot></slot>
<div id="empty" ${y(`emptyPrompt`)} part="empty" role="button" tabindex="0" aria-label="${()=>s.addImage}"
    @click="${(e,t)=>e.openPicker(t.event)}" @keydown="${(e,t)=>e.openPicker(t.event)}">${()=>s.dropOrClickImage}</div>
<input id="picker" ${y(`picker`)} type="file" hidden @change="${e=>e.handlePicked()}">`,styles:h`
:host {
    display: block;
    position: relative;
    overflow: hidden;
    min-width: 50px;
    min-height: 50px;
}

/*The prompt of an embed with nothing to show, which takes a click for the picker (P-EMBED-1)*/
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

#empty:focus-visible {
    outline: ${p.focusRing};
}

@media print {
    #empty {
        display: none;
    }
}

:host(:state(dragover)) {
    background: ${p.dropFill};
}

::slotted(img),
::slotted(embed),
::slotted(video),
::slotted(audio) {
    max-width: 100%;
    max-height: 100%;
}

/*How the image fills the embed (P-EMBED-2), see fit*/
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
`};function cn(e,t){return t==ue.svg?(/<svg\b[^>]*\sxmlns\s*=/i.test(e)||(e=e.replace(`<svg`,`<svg xmlns="${Ze.svg}"`)),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`):`data:${t};charset=utf-8,${encodeURIComponent(e)}`}var ln=e=>Math.min(100,Math.max(0,e));function un(t){if(t==`img`)return e();if(t!=`embed`)return _e(t);let n=document.createElement(t);return n.setAttribute(`referrerpolicy`,`no-referrer`),n}function dn(e){let t=e.indexOf(`,`);return e.substring(5,t<0?void 0:t).split(`;`)[0]}var fn=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?[...e]:typeof e==`string`?e==``?[]:e.split(`,`).map(e=>parseFloat(e)).map(e=>Number.isFinite(e)?e:0):[]}},pn=1e3,Z=e=>Math.min(pn,Math.max(0,e)),mn={fromView:e=>Array.isArray(e)?e.map(Z):typeof e==`number`?[Z(e)]:e==null||e==``?[10]:String(e).split(`,`).map(e=>parseInt(e.trim())).filter(Number.isFinite).map(Z),toView:e=>Array.isArray(e)?e.join(`,`):`${e}`},Q=class extends w{constructor(...e){super(...e),this.maxes=[10],this.min=null,this.value=[],this.columns=null,this.label=null,this.name=null,this.editStructure=!1,this.nStates=0,this.templateObserver=new MutationObserver(()=>this.updateView()),this.actions=null,this.disabled=!1}static{this.formAssociated=!0}get max(){return this.maxes[0]??10}set max(e){this.maxes=[e,...this.maxes.slice(1)]}maxesChanged(){this.updateView()}labelChanged(e){(e!=null||this.label!=null)&&this.reflectLabel(this.label)}columnsChanged(e,t){this.updateColumns()}updateColumns(){this.isConnected&&(this.columns&&this.columns>0?(this.style.setProperty(`--mmr-counter-flow`,`row`),this.style.setProperty(`--mmr-counter-columns`,`repeat(${Z(this.columns)}, 1fr)`)):(this.style.removeProperty(`--mmr-counter-flow`),this.style.removeProperty(`--mmr-counter-columns`)))}onKeyDown(e){if(!(this.disabled||this.handleBoxKey(e))){if(F(e)){if(this.actionsFor(this).length==0)return;e.preventDefault();let t=f(this,this);oe.next().then(()=>t?.focusFirst());return}(e.key==`-`||e.key==`+`)&&(this.editStructure||e.ctrlKey&&e.altKey)&&(e.preventDefault(),k(this,`counter`,()=>this.changeStructure(e.key,e.ctrlKey&&!e.altKey?!0:e.shiftKey)))}}boxes(){return Array.from(this.shadowRoot?.children??[]).filter(e=>e instanceof HTMLElement&&e.hasAttribute(`data-state`))}handleBoxKey(e){let t=this.boxes(),n=e.composedPath()[0],r=t.findIndex(e=>e==n);if(r<0)return!1;let i=n=>{e.preventDefault();let r=t[Math.max(0,Math.min(t.length-1,n))];t.forEach(e=>e.tabIndex=e==r?0:-1),r.focus()};switch(e.key){case`ArrowRight`:case`ArrowDown`:return i(r+1),!0;case`ArrowLeft`:case`ArrowUp`:return i(r-1),!0;case`Home`:return i(0),!0;case`End`:return i(t.length-1),!0;case`Enter`:case` `:return e.preventDefault(),this.onClick(new MouseEvent(`click`,{ctrlKey:e.shiftKey||e.ctrlKey}),t[r]),!0}return!1}refreshBoxAccess(){let e=this.boxes(),t=e.find(e=>e.tabIndex==0)??e[0];e.forEach((e,n)=>{e.setAttribute(`role`,`button`),e.tabIndex=e==t?0:-1,e.setAttribute(`aria-label`,s.counterBox(n+1,Number(e.getAttribute(`data-state`))+1,this.nStates))})}items(){return[]}actionsFor(e){return e==this?this.actions??=this.buildActions():[]}buildActions(){return this.disabled||this.getStateTemplates().length<3?[]:this.getStateTemplates().map((e,t)=>({template:e,state:t})).slice(1).reverse().flatMap(({template:e,state:t})=>{let n=e=>this.constrained(this.stepped(t,e)),r=e=>()=>this.commitValue(n(e)),i=e=>()=>n(e)[t-1]==(this.value[t-1]??0);return[{id:`decrement`,get label(){return s.counterDecrement(t+1)},icon:`subtract`,run:r(-1),isDisabled:i(-1)},{id:`increment`,get label(){return s.counterIncrement(t+1)},icon:`add`,run:r(1),isDisabled:i(1),drawing:()=>e.content.cloneNode(!0)}]})}lockState(e){return null}toggleLock(e){}stepped(e,t){let n=Math.max(0,Math.min(this.max,(this.value[e-1]??0)+t));return Array.from({length:Math.max(this.value.length,e)},(t,r)=>{let i=this.value[r]??0;return r==e-1?n:r<e-1?Math.max(i,n):Math.min(i,n)})}commitValue(e){this.value=e,this.setAttribute(`value`,fn.toView(e)),this.submitValue(),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}submitValue(){this.internals.setFormValue?.(this.value.join(`,`))}constrained(e){let t=[...e];this.min!=null&&t.length>0&&(t[0]=Math.max(this.min,t[0]));for(let e=1;e<t.length;e++){let n=this.maxes[e];n!=null&&(t[e]=Math.min(n,t[e]))}return t}formDisabledCallback(e){this.disabled=e,this.actions=null,this.internals.ariaDisabled=e?`true`:null,this.setState(v.disabled,e)}formStateRestoreCallback(e){typeof e==`string`&&(this.setAttribute(`value`,e),this.submitValue())}formResetCallback(){this.authoredValue==null?this.removeAttribute(`value`):this.setAttribute(`value`,this.authoredValue),this.submitValue()}changeStructure(e,t){if(e==`-`&&t){let e=(this.columns??1)-1;e>=1&&(this.max=Math.max(this.max-N(this).rows.length,1)),this.columns=Math.max(1,e);return}if(e==`-`){let e=Math.max(1,this.max-1);this.columns!=null&&e<this.columns&&(this.columns=e>1?e:null),this.max=e;return}if(t){let e=N(this).rows.length;this.columns!=null&&e!=1?(this.max+=e,this.columns++):this.max==1?(this.columns=2,this.max=4):(this.columns=this.max,this.max*=2);return}this.max++}valueChanged(e,t){this.updateView(),this.$fastController.isConnected&&this.submitValue()}updateView(){if(this.actions=null,this.isConnected&&this.shadowRoot){let e=this.getStateTemplates();if(this.nStates=e.length,this.nStates<1){this.boxes().forEach(e=>e.remove());return}let t=this.nStates-1;this.value&&(t=Math.min(t,this.value.length));let n=this.boxes();for(let r=0;r<this.max;r++){let i=n[r],a=0,o=r+1;if(this.value){for(let e=t;e>0;e--)if(this.value[e-1]>=o){a=e;break}t=a}let c=!0;if(i&&(c=i.getAttribute(`data-state`)!=a.toString()),c){let t=e[a].content.cloneNode(!0).firstElementChild;if(t||(t=document.createElement(`span`),t.textContent=s.emptyState),!(t instanceof HTMLElement)){let e=document.createElement(`div`);e.append(t),t=e}t.setAttribute(`data-state`,a.toString()),t.setAttribute(`part`,`value-${r}`),t.addEventListener(`click`,e=>{this.disabled||this.onClick(e)}),i?(this.shadowRoot.insertBefore(t,i),i.remove()):this.shadowRoot.append(t),i=t}let l=o.toString();i.setAttribute(`data-value`,l),i.setAttribute(`title`,l)}for(let e=this.max;e<n.length;e++)n[e].remove();this.refreshBoxAccess()}}getStateTemplates(){return Array.from(this.querySelectorAll(`template`))}onConnect(){this.authoredValue===void 0&&(this.authoredValue=this.getAttribute(`value`)),this.listen(this,`keydown`,e=>this.onKeyDown(e),{capture:!0}),this.listen(this,`mouseover`,e=>L(e,this)),this.listen(this,`mouseleave`,()=>S(this)),this.hasAttribute(`role`)||this.setAttribute(`role`,`group`),this.label!=null&&this.setAttribute(`aria-label`,this.label),this.updateColumns(),this.updateView(),this.submitValue(),this.observe(this.templateObserver,this,{childList:!0,subtree:!1})}onClick(e,t=e.currentTarget){let n=parseInt(t.getAttribute(`data-state`)),r=parseInt(t.getAttribute(`data-value`));e.preventDefault();let i=[...this.value];if(this.nStates<3)i[0]=(n+1)%this.nStates==0?r-1:r;else{let t=e.ctrlKey?n-1:n+1;if(t>=this.nStates){let e=i[n-1];t=i.findLastIndex((t,n)=>t>e)+1}else t%=this.nStates,t<0&&(t+=this.nStates);if(t>=n)for(let e=n;e<t;e++)i[e]=r;else for(let e=t;e<n;e++)i[e]=r-1}this.commitValue(this.constrained(i))}};D([O({attribute:`max`,converter:mn}),_(`design:type`,Array)],Q.prototype,`maxes`,void 0),D([O({converter:g}),_(`design:type`,Object)],Q.prototype,`min`,void 0),D([O({converter:fn}),_(`design:type`,Array)],Q.prototype,`value`,void 0),D([O({converter:g}),_(`design:type`,Object)],Q.prototype,`columns`,void 0),D([O,_(`design:type`,Object)],Q.prototype,`label`,void 0),D([O,_(`design:type`,Object)],Q.prototype,`name`,void 0),D([O({attribute:`edit-structure`,mode:`boolean`}),_(`design:type`,Boolean)],Q.prototype,`editStructure`,void 0),D([Be(`counter`),_(`design:type`,Function),_(`design:paramtypes`,[typeof MouseEvent>`u`?Object:MouseEvent,typeof Element>`u`?Object:Element]),_(`design:returntype`,void 0)],Q.prototype,`onClick`,null);var hn={name:`mmr-state-counter`,styles:h`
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
`},gn=500,_n=e=>`separator`in e,vn=e=>e instanceof HTMLElement&&[`menuitem`,`menuitemcheckbox`].includes(e.getAttribute(`role`)??``),yn=class extends w{constructor(...e){super(...e),this.resolve=null,this.returnFocusTo=null,this.typed=``,this.typedAt=0,this.closeOnOutsidePress=null}get isOpen(){return this.resolve!=null}onConnect(){this.popover=`manual`,this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this.list,`scroll`,()=>this.list.querySelectorAll(`[aria-expanded="true"]`).forEach(e=>this.placeSubmenu(e))),this.listen(this,`toggle`,e=>{e.newState==`closed`&&this.finish(null)})}show(e){this.finish(null),this.returnFocusTo=e.anchor??this.getRootNode().activeElement??document.activeElement,this.onEdge=e.onEdge,this.list.replaceChildren(...this.render(e.items)),this.style.left=`${e.x}px`,this.style.top=`${e.y}px`;let t=new Promise(e=>this.resolve=e);return this.open(),this.keepInViewport(e.x,e.y),this.focusItem(this.enabledItems(this.list)[0]),t}close(){this.finish(null)}open(){typeof this.showPopover==`function`?this.showPopover():this.setAttribute(`data-open`,``),this.closeOnOutsidePress=new AbortController,this.listen(document,`pointerdown`,e=>{e.composedPath().includes(this)||this.finish(null)},{signal:this.closeOnOutsidePress.signal,capture:!0})}finish(e){let t=this.resolve;if(t==null)return;this.resolve=null,this.closeOnOutsidePress?.abort(),this.closeOnOutsidePress=null,typeof this.hidePopover==`function`&&this.matches?.(`:popover-open`)&&this.hidePopover(),this.removeAttribute(`data-open`);let n=this.returnFocusTo;this.returnFocusTo=null,(n instanceof HTMLElement||n instanceof SVGElement)&&n.focus(),t(e)}keepInViewport(e,t){let n=this.getBoundingClientRect();if(n.width==0&&n.height==0)return;let r=e+n.width>window.innerWidth?Math.max(0,e-n.width):e,i=t+n.height>window.innerHeight?Math.max(0,t-n.height):t;this.style.left=`${r}px`,this.style.top=`${i}px`}render(e){return e.map(e=>{if(_n(e)){let e=document.createElement(`div`);return e.setAttribute(`role`,`separator`),e.setAttribute(`part`,`separator`),e}let t=document.createElement(`div`);if(t.setAttribute(`role`,e.checked==null?`menuitem`:`menuitemcheckbox`),t.setAttribute(`part`,`item`),t.tabIndex=-1,t.dataset.id=e.id,e.disabled&&t.setAttribute(`aria-disabled`,`true`),e.checked!=null){t.setAttribute(`aria-checked`,`${e.checked}`);let n=document.createElement(`span`);n.setAttribute(`part`,`check`),n.setAttribute(`aria-hidden`,`true`),n.textContent=e.checked?`✓`:``,t.append(n)}let n=document.createElement(`span`);if(n.setAttribute(`part`,`label`),n.textContent=e.label,t.append(n),e.keyshortcuts!=null&&t.setAttribute(`aria-keyshortcuts`,e.keyshortcuts),e.shortcut!=null){let n=document.createElement(`span`);n.setAttribute(`part`,`shortcut`),n.textContent=e.shortcut,t.append(n)}if(e.children!=null){t.setAttribute(`aria-haspopup`,`menu`),t.setAttribute(`aria-expanded`,`false`);let n=document.createElement(`div`);n.setAttribute(`role`,`menu`),n.setAttribute(`part`,`submenu`),n.append(...this.render(e.children)),t.append(n),t.addEventListener(`pointerenter`,()=>this.openSubmenu(t))}else t.addEventListener(`pointerenter`,()=>this.closeSiblingSubmenus(t));return t.addEventListener(`click`,e=>{e.stopPropagation(),this.activate(t)}),t})}enabledItems(e){return Array.from(e.children).filter(e=>vn(e)&&e.getAttribute(`aria-disabled`)!=`true`)}focusItem(e){e?.focus()}focusedItem(){let e=this.shadowRoot?.activeElement;return e!=null&&vn(e)?e:null}currentMenu(){return this.focusedItem()?.parentElement??this.list}submenuOf(e){return Array.from(e.children).find(e=>e instanceof HTMLElement&&e.getAttribute(`role`)==`menu`)}openSubmenu(e,t=!1){this.closeSiblingSubmenus(e);let n=this.submenuOf(e);n!=null&&(e.setAttribute(`aria-expanded`,`true`),this.placeSubmenu(e),t&&this.focusItem(this.enabledItems(n)[0]))}placeSubmenu(e){let t=this.submenuOf(e),n=e.getBoundingClientRect();t.style.left=t.style.top=`0px`;let{width:r,height:i}=t.getBoundingClientRect(),a=n.right+r>window.innerWidth&&n.left-r>=0?n.left-r:n.right;t.style.left=`${a}px`,t.style.top=`${Math.max(0,Math.min(n.top-5,window.innerHeight-i))}px`}closeSubmenu(e){e.getAttribute(`aria-expanded`)==`true`&&e.setAttribute(`aria-expanded`,`false`)}closeSiblingSubmenus(e){for(let t of Array.from(e.parentElement?.children??[]))t!=e&&t instanceof HTMLElement&&this.closeSubmenu(t)}activate(e){if(e.getAttribute(`aria-disabled`)!=`true`){if(e.hasAttribute(`aria-haspopup`)){this.openSubmenu(e,!0);return}this.finish(e.dataset.id??null)}}handleKeydown(e){let t=this.focusedItem(),n=this.currentMenu(),r=this.enabledItems(n),i=t==null?-1:r.indexOf(t),a=t=>{e.preventDefault(),this.focusItem(r[(t+r.length)%r.length])};switch(e.key){case`ArrowDown`:return a(i+1);case`ArrowUp`:return a(i<=0?r.length-1:i-1);case`Home`:return a(0);case`End`:return a(r.length-1);case`Enter`:case` `:e.preventDefault(),t!=null&&this.activate(t);return;case`ArrowRight`:e.preventDefault(),t?.hasAttribute(`aria-haspopup`)?this.openSubmenu(t,!0):n==this.list&&this.leaveByEdge(1);return;case`ArrowLeft`:{e.preventDefault();let t=n.parentElement;n!=this.list&&t instanceof HTMLElement?(this.closeSubmenu(t),this.focusItem(t)):this.leaveByEdge(-1);return}case`Escape`:case`Tab`:e.preventDefault(),this.finish(null);return}e.key.length==1&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&this.typeAhead(e.key,r,i)}leaveByEdge(e){let t=this.onEdge;t!=null&&(this.finish(null),t(e))}typeAhead(e,t,n){let r=Date.now();this.typed=r-this.typedAt<gn?this.typed+e:e,this.typedAt=r;let i=this.typed.toLowerCase(),a=[...t.slice(n+1),...t.slice(0,n+1)].find(e=>(e.querySelector(`[part="label"]`)?.textContent??``).toLowerCase().startsWith(i));this.focusItem(a)}},bn={name:`mmr-context-menu`,template:b`<div id="menu" role="menu" part="menu" ${y(`list`)}></div>`,styles:h`
:host {
    position: fixed;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    inset: auto;
    /*A popover is overflow: auto by default, which would clip the submenus lying outside the menu's box*/
    overflow: visible;
    z-index: 2147483647;
    /*Inherited otherwise: a menu in a container that lets the pointer through would let it through too*/
    pointer-events: auto;
    --mmr-menu-background: Canvas;
    --mmr-menu-color: CanvasText;
    --mmr-menu-accent: ${p.accent};
    --mmr-menu-accent-text: ${p.accentText};
}

:host(:not(:popover-open):not([data-open])) {
    display: none;
}

[role="menu"] {
    min-width: 12em;
    padding: 4px;
    background: var(--mmr-menu-background);
    color: var(--mmr-menu-color);
    border: 1px solid color-mix(in srgb, CanvasText 25%, transparent);
    border-radius: 6px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
    font: 13px system-ui, sans-serif;
    user-select: none;
    box-sizing: border-box;
    /*Scrolls when it is taller than the viewport*/
    max-height: 100vh;
    overflow-y: auto;
}

[role^="menuitem"] {
    position: relative;
    display: flex;
    align-items: center;
    gap: 1.5em;
    padding: 4px 24px 4px 12px;
    border-radius: 4px;
    cursor: default;
    outline: none;
}

[role^="menuitem"]:focus,
[role="menuitem"][aria-expanded="true"] {
    background: var(--mmr-menu-accent);
    color: var(--mmr-menu-accent-text);
}

[role^="menuitem"][aria-disabled="true"] {
    opacity: 0.5;
}

[part="label"] {
    flex: 1;
}

/*Beside the label, closer than the gap between label and shortcut*/
[part="check"] {
    width: 1em;
    margin-right: -1em;
}

[part="shortcut"] {
    opacity: 0.7;
    font-size: 0.9em;
}

[aria-haspopup]::after {
    content: "▸";
    position: absolute;
    right: 8px;
}

/*Fixed, placed by placeSubmenu, so the scrolling menu it lies outside of doesn't clip it*/
[part="submenu"] {
    display: none;
    position: fixed;
}

[aria-expanded="true"] > [part="submenu"] {
    display: block;
}

[role="separator"] {
    height: 1px;
    margin: 4px 8px;
    background: color-mix(in srgb, CanvasText 25%, transparent);
}

@media print {
    :host {
        display: none;
    }
}
    `},xn=class extends w{constructor(...e){super(...e),this.menus=[],this.menu=null,this.drawn=``}menusChanged(){this.render()}onConnect(){this.setAttribute(`role`,`menubar`),this.menu??(this.menu=Ee(this,`context-menu`),this.shadowRoot.append(this.menu)),this.listen(this.bar,`keydown`,e=>this.handleKeydown(e)),this.render()}get buttons(){return Array.from(this.bar?.children??[])}render(){let e=this.menus.map(e=>`${e.id}:${e.label}`).join(`
`);if(this.bar==null||e==this.drawn)return;this.drawn=e;let t=this.buttons.find(e=>e.tabIndex==0)?.dataset.menu??this.menus[0]?.id,n=this.buttons.some(e=>e==this.shadowRoot.activeElement),r=this.menus.map(e=>{let n=document.createElement(`button`);return n.type=`button`,n.setAttribute(`role`,`menuitem`),n.setAttribute(`part`,`menu`),n.setAttribute(`aria-haspopup`,`menu`),n.setAttribute(`aria-expanded`,`false`),n.dataset.menu=e.id,n.textContent=e.label,n.tabIndex=e.id==t?0:-1,n.addEventListener(`click`,()=>void this.open(n)),n});!r.some(e=>e.tabIndex==0)&&r[0]!=null&&(r[0].tabIndex=0),this.bar.replaceChildren(...r),n&&r.find(e=>e.tabIndex==0)?.focus()}moveTo(e){this.buttons.forEach(t=>t.tabIndex=t==e?0:-1),e.focus()}async open(e){let t=this.menus.find(t=>t.id==e.dataset.menu);if(t==null||this.menu==null)return;this.moveTo(e);let n=e.getBoundingClientRect(),r;e.setAttribute(`aria-expanded`,`true`);let i=await this.menu.show({items:t.items(),x:n.left,y:n.bottom,anchor:e,onEdge:e=>r=e});if(e.setAttribute(`aria-expanded`,`false`),i!=null)this.$emit(`mmr-menu-choose`,{menu:t.id,id:i});else if(r!=null){let t=this.buttons,n=t[(t.indexOf(e)+r+t.length)%t.length];n!=null&&this.open(n)}}handleKeydown(e){let t=this.buttons,n=t.indexOf(e.target);if(n<0)return;let r={ArrowRight:n+1,ArrowLeft:n-1,Home:0,End:t.length-1}[e.key];if(r!=null)this.moveTo(t[(r+t.length)%t.length]);else if(e.key==`ArrowDown`)this.open(t[n]);else return;e.preventDefault()}};D([Le,_(`design:type`,Array)],xn.prototype,`menus`,void 0);var Sn={name:`mmr-menubar`,template:b`<div part="bar" ${y(`bar`)}></div>`,styles:h`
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
    background: color-mix(in srgb, ${p.accent} 20%, transparent);
}

[part="menu"]:focus-visible {
    outline: 2px solid ${p.accent};
    outline-offset: -2px;
}
`},Cn=[[r,se],[Re,pe],[de,Ne],[U,Ot],[q,Ht],[J,Kt],[qt,Jt],[X,sn],[Q,hn],[yn,bn],[xn,Sn]],wn={"mmr-dynamic-grid":[`mmr-dynamic-grid-cell`,`mmr-draggable-control-panel`],"mmr-dynamic-grid-cell":[`mmr-draggable-control-panel`],"mmr-block":[`mmr-draggable-control-panel`],"mmr-table":[`mmr-draggable-control-panel`],"mmr-menubar":[`mmr-context-menu`]};function Tn(e={}){let t=e.prefix??`mmr`,n=e.only==null?null:Dn(e.only.map(e=>e.startsWith(`${t}-`)?`mmr`+e.slice(t.length):e));return M.judgesOwnUrls.add($(`mmr-embed`,t)),En({elements:Cn.filter(([,e])=>n==null||n.has(e.name)),attributes:Ue},e)}function En(e,t={}){if(e.requires!=null)return Tn({...t,only:e.requires}).then(()=>En({...e,requires:void 0},t));let n=t.registry??customElements,r=t.prefix??`mmr`,i=n!==customElements;M.sanitizerConfig=Ye(M.sanitizerConfig,Object.fromEntries(Object.entries(e.attributes).map(([e,t])=>[$(e,r),t])));let a=e.elements.filter(([,e])=>n.get($(e.name,r))==null).map(([t,a])=>Pe.define(t,{...a,name:$(a.name,r),registry:n,...r!=`mmr`&&e.templates?.[a.name]!=null?{template:e.templates[a.name](r)}:{},...i?{shadowOptions:{mode:`open`,customElementRegistry:n}}:{}}).then(e=>Se(e,{prefix:r,registry:n})));return Promise.all(a).then(()=>void 0)}function $(e,t){return t+e.slice(3)}function Dn(e){let t=new Set,n=e=>{t.has(e)||(t.add(e),wn[e]?.forEach(n))};return e.forEach(n),t}Tn();function On(e={}){return En({elements:[[Ae,Ce]],attributes:We,templates:{"mmr-svg-canvas":fe},requires:[`mmr-resize-handle`,`mmr-rotation-handle`,`mmr-context-menu`]},e)}On();export{J as Block,yn as ContextMenu,r as ControlPanel,r as DraggableControlPanel,q as DynamicGrid,X as Embed,Re as ResizeHandle,de as RotationHandle,Q as StateCounter,Ae as SvgCanvas,qt as Table};