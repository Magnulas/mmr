import{$ as e,A as t,At as n,B as r,C as i,D as a,Dt as o,E as s,Et as c,F as l,G as u,H as d,I as f,J as p,K as m,L as ee,M as te,N as ne,O as re,Ot as ie,P as ae,Q as h,R as oe,S as se,T as ce,Tt as g,U as le,V as _,W as ue,X as v,Y as y,Z as b,_ as de,_t as x,a as fe,at as pe,b as S,bt as me,c as he,ct as ge,d as _e,dt as C,et as ve,f as ye,ft as w,g as be,gt as xe,h as Se,ht as Ce,j as we,jt as Te,k as Ee,kt as T,l as De,lt as Oe,m as ke,n as Ae,nt as je,o as Me,ot as Ne,p as Pe,pt as E,q as D,rt as Fe,s as Ie,st as Le,t as Re,tt as ze,u as Be,ut as Ve,v as He,vt as Ue,w as We,wt as O,x as Ge,xt as Ke,y as qe,z as Je}from"./svg-canvas-BQjr9sbU.js";import{a as k,o as Ye,t as Xe}from"./fetch-YGurtWdL.js";import{o as Ze,r as Qe}from"./attributes--xp3QWxR.js";import{A as $e,D as et,E as tt,N as A,O as nt,P as rt,S as it,T as j,a as at,j as ot,l as st,m as ct,r as lt,s as ut,t as dt,w as M}from"./manifest-BLQKTLWj.js";import{a as N,r as ft,t as pt}from"./command-D9wUNyf3.js";var mt=class{inner;accept;constructor(e,t){this.inner=e,this.accept=t}canConvert(e,t){return this.accept(e)&&this.inner.canConvert(e,t)}canConvertSequence(e,t){return e.every(e=>this.accept(e))&&this.inner.canConvertSequence(e,t)}convert(e,t){return this.inner.convert(e,t)}convertSequence(e,t){return this.inner.convertSequence(e,t)}};function ht(e,t={}){let n=t.registry??customElements,r=t.prefix??`mmr`,i=n!==customElements;k.sanitizerConfig=Ye(k.sanitizerConfig,Object.fromEntries(Object.entries(e.attributes).map(([e,t])=>[_t(e,r),t])));let a=e.elements.map(([e,t])=>[e,t,_t(t.name,r)]).filter(([,,e])=>n.get(e)==null),o=a.map(([t,a,o])=>ie.define(t,{...a,name:o,registry:n,...r!=`mmr`&&e.templates?.[a.name]!=null?{template:e.templates[a.name](r)}:{},...i?{shadowOptions:{mode:`open`,customElementRegistry:n}}:{}}).then(e=>Le(e,{prefix:r,registry:n})));return Promise.all(o).then(()=>a.map(([,,e])=>e))}function gt(e,t={}){if(e.only==null)return null;let n=e.prefix??`mmr`,r=new Set,i=e=>{r.has(e)||(r.add(e),t[e]?.forEach(i))};return e.only.map(e=>vt(e,n)).forEach(i),r}function P(e,t,n={}){return ht({...e,elements:e.elements.filter(([,e])=>t==null||t.has(e.name))},n)}function _t(e,t=`mmr`){return t+e.slice(3)}function vt(e,t){return e.startsWith(`${t}-`)?`mmr`+e.slice(t.length):e}function F(e){let t=window.getComputedStyle(e);var n=e.getBoundingClientRect();let r=e=>e.split(` `).map(parseFloat),[i,a,o,s]=[t.paddingLeft,t.paddingTop,t.paddingRight,t.paddingBottom].map(yt);return{columns:r(t.gridTemplateColumns),rows:r(t.gridTemplateRows),columnGap:yt(t.columnGap),rowGap:yt(t.rowGap),bounds:{clientX:n.x+i,clientY:n.y+a,clientWidth:n.width-i-o,clientHeight:n.height-a-s}}}function yt(e){let t=parseFloat(e);return Number.isFinite(t)?t:0}var bt=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?[...e]:typeof e==`string`?e==``?[]:e.split(`,`).map(e=>parseFloat(e)).map(e=>Number.isFinite(e)?e:0):[]}},xt=new class{toView(e){return e.join(`,`)}fromView(e){return Array.isArray(e)?e:typeof e==`string`?e.split(`,`).map(e=>e.trim()).filter(e=>e!=``):[]}},St=class extends y{constructor(...e){super(...e),this.menus=[],this.#e=null,this.drawn=``}#e;get contextMenu(){return this.#e}menusChanged(){this.render()}onConnect(){this.setAttribute(`role`,`menubar`),this.#e??(this.#e=Ne(this,`context-menu`),this.#e.setAttribute(`exportparts`,_e.map(e=>e==`menu`?`menu: popup`:e).join(`, `)),this.shadowRoot.append(this.#e)),this.listen(this.bar,`keydown`,e=>this.handleKeydown(e)),this.render()}get buttons(){return Array.from(this.bar?.children??[])}render(){let e=this.menus.map(e=>`${e.id}:${e.label}`).join(`
`);if(this.bar==null||e==this.drawn)return;this.drawn=e;let t=this.buttons.find(e=>e.tabIndex==0)?.dataset.menu??this.menus[0]?.id,n=this.buttons.some(e=>e==this.shadowRoot.activeElement),r=this.buttons.find(e=>e.getAttribute(`aria-expanded`)==`true`),i=this.menus.map(e=>{let n=document.createElement(`button`);return n.type=`button`,n.setAttribute(`role`,`menuitem`),n.setAttribute(`part`,`menu`),n.setAttribute(`aria-haspopup`,`menu`),n.setAttribute(`aria-expanded`,`${e.id==r?.dataset.menu}`),n.dataset.menu=e.id,n.textContent=e.label,n.tabIndex=e.id==t?0:-1,n.addEventListener(`click`,()=>this.toggle(n)),n.addEventListener(`pointerenter`,()=>{this.#e?.isOpen&&n.getAttribute(`aria-expanded`)!=`true`&&this.open(n)}),n});!i.some(e=>e.tabIndex==0)&&i[0]!=null&&(i[0].tabIndex=0),this.bar.replaceChildren(...i);let a=i.find(e=>e.getAttribute(`aria-expanded`)==`true`);r!=null&&a!=null&&this.#e?.replaceAnchor(r,a),n&&i.find(e=>e.tabIndex==0)?.focus()}moveTo(e){this.buttons.forEach(t=>t.tabIndex=t==e?0:-1),e.focus()}toggle(e){e.getAttribute(`aria-expanded`)==`true`?this.#e?.close():this.open(e)}async open(e){let t=this.menus.find(t=>t.id==e.dataset.menu);if(t==null||this.#e==null)return;this.moveTo(e);let n,r=t.items();e.setAttribute(`aria-expanded`,`true`);let i=()=>this.buttons.find(e=>e.dataset.menu==t.id)??e,a;try{a=await this.#e.show({items:r,anchor:e,inside:e,onEdge:e=>n=e})}finally{i().setAttribute(`aria-expanded`,`false`)}if(a!=null)this.$emit(`mmr-menu-choose`,{menu:t.id,id:a});else if(n!=null){let e=this.buttons,t=Je(e,e.indexOf(i())+n);t!=null&&this.open(t)}}handleKeydown(e){let t=this.buttons,n=t.indexOf(e.target);if(n<0)return;let r=oe(e.key,n,t.length,{...ee,ends:!0});if(r!=null)this.moveTo(Je(t,r));else if(e.key==`ArrowDown`)this.open(t[n]);else return;e.preventDefault()}};v([Te,b(`design:type`,Array)],St.prototype,`menus`,void 0);var Ct={name:`mmr-menubar`,template:g`<div part="bar" ${c(`bar`)}></div>`,styles:o`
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
    background: color-mix(in srgb, ${_.accent} 20%, transparent);
}

[part="menu"]:focus-visible {
    outline: 2px solid ${_.accent};
    outline-offset: -2px;
}
`},I=`mmr-context-menu`;function wt(e,t={}){return e==null||e.has(`mmr-context-menu`)?P({elements:[[ye,Pe]],attributes:st},null,t):Promise.resolve([])}var Tt=[[ke,Se],[ye,Pe],[St,Ct]],Et={"mmr-menubar":[`mmr-context-menu`]};function Dt(e={}){return P({elements:Tt,attributes:st},gt(e,Et),e)}Dt();var Ot=[[he,De],[Me,Ie]];function kt(e={}){return P({elements:Ot,attributes:ut},gt(e),e)}kt();var L=new WeakMap,R=null;function z(e){return R?.host==e?R.menu:null}function At(e){return N(e,[`ContextMenu`,`Shift+F10`,`Ctrl+.`])}async function jt(t,n,i,a=n){if(!t.isConnected||!n.isConnected||n!=t&&!t.items().includes(n)||e()&&!t.commandsInFill)return;let o=te(t,n);if(o.length==0||t.shadowRoot==null)return;R?.menu.close();let s=Ne(t,`context-menu`);s.setAttribute(`exportparts`,_e.join(`, `)),t.shadowRoot.append(s),s.list.setAttribute(`aria-label`,r.controls),R={host:t,item:n,menu:s};let c=e=>te(t,n).find(t=>t.id==e.id&&t.label==e.label),l=e=>{let r=c(e);r!=null&&ce(t,r,n)};try{let e=await s.show({...i==null?{anchor:a}:{anchor:a,...i},items:o.map((e,r)=>({...ft(e,n),row:e.menuRow,rowLabel:e.menuRowLabel,text:e.menuText,drawing:e.drawing,id:`${r}`,get disabled(){let r=c(e);return r==null||!Ge(t,r,n)},...e.menuRow==null?{}:{onActivate:()=>l(e)}}))});if(e==null)return;let r=o[Number(e)];r!=null&&l(r)}finally{R?.menu==s&&(R=null),s.remove()}}var B=class{constructor(e,t=!0){this.host=e,this.manageFocus=t,this.connection=null,this.managed=new Map,this.previous=[],this.focused=null,this.observer=new MutationObserver(()=>this.refresh()),this.cancelPress=null,this.cancelClick=null}connect(){this.disconnect();let t=(this.connection=new AbortController).signal,n=this.host;n.addEventListener(`contextmenu`,e=>{let t=this.target(e);e.defaultPrevented||t==null||(e.preventDefault(),e.stopPropagation(),this.cancelPress?.(),jt(n,t,{x:e.clientX,y:e.clientY},this.anchor(e,t)))},{signal:t}),n.addEventListener(`keydown`,e=>{if(e.defaultPrevented||!At(e))return;let t=this.target(e);t!=null&&(e.preventDefault(),e.stopPropagation(),e.repeat||jt(n,t,void 0,this.anchor(e,t)))},{signal:t}),n.addEventListener(`pointerdown`,e=>this.longPress(e),{signal:t}),n.addEventListener(`focusin`,t=>{let r=n.items().filter(e=>!S(e)),i=f(t.composedPath(),r);if(i!=null&&this.manageFocus&&!e()){this.focused=i;for(let e of r)this.write(e,`tabindex`,e==i?`0`:`-1`)}},{signal:t}),n.addEventListener(`focusout`,e=>{this.focused!=null&&e.relatedTarget instanceof Node&&!this.focused.contains(e.relatedTarget)&&z(n)==null&&(this.focused=null)},{signal:t}),this.observer.observe(n,{childList:!0}),ve(()=>{e()&&!n.commandsInFill&&z(n)?.close(),this.refresh()},t),this.refresh()}disconnect(){this.cancelPress?.(),this.cancelClick?.abort(),this.connection?.abort(),this.connection=null,this.observer.disconnect(),z(this.host)?.close();for(let e of this.managed.keys())this.restore(e);this.previous=[],this.focused=null}refresh(t){if(!this.connection)return;let n=this.host,i=this.manageFocus?(t??n.items()).filter(e=>!S(e)):[],a=L.get(n)==null||L.get(n)==this,o=i.length>0?i:this.manageFocus&&a?[n]:[];for(let e of this.managed.keys())o.includes(e)||this.restore(e);for(let t of o)this.remember(t,`tabindex`),t==n&&this.write(t,`tabindex`,e()?`-1`:`0`),S(t)||((!t.hasAttribute(`aria-keyshortcuts`)||this.managed.get(t)?.get(`aria-keyshortcuts`)===null)&&this.write(t,`aria-keyshortcuts`,[pt({keys:[`ContextMenu`,`Shift+F10`,`Ctrl+.`]}),...te(n,t).map(pt)].filter(Boolean).join(` `)),(!t.hasAttribute(`aria-description`)||this.managed.get(t)?.get(`aria-description`)===null)&&this.write(t,`aria-description`,r.itemHelp));if(e()?i.forEach(e=>this.write(e,`tabindex`,`-1`)):We(i),R?.host==n&&!n.items().includes(R.item)&&R.item!=n&&R.menu.close(),this.focused!=null&&!i.includes(this.focused)){let t=this.previous.indexOf(this.focused),r=n.ownerDocument.activeElement;if(r==n.ownerDocument.body||r==n){let r=i[t]??i[t-1]??(e()?null:n);r instanceof HTMLElement&&r.focus()}this.focused=null}this.previous=i}remember(e,t){let n=L.get(e);n!=null&&n!=this&&n.restore(e),L.set(e,this);let r=this.managed.get(e);r??this.managed.set(e,r=new Map),r.has(t)||r.set(t,e.getAttribute(t))}write(e,t,n){this.remember(e,t),et(e,[t]),e.getAttribute(t)!=n&&e.setAttribute(t,n)}restore(e){for(let[t,n]of this.managed.get(e)??[])n==null?e.removeAttribute(t):e.setAttribute(t,n);this.managed.delete(e),L.get(e)==this&&L.delete(e)}target(t){let n=this.host;if(!i(t,n)||e()&&!n.commandsInFill)return null;let r=t.composedPath();if(r.some(e=>e instanceof ye))return null;let a=f(r,n.items())??n,o=r.slice(0,r.indexOf(a)),s=t instanceof KeyboardEvent&&N(t,`Ctrl+.`);return!n.commandsInFill&&!s&&[...o,a].some(e=>e instanceof Element&&(S(e)||e.localName.endsWith(`-svg-canvas`)))?null:te(n,a).length>0?a:null}anchor(e,t){return this.host.commandsInFill?e.composedPath().find(e=>e instanceof Element&&e.hasAttribute(`data-state`))??t:t}longPress(e){if(e.pointerType!=`touch`||e.defaultPrevented)return;let t=this.target(e);if(t==null)return;this.cancelPress?.();let n=this.anchor(e,t),r=new AbortController,i=setTimeout(()=>{r.abort(),this.cancelPress=null,jt(this.host,t,{x:e.clientX,y:e.clientY},n),this.cancelClick?.abort();let i=this.cancelClick=new AbortController,a=AbortSignal.any([i.signal,this.connection.signal]);document.addEventListener(`click`,e=>{e.composedPath().includes(t)&&!e.composedPath().includes(z(this.host))&&(e.preventDefault(),e.stopImmediatePropagation()),i.abort()},{capture:!0,signal:a}),document.addEventListener(`pointerdown`,()=>i.abort(),{once:!0,signal:a})},500),a=t=>{t.pointerId==e.pointerId&&(t.type!=`pointermove`||Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)>10)&&this.cancelPress?.()};this.cancelPress=()=>{clearTimeout(i),r.abort(),this.cancelPress=null},ct(document,[`pointerup`,`pointermove`,`pointercancel`],a,{signal:r.signal})}};function Mt(e,t,n,r,i,a){let o=0,s=r.length,c=0,l=0,u=n/2;for(let a=0;a<r.length;a++){if(l<e)o=a,c=l;else if((i?e:c)+t<l){s=a;break}l+=r[a]+(a==0||a==r.length-1?u:n)}let d=i?e:c;if(!a){let n=d+t-l;if(n>=1){let e=r[r.length-1];s+=e>0?Math.ceil(n/e):1}else e>l&&(o+=1,s+=1)}return[o+1,s+1]}function Nt(e,t){let{bounds:n}=t,[r]=Mt(e.clientY-n.clientY,e.clientHeight,t.rowGap,t.rows),[i]=Mt(e.clientX-n.clientX,e.clientWidth,t.columnGap,t.columns);return{rowIndex:Pt(e.clientY,n.clientY,n.clientHeight,t.rows.length,r),columnIndex:Pt(e.clientX,n.clientX,n.clientWidth,t.columns.length,i)}}function Pt(e,t,n,r,i){return e<t?0:e>t+n?r+1:i}function Ft(e,t,n,r){if(e<=0)return-r-n;let i=0;for(let r=0;r<e-1&&r<t.length;r++)i+=t[r]+n;return i}var It=[`block`,`flow-root`,`inline-block`,`list-item`,`table`,`inline-table`,`table-row-group`,`grid`,`inline-grid`],Lt=e=>e.getBoundingClientRect();function Rt(e,t,n,r,i=Lt){let a,o;if(typeof e.computedStyleMap==`function`){let t=e.computedStyleMap();a=t.get(`display`)?.toString(),o=t.get(`flex-direction`)?.toString()}else{let t=window.getComputedStyle(e);a=t.display,o=t.flexDirection}let s=!0,c=!1,l=a!=null&&It.includes(a);l?s=!1:(a==`flex`||a==`inline-flex`)&&((o==`row-reverse`||o==`column-reverse`)&&(c=!0),s=o?.startsWith(`row`)??!1);let u=e=>c?t[t.length-1-e]:t[e],d=Bt(t,n,r,s,l,c,i),f=typeof d==`number`?u(d):void 0,p;if(typeof d==`number`){let e=i(f),{along:t}=V(e.left,e.top,e.width,e.height,s),a=V(n,r,0,0,s).along.start;p=zt(a,t)?d-1:d}else p=d[0];let[m,ee]=c?[u(p+1),u(p)]:[u(p),u(p+1)];return{previousElement:m,nextElement:ee,...f?{hoveredElement:f}:{},flowDirectionX:s,reversedOrder:c}}function V(e,t,n,r,i){let a={start:e,end:e+n},o={start:t,end:t+r};return i?{along:a,across:o}:{along:o,across:a}}function zt(e,t){return e<=(t.start+t.end)/2}function Bt(e,t,n,r,i,a=!1,o=Lt){let s=0,c=e.length-1,l=c,u=V(t,n,0,0,r),d=s,f=c,p=t=>{let n=o(e[a?l-t:t]);return V(n.left,n.top,n.width,n.height,r)},m=(e,t)=>e.start<=t&&t<=e.end;for(;s<=c;){let e=s+Math.floor((c-s)/2),{along:t,across:n}=p(e);if(i&&m(t,u.along.start)){let n=e=>m(p(e).along,u.along.start);for(let t=e;t>=0&&n(t);t--)if(m(p(t).across,u.across.start))return t;for(let t=e+1;t<=l&&n(t);t++)if(m(p(t).across,u.across.start))return t;return zt(u.along.start,t)?[e-1,e]:[e,e+1]}if(m(n,u.across.start)&&m(t,u.along.start))return e;!i&&n.end<u.across.start?s=e+1:!i&&u.across.start<n.start?c=e-1:t.end<u.along.start?s=e+1:u.along.start<t.start&&(c=e-1),s!=c&&(d=s,f=c)}return d<f?[d,f]:[f,d]}function Vt(e,t){if(e instanceof HTMLElement&&e.offsetParent==t)return e;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();return{offsetLeft:n.left-r.left-t.clientLeft+t.scrollLeft,offsetTop:n.top-r.top-t.clientTop+t.scrollTop,offsetWidth:n.width,offsetHeight:n.height}}function Ht(e,t,n,r,i){if(i&&(i==t||i==n)){let t=Vt(i,e);return{left:t.offsetLeft,top:t.offsetTop,width:t.offsetWidth,height:t.offsetHeight}}let a=e=>V(e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight,r),o=t&&a(Vt(t,e)),s=n&&a(Vt(n,e)),{along:c,across:l}=V(0,0,e.offsetWidth,e.offsetHeight,r);o&&s?s.along.start<=o.along.start?(c={start:0,end:s.along.start},l=s.across):(c={start:o.along.end,end:s.along.start},l={start:Math.min(o.across.start,s.across.start),end:Math.max(o.across.end,s.across.end)}):o?(c={start:o.along.end,end:c.end},l=o.across):s&&(c={start:0,end:s.along.start},l=s.across);let[u,d]=r?[c,l]:[l,c];return{left:u.start,top:d.start,width:Math.max(5,u.end-u.start),height:Math.max(5,d.end-d.start)}}function Ut(e){return e.reversedOrder?[e.nextElement,e.previousElement]:[e.previousElement,e.nextElement]}function Wt(e,t,n,r){Fe(e,Ht(t,...Ut(n),n.flowDirectionX,r))}var H=3;function Gt(e,t,n,r){let{left:i,top:a,width:o,height:s}=Ht(t,...Ut(n),n.flowDirectionX,r);n.flowDirectionX?(i=i+o/2-H/2,o=H):(a=a+s/2-H/2,s=H),Fe(e,{left:i,top:a,width:o,height:s})}function Kt(e,t,n,r){let i=!1,a=t;for(let t of e)i=r(t,a,n)||i,a=t;return i}function qt(e,t,n,r){return t==n||t==r?!1:(n==null?r==null?e.append(t):r.before(t):n.after(t),!0)}var Jt=class extends s{constructor(e,t,n){super(e,t),this.takes=n}acceptsDrag(e,t){return super.acceptsDrag(e,t)?e==null||this.takesPeeked(e,t,!1):!1}canHandleDrop(e,t){if(!super.canHandleDrop(e,t))return!1;let n=m.of(e.dataTransfer);return n==null||re(e)!=`copy`||this.takesPeeked(n,t.element,!0)}takesPeeked(e,t,n){return this.takes([].concat(e.peek(t,!1)),n)}},Yt=class extends y{constructor(...e){super(...e),this.dragSource=new we,this.zone=null,this.maxItems=null,this.itemInteractions=new B(this)}get dropZone(){return this.zone??=new u(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),update:e=>this.updateDropPlaceholder(e)})}get full(){return this.maxItems!=null&&this.items().length>=this.maxItems}hasRoomFor(e,t=!1){if(this.maxItems==null)return!0;let n=this.items(),r=t?e.length:e.filter(e=>!n.includes(e)).length;return n.length+r<=this.maxItems}takesItems(e,t=!1){return this.hasRoomFor(e,t)}onConnect(){this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,()=>this.handleDragEnd()),this.use(this.itemInteractions),this.listen(this,`keydown`,e=>He(e,this)),this.use(this.dropZone);let e=this.items();e.forEach(Xt),this.itemInteractions.refresh(e)}handleDragStart(e){return this.dragSource.handleDragStart(e,this)}handleDragEnd(){this.dropZone.hideDropPlaceholder()}takesDrop(e,t,n){return this.takesItems(e,n)}async handleDrop(e){let t=this.dropGap(e);if(t==null)return;let n=re(e)==`copy`;await this.dropZone.drop(e,this.dropInto(t,n))}async pasteItems(n,r){let i=this.items(),a={previousElement:r==this?i.at(-1):r,nextElement:i[i.indexOf(r)+1],flowDirectionX:!1},o=[];return await this.dropZone.inputs(n,{validate:t=>this.isConnected&&!e()&&(r==this||this.items().includes(r))&&this.takesDrop(t,a,!1),resolveDrop:t(e=>{let t=D(e,this.getRootNode()),n=Kt(t,a.previousElement,a.nextElement,(e,t,n)=>this.insertOne(e,t,n));return n&&o.push(...t),n})}),o}dropInto(e,n){let{previousElement:r,nextElement:i,container:a}=e;return{validate:t=>this.takesDrop(t,e,n),resolveDrop:t(e=>Kt(e,r,i,(e,t,n)=>this.insertOne(e,t,n,a)))}}pickUpItem(e){return e instanceof HTMLElement&&!M(e)?this.dragSource.hold(this,e):void 0}putDownAfter(e){let t=this.items(),n={previousElement:e,nextElement:t[t.indexOf(e)+1],flowDirectionX:!1};return this.dropTarget.handleHeld(this.dropZone,this.dropInto(n,!1))}updateDropPlaceholder(e){let t=this.dropGap(e);t!=null&&Gt(this.placeholder,this,t,e.session?.content.root)}moveItem(e,t){return Zt(this.items(),e,t)}moveItemAlong(e,t){return se(this,e,t)}removeItem(e){e.remove()}lockState(e){return e==this?null:M(e)}toggleLock(e){nt(e)}};v([T({attribute:`max-items`,converter:n}),b(`design:type`,Object)],Yt.prototype,`maxItems`,void 0);function Xt(e){e.hasAttribute(`draggable`)||j(e)}function Zt(e,t,n){let r=e[e.indexOf(t)+n];return r==null||M(t)||M(r)?!1:(n>0?r.after(t):r.before(t),!0)}var Qt=g`
    <slot></slot>
    <div id="placeholder" ${c(`placeholder`)} part="placeholder insertion-marker"></div>
    `,$t=o`
#placeholder {
    position: absolute;
    display: none;
    pointer-events: none;
    background: ${_.accent};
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
`,en=[`grid-column-start`,`grid-column-end`,`grid-row-start`,`grid-row-end`];function U(e,{start:t=!0,end:n=!0}={}){(e instanceof HTMLElement||e instanceof SVGElement||e instanceof MathMLElement)&&(t&&(e.style.gridColumnStart=``,e.style.gridRowStart=``),n&&(e.style.gridColumnEnd=``,e.style.gridRowEnd=``))}function tn(e,t,n,r,i){let a=0,o=0;for(let i=e;i<t.length&&a<r;i++)a+=t[i],i!=e&&(a+=n),o++;return o==0?an(r,i,n):(a<r&&(o+=Math.ceil((r-a-.5)/(i+n))),o)}function W(e){return e.style.gridRowStart!=``||e.style.gridColumnStart!=``}function nn(e){let t=e.map(e=>{let t=e.style.width==``,n=e.style.height==``;return t&&(e.style.width=`max-content`),n&&(e.style.height=`max-content`),{element:e,width:t,height:n}}),n=e.map(e=>e.getBoundingClientRect());for(let{element:e,width:n,height:r}of t)n&&(e.style.width=``),r&&(e.style.height=``);return n}function rn(e,{minColumnWidth:t,minRowHeight:n,columnGap:r,rowGap:i}){return{columnEnd:`span ${an(e.width,t,r)}`,rowEnd:`span ${an(e.height,n,i)}`}}function an(e,t,n){let r=Math.ceil((e+n-.5)/(t+n));return Math.max(1,r)}var G=le({pin:`Pin to position in cell`,cellMovedTo:(e,t)=>`Cell moved to position ${e} of ${t}`,movedIntoCell:e=>`Moved into cell ${e}`,cellDeleted:`Cell deleted`,cellCopied:`Cell copied`,cellOf:(e,t)=>`Cell ${e} of ${t}`}),on=ne((e,t)=>t.handleCopyButton(e)),sn={id:`pin`,get label(){return G.pin},icon:`pin`,isPressed:e=>W(e),run:(e,t)=>t.handlePinButton(e)},cn=[on,l()],ln=[on,l(),sn],un=[{...ne((e,t)=>t.copyContentOf(e),[`Mod+D`]),announcement:()=>G.cellCopied},{...l((e,t)=>t.deleteContentOf(e),[`Delete`,`Backspace`]),announcement:()=>G.cellDeleted}];async function dn(e,t){try{let n=e.clipboardItems?.(t)??[t];await navigator.clipboard.write([new ClipboardItem({[E.html]:new Blob([n.map(e=>e.outerHTML).join(``)],{type:E.html}),[E.plain]:new Blob([n.map(e=>e.textContent??``).join(`
`)],{type:E.plain})})])}catch(t){O(e,t)}}async function fn(t,n){try{let r=await ge(await navigator.clipboard.read());if(!t.isConnected||n!=t&&!t.items().includes(n)||e())return;let i=await t.pasteItems(r,n);i[0]!=null&&be(i[0],t.items())}catch(e){O(t,e)}}var pn=[{id:`clipboard-copy`,get label(){return r.copy},icon:`copy`,keys:[`Mod+C`],managesChange:!0,when:()=>typeof navigator.clipboard?.write==`function`&&typeof ClipboardItem<`u`,run:(e,t)=>{dn(t,e)}},{id:`paste`,get label(){return r.paste},icon:`paste`,keys:[`Mod+V`],managesChange:!0,when:()=>typeof navigator.clipboard?.read==`function`,run:(e,t)=>{fn(t,e)}}],mn=new WeakMap;function hn(e,t,n){let i=mn.get(e);i??mn.set(e,i=new WeakMap);let a=i.get(n);if(a==null){let t={...pn[1],get label(){return r.paste},isDisabled:()=>e.full==1};a={item:[...n,pn[0],t],host:[...n,t]},i.set(n,a)}return t==e?a.host:a.item}var K={gridCellPadding:`--padding`,gridCellGap:`--grid-gap`,gridCellColumnWidth:`--grid-column-width`,gridCellRowHeight:`--grid-row-height`},gn={column:{tracks:`columns`,gap:`columnGap`,size:`width`,start:`gridColumnStart`,end:`gridColumnEnd`},row:{tracks:`rows`,gap:`rowGap`,size:`height`,start:`gridRowStart`,end:`gridRowEnd`}};function _n(e,t,n,r,i,a){let{tracks:o,gap:s}=gn[e];if(t!=null&&t!=0)return{start:t,span:tn(t-1,n[o],n[s],r,i)};let c=an(r,i,n[s]);if(t==null)return{start:void 0,span:c};let l=1+a[e];return a[e]=Math.max(a[e],c),{start:l,span:c}}function vn(e,t,n,r){let i=0,a=0;for(;a<e.length;a++)if(e[a]!=0){if(i+=e[a],n+i>=r)break;i+=t}return a}var yn=[`Alt+ArrowUp`,`Alt+ArrowLeft`,`Alt+ArrowDown`,`Alt+ArrowRight`];function bn(e,t){return e!=null&&Math.abs(e.width-t.width)<.01&&Math.abs(e.height-t.height)<.01}var q=class extends y{constructor(...e){super(...e),this.locked=!1,this.slotSizeObserver=new ResizeObserver(()=>{document.timeline.currentTime!==this.relaidAt&&this.relayout()}),this.relaidAt=null,this.dropZone=null,this.resizeFrame=new pe(()=>{this.relayout(),this.relaidAt=document.timeline.currentTime}),this.itemInteractions=new B(this),this.observedItems=[],this.drawnSizes=new WeakMap,this.slotChangeTimeout=null}lockedChanged(){this.setState(h.locked,this.locked)}onDisconnect(){this.resizeFrame.cancel()}onConnect(){this.use(this.itemInteractions),this.listen(this,`keydown`,e=>{if(de(e,this)||qe(e,this)||!this.holdsSingleElement()&&N(e,yn)&&He(e,this))return;let t=e.composedPath()[0];!e.defaultPrevented&&!this.fill&&N(e,`Escape`)&&t instanceof HTMLElement&&!S(t)&&this.items().includes(t)&&(e.preventDefault(),e.stopPropagation(),this.focus())}),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,Be.resizing,()=>this.resizeFrame.schedule()),this.observe(this.slotSizeObserver,this),this.observeItems(),this.dropZone??=this.createDropZone(this.cellHost),this.use(this.dropZone),this.refreshPinnedState()}relayout(){this.recalculateGrid()}observeItems(){let e=this.items();for(let t of this.observedItems.filter(t=>!e.includes(t)))this.slotSizeObserver.unobserve(t);for(let t of e)this.slotSizeObserver.observe(t);this.observedItems=e}items(){return Ve(this.slotElement)}actionsFor(e){return e==this?[]:hn(this,e,this.holdsSingleElement()?cn:ln)}async pasteItems(n,r){let i=[];return await this.dropZone?.inputs(n,{validate:()=>this.isConnected&&!e()&&this.items().includes(r),before:()=>this.fixateSingleElementSpan(),resolveDrop:t(e=>{let t=D(e,this.getRootNode({composed:!0}));for(let e of t)U(e,{end:!1}),e.slot=this.slotName??``,this.cellHost.adopt(e),r.after(e),j(e),r=e;return i.push(...t),!0})}),i}moveItem(e,t){return!W(e)&&Zt(this.items(),e,t)}lockState(e){return e==this?null:this.holdsSingleElement()?this.locked:M(e)}holdsSingleElement(){return this.items().length==1}toggleLock(e){this.holdsSingleElement()?this.cellHost.toggleLockOf(this):nt(e)}handlePinButton(e){W(e)?this.unlockElement(e):this.lockElement(e),this.refreshPinnedState()}refreshPinnedState(){let e=this.items().some(e=>W(e));this.setState(h.hasPinned,e)}handleCopyButton(e){if(this.holdsSingleElement())return this.cellHost.copyContentOf(this);let t=p(e);return U(t,{end:!1}),e.after(t),t}fixateSingleElementSpan(){let e=this.items();if(e.length!=1)return;let t=e[0],{columnEnd:n,rowEnd:r}=rn(t.getBoundingClientRect(),this.getGridParameters());t.style.gridColumnEnd=n,t.style.gridRowEnd=r,t.style.gridColumnStart=`1`,t.style.gridRowStart=`1`,this.slotElement.classList.remove(`one-element`)}lockElement(e){let t=e.getBoundingClientRect(),{columns:n,rows:r,columnGap:i,rowGap:a,bounds:o}=F(this.slotElement);e.style.gridColumnStart=`${vn(n,i,o.clientX,t.left)+1}`,e.style.gridRowStart=`${vn(r,a,o.clientY,t.top)+1}`}unlockElement(e){let t=this.items().filter(t=>!W(t)&&t!=e),n=e.getBoundingClientRect(),r=n.left+n.width,i=n.top+n.height,a=e=>Math.abs(e.right-r)+Math.abs(e.top-i),o=t.map(e=>({element:e,bbox:e.getBoundingClientRect()})).filter(({bbox:e})=>e.left>=r&&e.top>=n.top||e.top>n.top).reduce((e,t)=>e==null||a(t.bbox)<a(e.bbox)?t:e,void 0)?.element;o?o.before(e):this.cellHost.adopt(e),U(e,{end:!1})}recalculateGrid(){let e=this.getGridParameters(),t=this.items();if(t.length>1){let n=t.filter(e=>!W(e)),r=n.map(e=>e.getBoundingClientRect()),i=n.filter((e,t)=>!bn(this.drawnSizes.get(e),r[t])),a=nn(i);i.forEach((t,n)=>{let{columnEnd:r,rowEnd:i}=rn(a[n],e);t.style.gridColumnEnd!=r&&(t.style.gridColumnEnd=r),t.style.gridRowEnd!=i&&(t.style.gridRowEnd=i)});for(let e of i)this.drawnSizes.set(e,e.getBoundingClientRect())}else t.length==1&&U(t[0])}slotChanged(e){this.slotChangeTimeout??=setTimeout(()=>{this.slotChangeTimeout=null;let e=this.items();if(e.forEach(tt),e.length<2){this.slotElement.classList.add(`one-element`);for(let t of e)U(t)}else this.slotElement.classList.remove(`one-element`);this.refreshPinnedState(),this.itemInteractions.refresh(),this.isConnected&&this.observeItems()},0)}handleDragStart(e){let t=it(e.composedPath())??e.composedPath()[0];if(t instanceof HTMLElement){let n=t,r=this.items().includes(t);if((r||t==this)&&this.locked&&this.holdsSingleElement()){e.preventDefault();return}r?this.cellHost.dragSource.handleDragStart(e,this,{content:n,source:this.slotElement,onLeave:e=>e.forEach(e=>U(e))}):t==this&&this.internals.states.add(h.dragging)}}get slotName(){return this.querySelector(`slot`)?.name}handleDragEnd(e){this.internals.states.delete(h.dragging)}createDropZone(e){let t=e.cellPlaceholder;return new u(this,this.internals,{handler:e.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>t.showInCell(e),update:e=>t.paint(e),hide:()=>t.hideInCell(),isVisible:()=>t.isVisible()})}async handleDrop(e){if(this.dropZone==null)return;let n={column:0,row:0},r=new Set;await this.dropZone.drop(e,{before:()=>{let t=this.items(),{minRowHeight:n,minColumnWidth:r}=this.getGridParameters();this.fixateSingleElementSpan();let{rowIndex:i,columnIndex:a,gridState:o}=this.calculatePlaceholderCell(e.clientX,e.clientY);return{slotElements:t,minRowHeight:n,minColumnWidth:r,rowIndex:i,columnIndex:a,gridState:o}},resolveDrop:t((e,{gridState:t,columnIndex:i,rowIndex:a,minColumnWidth:o,minRowHeight:s})=>{let c={gridState:t,minColumnWidth:o,minRowHeight:s,columnIndex:i,rowIndex:a};for(let i of e){r.add(i);let e=this.appendDropToGrid(i,c,n),a=e.columnStart==null?void 0:e.columnStart+e.columnSpan;c={...c,columnIndex:a!=null&&a<=t.columns.length?a:void 0,rowIndex:e.rowStart}}return!0}),after:({slotElements:e})=>{e=e.filter(e=>!r.has(e));for(let t of[`row`,`column`]){let r=gn[t].start;if(n[t]>0)for(let i of e.filter(e=>e.style[r]))i.style[r]=`${parseInt(i.style[r])+n[t]}`}}})}appendDropToGrid(e,t,n){let{gridState:r}=t;e.slot=this.slotName??``,this.cellHost.adopt(e);let[i]=nn([e]),a=(t,a,o)=>{let{size:s,start:c,end:l}=gn[t],u=_n(t,a,r,i[s],o,n);return e.style[c]=u.start==null?``:`${u.start}`,e.style[l]=i[s]>0?`span ${u.span}`:``,u},o=a(`column`,t.columnIndex,t.minColumnWidth),s=a(`row`,t.rowIndex,t.minRowHeight);return j(e),{columnStart:o.start,columnSpan:o.span,rowStart:s.start}}getGridParameters(){let e=window.getComputedStyle(this.slotElement),t=parseFloat(e.getPropertyValue(K.gridCellColumnWidth));return{minRowHeight:parseFloat(e.getPropertyValue(K.gridCellRowHeight)),minColumnWidth:t,columnGap:parseFloat(e.columnGap),rowGap:parseFloat(e.rowGap)}}planDrop(e,t,n=F(this.slotElement)){let{rowIndex:r,columnIndex:i}=this.calculatePlaceholderCell(e,t,n),{width:a,height:o}=this.cellHost.cellPlaceholder.size();return{left:n.bounds.clientX+Ft(i,n.columns,n.columnGap,a),top:n.bounds.clientY+Ft(r,n.rows,n.rowGap,o)}}measureFineGrid(){if(!this.slotElement.classList.contains(`one-element`))return null;let[e]=this.items(),t=en.map(t=>e.style.getPropertyValue(t));this.fixateSingleElementSpan();let n=F(this.slotElement);return en.forEach((n,r)=>e.style.setProperty(n,t[r])),this.slotElement.classList.add(`one-element`),n}calculatePlaceholderCell(e,t,n=F(this.slotElement)){let{width:r,height:i}=this.cellHost.cellPlaceholder.size();return{gridState:n,...Nt({clientX:e,clientY:t,clientWidth:r,clientHeight:i},n)}}};v([T({attribute:Qe,mode:`boolean`}),b(`design:type`,Boolean)],q.prototype,`locked`,void 0);var xn={name:`mmr-dynamic-grid-cell`,template:g`
    <slot part="content" ${c(`slotElement`)} @slotchange="${(e,t)=>e.slotChanged(t.event)}"></slot>
    `,styles:o`
:host {
    ${K.gridCellPadding}: 10px;
    ${K.gridCellGap}: 10px;
    ${K.gridCellColumnWidth}: 10px;
    ${K.gridCellRowHeight}: 10px;
}

slot:hover {
    background: color-mix(in srgb, ${_.shade} 50%, transparent)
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

/*Drawn at their own size rather than stretched over their spans, so content that shrinks changes the box recalculateGrid compares*/
slot:not(.one-element)::slotted(*) {
    justify-self: start;
    align-self: start;
}

:host {
    position: relative;
    /*Its own, rather than the grid's: what the items paint stays in the cell, however they move themselves*/
    overflow: auto;
}

slot::slotted(:focus-visible) {
    outline: ${_.focusRing};
    outline-offset: -2px;
}

/*What a cell's state looks like: a lock in the corner of a locked cell, and the pinned items outlined*/
:host(:state(locked))::after {
    content: "";
    position: absolute;
    top: 3px;
    width: 14px;
    height: 14px;
    pointer-events: none;
    opacity: 0.7;
    background: center / contain no-repeat;
    right: 3px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='5' y='11' width='14' height='10' rx='2'/%3E%3Cpath d='M8 11V7a4 4 0 0 1 8 0v4'/%3E%3C/svg%3E");
}

:host(:hover) slot::slotted([style*="grid-row-start"]),
:host(:hover) slot::slotted([style*="grid-column-start"]) {
    outline: 1px dashed ${_.accent};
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

`},J={gridCellPadding:`--cell-padding`,gridCellGap:`--cell-grid-gap`,gridCellDragoverBackground:`--cell-dragover-background`},Sn={width:50,height:50},Y=class n extends y{acceptChanged(){this.dropTarget.parser=w.get(C.htmlFlow).accepting(this.accept)}columnsChanged(){this.applyColumns()}applyColumns(){this.grid?.style.setProperty(`--mmr-grid-columns`,`${Math.max(1,Math.floor(this.columns??1))}`)}constructor(){super(),this.dropTarget=new s(w.get(C.htmlFlow),w.converter(C.htmlFlow)),this.accept=null,this.dragSource=new we,this.dropZone=new u(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e),show:e=>this.showPlaceholder(e),update:e=>this.paintPlaceholder(e),hide:()=>this.removePlaceholder(),isVisible:()=>this.placeholderIsVisible(),dragoverState:!1}),this.cellPlaceholder={showInCell:e=>{this.showPlaceholder(e),this.placeholder.classList.add(`dragging`)},hideInCell:()=>{this.placeholder.classList.remove(`dragging`),this.forgetDrag()},paint:e=>this.paintPlaceholder(e),isVisible:()=>this.placeholderIsVisible(),size:()=>({width:parseFloat(this.placeholder.style.width),height:parseFloat(this.placeholder.style.height)})},this.order=[],this.locked=[],this.direction=`row`,this.reverse=!1,this.justify=`space-between`,this.columns=null,this.itemInteractions=new B(this),this.indexed=null,this.slotIndex=1,this.showPlaceholderTimeout=null,this.dragRects=new Map,this.fineGrids=new Map,this.forgetMetrics=()=>{this.dragRects.clear(),this.fineGrids.clear()},this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null,this.childrenObserver=new MutationObserver(e=>this.withSlotsIndexed(()=>{for(let t of e)if(t.target instanceof n)for(let e of t.addedNodes)t.target.appendNodeInSlot(e)})),this.gridObserver=new MutationObserver(()=>{this.markFirstAndLastCells(),this.refreshTabStops(),this.order=this.slots().map(e=>e.name)})}markFirstAndLastCells(){let e=Array.from(this.grid.children);e.forEach((t,n)=>{t.part.toggle(`first`,n==0),t.part.toggle(`last`,n==e.length-1)})}items(){return this.getCells()}actionsFor(e){return hn(this,e,e instanceof q?un:[])}clipboardItems(e){return e instanceof q?e.items():[]}async pasteItems(n,r){let i=[];return await this.dropZone.inputs(n,{validate:()=>this.isConnected&&!e()&&(r==this||this.items().includes(r)),resolveDrop:t(e=>{let t=D(e,this.getRootNode());return t.forEach(e=>U(e)),i.push(this.insertItem(t,r==this?this.getCells().at(-1):r)),!0})}),i}lockState(e){return e instanceof q?e.locked:null}toggleLock(e){e instanceof q&&this.toggleLockOf(e)}copyCell(e){let t=this.resolveCell(e);if(t==null)return null;let n=A(this,`copy`,()=>this.copyContentOf(t));return ue(G.cellCopied),this.focusCell(n),n}deleteCell(e){let t=this.resolveCell(e);if(t==null)return!1;let n=this.getCells(),r=n.indexOf(t),i=n[r+1]??n[r-1];return A(this,`delete`,()=>this.deleteContentOf(t)),ue(G.cellDeleted),i!=null&&this.focusCell(i),!0}toggleCellLock(e,t){let n=this.resolveCell(e);return n==null||n.locked==t?n?.locked??null:A(this,`lock`,()=>this.toggleLockOf(n,t))}copyContentOf(e){return this.insertItem(D(e.items()),e)}deleteContentOf(e){for(let t of e.items())t.remove();e.remove()}adopt(e){this.append(e)}toggleLockOf(e,t=!e.locked){return e.locked==t?t:(e.locked=t,this.locked=this.getCells().filter(e=>e.locked).map(e=>e.slotName).filter(e=>e!=null),e.locked)}lockedChanged(e,t){this.applyLockedCells()}applyLockedCells(){if(this.grid)for(let e of this.getCells())this.applyLockedState(e)}applyLockedState(e){let t=e.slotName;e.locked=t!=null&&this.locked.includes(t),e.setAttribute(`draggable`,e.locked||this.fill?`false`:`true`)}onModeChange(){this.applyLockedCells()}orderChanged(e,t){(e==null||t==null||e?.length!=t?.length||e.some((e,n)=>e!=t[n]))&&this.sortSlotsByOrder()}appendNodeInSlot(e){if(e instanceof Element){if(e.localName==`template`)return;if(e.slot==``&&(e.slot=this.generateSlotName()),this.findSlot(e.slot)==null){let{cell:t}=this.createSlot(e.slot);this.grid.insertBefore(t,this.cellAfterInOrder(e.slot))}}}cellAfterInOrder(e){if(!this.order.includes(e))return null;let t=new Set(this.order.slice(this.order.indexOf(e)+1));return this.getCells().find(e=>t.has(e.slotName))??null}findSlot(e){return this.indexed==null?this.slots().find(t=>t.name==e):this.indexed.slots.get(e)}indexSlots(){return{slots:new Map(this.slots().map(e=>[e.name,e])),reserved:new Set([...this.locked,...this.order])}}withSlotsIndexed(e){if(this.indexed!=null)return e();this.indexed=this.indexSlots();try{e()}finally{this.indexed=null}}createSlot(e){let t=document.createElement(`slot`);t.addEventListener(`slotchange`,this.slotChanged),t.name=e,this.indexed?.slots.set(e,t);let n=Ne(this,`dynamic-grid-cell`);return n.appendChild(t),this.applyLockedState(n),n.cellHost=this,n.part.add(`cell`),n.tabIndex=-1,n.setAttribute(`role`,`group`),n.setAttribute(`exportparts`,_e.join(`, `)),{cell:n,slot:t}}slotChanged(e){wn(this)}slots(){return Array.from(this.grid.querySelectorAll(`slot`))}generateSlotName(){let{slots:e,reserved:t}=this.indexed??this.indexSlots(),n;do n=`slot${this.slotIndex++}`;while(e.has(n)||t.has(n));return n}placeholderIsVisible(){return this.internals.states.has(h.dragover)||this.placeholder.classList.contains(`dragging`)}showPlaceholder(e){this.showPlaceholderTimeout??=setTimeout(()=>{this.showPlaceholderTimeout=null,this.internals.states.add(h.dragover),this.paintPlaceholder(e)},20),this.setPlaceholderSizeToContent(e,this.placeholder)}rectOf(e){return Cn(this.dragRects,e,()=>e.getBoundingClientRect())}fineGridOf(e){return Cn(this.fineGrids,e,()=>e.measureFineGrid())}paintPlaceholder(e){let{clientX:t,clientY:n,currentTarget:r}=e;if(this.lastClientX==t&&this.lastClientY==n&&this.lastTarget==r)return;this.lastClientX=t,this.lastClientY=n,this.lastTarget=r;let i=this.planGap(t,n),{hoveredElement:a}=i;a&&r==a?this.showGridCellPlaceholder(a,t,n):a==null?Wt(this.placeholder,this,i,e.session?.source):this.removePlaceholder()}planGap(e,t){return Rt(this.grid,this.getCells(),e,t,e=>this.rectOf(e))}getCells(){return Array.from(this.grid.childNodes)}cellFor(e){let t=e;if(e instanceof Element){let n=e;for(;n!=null&&n.parentElement!=this;)n=n.parentElement;t=n?.slot??``}return t==``?null:this.getCells().find(e=>e.slotName==t)??null}resolveCell(e){return e instanceof q?e:this.cellFor(e)}showGridCellPlaceholder(e,t,n){let r=this.rectOf(e),i=this.fineGridOf(e),a=e.planDrop(t,n,i??void 0);this.placeholder.style.left=`${a.left-r.left+e.offsetLeft}px`,this.placeholder.style.top=`${a.top-r.top+e.offsetTop}px`}removePlaceholder(){this.placeholder.classList.contains(`dragging`)||this.forgetDrag(),this.showPlaceholderTimeout!=null&&clearTimeout(this.showPlaceholderTimeout),this.showPlaceholderTimeout=null,this.internals.states.delete(h.dragover)}forgetDrag(){this.forgetMetrics(),this.lastClientX=-1,this.lastClientY=-1,this.lastTarget=null}async handleDrop(e){let{previousElement:n}=this.planGap(e.clientX,e.clientY);await this.dropZone.drop(e,{resolveDrop:t(e=>this.insertItem(e,n)!=null)})}cellOf(e){for(let t of e.composedPath()){if(t instanceof q&&t.cellHost==this)return t;if(t instanceof Element&&t.parentElement==this)return this.cellFor(t)}return null}handleKeydown(t){if(t.defaultPrevented||e()||t.isComposing)return;let n=this.cellOf(t);if(n==null)return;let r=this.getCells(),i=r.indexOf(n),a=t.composedPath()[0]==n,o=(t.key==`ArrowRight`||t.key==`ArrowDown`?1:t.key==`ArrowLeft`||t.key==`ArrowUp`?-1:0)*(this.reverse?-1:1);if(o!=0&&t.altKey&&t.shiftKey){this.moveItemToNeighbour(t,n,i,o);return}if(a){if(N(t,[`Home`,`End`])){t.preventDefault(),this.focusCell(t.key==`Home`?r[0]:r[r.length-1]);return}de(t,this,n)||(o!=0&&t.altKey?(t.preventDefault(),this.moveCell(n,o)):o!=0&&!t.ctrlKey&&!t.metaKey?(t.preventDefault(),this.focusCell(r[(i+o+r.length)%r.length])):t.key==`Enter`&&this.enterCell(t,n))}}moveItemToNeighbour(e,t,n,r){let i=e.composedPath().find(e=>e instanceof HTMLElement&&e.parentElement==this),a=this.getCells()[n+r],o=i!=null&&(M(i)||t.locked&&t.holdsSingleElement());if(i==null||a==null||o)return;e.preventDefault();let s=a.slotName,c=+(r>0&&t.items().length==1);A(this,`move`,()=>{i.slot=s,U(i)}),ue(G.movedIntoCell(n+r+1-c))}enterCell(e,t){let n=t.items().map(e=>e instanceof HTMLElement&&e.hasAttribute(`tabindex`)||e.matches(`input, textarea, select, button, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable]`)?e:e.querySelector(ze)).find(e=>e instanceof HTMLElement);n!=null&&(e.preventDefault(),n.focus())}moveItemAlong(e,t){return e instanceof q&&this.moveCell(e,t)}moveItem(e,t){return Zt(this.getCells(),e,t)}moveCell(e,t){let n=this.resolveCell(e),r=this.getCells(),i=n==null?void 0:r[r.indexOf(n)+t];return n==null||i==null||n.locked||i.locked?!1:se(this,n,t,G.cellMovedTo)}focusCell(e){let t=this.resolveCell(e);t!=null&&be(t,this.getCells())}refreshTabStops(){let e=this.getCells();this.itemInteractions.refresh(e),e.forEach((t,n)=>t.setAttribute(`aria-label`,G.cellOf(n+1,e.length)))}insertItem(e,t){let n=this.generateSlotName(),{cell:r}=this.createSlot(n);t?t.after(r):this.grid.prepend(r);for(let t of e)t.slot=n,this.append(t);return r}handleDragStart(e){let t=e.composedPath()[0];if(t instanceof q&&!t.locked){let n=t.querySelector(`slot`);n&&this.dragSource.handleDragStart(e,this,{content:n,source:t,onLeave:(e,t)=>{t!=this&&e.forEach(e=>U(e))}})}}onConnect(){this.applyColumns(),this.use(this.itemInteractions),this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(document,`scroll`,this.forgetMetrics,{capture:!0}),this.listen(window,`resize`,this.forgetMetrics),this.use(this.dropZone),this.sortSlotsByOrder(),this.observe(this.childrenObserver,this,{childList:!0,subtree:!1}),this.observe(this.gridObserver,this.grid,{subtree:!1,childList:!0}),this.withSlotsIndexed(()=>{for(let e of this.childNodes)this.appendNodeInSlot(e)}),this.markFirstAndLastCells(),this.refreshTabStops()}sortSlotsByOrder(){if(this.order&&this.order.length>0&&this.grid){let e;this.withSlotsIndexed(()=>{for(let t of this.order){let n=this.findSlot(t)?.parentElement??this.createSlot(t).cell;e==null?n!=this.grid.firstElementChild&&this.grid.prepend(n):e.nextElementSibling!=n&&e.after(n),e=n}}),this.slots().forEach(wn)}}setPlaceholderSizeToContent(e,t){let{width:n,height:r}=e.session?.content.sizeHint()??me(e.types)??Sn;t.style.width=`${Math.max(10,n)}px`,t.style.height=`${Math.max(10,r)}px`}};v([T,b(`design:type`,Object)],Y.prototype,`accept`,void 0),v([T({converter:xt}),b(`design:type`,Array)],Y.prototype,`order`,void 0),v([T({converter:xt}),b(`design:type`,Array)],Y.prototype,`locked`,void 0),v([T,b(`design:type`,String)],Y.prototype,`direction`,void 0),v([T({mode:`boolean`}),b(`design:type`,Boolean)],Y.prototype,`reverse`,void 0),v([T,b(`design:type`,String)],Y.prototype,`justify`,void 0),v([T({converter:n}),b(`design:type`,Object)],Y.prototype,`columns`,void 0);function Cn(e,t,n){return e.has(t)||e.set(t,n()),e.get(t)}function wn(e){e.assignedElements().length==0&&e.parentElement instanceof q&&e.parentElement.remove()}var Tn={name:`mmr-dynamic-grid`,template:g`
<div id="grid" ${c(`grid`)} part="grid"></div>
<div id="placeholder" ${c(`placeholder`)} part="placeholder"></div>
    `,styles:[o`
:host {
    display: block;
}
`,o`
:host {
    ${J.gridCellPadding}: 10px;
    ${J.gridCellGap}: 10px;
    ${J.gridCellDragoverBackground}: ${_.shade};
}

/*The cells, the only children of the grid, by no name of theirs, which a prefix changes*/
#grid > * {
    ${K.gridCellPadding}: var(${J.gridCellPadding});
    ${K.gridCellGap}: var(${J.gridCellGap});
    ${K.gridCellColumnWidth}: var(--cell-track-width, 10px);
    ${K.gridCellRowHeight}: var(--cell-track-height, 10px);
}

#grid > :state(dragover) slot::slotted(*){
    background: var(${J.gridCellDragoverBackground})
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
`,o`
:host {
    position: relative;
}

#placeholder {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
    background: ${_.dropFill};
}

