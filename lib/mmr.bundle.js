import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as ee,M as f,N as te,O as p,P as ne,Q as re,R as ie,S as m,T as ae,U as oe,V as h,W as se,X as ce,Z as le,_ as ue,_t as g,a as _,at as v,b as de,c as y,ct as fe,d as pe,dt as me,et as b,f as he,ft as x,g as ge,gt as S,h as _e,ht as ve,i as ye,it as C,j as w,k as be,l as xe,lt as Se,m as Ce,mt as T,n as we,nt as Te,o as E,ot as D,p as Ee,pt as O,q as De,rt as Oe,s as k,st as A,t as ke,tt as Ae,u as je,ut as Me,v as j,vt as Ne,w as Pe,x as Fe,y as Ie,z as Le}from"./svg-canvas-B7Yx5-EF.js";import{A as Re,D as ze,F as Be,N as M,S as Ve,c as He,j as Ue,o as N,r as We,s as P,t as Ge}from"./manifest-BGou00NO.js";var Ke=class{inner;accept;constructor(e,t){this.inner=e,this.accept=t}canConvert(e,t){return this.accept(e)&&this.inner.canConvert(e,t)}canConvertSequence(e,t){return e.every(e=>this.accept(e))&&this.inner.canConvertSequence(e,t)}convert(e,t){return this.inner.convert(e,t)}convertSequence(e,t){return this.inner.convertSequence(e,t)}};function F(e){let t=window.getComputedStyle(e);var n=e.getBoundingClientRect();let r=I(t.columnGap),i=I(t.rowGap);return{columns:t.gridTemplateColumns.split(` `).map(e=>parseFloat(e)),rows:t.gridTemplateRows.split(` `).map(e=>parseFloat(e)),columnGap:r,rowGap:i,bounds:{clientX:n.x+I(t.paddingLeft),clientY:n.y+I(t.paddingTop),clientWidth:n.width-I(t.paddingLeft)-I(t.paddingRight),clientHeight:n.height-I(t.paddingTop)-I(t.paddingBottom)}}}function I(e){let t=parseFloat(e);return(Number.isNaN(t)||!Number.isFinite(t))&&(t=0),t}function qe(e,t,n,r,i){let[a,o]=Je(e.clientX-t.bounds.clientX,e.clientWidth,t.columnGap,t.columns,n,i),[s,c]=Je(e.clientY-t.bounds.clientY,e.clientHeight,t.rowGap,t.rows,n,r);return[s,a,c,o]}function Je(e,t,n,r,i,a){let o=0,s=r.length,c=0,l=0,u=n/2;for(let a=0;a<r.length;a++){if(l<e)o=a,c=l;else if((i?e:c)+t<l){s=a;break}l+=r[a]+(a==0||a==r.length-1?u:n)}let d=i?e:c;if(!a){let n=d+t-l;if(n>=1){let e=r[r.length-1];s+=e>0?Math.ceil(n/e):1}else e>l&&(o+=1,s+=1)}return[o+1,s+1]}function Ye(e,t,n,r,i){let a=e.clientX,o=e.clientY,s=qe(e,t,n,r,i),c;c=o<t.bounds.clientY?0:o>t.bounds.clientY+t.bounds.clientHeight?t.rows.length+1:s[0];let l;return l=a<t.bounds.clientX?0:a>t.bounds.clientX+t.bounds.clientWidth?t.columns.length+1:s[1],{rowIndex:c,columnIndex:l}}function Xe(e,t,n,r){if(e<=0)return-r-n;let i=0;for(let r=0;r<e-1&&r<t.length;r++)i+=t[r]+n;return i}var Ze=500;function L(e){return e.key==`.`&&e.ctrlKey||e.key==`ContextMenu`}function R(e){let t=a(e)?.target??null;return t??i(),t}function Qe(e,t,n){let r=R(e);return r instanceof HTMLElement?n.handleDragStart(e,t,{content:r,source:r}):n.handleDragStart(e,t)}function $e(e,t){if(e.composedPath().some(e=>e instanceof m))return;let n=w(e,t.items());n!=null&&n!=t&&f(t,n)}function et(e,t){if(!L(e))return!1;let n=w(e,t.items());return n==null||n==t?!1:(e.preventDefault(),f(t,n)?.focusFirst(),!0)}function tt(e,t){if(e.pointerType!=`touch`)return;let n=w(e,t.items());if(n==null||n==t)return;let r=new AbortController,a=setTimeout(()=>{r.abort(),f(t,n),document.addEventListener(`pointerdown`,e=>{e.composedPath().some(e=>e==n||e==ae(t))||i()},{once:!0,capture:!0})},Ze),o=()=>{clearTimeout(a),r.abort()};for(let e of[`pointerup`,`pointermove`,`pointercancel`])t.addEventListener(e,o,{signal:r.signal})}function z(e,t){if(e.buttons!=0)return;let n=t.items(),r=w(e,n);r!=null&&r!=t?(be(t,r,e),e.stopPropagation()):t.actionsFor(t).length>0&&(n.length==0||ae(t)?.target==t)?(be(t,t,e),e.stopPropagation()):p(t)}function nt(e=e=>e.after(_e(e)),t){return{id:`copy`,get label(){return c.copy},icon:`copy`,run:e,...t==null?{}:{keys:t}}}function B(e=e=>e.remove(),t){return{id:`delete`,get label(){return c.delete},icon:`delete`,run:e,hidesPanel:!0,...t==null?{}:{keys:t}}}var rt={id:`add`,get label(){return c.add},icon:`add`,keys:[`Mod+Enter`],inContent:!0,run:(e,t)=>t.addItemFromTemplate(e==t?null:e)},it=[nt(),B(void 0,[`Delete`,`Backspace`])],at=[...it,rt],ot=[rt];function st(e,t,n){return e==t?n?ot:[]:n?at:it}function V(e,{start:t=!0,end:n=!0}={}){(e instanceof HTMLElement||e instanceof SVGElement||e instanceof MathMLElement)&&(t&&(e.style.gridColumnStart=``,e.style.gridRowStart=``),n&&(e.style.gridColumnEnd=``,e.style.gridRowEnd=``))}function ct(e,t,n,r,i){let a=0,o=0;for(let i=e;i<t.length&&a<r;i++)a+=t[i],i!=e&&(a+=n),o++;return a<r&&(o+=U(r-a,i,n)),o}function H(e){return e.style.gridRowStart!=``||e.style.gridColumnStart!=``}function lt(e){let t=e.map(e=>{let t=e.style.width==``,n=e.style.height==``;return t&&(e.style.width=`max-content`),n&&(e.style.height=`max-content`),{element:e,width:t,height:n}}),n=e.map(e=>e.getBoundingClientRect());for(let{element:e,width:n,height:r}of t)n&&(e.style.width=``),r&&(e.style.height=``);return n}function U(e,t,n){let r=Math.floor(e/(t+n))+1;return(r-1)*(t+n)+t>e&&r--,Math.max(1,r)}var ut=nt((e,t)=>t.handleCopyButton(e)),dt={id:`pin`,get label(){return c.pin},icon:`pin`,isPressed:e=>H(e),run:(e,t)=>t.handlePinButton(e)},ft=[ut,B()],pt=[ut,B(),dt],mt=[nt((e,t)=>t.copyCell(e),[`Mod+D`]),B((e,t)=>t.deleteCell(e),[`Delete`,`Backspace`])],W={gridCellPadding:`--padding`,gridCellGap:`--grid-gap`,gridCellColumnWidth:`--grid-column-width`,gridCellRowHeight:`--grid-row-height`},ht={column:{tracks:`columns`,gap:`columnGap`,size:`width`,start:`gridColumnStart`,end:`gridColumnEnd`},row:{tracks:`rows`,gap:`rowGap`,size:`height`,start:`gridRowStart`,end:`gridRowEnd`}};function gt(e,t,n,r,i,a){let{tracks:o,gap:s}=ht[e];if(t!=null&&t!=0)return{start:t,span:ct(t-1,n[o],n[s],r,i)};let c=U(r,i,n[s]);if(t==null)return{start:void 0,span:c};let l=1+a[e];return a[e]=Math.max(a[e],c),{start:l,span:c}}function _t(e,t,n,r){let i=0,a=0;for(;a<e.length;a++)if(e[a]!=0){if(i+=e[a],n+i>=r)break;i+=t}return a}var G=class extends C{constructor(...e){super(...e),this.locked=!1,this.slotSizeObserver=new ResizeObserver(()=>{this.recalculateGrid(),this.refreshOverlayElements()}),this.dropZone=null,this.resizeFrame=null,this.slotChangeTimeout=null}lockedChanged(){this.setState(A.locked,this.locked)}onDisconnect(){this.resizeFrame!=null&&cancelAnimationFrame(this.resizeFrame),this.resizeFrame=null}onConnect(){this.listen(this,`mouseover`,e=>this.handleMouseOver(e)),this.listen(this,`mouseleave`,e=>this.handleMouseLeave(e)),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,j.EVENTS.resizing,()=>{this.resizeFrame??=requestAnimationFrame(()=>{this.resizeFrame=null,this.recalculateGrid(),this.refreshOverlayElements()})}),this.observe(this.slotSizeObserver,this),this.dropZone??=this.createDropZone(this.cellHost),this.use(this.dropZone),this.refreshPinnedState()}handleMouseOver(e){z(e,this)}refreshOverlayElements(){t(this)}items(){return se(this.slotElement).assignedItems}actionsFor(e){return e==this?[]:this.holdsSingleElement()?ft:pt}lockState(e){return e==this?null:this.holdsSingleElement()?this.locked:N(e)}holdsSingleElement(){return this.items().length==1}toggleLock(e){this.holdsSingleElement()?this.cellHost.toggleCellLock(this):He(e,!N(e))}handlePinButton(e){H(e)?this.unlockElement(e):this.lockElement(e),this.refreshPinnedState(),this.refreshOverlayElements()}refreshPinnedState(){let e=this.items().some(e=>H(e));this.setState(A.hasPinned,e)}handleCopyButton(e){if(this.holdsSingleElement()){this.cellHost.copyCell(this);return}let t=_e(e);V(t,{end:!1}),e.after(t)}fixateSingleElementSpan(){let e=this.items();if(e.length!=1)return;let{minRowHeight:t,minColumnWidth:n,rowGap:r,columnGap:i}=this.getGridParameters(),a=e[0],o=a.getBoundingClientRect(),s=U(o.width,n,i),c=U(o.height,t,r);a.style.gridColumnEnd=`span ${s}`,a.style.gridRowEnd=`span ${c}`,a.style.gridColumnStart=`1`,a.style.gridRowStart=`1`,this.slotElement.classList.remove(`one-element`)}handleMouseLeave(e){p(this)}lockElement(e){let t=e.getBoundingClientRect(),{columns:n,rows:r,columnGap:i,rowGap:a,bounds:o}=F(this.slotElement);e.style.gridColumnStart=`${_t(n,i,o.clientX,t.left)+1}`,e.style.gridRowStart=`${_t(r,a,o.clientY,t.top)+1}`}unlockElement(e){let t=this.items().filter(t=>t.style.gridRowStart==``&&t.style.gridColumnStart==``&&t!=e),n=e.getBoundingClientRect(),r=n.left+n.width,i=n.top+n.height,a=t.map((e,t)=>({element:e,bbox:e.getBoundingClientRect()})).filter(e=>e.bbox.left>=r&&e.bbox.top>=n.top||e.bbox.top>n.top),o=a.map(e=>s(e.bbox)).reduce((e,t,n,r)=>e<0||t<r[e]?n:e,-1);function s(e){return Math.abs(e.left+e.width-r)+Math.abs(e.top-i)}o<0&&(o=0);let c=a[o]?.element;c?c.before(e):this.cellHost.adopt(e),V(e,{end:!1})}recalculateGrid(){let{minColumnWidth:e,minRowHeight:t,rowGap:n,columnGap:r}=this.getGridParameters(),i=this.items();if(i.length>1){let a=i.filter(e=>!H(e)),o=lt(a);a.forEach((i,a)=>{let s=`span ${U(o[a].width,e,r)}`,c=`span ${U(o[a].height,t,n)}`;i.style.gridColumnEnd!=s&&(i.style.gridColumnEnd=s),i.style.gridRowEnd!=c&&(i.style.gridRowEnd=c)})}else i.length==1&&V(i[0])}slotChanged(e){this.slotChangeTimeout??=setTimeout(()=>{this.slotChangeTimeout=null;let e=this.items();if(e.length<2){this.slotElement.classList.add(`one-element`);for(let t of e)V(t)}else this.slotElement.classList.remove(`one-element`);this.refreshPinnedState(),this.refreshOverlayElements()},0)}handleDragStart(e){let t=R(e)??e.composedPath()[0];if(t instanceof HTMLElement){let n=t,r=this.items().includes(t);if(r||t==this){if(this.locked&&this.holdsSingleElement()){e.preventDefault();return}this.internals.states.add(A.dragging)}r&&(this.cellHost.dragSource.handleDragStart(e,this,{content:n,source:this.slotElement,onLeave:e=>e.forEach(e=>V(e))}),e.stopPropagation())}}get slotName(){return this.querySelector(`slot`)?.name}handleDragEnd(e){this.internals.states.delete(A.dragging)}createDropZone(e){let t=e.cellPlaceholder;return new y(this,this.internals,{handler:e.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>{this.internals.states.add(A.dragover),t.showInCell(e)},update:e=>t.paint(e),hide:()=>{this.internals.states.delete(A.dragover),t.hideInCell()},isVisible:()=>t.isVisible()})}async handleDrop(e){if(this.dropZone==null)return;let t={column:0,row:0},n=new Set;await this.cellHost.dropTarget.handleDrop(e,this.dropZone,{before:()=>{let t=this.items(),{minRowHeight:n,minColumnWidth:r}=this.getGridParameters();this.fixateSingleElementSpan();let{rowIndex:i,columnIndex:a,gridState:o}=this.calculatePlaceholderCell(e.clientX,e.clientY);return{slotElements:t,minRowHeight:n,minColumnWidth:r,rowIndex:i,columnIndex:a,gridState:o}},resolveDrop:he((e,{gridState:r,columnIndex:i,rowIndex:a,minColumnWidth:o,minRowHeight:s})=>{let c={gridState:r,minColumnWidth:o,minRowHeight:s,columnIndex:i,rowIndex:a};for(let i of e){n.add(i);let e=this.appendDropToGrid(i,c,t),a=e.columnStart==null?void 0:e.columnStart+e.columnSpan;c={...c,columnIndex:a!=null&&a<=r.columns.length?a:void 0,rowIndex:e.rowStart}}return!0}),after:({slotElements:e})=>{e=e.filter(e=>!n.has(e));for(let n of[`row`,`column`]){let r=ht[n].start;if(t[n]>0)for(let i of e.filter(e=>e.style[r]))i.style[r]=`${parseInt(i.style[r])+t[n]}`}}})}appendDropToGrid(e,t,n){let{gridState:r}=t,i=e.getBoundingClientRect();e.slot=this.slotName??``;let a=(t,a,o)=>{let{size:s,start:c,end:l}=ht[t],u=gt(t,a,r,i[s],o,n);return e.style[c]=u.start==null?``:`${u.start}`,e.style[l]=i[s]>0?`span ${u.span}`:``,u},o=a(`column`,t.columnIndex,t.minColumnWidth),s=a(`row`,t.rowIndex,t.minRowHeight);return this.cellHost.adopt(e),P(e),{columnStart:o.start,columnSpan:o.span,rowStart:s.start}}getGridParameters(){let e=window.getComputedStyle(this.slotElement),t=parseFloat(e.getPropertyValue(W.gridCellColumnWidth));return{minRowHeight:parseFloat(e.getPropertyValue(W.gridCellRowHeight)),minColumnWidth:t,columnGap:parseFloat(e.columnGap),rowGap:parseFloat(e.rowGap)}}planDrop(e,t,n=F(this.slotElement)){let{rowIndex:r,columnIndex:i}=this.calculatePlaceholderCell(e,t,n),{width:a,height:o}=this.cellHost.cellPlaceholder.size();return{left:n.bounds.clientX+Xe(i,n.columns,n.columnGap,a),top:n.bounds.clientY+Xe(r,n.rows,n.rowGap,o)}}measureFineGrid(){if(!this.slotElement.classList.contains(`one-element`))return null;let[e]=this.items(),t=vt.map(t=>e.style.getPropertyValue(t));this.fixateSingleElementSpan();let n=F(this.slotElement);return vt.forEach((n,r)=>e.style.setProperty(n,t[r])),this.slotElement.classList.add(`one-element`),n}calculatePlaceholderCell(e,t,n=F(this.slotElement)){let{width:r,height:i}=this.cellHost.cellPlaceholder.size();return{gridState:n,...Ye({clientX:e,clientY:t,clientWidth:r,clientHeight:i},n,!1,!1,!1)}}};v([S({attribute:ze,mode:`boolean`}),D(`design:type`,Boolean)],G.prototype,`locked`,void 0);var vt=[`grid-column-start`,`grid-column-end`,`grid-row-start`,`grid-row-end`],yt={name:`mmr-dynamic-grid-cell`,template:x`
    <slot part="content" ${O(`slotElement`)} @slotchange="${(e,t)=>e.slotChanged(t.event)}"></slot>
    `,styles:T`
:host {
    ${W.gridCellPadding}: 10px;
    ${W.gridCellGap}: 10px;
    ${W.gridCellColumnWidth}: 10px;
    ${W.gridCellRowHeight}: 10px;
}

slot:hover {
    background: color-mix(in srgb, ${h.shade} 50%, transparent)
}

slot {
    grid-auto-flow: dense;
    grid-template-columns: repeat(auto-fit,  minmax(var(${W.gridCellColumnWidth}),auto));
    grid-template-rows: repeat(auto-fit,  minmax(var(${W.gridCellRowHeight}),auto));
    display: grid;
    padding: var(${W.gridCellPadding});
    grid-gap: var(${W.gridCellGap});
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
    outline: 1px dashed ${h.accent};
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

`},bt=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?e:typeof e==`string`?e.split(`,`).map(e=>e.trim()).filter(e=>e!=``):[]}},K={gridCellPadding:`--cell-padding`,gridCellGap:`--cell-grid-gap`,gridCellDragoverBackground:`--cell-dragover-background`},xt={width:50,height:50},q=class e extends C{acceptChanged(){this.dropTarget.parser=d.get(s.htmlFlow).accepting(this.accept)}columnsChanged(){this.applyColumns()}applyColumns(){this.grid?.style.setProperty(`--mmr-grid-columns`,`${Math.max(1,Math.floor(this.columns??1))}`)}constructor(){super(),this.dropTarget=new _(d.get(s.htmlFlow),d.converter(s.htmlFlow)),this.accept=null,this.dragSource=new k,this.dropZone=new y(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>this.showPlaceholder(e),update:e=>this.paintPlaceholder(e),hide:()=>this.removePlaceholder(),isVisible:()=>this.placeholderIsVisible()}),this.cellPlaceholder={showInCell:e=>{this.showPlaceholder(e),this.placeholder.classList.add(`dragging`)},hideInCell:()=>this.placeholder.classList.remove(`dragging`),paint:e=>this.paintPlaceholder(e),isVisible:()=>this.placeholderIsVisible(),size:()=>({width:parseFloat(this.placeholder.style.width),height:parseFloat(this.placeholder.style.height)})},this.order=[],this.locked=[],this.direction=`row`,this.reverse=!1,this.justify=`space-between`,this.columns=null,this.hoverPath=null,this.slotIndex=1,this.showPlaceholderTimeout=null,this.dragMetrics=null,this.forgetMetrics=()=>{this.dragMetrics=null},this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null,this.childrenObserver=new MutationObserver(t=>{for(let n of t)if(n.target instanceof e)for(let e of n.addedNodes)n.target.appendNodeInSlot(e)}),this.gridObserver=new MutationObserver(()=>{this.markFirstAndLastCells(),this.refreshTabStops(),this.order=Array.from(this.grid.querySelectorAll(`slot`)).map(e=>e.name)})}markFirstAndLastCells(){let e=Array.from(this.grid.children);e.forEach((t,n)=>{for(let[r,i]of[[`first`,n==0],[`last`,n==e.length-1]])t.part.contains(r)!=i&&(i?t.part.add(r):t.part.remove(r))})}scheduleHover(e){let t=this.hoverPath!=null;if(this.hoverPath=e.composedPath(),t)return;let n=()=>{let e=this.hoverPath;this.hoverPath=null,this.handleMouseMove(e)};typeof requestAnimationFrame==`function`?requestAnimationFrame(n):n()}handleMouseMove(e){let t=w(e,this.getCells());if(!(t instanceof G)){p(this);return}if(t.holdsSingleElement()){p(this);return}let n=r();(n==null||n instanceof G&&n.cellHost==this)&&f(this,t)}items(){return this.getCells()}actionsFor(e){return e instanceof G?mt:[]}lockState(e){return e instanceof G?e.locked:null}toggleLock(e){e instanceof G&&this.toggleCellLock(e)}copyCell(e){let t=Ce(e.items());this.insertItem(t,e)}deleteCell(e){for(let t of e.items())t.remove()}handleMouseLeave(e){p(this)}adopt(e){this.append(e)}toggleCellLock(e){e.locked=!e.locked,this.locked=this.getCells().filter(e=>e.locked).map(e=>e.slotName).filter(e=>e!=null),t(this)}lockedChanged(e,t){this.applyLockedCells()}applyLockedCells(){if(this.grid)for(let e of this.getCells())this.applyLockedState(e)}applyLockedState(e){let t=e.slotName;e.locked=t!=null&&this.locked.includes(t),e.setAttribute(`draggable`,e.locked||this.fill?`false`:`true`)}onModeChange(){this.applyLockedCells()}orderChanged(e,t){(e==null||t==null||e?.length!=t?.length||e.some((e,n)=>e!=t[n]))&&this.sortSlotsByOrder()}appendNodeInSlot(e){if(e instanceof Element){if(e.localName==`template`)return;if(e.slot==``&&(e.slot=this.generateSlotName()),this.findSlot(e.slot)==null){let{cell:t}=this.createSlot(e.slot);this.grid.insertBefore(t,this.cellAfterInOrder(e.slot))}}}cellAfterInOrder(e){if(!this.order.includes(e))return null;let t=this.order.slice(this.order.indexOf(e)+1);return this.getCells().find(e=>t.includes(e.slotName))??null}findSlot(e){return Array.from(this.grid.querySelectorAll(`slot`)).find(t=>t.name==e)}createSlot(e){let t=document.createElement(`slot`);t.addEventListener(`slotchange`,this.slotChanged),t.name=e;let n=Me(this,`dynamic-grid-cell`);return n.appendChild(t),this.applyLockedState(n),n.cellHost=this,n.part.add(`cell`),n.tabIndex=-1,n.setAttribute(`role`,`group`),n.setAttribute(`exportparts`,Fe.join(`, `)),{cell:n,slot:t}}slotChanged(e){this.assignedElements().length==0&&this.parentElement instanceof G&&this.parentElement.remove()}generateSlotName(){let e=Array.from(this.grid.querySelectorAll(`slot`)),t=new Set(e.map(e=>e.name)),n;do n=`slot${this.slotIndex++}`;while(t.has(n));return n}placeholderIsVisible(){return this.internals.states.has(A.dragover)||this.placeholder.classList.contains(`dragging`)}showPlaceholder(e){this.showPlaceholderTimeout??=setTimeout(()=>{this.showPlaceholderTimeout=null,this.internals.states.add(A.dragover),this.paintPlaceholder(e)},20),this.setPlaceholderSizeToContent(e,this.placeholder)}metricsOf(e){this.dragMetrics??=new Map;let t=this.dragMetrics.get(e);return t??(t={rect:e.getBoundingClientRect(),fineGrid:e.measureFineGrid()},this.dragMetrics.set(e,t)),t}paintPlaceholder(e){let{clientX:t,clientY:n,currentTarget:r}=e;if(this.lastClientX==t&&this.lastClientY==n&&this.lastTarget==r)return;this.lastClientX=t,this.lastClientY=n,this.lastTarget=r;let{previousElement:i,nextElement:a,hoveredElement:o,flowDirectionX:s}=this.planGap(t,n);o&&r==o?this.showGridCellPlaceholder(o,t,n):o==null?ie(this.placeholder,this,{previousElement:i,nextElement:a,flowDirectionX:s},e.session?.source):this.removePlaceholder()}planGap(e,t){return n(this.grid,this.getCells(),e,t,e=>this.metricsOf(e).rect)}getCells(){return Array.from(this.grid.childNodes)}cellFor(e){let t=e;if(e instanceof Element){let n=e;for(;n!=null&&n.parentElement!=this;)n=n.parentElement;t=n?.slot??``}return t==``?null:this.getCells().find(e=>e.slotName==t)??null}showGridCellPlaceholder(e,t,n){let{rect:r,fineGrid:i}=this.metricsOf(e),a=e.planDrop(t,n,i??void 0);this.placeholder.style.left=`${a.left-r.left+e.offsetLeft}px`,this.placeholder.style.top=`${a.top-r.top+e.offsetTop}px`}removePlaceholder(){this.dragMetrics=null,this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null,this.showPlaceholderTimeout!=null&&clearTimeout(this.showPlaceholderTimeout),this.showPlaceholderTimeout=null,this.internals.states.delete(A.dragover)}async handleDrop(e){let{previousElement:t,nextElement:n,reversedOrder:r}=this.planGap(e.clientX,e.clientY);await this.dropTarget.handleDrop(e,this.dropZone,{resolveDrop:he(e=>this.insertItem(e,r?n:t))})}cellOf(e){for(let t of e.composedPath()){if(t instanceof G&&t.cellHost==this)return t;if(t instanceof Element&&t.parentElement==this)return this.cellFor(t)}return null}handleKeydown(e){let t=this.cellOf(e);if(t==null)return;let n=this.getCells(),r=n.indexOf(t),i=e.composedPath()[0]==t,a=e.key==`ArrowRight`||e.key==`ArrowDown`?1:e.key==`ArrowLeft`||e.key==`ArrowUp`?-1:0;if(L(e)){i&&!t.holdsSingleElement()&&(e.preventDefault(),f(this,t)?.focusFirst());return}if(a!=0&&e.altKey&&e.shiftKey){let t=e.composedPath().find(e=>e instanceof HTMLElement&&e.parentElement==this),i=n[r+a];if(t!=null&&i!=null){e.preventDefault();let n=i.slotName;M(this,`move`,()=>{t.slot=n,V(t)}),E(c.movedIntoCell(r+a+1))}return}if(i){if(a!=0&&e.altKey)e.preventDefault(),this.moveCell(t,a);else if(a!=0&&!e.ctrlKey&&!e.metaKey)e.preventDefault(),this.focusCell(n[(r+a+n.length)%n.length]);else if(e.key==`Enter`){let n=t.items().map(e=>e.matches(`input, textarea, select, button, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable]`)?e:e.querySelector(te)).find(e=>e instanceof HTMLElement);n!=null&&(e.preventDefault(),n.focus())}else{let i=mt.find(t=>(t.keys??[]).some(t=>Se(e,t)));if(i==null)return;e.preventDefault();let a=n[r+1]??n[r-1];M(this,i.id,()=>i.run(t,this));let o=i.id==`delete`;E(o?c.cellDeleted:c.cellCopied),o&&a!=null&&this.focusCell(a)}}}moveItemAlong(e,t){return e instanceof G&&this.moveCell(e,t)}moveCell(e,t){let n=this.getCells(),r=n[n.indexOf(e)+t];return r==null||e.locked||r.locked?!1:(M(this,`move`,()=>t>0?r.after(e):r.before(e)),E(c.cellMovedTo(n.indexOf(e)+t+1,n.length)),this.focusCell(e),!0)}focusCell(e){for(let t of this.getCells())t.tabIndex=t==e?0:-1;e.focus()}refreshTabStops(){let e=this.getCells();e.some(e=>e.tabIndex==0)||e.forEach((e,t)=>e.tabIndex=t==0?0:-1),e.forEach((t,n)=>t.setAttribute(`aria-label`,c.cellOf(n+1,e.length)))}insertItem(e,t){let n=this.generateSlotName(),{cell:r}=this.createSlot(n);t?t.after(r):this.grid.prepend(r);for(let t of e)t.slot=n,this.append(t);return!0}handleDragStart(e){let t=R(e)??e.composedPath()[0];if(t instanceof G&&!t.locked){let n=t.querySelector(`slot`);n&&this.dragSource.handleDragStart(e,this,{content:n,source:t,onLeave:(e,t)=>{t!=this&&e.forEach(e=>V(e))}})}}onConnect(){this.applyColumns(),this.listen(this,`mousemove`,e=>this.scheduleHover(e)),this.listen(this,`mouseleave`,e=>this.handleMouseLeave(e)),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this,`focusin`,e=>{let t=this.cellOf(e);t!=null&&e.composedPath()[0]==t&&!t.holdsSingleElement()&&f(this,t)}),this.listen(document,`scroll`,this.forgetMetrics,{capture:!0}),this.listen(window,`resize`,this.forgetMetrics),this.use(this.dropZone),this.sortSlotsByOrder(),this.observe(this.childrenObserver,this,{childList:!0,subtree:!1}),this.observe(this.gridObserver,this.grid,{subtree:!1,childList:!0});for(let e of this.childNodes)this.appendNodeInSlot(e);this.markFirstAndLastCells(),this.refreshTabStops()}sortSlotsByOrder(){if(this.order&&this.order.length>0&&this.grid){let e;for(let t of this.order){let n=this.findSlot(t);n??=this.createSlot(t).slot,n.parentElement&&(e?.parentElement?e.parentElement.nextElementSibling!=n.parentElement&&e.parentElement.after(n.parentElement):n.parentElement!=this.grid.firstElementChild&&this.grid.insertBefore(n.parentElement,this.grid.firstElementChild),e=n)}for(let e of this.grid.querySelectorAll(`slot`))e.assignedElements().length==0&&e.parentElement instanceof G&&e.parentElement.remove()}}setPlaceholderSizeToContent(e,t){let{width:n,height:r}=e.session?.content.sizeHint()??ce(e.types)??xt;t.style.width=`${Math.max(10,n)}px`,t.style.height=`${Math.max(10,r)}px`}};v([S,D(`design:type`,Object)],q.prototype,`accept`,void 0),v([S({converter:bt}),D(`design:type`,Array)],q.prototype,`order`,void 0),v([S({converter:bt}),D(`design:type`,Array)],q.prototype,`locked`,void 0),v([S,D(`design:type`,String)],q.prototype,`direction`,void 0),v([S({mode:`boolean`}),D(`design:type`,Boolean)],q.prototype,`reverse`,void 0),v([S,D(`design:type`,String)],q.prototype,`justify`,void 0),v([S({converter:g}),D(`design:type`,Object)],q.prototype,`columns`,void 0);var St={name:`mmr-dynamic-grid`,template:x`
<div id="grid" ${O(`grid`)} part="grid"></div>
<div id="placeholder" ${O(`placeholder`)} part="placeholder"></div>
    `,styles:[T`
:host {
    display: block;
}
`,T`
:host {
    ${K.gridCellPadding}: 10px;
    ${K.gridCellGap}: 10px;
    ${K.gridCellDragoverBackground}: ${h.shade};
}

/*The cells, the only children of the grid, by no name of theirs, which a prefix changes*/
#grid > * {
    ${W.gridCellPadding}: var(${K.gridCellPadding});
    ${W.gridCellGap}: var(${K.gridCellGap});
    ${W.gridCellColumnWidth}: var(--cell-track-width, 10px);
    ${W.gridCellRowHeight}: var(--cell-track-height, 10px);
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
`,T`
:host {
    position: relative;
}

#placeholder {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
    background: ${h.dropFill};
}

:host(:state(dragover)) #placeholder,
#placeholder.dragging {
    visibility: visible;
}

#grid > :focus-visible {
    outline: ${h.focusRing};
    outline-offset: -2px;
}

@media print {
    #placeholder {
        display: none !important;
    }
}`]};function Ct(e){let t=(e??``).split(`,`).map(e=>e.trim()).filter(e=>e!=``);return{mimeTypes:t.filter(e=>e.includes(`/`)),likeTemplate:t.includes(`template`),selectors:t.filter(e=>!e.includes(`/`)&&e!=`template`)}}function wt(e,t){let n=t?.content.firstElementChild;return n!=null&&e.localName==n.localName&&Array.from(n.classList).every(t=>e.classList.contains(t))}function Tt(e,t){let n=t.items();return e.composedPath().find(e=>e instanceof Element&&n.includes(e))??null}function J(e){let t=e.find(e=>e.getAttribute(`tabindex`)==`0`);e.forEach((e,n)=>{let r=e==t||t==null&&n==0?`0`:`-1`;e.getAttribute(`tabindex`)!=r&&e.setAttribute(`tabindex`,r)})}function Et(e,t){for(let n of t)n.setAttribute(`tabindex`,n==e?`0`:`-1`);e instanceof HTMLElement&&e.focus()}function Dt(e,t,n){let r=e.items();return M(e,`move`,()=>e.moveItem(t,n))?(E(c.movedTo(r.indexOf(t)+n+1,r.length)),Et(t,e.items()),!0):!1}function Ot(e){return{id:`move`,inContent:!0,keys:e<0?[`Alt+ArrowUp`,`Alt+ArrowLeft`]:[`Alt+ArrowDown`,`Alt+ArrowRight`],run:(t,n)=>{Dt(n,t,e)}}}function kt(e){return{id:`focus`,keys:e<0?[`ArrowUp`,`ArrowLeft`]:[`ArrowDown`,`ArrowRight`],run:(t,n)=>{let r=n.items();Et(r[(r.indexOf(t)+e+r.length)%r.length],r)}}}var At=[Ot(-1),Ot(1),kt(-1),kt(1)];function jt(e,t){let n=Tt(e,t);if(n==null)return!1;let r=e.composedPath()[0]==n&&!ee(n),i=t.actionsFor(n),a=[...At,...i].find(t=>(r||t.inContent)&&(t.repeat||!e.repeat)&&(t.keys??[]).some(t=>Se(e,t))&&fe(t,n));return a!=null&&(e.preventDefault(),i.includes(a)?Mt(t,a,n):a.run(n,t),!0)}function Mt(e,t,n){let r=e.items(),i=r.indexOf(n);M(e,t.id,()=>t.run(n,e));let a=e.items(),o=a.find(e=>!r.includes(e))??(n.isConnected?void 0:a[i]??a[i-1]);o!=null&&Et(o,a),a.length!=r.length&&E(a.length>r.length?c.added:c.removed)}var Nt=class extends C{constructor(...e){super(...e),this.dragSource=new k,this.zone=null}get dropZone(){return this.zone??=new y(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),update:e=>this.updateDropPlaceholder(e)})}onConnect(){this.listen(this,`mouseover`,e=>this.handleMouseOver(e)),this.listen(this,`mouseleave`,()=>this.handleMouseLeave()),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,()=>this.handleDragEnd()),this.listen(this,`keydown`,e=>et(e,this)||jt(e,this)),this.listen(this,`focusin`,e=>$e(e,this)),this.listen(this,`pointerdown`,e=>tt(e,this)),this.use(this.dropZone)}handleDragStart(e){return Qe(e,this,this.dragSource)}handleMouseOver(e){z(e,this)}handleMouseLeave(){p(this)}handleDragEnd(){this.dropZone.hideDropPlaceholder(),this.internals.states.delete(A.dragging)}takesDrop(e,t){return!0}async handleDrop(e){let t=this.dropGap(e);if(t==null)return;let{previousElement:n,nextElement:r}=t;await this.dropTarget.handleDrop(e,this.dropZone,{validate:e=>this.takesDrop(e,t),resolveDrop:he(e=>l(e,n,r,(e,t,n)=>this.insertOne(e,t,n)))})}updateDropPlaceholder(e){let t=this.dropGap(e);t!=null&&Le(this.placeholder,this,t,e.session?.content.root)}moveItem(e,t){return Pt(this.items(),e,t)}moveItemAlong(e,t){return Dt(this,e,t)}removeItem(e){e.remove()}lockState(e){return e==this?null:N(e)}toggleLock(e){He(e,!N(e))}};function Pt(e,t,n){let r=e[e.indexOf(t)+n];return r==null||N(t)||N(r)?!1:(n>0?r.after(t):r.before(t),!0)}var Ft=x`
    <slot></slot>
    <div id="placeholder" ${O(`placeholder`)} part="placeholder insertion-marker"></div>
    `,It=T`
#placeholder {
    position: absolute;
    display: none;
    pointer-events: none;
    background: ${h.accent};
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
`,Lt=class extends _{constructor(e,t,n){super(e,t),this.takes=n}acceptsDrag(e,t){if(!super.acceptsDrag(e,t))return!1;let n=Ee.of(e);return n==null||this.takes([].concat(n.peek(t,!1)),t)}},Y=class extends Nt{constructor(...e){super(...e),this.dropTarget=new Lt(d.get(s.htmlFlow),new Ke(d.converter(s.htmlFlow),e=>this.acceptsElement(e)),e=>this.takesItems(e)),this.accept=null,this.maxItems=null,this.itemObserver=new MutationObserver(()=>J(this.getElements()))}acceptChanged(){let{mimeTypes:e}=Ct(this.accept);this.dropTarget.parser=d.get(s.htmlFlow).accepting(e.length==0?null:e.join(`,`))}get full(){return this.maxItems!=null&&this.getElements().length>=this.maxItems}acceptsElement(e){let{likeTemplate:t,selectors:n}=Ct(this.accept);return!t&&n.length==0||t&&wt(e,this.getItemTemplate())||n.some(t=>e.matches(t))}takesItems(e){if(!e.every(e=>this.acceptsElement(e)))return!1;if(this.maxItems==null)return!0;let t=this.getElements(),n=e.filter(e=>!t.includes(e)).length;return t.length+n<=this.maxItems}onConnect(){super.onConnect(),J(this.getElements()),this.observe(this.itemObserver,this,{childList:!0})}items(){return this.getElements()}actionsFor(e){return st(e,this,this.getItemTemplate()!=null).map(e=>e.id==`add`||e.id==`copy`?{...e,isDisabled:()=>this.full,when:()=>!this.full}:e)}getItemTemplate(){return this.querySelector(`:scope > template`)}addItemFromTemplate(e){let n=this.getItemTemplate()?.content.firstElementChild;if(n==null||this.full)return[];let r=n.cloneNode(!0);return r.slot=``,P(r),e!=null&&e.parentElement==this?e.after(r):this.append(r),t(this),[r]}takesDrop(e){return this.takesItems(e)}insertOne(e,t,n){return this.insertElement(e,t,n)}insertElement(e,t,n){return o(this,e,t,n)?(e.slot=``,P(e),!0):!1}dropGap(e){return n(this,this.getElements(),e.clientX,e.clientY)}getElements(){let e=[];for(let t of this.childNodes)t instanceof Element&&!(t instanceof HTMLTemplateElement)&&e.push(t);return e}};v([S,D(`design:type`,Object)],Y.prototype,`accept`,void 0),v([S({attribute:`max-items`,converter:g}),D(`design:type`,Object)],Y.prototype,`maxItems`,void 0);var Rt={name:`mmr-block`,template:Ft,styles:[It,T`
:host {
    display: block;
    position: relative;
    
    /*Set a height so we can still drop things into the :host*/
    min-height: 10px;
    min-width: 10px;
}

::slotted(:focus-visible) {
    outline: ${h.focusRing};
}
`]},zt=class extends Nt{acceptChanged(){this.dropTarget.parser=d.get(s.tableRows).accepting(this.accept)}constructor(){super(),this.dropTarget=new _(d.get(s.tableRows),d.converter(s.tableRows)),this.accept=null,this.observer=new MutationObserver(e=>{let t=this.getRows(),n=!1;for(let r of e){for(let e of r.addedNodes)for(let r of Ut(e))n=!0,t.includes(r)&&Wt(r);n||=Array.from(r.removedNodes).some(e=>Ut(e).length>0)}n&&J(t)})}handleMouseOver(e){this.findTable()==null?p(this):super.handleMouseOver(e)}items(){return this.getRows()}actionsFor(e){return st(e,this,this.getRowTemplate()!=null)}getRowTemplate(e){return(e==null?null:Array.from(e.children).find(e=>e instanceof HTMLTemplateElement)??null)??this.querySelector(`:scope > template`)}addItemFromTemplate(e){let n=this.findTable(),r=e instanceof HTMLTableRowElement&&e.parentElement instanceof HTMLTableSectionElement?e.parentElement:null,i=this.getRowTemplate(r??(n==null?null:Gt(n))),a=Array.from(i?.content.querySelectorAll(`tr`)??[]).map(e=>e.cloneNode(!0));if(a.length==0)return[];if(r!=null&&e!=null)e.after(...a);else{if(n==null)return[];Kt(n).append(...a)}return a.forEach(P),t(this),a}takesDrop(e,t){let n=t.previousElement??t.nextElement;return e.every(e=>e instanceof HTMLTableRowElement&&(n==null||e==n||qt(e,n)))}insertOne(e,t,n){return e instanceof HTMLTableRowElement&&this.insertRow(e,t,n)}insertRow(e,t,n){if(!(e instanceof HTMLTableRowElement))return!1;let r=t??n;if(r==null){let t=this.findTable();if(t==null)return!1;Kt(t).append(e)}else if(r!=e&&!qt(e,r)||!o(this,e,t,n))return!1;return e.slot=``,!0}dropGap(e){if(this.findTable()==null)return null;let t=this.getRows(),r=ne(this,e.clientX,e.clientY)[0]?.closest(`thead, tfoot`);if(r!=null&&this.contains(r)){let e=Array.from(this.getTable().tBodies);if(r.localName==`thead`){let t=e.find(e=>r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)??e[0],n=Vt(t)[0];return{previousElement:n==null?t?.rows[t.rows.length-1]:void 0,nextElement:n,flowDirectionX:!1,reversedOrder:!1}}let t=Array.from(e).reverse().find(e=>r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_PRECEDING)??e.at(-1);return{previousElement:Vt(t).at(-1)??t?.rows[t.rows.length-1],nextElement:void 0,flowDirectionX:!1,reversedOrder:!1}}return n(this.getTable(),t,e.clientX,e.clientY)}getRows(){let e=[],t=this.findTable();if(t==null)return e;for(let n of t.tBodies)for(let t of n.rows)Ht(t)||e.push(t);return e}getTable(){let e=this.findTable();if(e==null)throw Error(`mmr-table: no <table> in the host`);return e}findTable(){return this.querySelector(`table`)}onConnect(){super.onConnect(),this.getRows().forEach(Wt),J(this.getRows()),this.observe(this.observer,this,{subtree:!0,childList:!0})}};v([S,D(`design:type`,Object)],zt.prototype,`accept`,void 0);var Bt={name:`mmr-table`,template:Ft,styles:[It,T`
:host {
    display: block;
    position: relative;
}
`]};function Vt(e){return e==null?[]:Array.from(e.rows).filter(e=>!Ht(e))}function Ht(e){return e.cells.length>0&&Array.from(e.cells).every(e=>e.localName==`th`)}function Ut(e){return e instanceof HTMLTableRowElement?[e]:e instanceof Element?Array.from(e.querySelectorAll(`tr`)):[]}function Wt(e){e.hasAttribute(`draggable`)||P(e)}function Gt(e){return e.tBodies.item(e.tBodies.length-1)}function Kt(e){return Gt(e)??e.createTBody()}function qt(e,t){let n=e=>Array.from(e.cells).reduce((e,t)=>e+t.colSpan,0);return n(e)==n(t)}var Jt=class extends xe{acceptsDrag(e,t){let n=Ee.of(e);return n==null||!t.contains(n.content.root)}acceptsLinkDrop(){return!0}internalDrop(e,t,n){let r=Ee.of(e);if(r==null||!(r.host instanceof X))return;let i=r.host,a=i.src;if(a!=null)return{items:[a],claim:()=>r.claim(),sourceDone:r.sourceDone,take:()=>(n||i.setContent(null,null),[a])}}},Yt=400;function Xt(e){return e!=null&&/^(?:application\/pdf$|video\/|audio\/|image\/)/.test(e)}function Zt(e){return e?.startsWith(`image/`)?`img`:e?.startsWith(`video/`)?`video`:e?.startsWith(`audio/`)?`audio`:`embed`}var X=class extends C{constructor(...e){super(...e),this.dragSource=new k,this.dropTarget=new Jt(d.get(s.embedUrl)),this.accept=null,this.srcAttribute=null,this.typeAttribute=null,this.fit=null,this.focusAt=null,this.zoom=null,this.zooming=new Re(this,Yt),this.embedPolicy=`auto`,this.imageMaxSize=null,this.applying=!1,this.confirmed=null,this.dropZone=new y(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e)})}acceptChanged(){this.dropTarget.parser=d.get(s.embedUrl).accepting(this.accept)}srcAttributeChanged(){this.applyAttributes()}focusAtChanged(){this.applyFraming()}zoomChanged(){this.applyFraming()}applyFraming(){let e=this.firstElementChild;e instanceof HTMLElement&&(e.style.objectPosition=this.focusAt??``,e.style.transformOrigin=this.focusAt??``,e.style.transform=this.zoom==null||this.zoom==1?``:`scale(${this.zoom})`)}handleFramePointerDown(e){if(!e.altKey||e.button!=0||this.src==null)return;e.preventDefault();let t={x:e.clientX,y:e.clientY,focus:this.focusPoint()},{width:n,height:r}=this.getBoundingClientRect(),i=new Ue(this,`embed`);de(`pointer`,e=>{i.touch();let a=tn(t.focus.x-(e.clientX-t.x)/Math.max(1,n)*100),o=tn(t.focus.y-(e.clientY-t.y)/Math.max(1,r)*100);this.focusAt=`${Math.round(a)}% ${Math.round(o)}%`},()=>i.end())}handleWheel(e){if(!e.altKey||this.src==null)return;e.preventDefault(),this.zooming.touch(`embed`);let t=Math.min(8,Math.max(1,(this.zoom??1)*Math.exp(-e.deltaY*.002)));this.zoom=Math.round(t*100)/100==1?null:Math.round(t*100)/100}focusPoint(){let[e,t]=(this.focusAt??`50% 50%`).split(/\s+/).map(e=>parseFloat(e));return{x:Number.isFinite(e)?e:50,y:Number.isFinite(t)?t:50}}imageMaxSizeChanged(){this.dropTarget.imagePolicy=pe(this.imageMaxSize)}inlines(e){return this.embedPolicy==`inline`||this.embedPolicy==`auto`&&e==`copy`}async fetchDataUrl(e){if(!b.allowUrl(e,`fetch`))return null;try{let t=await fetch(e,nn);if(!t.ok)return null;let n=await Qt(t,re.DEFAULT_MAX_DATAURL_BYTES);if(n==null)return null;let r=new File([n],``,{type:t.headers.get(`content-type`)?.split(`;`)[0].trim()??``});return this.isImageType(r.type)&&(r=await Oe(r,this.dropTarget.imagePolicy)),{dataUrl:(await Te(r,`dataurl`)).replace(/^data:[^;,]*/,`data:${r.type}`),type:r.type}}catch{return null}}typeAttributeChanged(){this.applyAttributes()}applyAttributes(){if(this.applying||!this.$fastController.isConnected)return;let e=this.getAttribute(`src`);e==null?this.whileApplying(()=>this.updateView()):this.setContent(e,this.getAttribute(`type`)??this.type)}setContent(t,n){n==null&&t?.startsWith(`data:`)&&(n=an(t)||null),t!=null&&!b.allowUrl(t,this.isImageType(n)?`image`:`embed`)&&(e(this,Error(`mmr-embed: refused to embed ${t.substring(0,40)}`)),t=null),this.whileApplying(()=>{this.type=n,this.src=t,this.updateView()})}changeContent(e,t){let n=[this.src,this.type];this.setContent(e,t),(this.src!=n[0]||this.type!=n[1])&&this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}whileApplying(e){this.applying=!0;try{e()}finally{this.applying=!1}}get src(){if(this.firstElementChild){let e=this.firstElementChild.src;return e==``?null:e}let e=this.getAttribute(`src`);return e==``?null:e}set src(e){if(e!=null&&(Zt(this.type)!=`embed`||this.mayEmbed(e))){this.ensureEmbedableExists(e),this.removeAttribute(`src`);return}this.firstElementChild?.remove(),this.setAttributeToProp(e,`src`),e!=null&&this.learnType(e)}mayEmbed(e){return this.type==`application/pdf`?e.startsWith(`data:`)?an(e)==`application/pdf`:this.confirmed?.src==e&&this.confirmed.type==this.type:!1}learnType(e){b.allowUrl(e,`fetch`)&&fetch(e,{...nn,method:`HEAD`}).then(t=>{let n=t.headers.get(`content-type`),r=n==null?null:le(n)?.mimeType??n;if(this.src==e&&r!=null&&Xt(r)){if(new URL(t.url||e,document.baseURI).origin==location.origin)this.confirmed={src:e,type:r};else if(Zt(r)==`embed`)return;this.setContent(e,r)}}).catch(()=>{})}setAttributeToProp(e,t){e?this.getAttribute(t)!=e&&this.setAttribute(t,e):this.removeAttribute(t)}get type(){if(this.firstElementChild){let e=this.firstElementChild;if(e instanceof HTMLEmbedElement){let t=e.type;return t==``?null:t}}return this.getAttribute(`type`)}set type(e){if(this.type==e)return;let t;this.firstElementChild&&(t=this.firstElementChild),t instanceof HTMLEmbedElement?(e?t.type=e:t.removeAttribute(`type`),this.removeAttribute(`type`)):this.setAttributeToProp(e,`type`)}ensureEmbedableExists(e){let t=this.firstElementChild,n=Zt(this.type),r=t?.localName==n?t:rn(n);return r instanceof HTMLEmbedElement&&this.type&&r.setAttribute(`type`,this.type),r.getAttribute(`src`)!=e&&r.setAttribute(`src`,e),r.parentElement??(this.append(r),t&&t.remove()),r}isImageType(e){return e!=null&&e.startsWith(`image/`)}updateView(){if(this.src==null){for(let e of Array.from(this.childNodes))e.remove();this.internals.states.add(A.empty)}else{let e=this.firstElementChild;if(e==null){this.internals.states.add(A.empty);return}if(this.internals.states.delete(A.empty),e.style.height=``,e.style.width=``,this.applyFraming(),this.fit!=null)return;requestAnimationFrame(()=>{let e=this.firstElementChild;e!=null&&(e instanceof HTMLImageElement||e instanceof HTMLVideoElement)&&(e.width<e.height?e.style.height=`100%`:e.style.width=`100%`)})}}handleDragStart(e){let t=this.dragSource.handleDragStart(e,this),n=this.src;if(t?.ended.then(()=>{this.src!=n&&this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),e.dataTransfer){let t=this.type,n=this.src;t&&n&&(e.dataTransfer.types.includes(t)||e.dataTransfer.setData(t,n))}}handleDragEnd(e){this.dropZone.hideDropPlaceholder(),this.internals.states.delete(A.dragging),e.stopPropagation()}async handleDrop(e){await this.dropTarget.handleDrop(e,this.dropZone,this.dropCallbacks(je(e,e.dataTransfer?.dropEffect??`move`)))}dropCallbacks(e){return{resolveDrop:t=>{let n=t.kind==`internal`?void 0:t.mimeType?.mimeType,r=Array.isArray(t.data)?t.data[0]:t.data;if(t.kind!=`internal`&&(n==u.uriList||n==u.mozUrl)){let e=De(r,n)[0];if(e==null)return!1;r=e.url}return!URL.canParse(r)&&!r.startsWith(`data:`)&&(r=en(r,n)),r.startsWith(`data:`)&&(n=an(r)),/^https?:/.test(r)&&this.inlines(e)&&this.fetchDataUrl(r).then(e=>{e==null?E(c.imageLinked):this.src!=null&&URL.canParse(this.src)&&new URL(this.src).href==new URL(r).href&&M(this,`embed`,()=>this.changeContent(e.dataUrl,e.type||n||null))}),this.changeContent(r,n??null),this.firstElementChild?.setAttribute(`draggable`,`true`),t.kind==`internal`}}}onConnect(){this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this,`pointerdown`,e=>this.handleFramePointerDown(e)),this.listen(this,`wheel`,e=>this.handleWheel(e),{passive:!1}),this.use(this.dropZone),this.applyAttributes()}openPicker(e){e instanceof KeyboardEvent&&e.key!=`Enter`&&e.key!=` `||(e?.preventDefault(),this.picker.accept=this.accept??``,this.picker.value=``,this.picker.click())}async handlePicked(){let e=this.picker.files?.[0];e!=null&&await this.takeFile(e)}async takeFile(e){await this.dropTarget.handleInputs(oe([e]),this.dropZone,this.dropCallbacks(`none`),void 0,`embed`)}handleKeydown(e){(e.key==`Delete`||e.key==`Backspace`)&&this.src!=null&&e.composedPath()[0]==this&&(e.preventDefault(),M(this,`embed`,()=>this.changeContent(null,null)))}};v([S,D(`design:type`,Object)],X.prototype,`accept`,void 0),v([S({attribute:`src`,mode:`fromView`}),D(`design:type`,Object)],X.prototype,`srcAttribute`,void 0),v([S({attribute:`type`,mode:`fromView`}),D(`design:type`,Object)],X.prototype,`typeAttribute`,void 0),v([S,D(`design:type`,Object)],X.prototype,`fit`,void 0),v([S({attribute:`focus`}),D(`design:type`,Object)],X.prototype,`focusAt`,void 0),v([S({converter:g}),D(`design:type`,Object)],X.prototype,`zoom`,void 0),v([S({attribute:`embed-policy`}),D(`design:type`,String)],X.prototype,`embedPolicy`,void 0),v([S({attribute:`image-max-size`,converter:g}),D(`design:type`,Object)],X.prototype,`imageMaxSize`,void 0);async function Qt(e,t){if(Number(e.headers.get(`content-length`))>t)return null;let n=e.body?.getReader(),r=[],i=0;for(let e=await n?.read();e!=null&&!e.done;e=await n.read()){if(i+=e.value.byteLength,i>t)return await n.cancel(),null;r.push(e.value)}return new Blob(r)}var $t={name:`mmr-embed`,template:x`<slot></slot>
<div id="empty" ${O(`emptyPrompt`)} part="empty" role="button" tabindex="0" aria-label="${()=>c.addImage}"
    @click="${(e,t)=>e.openPicker(t.event)}" @keydown="${(e,t)=>e.openPicker(t.event)}">${()=>c.dropOrClickImage}</div>
<input id="picker" ${O(`picker`)} type="file" hidden @change="${e=>e.handlePicked()}">`,styles:T`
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
    outline: ${h.focusRing};
}

@media print {
    #empty {
        display: none;
    }
}

:host(:state(dragover)) {
    background: ${h.dropFill};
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
`};function en(e,t){return t==u.svg?(/<svg\b[^>]*\sxmlns\s*=/i.test(e)||(e=e.replace(`<svg`,`<svg xmlns="${Ve.svg}"`)),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`):`data:${t};charset=utf-8,${encodeURIComponent(e)}`}var tn=e=>Math.min(100,Math.max(0,e)),nn={referrerPolicy:`no-referrer`,credentials:`omit`};function rn(e){let t=document.createElement(e);return t instanceof HTMLMediaElement?(t.controls=!0,t.preload=`metadata`):t.setAttribute(`referrerpolicy`,`no-referrer`),t instanceof HTMLImageElement&&t.setAttribute(`loading`,`lazy`),t}function an(e){let t=e.indexOf(`,`);return e.substring(5,t<0?void 0:t).split(`;`)[0]}var on=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?[...e]:typeof e==`string`?e==``?[]:e.split(`,`).map(e=>parseFloat(e)).map(e=>Number.isFinite(e)?e:0):[]}},sn=1e3,Z=e=>Math.min(sn,Math.max(0,e)),cn={fromView:e=>Array.isArray(e)?e.map(Z):typeof e==`number`?[Z(e)]:e==null||e==``?[10]:String(e).split(`,`).map(e=>parseInt(e.trim())).filter(Number.isFinite).map(Z),toView:e=>Array.isArray(e)?e.join(`,`):`${e}`},Q=class extends C{constructor(...e){super(...e),this.maxes=[10],this.min=null,this.value=[],this.columns=null,this.label=null,this.name=null,this.editStructure=!1,this.nStates=0,this.templateObserver=new MutationObserver(()=>this.updateView()),this.disabled=!1}static{this.formAssociated=!0}get max(){return this.maxes[0]??10}set max(e){this.maxes=[e,...this.maxes.slice(1)]}maxesChanged(){this.updateView()}labelChanged(e){(e!=null||this.label!=null)&&this.reflectLabel(this.label)}columnsChanged(e,t){this.updateColumns()}updateColumns(){this.isConnected&&(this.columns&&this.columns>0?(this.style.setProperty(`--mmr-counter-flow`,`row`),this.style.setProperty(`--mmr-counter-columns`,`repeat(${Z(this.columns)}, 1fr)`)):(this.style.removeProperty(`--mmr-counter-flow`),this.style.removeProperty(`--mmr-counter-columns`)))}onKeyDown(e){if(!(this.disabled||this.handleBoxKey(e))){if(L(e)){if(this.actionsFor(this).length==0)return;e.preventDefault();let t=f(this,this);Ne.next().then(()=>t?.focusFirst());return}(e.key==`-`||e.key==`+`)&&(this.editStructure||e.ctrlKey&&e.altKey)&&(e.preventDefault(),M(this,`counter`,()=>this.changeStructure(e.key,e.ctrlKey&&!e.altKey?!0:e.shiftKey)))}}boxes(){return Array.from(this.shadowRoot?.children??[]).filter(e=>e instanceof HTMLElement&&e.hasAttribute(`data-state`))}handleBoxKey(e){let t=this.boxes(),n=e.composedPath()[0],r=t.findIndex(e=>e==n);if(r<0)return!1;let i=n=>{e.preventDefault();let r=t[Math.max(0,Math.min(t.length-1,n))];t.forEach(e=>e.tabIndex=e==r?0:-1),r.focus()};switch(e.key){case`ArrowRight`:case`ArrowDown`:return i(r+1),!0;case`ArrowLeft`:case`ArrowUp`:return i(r-1),!0;case`Home`:return i(0),!0;case`End`:return i(t.length-1),!0;case`Enter`:case` `:return e.preventDefault(),this.onClick(new MouseEvent(`click`,{ctrlKey:e.shiftKey||e.ctrlKey}),t[r]),!0}return!1}refreshBoxAccess(){let e=this.boxes(),t=e.find(e=>e.tabIndex==0)??e[0];e.forEach((e,n)=>{e.setAttribute(`role`,`button`),e.tabIndex=e==t?0:-1,e.setAttribute(`aria-label`,c.counterBox(n+1,Number(e.getAttribute(`data-state`))+1,this.nStates))})}items(){return[]}actionsFor(e){return e!=this||this.disabled||this.getStateTemplates().length<3?[]:this.getStateTemplates().map((e,t)=>({template:e,state:t})).slice(1).reverse().flatMap(({template:e,state:t})=>{let n=e=>this.constrained(this.stepped(t,e)),r=e=>()=>this.commitValue(n(e)),i=e=>()=>n(e)[t-1]==(this.value[t-1]??0);return[{id:`decrement`,get label(){return c.counterDecrement(t+1)},icon:`subtract`,run:r(-1),isDisabled:i(-1)},{id:`increment`,get label(){return c.counterIncrement(t+1)},icon:`add`,run:r(1),isDisabled:i(1),drawing:()=>e.content.cloneNode(!0)}]})}lockState(e){return null}toggleLock(e){}stepped(e,t){let n=Math.max(0,Math.min(this.max,(this.value[e-1]??0)+t));return Array.from({length:Math.max(this.value.length,e)},(t,r)=>{let i=this.value[r]??0;return r==e-1?n:r<e-1?Math.max(i,n):Math.min(i,n)})}commitValue(e){this.value=e,this.setAttribute(`value`,on.toView(e)),this.internals.setFormValue?.(e.join(`,`)),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}constrained(e){let t=[...e];this.min!=null&&t.length>0&&(t[0]=Math.max(this.min,t[0]));for(let e=1;e<t.length;e++){let n=this.maxes[e];n!=null&&(t[e]=Math.min(n,t[e]))}return t}formDisabledCallback(e){this.disabled=e,this.internals.ariaDisabled=e?`true`:null,this.setState(A.disabled,e)}formStateRestoreCallback(e){typeof e==`string`&&(this.setAttribute(`value`,e),this.internals.setFormValue?.(this.value.join(`,`)))}formResetCallback(){this.authoredValue==null?this.removeAttribute(`value`):this.setAttribute(`value`,this.authoredValue),this.internals.setFormValue?.(this.value.join(`,`))}changeStructure(e,t){if(e==`-`){if(t){let e=this.columns??1;if(e--,e>=1){let e=F(this);this.max=Math.max(this.max-e.rows.length,1)}this.columns=Math.max(1,e)}else{let e=Math.max(1,this.max-1);this.columns!=null&&e<this.columns&&(this.columns=e>1?e:null),this.max=e}}else if(t){let e=F(this);if(this.columns==null||e.rows.length==1){let e=this.max;this.max==1?(this.columns=2,this.max=4):(this.columns=e,this.max*=2)}else this.max+=e.rows.length,this.columns++}else this.max++}valueChanged(e,t){this.updateView(),this.$fastController.isConnected&&this.internals.setFormValue?.(this.value.join(`,`))}updateView(){if(this.isConnected&&this.shadowRoot){let e=this.getStateTemplates();if(this.nStates=e.length,this.nStates<1){this.boxes().forEach(e=>e.remove());return}let t=this.nStates-1;this.value&&(t=Math.min(t,this.value.length));let n=this.boxes();for(let r=0;r<this.max;r++){let i=n[r],a=0,o=r+1;if(this.value){for(let e=t;e>0;e--)if(this.value[e-1]>=o){a=e;break}t=a}let s=!0;if(i&&(s=i.getAttribute(`data-state`)!=a.toString()),s){let t=e[a].content.cloneNode(!0).firstElementChild;if(t||(t=document.createElement(`span`),t.textContent=c.emptyState),!(t instanceof HTMLElement)){let e=document.createElement(`div`);e.append(t),t=e}t.setAttribute(`data-state`,a.toString()),t.setAttribute(`part`,`value-${r}`),t.addEventListener(`click`,e=>{this.disabled||this.onClick(e)}),i?(this.shadowRoot.insertBefore(t,i),i.remove()):this.shadowRoot.append(t),i=t}let l=o.toString();i.setAttribute(`data-value`,l),i.setAttribute(`title`,l)}for(let e=this.max;e<n.length;e++)n[e].remove();this.refreshBoxAccess()}}getStateTemplates(){return Array.from(this.querySelectorAll(`template`))}onConnect(){this.authoredValue===void 0&&(this.authoredValue=this.getAttribute(`value`)),this.listen(this,`keydown`,e=>this.onKeyDown(e),{capture:!0}),this.listen(this,`mouseover`,e=>z(e,this)),this.listen(this,`mouseleave`,()=>p(this)),this.hasAttribute(`role`)||this.setAttribute(`role`,`group`),this.label!=null&&this.setAttribute(`aria-label`,this.label),this.updateColumns(),this.updateView(),this.internals.setFormValue?.(this.value.join(`,`)),this.observe(this.templateObserver,this,{childList:!0,subtree:!1})}onClick(e,t=e.currentTarget){let n=t,r=n.getAttribute(`data-state`),i=parseInt(r),a;e.preventDefault();let o=[...this.value];if(this.nStates<3){let e=parseInt(n.getAttribute(`data-value`));a=(i+1)%this.nStates,o[0]=a==0?e-1:e}else{let t=parseInt(n.getAttribute(`data-value`));if(a=e.ctrlKey?i-1:i+1,a>=this.nStates){let e=o[i-1];a=o.findLastIndex((t,n)=>t>e)+1}else a%=this.nStates,a<0&&(a+=this.nStates);if(a>=i)for(let e=i;e<a;e++)o[e]=t;else for(let e=a;e<i;e++)o[e]=t-1}this.commitValue(this.constrained(o))}};v([S({attribute:`max`,converter:cn}),D(`design:type`,Array)],Q.prototype,`maxes`,void 0),v([S({converter:g}),D(`design:type`,Object)],Q.prototype,`min`,void 0),v([S({converter:on}),D(`design:type`,Array)],Q.prototype,`value`,void 0),v([S({converter:g}),D(`design:type`,Object)],Q.prototype,`columns`,void 0),v([S,D(`design:type`,Object)],Q.prototype,`label`,void 0),v([S,D(`design:type`,Object)],Q.prototype,`name`,void 0),v([S({attribute:`edit-structure`,mode:`boolean`}),D(`design:type`,Boolean)],Q.prototype,`editStructure`,void 0),v([Be(`counter`),D(`design:type`,Function),D(`design:paramtypes`,[typeof MouseEvent>`u`?Object:MouseEvent,typeof Element>`u`?Object:Element]),D(`design:returntype`,void 0)],Q.prototype,`onClick`,null);var ln={name:`mmr-state-counter`,styles:T`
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
`},un=500,dn=e=>`separator`in e,fn=e=>e instanceof HTMLElement&&[`menuitem`,`menuitemcheckbox`].includes(e.getAttribute(`role`)??``),pn=class extends C{constructor(...e){super(...e),this.resolve=null,this.returnFocusTo=null,this.typed=``,this.typedAt=0,this.closeOnOutsidePress=null}get isOpen(){return this.resolve!=null}onConnect(){this.popover=`manual`,this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this.list,`scroll`,()=>this.list.querySelectorAll(`[aria-expanded="true"]`).forEach(e=>this.placeSubmenu(e))),this.listen(this,`toggle`,e=>{e.newState==`closed`&&this.finish(null)})}show(e){this.finish(null),this.returnFocusTo=e.anchor??this.getRootNode().activeElement??document.activeElement,this.list.replaceChildren(...this.render(e.items)),this.style.left=`${e.x}px`,this.style.top=`${e.y}px`;let t=new Promise(e=>this.resolve=e);return this.open(),this.keepInViewport(e.x,e.y),this.focusItem(this.enabledItems(this.list)[0]),t}close(){this.finish(null)}open(){typeof this.showPopover==`function`?this.showPopover():this.setAttribute(`data-open`,``),this.closeOnOutsidePress=new AbortController,document.addEventListener(`pointerdown`,e=>{e.composedPath().includes(this)||this.finish(null)},{signal:this.closeOnOutsidePress.signal,capture:!0})}finish(e){let t=this.resolve;if(t==null)return;this.resolve=null,this.closeOnOutsidePress?.abort(),this.closeOnOutsidePress=null,typeof this.hidePopover==`function`&&this.matches?.(`:popover-open`)&&this.hidePopover(),this.removeAttribute(`data-open`);let n=this.returnFocusTo;this.returnFocusTo=null,(n instanceof HTMLElement||n instanceof SVGElement)&&n.focus(),t(e)}keepInViewport(e,t){let n=this.getBoundingClientRect();if(n.width==0&&n.height==0)return;let r=e+n.width>window.innerWidth?Math.max(0,e-n.width):e,i=t+n.height>window.innerHeight?Math.max(0,t-n.height):t;this.style.left=`${r}px`,this.style.top=`${i}px`}render(e){return e.map(e=>{if(dn(e)){let e=document.createElement(`div`);return e.setAttribute(`role`,`separator`),e.setAttribute(`part`,`separator`),e}let t=document.createElement(`div`);if(t.setAttribute(`role`,e.checked==null?`menuitem`:`menuitemcheckbox`),t.setAttribute(`part`,`item`),t.tabIndex=-1,t.dataset.id=e.id,e.disabled&&t.setAttribute(`aria-disabled`,`true`),e.checked!=null){t.setAttribute(`aria-checked`,`${e.checked}`);let n=document.createElement(`span`);n.setAttribute(`part`,`check`),n.setAttribute(`aria-hidden`,`true`),n.textContent=e.checked?`✓`:``,t.append(n)}let n=document.createElement(`span`);if(n.setAttribute(`part`,`label`),n.textContent=e.label,t.append(n),e.keyshortcuts!=null&&t.setAttribute(`aria-keyshortcuts`,e.keyshortcuts),e.shortcut!=null){let n=document.createElement(`span`);n.setAttribute(`part`,`shortcut`),n.textContent=e.shortcut,t.append(n)}if(e.children!=null){t.setAttribute(`aria-haspopup`,`menu`),t.setAttribute(`aria-expanded`,`false`);let n=document.createElement(`div`);n.setAttribute(`role`,`menu`),n.setAttribute(`part`,`submenu`),n.append(...this.render(e.children)),t.append(n),t.addEventListener(`pointerenter`,()=>this.openSubmenu(t))}else t.addEventListener(`pointerenter`,()=>this.closeSiblingSubmenus(t));return t.addEventListener(`click`,e=>{e.stopPropagation(),this.activate(t)}),t})}enabledItems(e){return Array.from(e.children).filter(e=>fn(e)&&e.getAttribute(`aria-disabled`)!=`true`)}focusItem(e){e?.focus()}focusedItem(){let e=this.shadowRoot?.activeElement;return e!=null&&fn(e)?e:null}currentMenu(){return this.focusedItem()?.parentElement??this.list}submenuOf(e){return Array.from(e.children).find(e=>e instanceof HTMLElement&&e.getAttribute(`role`)==`menu`)}openSubmenu(e,t=!1){this.closeSiblingSubmenus(e);let n=this.submenuOf(e);n!=null&&(e.setAttribute(`aria-expanded`,`true`),this.placeSubmenu(e),t&&this.focusItem(this.enabledItems(n)[0]))}placeSubmenu(e){let t=this.submenuOf(e),n=e.getBoundingClientRect();t.style.left=t.style.top=`0px`;let{width:r,height:i}=t.getBoundingClientRect(),a=n.right+r>window.innerWidth&&n.left-r>=0?n.left-r:n.right;t.style.left=`${a}px`,t.style.top=`${Math.max(0,Math.min(n.top-5,window.innerHeight-i))}px`}closeSubmenu(e){e.getAttribute(`aria-expanded`)==`true`&&e.setAttribute(`aria-expanded`,`false`)}closeSiblingSubmenus(e){for(let t of Array.from(e.parentElement?.children??[]))t!=e&&t instanceof HTMLElement&&this.closeSubmenu(t)}activate(e){if(e.getAttribute(`aria-disabled`)!=`true`){if(e.hasAttribute(`aria-haspopup`)){this.openSubmenu(e,!0);return}this.finish(e.dataset.id??null)}}handleKeydown(e){let t=this.focusedItem(),n=this.currentMenu(),r=this.enabledItems(n),i=t==null?-1:r.indexOf(t),a=t=>{e.preventDefault(),this.focusItem(r[(t+r.length)%r.length])};switch(e.key){case`ArrowDown`:return a(i+1);case`ArrowUp`:return a(i<=0?r.length-1:i-1);case`Home`:return a(0);case`End`:return a(r.length-1);case`Enter`:case` `:e.preventDefault(),t!=null&&this.activate(t);return;case`ArrowRight`:e.preventDefault(),t?.hasAttribute(`aria-haspopup`)&&this.openSubmenu(t,!0);return;case`ArrowLeft`:{e.preventDefault();let t=n.parentElement;n!=this.list&&t instanceof HTMLElement&&(this.closeSubmenu(t),this.focusItem(t));return}case`Escape`:case`Tab`:e.preventDefault(),this.finish(null);return}e.key.length==1&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&this.typeAhead(e.key,r,i)}typeAhead(e,t,n){let r=Date.now();this.typed=r-this.typedAt<un?this.typed+e:e,this.typedAt=r;let i=this.typed.toLowerCase(),a=[...t.slice(n+1),...t.slice(0,n+1)].find(e=>(e.querySelector(`[part="label"]`)?.textContent??``).toLowerCase().startsWith(i));this.focusItem(a)}},mn={name:`mmr-context-menu`,template:x`<div id="menu" role="menu" part="menu" ${O(`list`)}></div>`,styles:T`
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
    --mmr-menu-accent: ${h.accent};
    --mmr-menu-accent-text: ${h.accentText};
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
    `},hn=[[m,Pe],[j,Ie],[ge,ue],[G,yt],[q,St],[Y,Rt],[zt,Bt],[X,$t],[Q,ln],[pn,mn]],gn={"mmr-dynamic-grid":[`mmr-dynamic-grid-cell`,`mmr-draggable-control-panel`],"mmr-dynamic-grid-cell":[`mmr-draggable-control-panel`],"mmr-block":[`mmr-draggable-control-panel`],"mmr-table":[`mmr-draggable-control-panel`]};function _n(e={}){let t=e.prefix??`mmr`,n=e.only==null?null:yn(e.only.map(e=>e.startsWith(`${t}-`)?`mmr`+e.slice(t.length):e));return b.judgesOwnUrls.add($(`mmr-embed`,t)),vn({elements:hn.filter(([,e])=>n==null||n.has(e.name)),attributes:We},e)}function vn(e,t={}){let n=t.registry??customElements,r=t.prefix??`mmr`,i=n!==customElements;b.sanitizerConfig=Ae(b.sanitizerConfig,Object.fromEntries(Object.entries(e.attributes).map(([e,t])=>[$(e,r),t])));let a=e.elements.filter(([,e])=>n.get($(e.name,r))==null).map(([t,a])=>ve.define(t,{...a,name:$(a.name,r),registry:n,...r!=`mmr`&&e.templates?.[a.name]!=null?{template:e.templates[a.name](r)}:{},...i?{shadowOptions:{mode:`open`,customElementRegistry:n}}:{}}).then(e=>me(e,{prefix:r,registry:n})));return Promise.all(a).then(()=>void 0)}function $(e,t){return t+e.slice(3)}function yn(e){let t=new Set,n=e=>{t.has(e)||(t.add(e),gn[e]?.forEach(n))};return e.forEach(n),t}_n();var bn=[`mmr-resize-handle`,`mmr-rotation-handle`,`mmr-context-menu`];function xn(e={}){return _n({...e,only:bn}).then(()=>vn({elements:[[ke,we]],attributes:Ge,templates:{"mmr-svg-canvas":ye}},e))}xn();export{Y as Block,pn as ContextMenu,m as ControlPanel,m as DraggableControlPanel,q as DynamicGrid,X as Embed,j as ResizeHandle,ge as RotationHandle,Q as StateCounter,ke as SvgCanvas,zt as Table};