:host(:state(dragover)) #placeholder,
#placeholder.dragging {
    visibility: visible;
}

#grid > :focus-visible {
    outline: ${_.focusRing};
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
}`]};function En(e){let t=On(e??``).map(e=>e.trim()).filter(e=>e!=``),n=e=>Dn.test(e);return{mimeTypes:t.filter(n),likeTemplate:t.includes(`template`),selectors:t.filter(e=>!n(e)&&e!=`template`)}}var Dn=/^[\w.+-]+\/[\w.+*-]+$/;function On(e){let t=[``],n=0,r=null;for(let i of e){if(r!=null)r=i==r?null:r;else if(i==`"`||i==`'`)r=i;else if(`([`.includes(i))n++;else if(`)]`.includes(i))n--;else if(i==`,`&&n==0){t.push(``);continue}t[t.length-1]+=i}return t}function kn(e,t){try{return e.matches(t)}catch{return!1}}function An(e,t){let n=t?.content.firstElementChild;return n!=null&&e.localName==n.localName&&Array.from(n.classList).every(t=>e.classList.contains(t))}var jn=class extends Yt{constructor(...e){super(...e),this.dropTarget=new Jt(w.get(C.htmlFlow),new mt(w.converter(C.htmlFlow),e=>this.acceptsElement(e)),(e,t)=>this.takesItems(e,t)),this.accept=null,this.acceptRules=En(null),this.itemObserver=new MutationObserver(e=>{let t=this.getElements();e.flatMap(e=>Array.from(e.addedNodes)).filter(e=>t.includes(e)).forEach(e=>Xt(e)),this.itemInteractions.refresh(t)})}acceptChanged(){this.acceptRules=En(this.accept);let{mimeTypes:e}=this.acceptRules;this.dropTarget.parser=w.get(C.htmlFlow).accepting(e)}acceptsElement(e){let{likeTemplate:t,selectors:n}=this.acceptRules;return!t&&n.length==0||t&&An(e,this.getItemTemplate())||n.some(t=>kn(e,t))}takesItems(e,t=!1){return e.every(e=>this.acceptsElement(e))&&this.hasRoomFor(e,t)}onConnect(){super.onConnect(),this.observe(this.itemObserver,this,{childList:!0})}items(){return this.getElements()}actionsFor(e){return hn(this,e,ae(e,this,this.getItemTemplate()!=null,()=>this.full))}getItemTemplate(){return this.querySelector(`:scope > template`)}addItemFromTemplate(e){let t=this.getItemTemplate()?.content.firstElementChild;if(t==null||this.full)return[];let n=t.cloneNode(!0);return n.slot=``,j(n),e!=null&&e.parentElement==this?e.after(n):this.append(n),[n]}insertOne(e,t,n){return this.place(e,t,n)}insertElement(e,t,n){return this.takesItems([e])&&this.place(e,t,n)}place(e,t,n){return qt(this,e,t,n)?(e.slot=``,j(e),!0):!1}dropGap(e){return Rt(this,this.getElements(),e.clientX,e.clientY)}getElements(){let e=[];for(let t of this.childNodes)t instanceof Element&&!(t instanceof HTMLTemplateElement)&&e.push(t);return e}};v([T,b(`design:type`,Object)],jn.prototype,`accept`,void 0);var Mn={name:`mmr-block`,template:Qt,styles:[$t,o`
:host {
    display: block;
    position: relative;
    /*What the items paint and take the pointer for stays inside, however they move themselves, such as a dropped element with a transform; the margin keeps their focus ring*/
    overflow: clip;
    overflow-clip-margin: 2px;
    
    /*Set a height so we can still drop things into the :host*/
    min-height: 10px;
    min-width: 10px;
}

::slotted(:focus-visible) {
    outline: ${_.focusRing};
}

@media (forced-colors: active) {
    ::slotted(:focus-visible) { outline-color: Highlight; }
}

@media print {
    ::slotted(:focus-visible) { outline: none !important; }
}
`]},Nn=class extends Yt{acceptChanged(){this.dropTarget.parser=w.get(C.tableRows).accepting(this.accept)}constructor(){super(),this.dropTarget=new Jt(w.get(C.tableRows),w.converter(C.tableRows),(e,t)=>this.takesItems(e,t)),this.accept=null,this.observer=new MutationObserver(e=>{let t=e.flatMap(e=>Array.from(e.addedNodes).flatMap(Rn)),n=e.some(e=>Array.from(e.removedNodes).some(e=>Rn(e).length>0));if(t.length==0&&!n)return;let r=this.getRows(),i=new Set(r);t.filter(e=>i.has(e)).forEach(Xt),this.itemInteractions.refresh(r)})}items(){return this.getRows()}actionsFor(e){return hn(this,e,ae(e,this,this.getRowTemplate()!=null,()=>this.full))}getRowTemplate(e){return(e==null?null:Array.from(e.children).find(e=>e instanceof HTMLTemplateElement)??null)??this.querySelector(`:scope > template`)}addItemFromTemplate(e){let t=this.findTable(),n=e instanceof HTMLTableRowElement&&e.parentElement instanceof HTMLTableSectionElement?e.parentElement:null,r=zn(this.getRowTemplate(n??(t==null?null:Bn(t)))).map(e=>e.cloneNode(!0));if(r.length==0||!this.hasRoomFor(r,!0))return[];if(n!=null&&e!=null)e.after(...r);else{if(t==null)return[];Vn(t).append(...r)}return r.forEach(j),r}takesItems(e,t=!1){let[n]=e;return e.every(e=>e instanceof HTMLTableRowElement&&Hn(e,n))&&super.takesItems(e,t)}takesDrop(e,t,n){let r=t.previousElement??t.nextElement;return super.takesDrop(e,t,n)&&(r==null||e.every(e=>e==r||Hn(e,r)))}moveItem(e,t){let n=this.getRows(),r=n[n.indexOf(e)+t];return r!=null&&Hn(e,r)&&Zt(n,e,t)}insertOne(e,t,n,r){return e instanceof HTMLTableRowElement&&this.place(e,t,n,r)}insertRow(e,t,n,r){return this.takesItems([e])&&this.place(e,t,n,r)}place(e,t,n,r){let i=t??n;if(i==null){let t=this.findTable();if(t==null)return!1;r??=Vn(t),r.append(e)}else if(i!=e&&!Hn(e,i)||!qt(this,e,t,n))return!1;return e.slot=``,!0}dropGap(e){let t=this.findTable();if(t==null)return null;let n=this.getRows(),r=je(this,e.clientX,e.clientY)[0]?.closest(`thead, tfoot`);if(r!=null&&this.contains(r)){let e=Array.from(t.tBodies);if(r.localName==`thead`){let t=e.find(e=>r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)??e[0],n=Fn(t)[0];return{previousElement:n==null?In(t):void 0,nextElement:n,container:t,flowDirectionX:!1,reversedOrder:!1}}let n=Array.from(e).reverse().find(e=>r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_PRECEDING)??e.at(-1);return{previousElement:Fn(n).at(-1)??In(n),nextElement:void 0,container:n,flowDirectionX:!1,reversedOrder:!1}}return Rt(t,n,e.clientX,e.clientY)}getRows(){let e=this.findTable();return e==null?[]:Array.from(e.tBodies).flatMap(e=>Fn(e))}getTable(){let e=this.findTable();if(e==null)throw Error(`mmr-table: no <table> in the host`);return e}findTable(){return this.querySelector(`table`)}onConnect(){super.onConnect(),this.observe(this.observer,this,{subtree:!0,childList:!0})}};v([T,b(`design:type`,Object)],Nn.prototype,`accept`,void 0);var Pn={name:`mmr-table`,template:Qt,styles:[$t,o`
:host {
    display: block;
    position: relative;
    /*What the items paint and take the pointer for stays inside, however they move themselves, such as a dropped element with a transform; the margin keeps their focus ring*/
    overflow: clip;
    overflow-clip-margin: 2px;
}
`]};function Fn(e){return e==null?[]:Array.from(e.rows).filter(e=>!Ln(e))}function In(e){return e?.rows[e.rows.length-1]}function Ln(e){for(let t of e.cells)if(t.localName!=`th`)return!1;return e.cells.length>0}function Rn(e){return e instanceof HTMLTableRowElement?[e]:e instanceof Element?Array.from(e.querySelectorAll(`tr`)):[]}function zn(e){return Array.from(e?.content.children??[]).flatMap(e=>e instanceof HTMLTableRowElement?[e]:e instanceof HTMLTableSectionElement?Array.from(e.rows):[])}function Bn(e){return e.tBodies.item(e.tBodies.length-1)}function Vn(e){return Bn(e)??e.createTBody()}function Hn(e,t){let n=e=>Array.from(e.cells).reduce((e,t)=>e+t.colSpan,0);return n(e)==n(t)}var Un=[[q,xn],[Y,Tn],[jn,Mn],[Nn,Pn]],Wn={"mmr-dynamic-grid":[`mmr-dynamic-grid-cell`,I],"mmr-dynamic-grid-cell":[I],"mmr-block":[I],"mmr-table":[I]};function Gn(e={}){let t=gt(e,Wn);return wt(t,e).then(()=>P({elements:Un,attributes:at},t,e))}Gn();var X=le({counterBox:(e,t,n,r)=>`${e} – ${r??`state ${t} of ${n}`}`,counterIncrement:(e,t)=>`Add one to ${t??`state ${e}`}`,counterDecrement:(e,t)=>`Take one from ${t??`state ${e}`}`,counterColumns:`Columns`,counterAddColumn:`Add a column`,counterRemoveColumn:`Remove a column`,counterBoxes:`Boxes`,counterAddBox:`Add a box`,counterRemoveBox:`Remove a box`,addImage:`Add an image: drop one here or click to choose a file`,dropOrClickImage:`Drop or click to add an image`,imageLinked:`The image could not be copied, so it is linked`,emptyState:`State 1`}),Kn=class extends a{constructor(...e){super(...e),this.takenType=null}acceptsDrag(e,t){return e==null||!t.contains(e.content.root)}acceptsLinkDrop(){return!0}internalDrop(e,t,n){if(!(e.host instanceof Q))return;let r=e.host,{src:i,type:a}=r;if(i!=null)return{items:[i],claim:()=>e.claim(),sourceDone:e.sourceDone,take:()=>(this.takenType=a,n||r.setContent(null),[i])}}},qn={fromView:e=>e==`link`||e==`inline`?e:`auto`,toView:e=>e==`auto`?null:e},Jn=400,Z=1,Yn=8;function Xn(e){return e!=null&&(x(e)!=`embed`||e==`application/pdf`)}var Q=class extends y{constructor(...e){super(...e),this.dragSource=new we,this.dropTarget=new Kn(w.get(C.embedUrl)),this.accept=null,this.label=null,this.srcAttribute=null,this.typeAttribute=null,this.fit=null,this.focusAt=null,this.zoom=null,this.zooming=new $e(this,Jn),this.embedPolicy=`auto`,this.imageMaxSize=null,this.requests=new AbortController,this.copying=Promise.resolve(),this.applying=!1,this.confirmed=null,this.ownTabStop=!1,this.dropZone=new u(this,this.internals,{handler:this.dropTarget,onDrop:e=>this.handleDrop(e)})}acceptChanged(){this.dropTarget.parser=w.get(C.embedUrl).accepting(this.accept)}labelChanged(){this.applyLabel()}applyLabel(){let e=this.firstElementChild;e instanceof HTMLImageElement?e.alt=this.label??``:this.label==null?e?.removeAttribute(`aria-label`):e?.setAttribute(`aria-label`,this.label)}srcAttributeChanged(){this.applyAttributes()}typeAttributeChanged(){this.applyAttributes()}focusAtChanged(){this.applyFraming()}zoomChanged(){this.applyFraming()}applyFraming(){let e=this.firstElementChild;if(!(e instanceof HTMLElement))return;e.style.objectPosition=this.focusAt??``,e.style.transformOrigin=this.focusAt??``;let t=this.zoom==null||!Number.isFinite(this.zoom)?Z:Math.min(Yn,Math.max(Z,this.zoom));e.style.transform=t==Z?``:`scale(${t})`}handleFramePointerDown(e){if(!e.altKey||e.button!=0||this.src==null)return;e.preventDefault();let t={x:e.clientX,y:e.clientY,focus:this.focusPoint()},{width:n,height:r}=this.getBoundingClientRect(),i=new ot(this,`embed`);d(e,e=>{i.touch();let a=t.focus.x-(e.clientX-t.x)/Math.max(1,n)*100,o=t.focus.y-(e.clientY-t.y)/Math.max(1,r)*100;this.setFocusPoint(Math.round(a),Math.round(o))},()=>i.end())}handleWheel(e){e.altKey&&this.src!=null&&(e.preventDefault(),this.zoomBy(Math.exp(-e.deltaY*.002)))}zoomBy(e){this.zooming.touch(`embed`);let t=Math.min(Yn,Math.max(Z,(this.zoom??Z)*e)),n=Math.round(t*100)/100;this.zoom=n==Z?null:n}handleFrameKey(e){let t={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key],n={"+":1.25,"=":1.25,"-":.8}[e.key];if(!e.altKey||t==null&&n==null&&e.key!=`0`)return!1;if(e.preventDefault(),n!=null)this.zoomBy(n);else if(this.zooming.touch(`embed`),t!=null){let{x:e,y:n}=this.focusPoint();this.setFocusPoint(e+t[0],n+t[1])}else this.zoom=null,this.focusAt=null;return!0}focusPoint(){let[e,t]=(this.focusAt??`50% 50%`).split(/\s+/).map(e=>parseFloat(e));return{x:Number.isFinite(e)?e:50,y:Number.isFinite(t)?t:50}}setFocusPoint(e,t){this.focusAt=`${Qn(e)}% ${Qn(t)}%`}imageMaxSizeChanged(){this.dropTarget.imagePolicy=Ee(this.imageMaxSize)}inlines(e){return this.embedPolicy==`inline`||this.embedPolicy==`auto`&&e==`copy`}async fetchDataUrl(e,t){if(!k.allowUrl(e,`fetch`))throw Error(`mmr-embed: kept as a link, the policy refuses to fetch ${e.substring(0,40)}`);return Ue(e,this.dropTarget.imagePolicy,t)}applyAttributes(){if(this.applying||!this.$fastController.isConnected)return;let e=this.getAttribute(`src`);e==null?this.whileApplying(()=>this.updateView()):this.setContent(e,e.startsWith(`data:`)?null:this.getAttribute(`type`)??this.type)}setContent(e,t=null){return this.requests.abort(),this.requests=new AbortController,this.showContent(e,t)}showContent(e,t){t==null&&e?.startsWith(`data:`)&&(t=xe(e)||null);let n=e!=null&&!k.allowUrl(e,x(t)==`img`?`image`:`embed`);return n&&O(this,Error(`mmr-embed: refused to embed ${e.substring(0,40)}`)),this.whileApplying(()=>{this.storeType(t),this.showSrc(n?null:e),this.updateView()}),!n}changeContent(e,t){let n=[this.src,this.type];this.setContent(e,t),(this.src!=n[0]||this.type!=n[1])&&this.fireChange()}fireChange(){this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}whileApplying(e){this.applying=!0;try{e()}finally{this.applying=!1}}get src(){return(this.firstElementChild??this).getAttribute(`src`)||null}set src(e){this.setContent(e,e?.startsWith(`data:`)?null:this.type)}showSrc(e){if(e!=null&&(x(this.type)!=`embed`||this.mayEmbed(e))){this.ensureEmbedableExists(e),this.removeAttribute(`src`);return}this.firstElementChild?.remove(),this.setAttributeToProp(e,`src`),e!=null&&this.learnType(e)}mayEmbed(e){return this.type==`application/pdf`?e.startsWith(`data:`)?xe(e)==`application/pdf`:this.confirmed?.src==e&&this.confirmed.type==this.type:!1}learnType(e){if(!k.allowUrl(e,`fetch`))return;let t=this.requests.signal;fetch(e,{...Xe,method:`HEAD`,signal:t}).then(n=>{let r=n.headers.get(`content-type`),i=r==null?null:Ke(r)?.mimeType??r;if(!t.aborted&&this.src==e&&i!=null&&Xn(i)){if(new URL(n.url||e,document.baseURI).origin==location.origin)this.confirmed={src:e,type:i};else if(x(i)==`embed`)return;this.showContent(e,i)}}).catch(()=>{})}setAttributeToProp(e,t){e?this.getAttribute(t)!=e&&this.setAttribute(t,e):this.removeAttribute(t)}get type(){let e=this.firstElementChild;return this.getAttribute(`type`)??(e instanceof HTMLEmbedElement&&e.type||null)}set type(e){this.src==null?this.storeType(e):this.type!=e&&this.setContent(this.src,e)}storeType(e){if(this.type==e)return;let t=this.firstElementChild;t instanceof HTMLEmbedElement&&x(e)==`embed`?this.placeTypeOn(t,e):this.setAttributeToProp(e,`type`)}placeTypeOn(e,t){t?e.type=t:e.removeAttribute(`type`),this.removeAttribute(`type`)}ensureEmbedableExists(e){let t=this.firstElementChild,n=x(this.type),r=t?.localName==n?t:Ce(n);r instanceof HTMLEmbedElement&&this.type&&this.placeTypeOn(r,this.type),r.getAttribute(`src`)!=e&&r.setAttribute(`src`,e),r.parentElement??(this.append(r),t&&t.remove()),this.applyLabel()}updateView(){if(this.src==null)for(let e of Array.from(this.childNodes))e.remove();this.showEmpty(this.firstElementChild==null),this.applyFraming()}showEmpty(e){this.setState(h.empty,e),!e&&!this.hasAttribute(`tabindex`)?(tt(this),this.tabIndex=0,this.ownTabStop=!0):e&&this.ownTabStop&&(this.removeAttribute(`tabindex`),this.ownTabStop=!1)}handleDragStart(e){let t=this.dragSource.handleDragStart(e,this),{src:n,type:r}=this;t?.ended.then(()=>{this.src!=n&&this.fireChange()}),e.dataTransfer&&r&&n&&!e.dataTransfer.types.includes(r)&&e.dataTransfer.setData(r,n)}async handlePaste(e){let t=e.clipboardData?.getData(`text/plain`).trim()??``;return this.withCopy(async()=>{let n=await this.dropZone.paste(e,this.dropCallbacks(`none`));return n==`ignored`&&/^https?:\/\/\S+$/.test(t)&&(n=await this.dropZone.inputs([{kind:`string`,type:E.uriList,data:t}],this.dropCallbacks(`none`),{label:`paste`})),n})}handleDragEnd(e){this.dropZone.hideDropPlaceholder(),this.setState(h.dragging,!1),e.stopPropagation()}async handleDrop(e){return this.withCopy(()=>this.dropZone.drop(e,this.dropCallbacks(re(e,e.dataTransfer?.dropEffect??`move`))))}async withCopy(e){this.copying=Promise.resolve();let t=await e();return await this.copying,t}dropCallbacks(e){return{resolveDrop:t=>{let n=t.kind==`internal`?this.dropTarget.takenType??void 0:t.mimeType?.mimeType,r=Array.isArray(t.data)?t.data[0]:t.data;if(r.startsWith(`data:`)?n=xe(r):t.kind!=`internal`&&(n==E.uriList||n?.startsWith(E.mozUrl))&&(n=void 0),this.changeContent(r,n??null),/^https?:/.test(r)&&this.inlines(e)){let e=this.requests.signal,t=()=>!e.aborted&&this.src==r;this.copying=this.fetchDataUrl(r,e).then(e=>{t()&&A(this,`embed`,()=>this.changeContent(e.dataUrl,e.type||n||null))},e=>{t()&&(ue(X.imageLinked),O(this,e))})}return this.firstElementChild!=null&&(tt(this.firstElementChild),this.firstElementChild.setAttribute(`draggable`,`true`)),t.kind==`internal`}}}onConnect(){this.listen(this,`dragstart`,e=>this.handleDragStart(e)),this.listen(this,`dragend`,e=>this.handleDragEnd(e)),this.listen(this,`keydown`,e=>this.handleKeydown(e)),this.listen(this,`paste`,e=>void this.handlePaste(e)),this.listen(this,`pointerdown`,e=>this.handleFramePointerDown(e)),this.listen(this,`wheel`,e=>this.handleWheel(e),{passive:!1});let e=e=>t=>{t.target==this.firstElementChild&&this.showEmpty(!e)};this.listen(this,`error`,e(!1),{capture:!0}),this.listen(this,`load`,e(!0),{capture:!0}),this.listen(this,`loadedmetadata`,e(!0),{capture:!0}),this.use(this.dropZone),this.applyAttributes()}onDisconnect(){this.zooming.end(),this.requests.abort()}openPicker(e){e instanceof KeyboardEvent&&e.key!=`Enter`&&e.key!=` `||(e?.preventDefault(),this.picker.accept=this.accept??``,this.picker.value=``,this.picker.click())}async handlePicked(){let e=this.picker.files?.[0];return e==null?`ignored`:this.takeFile(e)}async takeFile(e){return this.dropZone.inputs(Oe([e]),this.dropCallbacks(`none`),{label:`embed`})}handleKeydown(e){this.src==null||e.composedPath()[0]!=this||this.handleFrameKey(e)||(e.key==`Delete`||e.key==`Backspace`?(e.preventDefault(),A(this,`embed`,()=>this.changeContent(null,null))):this.openPicker(e))}};v([T,b(`design:type`,Object)],Q.prototype,`accept`,void 0),v([T,b(`design:type`,Object)],Q.prototype,`label`,void 0),v([T({attribute:`src`,mode:`fromView`}),b(`design:type`,Object)],Q.prototype,`srcAttribute`,void 0),v([T({attribute:`type`,mode:`fromView`}),b(`design:type`,Object)],Q.prototype,`typeAttribute`,void 0),v([T,b(`design:type`,Object)],Q.prototype,`fit`,void 0),v([T({attribute:`focus`}),b(`design:type`,Object)],Q.prototype,`focusAt`,void 0),v([T({converter:n}),b(`design:type`,Object)],Q.prototype,`zoom`,void 0),v([T({attribute:`embed-policy`,converter:qn}),b(`design:type`,Object)],Q.prototype,`embedPolicy`,void 0),v([T({attribute:`image-max-size`,converter:n}),b(`design:type`,Object)],Q.prototype,`imageMaxSize`,void 0);var Zn={name:`mmr-embed`,template:g`<slot></slot>
<div id="empty" ${c(`emptyPrompt`)} part="empty" role="button" tabindex="0" aria-label="${()=>X.addImage}"
    @click="${(e,t)=>e.openPicker(t.event)}" @keydown="${(e,t)=>e.openPicker(t.event)}">${()=>X.dropOrClickImage}</div>
<input id="picker" ${c(`picker`)} type="file" hidden @change="${e=>e.handlePicked()}">`,styles:o`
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
    outline: ${_.focusRing};
}

@media print {
    #empty {
        display: none;
    }
}

:host(:state(dragover)) {
    background: ${_.dropFill};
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
`},Qn=e=>Math.min(100,Math.max(0,e)),$n=1e3,er=5e4,tr=e=>Math.min($n,Math.max(0,e)),nr=e=>e?.getAttribute(`label`)?.trim()||void 0;function rr(e){let t=e.content.firstElementChild,n=t?[t,...t.querySelectorAll(`*`)]:[];if(t&&n.length<=200&&!n.some(e=>e.localName.includes(`-`)))return t.cloneNode(!0);let r=document.createElement(`span`);return r.textContent=nr(e)??X.emptyState,r}function ir(e,t,n){let r=[],i=Math.min(t-1,e.length);for(let t=1;t<=n;t++){for(;i>0&&!(e[i-1]>=t);)i--;r.push(i)}return r}var ar={fromView:e=>Array.isArray(e)?e.map(tr):typeof e==`number`?[tr(e)]:e==null||e==``?[10]:String(e).split(`,`).map(e=>parseInt(e.trim())).filter(Number.isFinite).map(tr),toView:e=>Array.isArray(e)?e.join(`,`):`${e}`},$=class extends y{constructor(...e){super(...e),this.maxes=[10],this.min=null,this.value=[],this.columns=null,this.label=null,this.name=null,this.editStructure=!1,this.nStates=0,this.drawings=null,this.templateObserver=new MutationObserver(()=>{this.drawings=null,this.applyLimits()||this.updateView()}),this.labelledFor=null,this.commandsInFill=!0,this.itemInteractions=new B(this,!1),this.structureActions=[{id:`remove-column`,menuRow:`columns`,get menuRowLabel(){return X.counterColumns},menuText:`−`,get label(){return X.counterRemoveColumn},icon:`subtract`,run:()=>this.columns=Math.max(1,(this.columns??this.max)-1),isDisabled:()=>(this.columns??this.max)<=1},{id:`add-column`,menuRow:`columns`,menuText:`+`,get label(){return X.counterAddColumn},icon:`add`,run:()=>this.columns=this.columns+1>=this.max?null:this.columns+1,isDisabled:()=>this.columns==null},{id:`remove-box`,menuRow:`boxes`,get menuRowLabel(){return X.counterBoxes},menuText:`−`,get label(){return X.counterRemoveBox},icon:`subtract`,run:()=>this.removeBox(),isDisabled:()=>this.max<=1},{id:`add-box`,menuRow:`boxes`,menuText:`+`,get label(){return X.counterAddBox},icon:`add`,run:()=>this.addBox(),isDisabled:()=>this.max>=$n}],this.actions=null,this.disabled=!1,this.formDisabled=!1}static{this.formAssociated=!0}get max(){return this.maxes[0]??10}set max(e){this.maxes=[e,...this.maxes.slice(1)]}maxesChanged(){this.applyLimits()||this.updateView()}minChanged(){this.applyLimits()}labelChanged(e){(e!=null||this.label!=null)&&this.reflectLabel(this.label)}columnsChanged(e,t){this.updateColumns()}get steps(){return this.nStates>1}updateColumns(){this.isConnected&&(this.columns&&this.columns>0?(this.style.setProperty(`--mmr-counter-flow`,`row`),this.style.setProperty(`--mmr-counter-columns`,`repeat(${tr(this.columns)}, 1fr)`)):(this.style.removeProperty(`--mmr-counter-flow`),this.style.removeProperty(`--mmr-counter-columns`)))}onKeyDown(e){if(e.defaultPrevented||this.isDisabled||this.handleBoxKey(e)||e.key!=`-`&&e.key!=`+`||!this.editStructure&&!(e.ctrlKey&&e.altKey))return;e.preventDefault();let t=e.ctrlKey&&!e.altKey,n=e.key==`-`?t?this.removeColumn:this.removeBox:t?this.addColumn:this.addBox;A(this,`counter`,()=>n.call(this))}boxes(){return Array.from(this.shadowRoot?.children??[]).filter(e=>this.isBox(e))}isBox(e){return e instanceof HTMLElement&&e.parentNode==this.shadowRoot&&e.hasAttribute(`data-state`)}handleBoxKey(e){let t=e.composedPath()[0];if(!this.isBox(t))return!1;let n=this.boxes(),r=n.indexOf(t),i=t=>{e.preventDefault();let r=n[Math.max(0,Math.min(n.length-1,t))];n.forEach(e=>e.tabIndex=e==r?0:-1),r.focus()};switch(e.key){case`ArrowRight`:case`ArrowDown`:return i(r+1),!0;case`ArrowLeft`:case`ArrowUp`:return i(r-1),!0;case`Home`:return i(0),!0;case`End`:return i(n.length-1),!0;case`Enter`:case` `:return e.preventDefault(),this.steps&&this.onClick(new MouseEvent(`click`,{ctrlKey:e.shiftKey||e.ctrlKey}),n[r]),!0}return!1}refreshBoxAccess(){let e=this.boxes();e.length>0&&!e.some(e=>e.tabIndex==0)&&(e[0].tabIndex=0),this.labelledFor!=this.drawings&&(this.labelledFor=this.drawings,e.forEach((e,t)=>this.labelBox(e,t)))}labelBox(e,t){let n=Number(e.getAttribute(`data-state`));e.setAttribute(`aria-label`,X.counterBox(t+1,n+1,this.nStates,this.drawings?.names[n]))}items(){return[]}actionsFor(t){if(t!=this||this.isDisabled)return[];let n=this.actions??=this.buildActions();return this.editStructure||!e()?[...n,...this.structureActions]:n}buildActions(){let e=this.getStateTemplates();return e.length<3?[]:e.map((e,t)=>({template:e,state:t})).slice(1).flatMap(({template:e,state:t})=>{let n=()=>nr(e),r=e=>this.constrained(this.stepped(t,e)),i=e=>()=>this.commitValue(r(e)),a=e=>()=>{let n=r(e);return n[t-1]==(this.value[t-1]??0)||e==-1&&n.some((e,n)=>n>=t&&e!=(this.value[n]??0))};return[{id:`decrement`,menuRow:`${t}`,get menuRowLabel(){return n()},menuText:`←`,get label(){return X.counterDecrement(t+1,n())},icon:`subtract`,run:i(-1),isDisabled:a(-1)},{id:`increment`,menuRow:`${t}`,menuText:`→`,get label(){return X.counterIncrement(t+1,n())},icon:`add`,run:i(1),isDisabled:a(1),drawing:()=>rr(e)}]})}stepped(e,t){let n=Math.max(0,Math.min(this.max,(this.value[e-1]??0)+t));return Array.from({length:Math.max(this.value.length,e)},(t,r)=>{let i=this.value[r]??0;return r==e-1?n:r<e-1?Math.max(i,n):Math.min(i,n)})}commitValue(e){this.setAttribute(`value`,bt.toView(e)),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}submitValue(){this.internals.setFormValue?.(this.value.join(`,`))}constrained(e){let t=Array.from({length:Math.max(e.length,this.getStateTemplates().length-1)},(t,n)=>e[n]??0);return this.min!=null&&(t[0]??0)<this.min&&(t[0]=this.min),t.map((e,t)=>Math.min(e,this.max,t>0?this.maxes[t]??this.max:this.max))}applyLimits(){if(!this.$fastController.isConnected)return!1;let e=this.constrained(this.value);return e.join()!=this.value.join()&&(this.value=e,this.setAttribute(`value`,bt.toView(e)),!0)}disabledChanged(){this.applyDisabled()}get isDisabled(){return this.disabled||this.formDisabled}formDisabledCallback(e){this.formDisabled=e,this.applyDisabled()}applyDisabled(){this.actions=null,this.internals.ariaDisabled=this.isDisabled?`true`:null,this.setState(h.disabled,this.isDisabled)}formStateRestoreCallback(e){typeof e==`string`&&(this.setAttribute(`value`,e),this.submitValue())}formResetCallback(){this.authoredValue==null?this.removeAttribute(`value`):this.setAttribute(`value`,this.authoredValue),this.submitValue()}removeColumn(){if(this.columns==null){this.max=Math.max(1,this.max-1);return}let e=this.columns-1;e>=1&&(this.max=Math.max(this.max-F(this).rows.length,1)),this.columns=Math.max(1,e)}removeBox(){let e=Math.max(1,this.max-1);this.columns!=null&&e<this.columns&&(this.columns=e>1?e:null),this.max=e}addColumn(){let e=F(this).rows.length;this.columns!=null&&e!=1?(this.max+=e,this.columns++):this.max==1?(this.columns=2,this.max=4):(this.columns=this.max,this.max*=2)}addBox(){this.max++}valueChanged(e,t){this.applyLimits()||(this.updateView(),this.$fastController.isConnected&&this.submitValue())}updateView(){if(this.actions=null,this.$fastController.isConnected&&this.shadowRoot){let e=this.getStateTemplates();if(this.nStates=e.length,this.nStates<1){this.boxes().forEach(e=>e.remove());return}let t=this.drawings==null,{drawings:n,largest:r}=this.drawings??=this.readDrawings(e),i=Math.min(this.max,Math.floor(er/r)),a=this.boxes();ir(this.value,this.nStates,i).forEach((e,r)=>{let i=a[r];if(!t&&i?.getAttribute(`data-state`)==e.toString())return;let o=this.createBox(n[e],e,r);if(i){let e=this.shadowRoot.activeElement==i;o.tabIndex=i.tabIndex,z(this)?.replaceAnchor(i,o),i.replaceWith(o),e&&o.focus()}else this.shadowRoot.append(o)});for(let e=i;e<a.length;e++)a[e].remove();this.refreshBoxAccess()}}readDrawings(e){let t=e.map(rr);return{drawings:t,largest:Math.max(...t.map(e=>2+e.querySelectorAll(`*`).length)),names:e.map(nr)}}createBox(e,t,n){let r=e.cloneNode(!0),i=r instanceof HTMLElement?r:document.createElement(`div`);return i!=r&&i.append(r),i.setAttribute(`data-state`,t.toString()),i.setAttribute(`part`,`value-${n}`),i.setAttribute(`data-value`,`${n+1}`),i.setAttribute(`title`,`${n+1}`),i.setAttribute(`role`,`button`),i.tabIndex=-1,this.labelBox(i,n),i}getStateTemplates(){return Array.from(this.querySelectorAll(`template`))}onConnect(){this.authoredValue===void 0&&(this.authoredValue=this.getAttribute(`value`)),this.drawings=null,this.listen(this,`keydown`,e=>this.onKeyDown(e),{capture:!0}),this.listen(this.shadowRoot,`click`,e=>{let t=e.composedPath().find(e=>this.isBox(e));t&&!this.isDisabled&&this.steps&&this.onClick(e,t)},{capture:!0}),this.use(this.itemInteractions),this.hasAttribute(`role`)||this.setAttribute(`role`,`group`),this.label!=null&&this.setAttribute(`aria-label`,this.label),this.updateColumns(),this.applyLimits(),this.updateView(),this.submitValue(),this.observe(this.templateObserver,this,{childList:!0,subtree:!0,attributeFilter:[`label`]})}onClick(e,t){let n=parseInt(t.getAttribute(`data-state`)),r=parseInt(t.getAttribute(`data-value`));e.preventDefault();let i=[...this.value];if(this.nStates<3)i[0]=(n+1)%this.nStates==0?r-1:r;else{let t=e.ctrlKey?n-1:n+1;if(t>=this.nStates){let e=i[n-1];t=i.findLastIndex((t,n)=>t>e)+1}else t<0&&(t=this.nStates-1);if(t>=n)for(let e=n;e<t;e++)i[e]=r;else for(let e=t;e<n;e++)i[e]=r-1}this.commitValue(this.constrained(i))}};v([T({attribute:`max`,converter:ar}),b(`design:type`,Array)],$.prototype,`maxes`,void 0),v([T({converter:n}),b(`design:type`,Object)],$.prototype,`min`,void 0),v([T({converter:bt}),b(`design:type`,Array)],$.prototype,`value`,void 0),v([T({converter:n}),b(`design:type`,Object)],$.prototype,`columns`,void 0),v([T,b(`design:type`,Object)],$.prototype,`label`,void 0),v([T,b(`design:type`,Object)],$.prototype,`name`,void 0),v([T({attribute:`edit-structure`,mode:`boolean`}),b(`design:type`,Boolean)],$.prototype,`editStructure`,void 0),v([T({mode:`boolean`}),b(`design:type`,Boolean)],$.prototype,`disabled`,void 0),v([rt(`counter`),b(`design:type`,Function),b(`design:paramtypes`,[typeof MouseEvent>`u`?Object:MouseEvent,typeof Element>`u`?Object:Element]),b(`design:returntype`,void 0)],$.prototype,`onClick`,null);var or={name:`mmr-state-counter`,styles:o`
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
`},sr=class extends y{onConnect(){this.toggleAttribute(Ze,!0),this.hasAttribute(`contenteditable`)||this.setAttribute(`contenteditable`,`plaintext-only`),this.hasAttribute(`role`)||this.setAttribute(`role`,`textbox`),this.hasAttribute(`aria-multiline`)||this.setAttribute(`aria-multiline`,`true`)}},cr={name:`mmr-textarea`,template:g`<slot></slot>`,styles:o`
:host {
    display: block;
    white-space: pre-wrap;
    min-height: 1em;
    text-align: start;
}

:host([hidden]) {
    display: none;
}
`},lr=[[Q,Zn],[$,or],[sr,cr]],ur={"mmr-state-counter":[I]};function dr(e={}){k.judgesOwnUrls.add(_t(`mmr-embed`,e.prefix));let t=gt(e,ur);return wt(t,e).then(()=>P({elements:lr,attributes:lt},t,e))}dr();function fr(e={}){return kt(e).then(()=>Dt({...e,only:[`mmr-context-menu`]})).then(()=>ht({elements:[[Re,Ae]],attributes:dt,templates:{"mmr-svg-canvas":fe}},e))}fr();export{jn as Block,ye as ContextMenu,ke as ControlPanel,ke as DraggableControlPanel,Y as DynamicGrid,Q as Embed,he as ResizeHandle,Me as RotationHandle,$ as StateCounter,Re as SvgCanvas,Nn as Table,sr as Textarea};