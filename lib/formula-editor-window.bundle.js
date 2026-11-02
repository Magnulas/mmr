(function(){var e=e=>typeof e==`string`,t=e=>typeof e==`number`&&Number.isFinite(e),n=e=>Number.isSafeInteger(e),r=e=>n(e)&&e>=0,i=e=>typeof e==`boolean`;function a(e){return t=>t===void 0||e(t)}function o(e){return t=>t===null||e(t)}function s(...e){return t=>e.includes(t)}function c(e){return t=>Array.isArray(t)&&t.every(e)}function l(...e){return t=>Array.isArray(t)&&t.length===e.length&&e.every((e,n)=>e(t[n]))}var u=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function d(e){let t=Object.entries(e);return e=>u(e)&&t.every(([t,n])=>n(e[t]))}function f(e,t){if(e==null)return;let n;try{n=JSON.parse(e)}catch{return}return t(n)?n:void 0}function p(e){let t=null;return n=>(t??=e())(n)}function m(e,t,n){let r=e.get(t);return r===void 0&&e.set(t,r=n()),r}var h=new WeakMap;function ee(e){return m(h,e,()=>d(e))}function g(e,t){let n=t.kind;return typeof n!=`string`||!Object.hasOwn(e,n)?null:ee(e[n])(t)?t:null}function te(e,t){e[t.kind](t)}function ne(e){return{protocol:e.name,version:e.version}}function re(e,t){return{...ne(e),sessionId:t}}function ie(e,t){return{...re(e,t),kind:`port`}}function ae(e){return{...ne(e),kind:`port-request`}}function oe(e,t){return typeof t==`object`&&!!t&&t.protocol===e.name}function se(e,n,r){return oe(e,n)&&t(n.version)&&n.sessionId===r}function ce(e,t,n){return se(e,t,n)&&t.kind===`port-invite`}function le(e,n,r){return!se(e,n,r)||!t(n.seq)?!1:n.version===e.version||n.kind===`hello`||n.kind===`incompatible`}function ue(e,t,n,r){return le(e,n,r)?g(t,n):null}var de={hello:{supportedVersions:a(c(t))},ping:{},bye:{}},fe={incompatible:{hostVersion:t},pong:{},"close-request":{},closing:{}};function pe(e){return Object.hasOwn(fe,e.kind)}function me(e){let t=(t,n)=>{try{let r=e();return r===void 0?n:t(r)}catch{return n}};return{getItem:e=>t(t=>t.getItem(e)??null,null),setItem:(e,n)=>t(t=>t.setItem(e,n),void 0),removeItem:e=>t(t=>t.removeItem(e),void 0)}}var _=me(()=>localStorage),he={getItem:e=>_.getItem(e),setItem:(e,t)=>_.setItem(e,t),removeItem:e=>_.removeItem(e)};function ge(e){return`${e.name}:window`}d({width:t,height:t,left:t,top:t});function _e(e,t){he.setItem(ge(e),JSON.stringify(t))}function ve(e){_e(e,{width:window.innerWidth,height:window.innerHeight,left:window.screenX,top:window.screenY})}function ye(e,t){return`${e.name}:${t}`}function be(e){return`${e.name}-config`}function xe(e,t,n){let r={...t.hostSchema,...fe},i={...t.editorSchema,...de};return{protocol:e,kind:{protocol:e,...n},acceptHost:(t,n)=>ue(e,r,t,n),acceptEditor:(t,n)=>ue(e,i,t,n)}}var Se=class{protocol;sessionId;accept;broadcast;port=null;portHeard=!1;outgoingSeq=0;seenThrough=-1;seenAhead=new Set;listener=null;constructor(e,t,n){this.protocol=e,this.sessionId=t,this.accept=n,this.broadcast=Te(ye(e,t)),this.broadcast&&(this.broadcast.onmessage=e=>this.receive(e.data))}onMessage(e){this.listener=e}get hasPort(){return this.port!=null}usePort(e,t=!1){this.port?.close(),this.port=e,this.portHeard=t,e.onmessage=e=>{this.portHeard=!0,this.receive(e.data)},e.start()}post(e){let t={...e,...re(this.protocol,this.sessionId),seq:this.outgoingSeq++};this.portHeard||Ce(this.broadcast,t),Ce(this.port,t)}close(){this.listener=null,we(this.broadcast),we(this.port),this.broadcast=null,this.port=null}receive(e){let t=e?.seq;if(this.seen(t))return;if(r(t))for(this.seenAhead.add(t);this.seenAhead.delete(this.seenThrough+1);)this.seenThrough++;let n=this.accept(e,this.sessionId);n!=null&&this.listener?.(n)}seen(e){return typeof e==`number`&&(e<=this.seenThrough||this.seenAhead.has(e))}};function Ce(e,t){try{e?.postMessage(t)}catch{}}function we(e){e!=null&&(e.onmessage=null,e.close())}function Te(e){if(typeof BroadcastChannel>`u`)return null;try{return new BroadcastChannel(e)}catch{return null}}var Ee=2e3,De=3*Ee;function Oe(e,t,n){let r=new Se(e,t,n),i=new MessageChannel;r.usePort(i.port1);let a=window.origin===`null`?`*`:window.origin,o=window.opener??(window.parent===window?null:window.parent);if(o==null)return r;let s=()=>o.postMessage(ie(e,t),a,[i.port2]);return a!==`*`||Ae(o)?s():ke(e,t,o,s),r}function ke(e,t,n,r){let i=new MessageChannel;i.port1.onmessage=n=>{ce(e,n.data,t)&&(i.port1.onmessage=null,i.port1.close(),r())},n.postMessage(ae(e),`*`,[i.port2])}function Ae(e){try{return e.document,!0}catch{return!1}}function je(e,t){let n=Date.now(),r=setInterval(()=>{document.visibilityState===`visible`&&(Date.now()-n>De&&t(),e())},Ee);return document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&(n=Date.now())}),{heard:()=>{n=Date.now()},stop:()=>clearInterval(r)}}var Me=d({sessionId:e});function Ne({protocol:e}){return f(document.getElementById(be(e))?.textContent,Me)??null}function Pe(e,{sessionId:t},n){let{protocol:r}=e;window.name=``;let i=Oe(r,t,e.acceptHost),a=!1,o=je(()=>i.post({kind:`ping`}),()=>{a||(a=!0,n.onStatus(`lost`))}),s=!1,c=e=>{o.stop(),!s&&(s=!0,e&&n.writeBack(),i.post({kind:`bye`}))},l=e=>{c(e),window.close()};i.onMessage(e=>{if(o.heard(),a&&(a=!1,n.onStatus(`connected`)),!pe(e))return te(n.handlers,e);switch(e.kind){case`pong`:return;case`close-request`:return l(!0);case`closing`:return o.stop(),n.onStatus(`gone`);case`incompatible`:return o.stop(),n.onStatus(`incompatible`)}});let u=window,d=Symbol.for(r.name);return u[d]?.(),u[d]=()=>{c(!0),i.close()},window.addEventListener(`pagehide`,()=>{c(!0),window.parent===window&&ve(r)}),i.post({kind:`hello`,supportedVersions:[r.version]}),{post:e=>i.post(e),leave:l}}var Fe=e=>(t,n={},...r)=>{let i=e.createElement(t),{class:a,style:o,attrs:s,on:c,...l}=n;if(a!=null&&(i.className=a),o!=null&&Object.assign(i.style,o),s!=null)for(let[e,t]of Object.entries(s))i.setAttribute(e,t);if(c!=null)for(let[e,t]of Object.entries(c))t!=null&&i.addEventListener(e,t);return Object.assign(i,l),i.append(...r.filter(e=>e!=null&&e!==!1)),i},Ie={name:`data-formula-editor`,version:19};function v(e,t){return t==null?{}:{[e]:t}}function y({selector:e,expression:t}){return{selector:e,expression:t}}function b(e,t){return e.selector===t.selector&&e.expression===t.expression}var x=d({message:e,span:a(l(t,t)),suggestion:a(e)}),Le=d({alias:e,selectorText:e,singular:i,count:t,warning:a(e),properties:a(c(e)),source:a(e),root:a(e),values:a(c(e))}),Re=d({name:e,keys:a(c(e))}),ze=d({name:e,signature:a(e),doc:a(e)}),S=d({ref:e,label:e}),Be=d({start:t,end:t,cls:e}),Ve=l(e,e),He=p(()=>d({id:t,tag:e,ns:a(e),attrs:c(Ve),children:c(We)})),Ue=d({id:t,text:e}),We=e=>typeof e==`object`&&e&&`text`in e?Ue(e):He(e),Ge=d({alias:e,id:t}),Ke=d({rootId:e,label:e,role:s(`matched`,`scope`,`host`,`affected`),tree:He,matches:c(Ge),hostId:a(t),affectedIds:a(c(t))}),qe=d({id:t,attrs:a(c(l(e,o(e)))),text:a(e),state:a(d({property:s(`value`,`checked`,`selected`),shownAs:s(`attribute`,`text`),live:o(e),authored:o(e)})),children:a(c(We))}),C=xe(Ie,{hostSchema:{welcome:{version:t,highlight:i,language:s(`powerfx`,`haskell`),builtins:a(c(ze)),keywords:a(c(e)),ids:a(c(e)),classes:a(c(e)),readableProperties:a(c(e)),sources:a(c(Re))},sources:{sources:c(Re)},session:{formulaId:e,label:e,property:e,sink:d({kind:s(`property`,`attribute`,`class`,`denied`),name:e}),selector:e,expression:e,definition:a(e),overrides:a(i),gone:a(i),others:a(c(e))},reveal:{formulaId:e},analysis:{formulaId:e,draftSeq:t,selectorError:a(x),expressionError:a(x),selectorWarnings:a(c(x)),expressionWarnings:a(c(x)),bindings:c(Le),tokens:a(c(Be)),result:a(e),resultError:a(e),page:a(e),offset:t,computed:a(e),slow:a(i),trace:a(c(d({start:t,end:t,value:a(e),error:a(e)})))},mirror:{formulaId:e,revision:t,roots:c(Ke),total:a(t)},"mirror-matches":{formulaId:e,revision:t,roots:c(d({rootId:e,matches:c(Ge),hostId:a(t),affectedIds:a(c(t))}))},patch:{formulaId:e,revision:t,patches:c(qe)},styles:{css:e,fontFaces:e},committed:{formulaId:e,requestId:t,ok:i,error:a(e)},picked:{formulaId:e,candidates:c(d({selector:e,alias:e}))},references:{formulaId:e,readBy:c(S),readsFrom:c(S)},"mirror-readers":{formulaId:e,revision:t,readers:c(d({id:t,refs:c(S)}))}},editorSchema:{draft:{formulaId:e,draftSeq:t,selector:e,expression:e,base:d({selector:e,expression:e})},commit:{formulaId:e,requestId:t,selector:e,expression:e,to:a(s(`definition`))},"set-offset":{formulaId:e,requestId:t,offset:t},"remove-own-formula":{formulaId:e,requestId:t},focus:{formulaId:e},"close-formula":{formulaId:e},highlight:{enabled:i},"highlight-alias":{formulaId:e,alias:o(e)},"scroll-to":{formulaId:e,alias:e},pick:{formulaId:e,active:i},explain:{formulaId:e,enabled:i},"open-reference":{ref:e},"open-property":{formulaId:e,property:e}}},{title:`data-formula editor`,notLoaded:e=>`The formula editor could not be loaded from ${e}`});C.acceptEditor,C.acceptHost;var w=new Set(`	
\v\f\r \xA0            \u2028\u2029  　`),Je=e=>e!==void 0&&w.has(e),Ye=(e,t,n)=>{for(;t<n&&w.has(e[t]);)t++;return t},Xe=(e,t,n,r)=>{for(;n>t&&w.has(e[n-1])&&!(r?.escapes&&E(e,n-1));)n--;return n},Ze=e=>e.slice(Ye(e,0,e.length));function T(e,t,n,r){let i=Ye(e,t,n);return[i,Xe(e,i,n,r)]}function E(e,t){let n=0;for(;e[t-1-n]===`\\`;)n++;return n%2==1}var Qe=e=>e!==void 0&&/^[0-9a-fA-F]$/.test(e),D=(e,t)=>(e.codePointAt(t)??0)>65535?t+1:t;function $e(e,t){let n=t+1;if(!Qe(e[n]))return n<e.length?D(e,n):n;for(let t=1;t<6&&Qe(e[n+1]);t++)n++;return e.startsWith(`\r
`,n+1)?n+2:Je(e[n+1])?n+1:n}var O={escapes:!0};function k(e,t,n=O){let r=e[t],i=n.longStrings&&e[t+1]===r&&e[t+2]===r?r.repeat(3):r;for(let r=t+i.length;r<e.length;r++)if(e[r]===`\\`&&n.escapes)r=D(e,r+1);else if(e.startsWith(i,r))return r+i.length;return e.length}function A(e,t=O,n=0,r,i){let a=0,o=0,s=0,c=0,l,u=0,d=e.length,f=()=>a===0&&o===0&&s===0;for(let p=n;p<e.length;p++){let n=e[p];if(n===`\\`&&t.escapes){p=$e(e,p);continue}let m=tt(e,p,t),h=n===`'`||n===`"`;if(m!==void 0&&!h){i?.(p,m-1),p=m-1;continue}let ee=f(),g=h?m:void 0;if(n===`(`?a++:n===`[`?o++:n===`{`?s++:(n===`)`&&--a<0||n===`]`&&--o<0||n===`}`&&--s<0)&&(l??=[p,n]),c=Math.max(c,a+o+s),ee&&`([{`.includes(n)&&(u=p),f()){let t=D(e,p);if(r?.(p,t===p?n:e.slice(p,t+1))){d=p+1;break}p=t}g!==void 0&&(i?.(p,g-1),p=g-1)}let p=!f();return{stop:d,depth:c,...l?{unbalanced:`unbalanced '${l[1]}'`,unbalancedAt:l[0]}:p?{unbalanced:`unbalanced brackets`,unbalancedAt:u}:{}}}function et(e,t){let n=``,r=0;for(let[i,a]of t)n+=e.slice(r,i)+` `.repeat(a+1-i),r=a+1;return n+e.slice(r)}function tt(e,t,n=O){let r=e[t];if(r===`'`||r===`"`)return k(e,t,n);if(n.iris&&r===`<`){let n=nt(e,t);return n===void 0?void 0:n+1}if(r!==n.lineComment)return;let i=e.indexOf(`
`,t);return i<0?e.length:i}function nt(e,t){for(let n=t+1;n<e.length;n++){if(e[n]===`>`)return n;if(/[\s<"{}|^`\\]/.test(e[n]))return}}function j(e,t,n=O){let r;return A(e,n,0,n=>e.startsWith(t,n)&&(r=n,!0)),r}var rt={escapes:!1},it={escapes:!0,iris:!0,lineComment:`#`,longStrings:!0},at=[`descendant-or-self`,`ancestor-or-self`,`following-sibling`,`preceding-sibling`,`descendant`,`ancestor`,`following`,`preceding`,`attribute`,`namespace`,`child`,`parent`,`self`],ot=/(?:select\s*(?:(?:distinct|reduced)\s*)?[?$*(]|(?:ask|construct|describe|prefix|base)\b)/iy,st=RegExp(`^(?:/|\\.\\.?/|\\(|(?:${at.join(`|`)})::)`);function ct(e,t){return e.startsWith(`$`)?`jsonpath`:lt(e,t)?`sparql`:st.test(e)?`xpath`:`css`}function lt(e,t=new Map){let n=[],r;for(let i=0;r===void 0;){for(;/\s/.test(e[i]??``);)i++;if(r=t.get(e.length-i),r!==void 0)break;if(n.push(e.length-i),e[i]!==`#`){ot.lastIndex=i,r=ot.test(e)&&dt(e.slice(i),t=>n.push(e.length-i-t));break}let a=e.indexOf(`
`,i),o=e.slice(i,a<0?e.length:a);a<0||ut(o)?r=!1:i=a+1}for(let e of n)t.set(e,r);return r}var ut=e=>/^#(?:[\w-]|\\|[^\0-\x7f])/.test(e)&&j(e,`,`)!==void 0;function dt(e,t){let n=[],r=[],i;A(e,it,0,(e,t)=>{if(i!==void 0)return!0;if(n.push(e),t===`,`)return i=e,!0},(t,n)=>{r.push([t,n]),i===void 0&&ut(e.slice(t,n+1))&&(i=t)});let a=et(e.slice(0,i),r),o=[...a.matchAll(/\{/g)].some(({index:e})=>!E(a,e));if(!o)for(let e of n)t(e);return o}var M={css:O,jsonpath:O,xpath:rt,sparql:it},ft=/^from\(/i,pt=`[A-Za-z_][\\w-]*`,mt=RegExp(`^${pt}$`),ht=new RegExp(pt,`y`);function gt(e,t){return ht.lastIndex=t,ht.exec(e)?.[0]??``}var _t=5,vt=(e,t)=>ft.test(e.slice(t,t+_t))?t+_t:void 0;function yt(e,t=0,n=e.length){let r=vt(e,t),i=r===void 0?-1:e.indexOf(`)`,r);return r===void 0||i<0?void 0:[T(e,r,i),T(e,i+1,n)]}function bt(e,t){let n=yt(e);return n?{source:e.slice(...n[0]),language:ct(e.slice(n[1][0]),t)}:{language:ct(e,t)}}function xt(e){let t=e.source??e.root;return t===void 0?e.selectorText:`from(${t}) ${e.selectorText}`}var St=e=>e===`!`||e===`?`;function Ct(e,t){let n=[],r,i;for(let a=0;;){let o=t(Ze(e.slice(a))),s,c,l=A(e,o.lexis,a,(t,n)=>{if(n===`,`)return s=t,!0;c===void 0&&e.startsWith(`->`,t)&&(c=t)});r===void 0&&({unbalanced:r,unbalancedAt:i}=l);let u=s!==void 0&&n.length===255,d=s!==void 0&&!u?s:e.length;if(n.push({...wt(e,a,d,c,o.lexis),reader:o}),d===e.length)return{branches:n,...r?{unbalanced:r,unbalancedAt:i}:{},...u?{tooMany:u}:{}};a=d+1}}function wt(e,t,n,r,i){let a=T(e,t,n,i),o=T(e,a[0],r??a[1],i);if(r===void 0)return{span:a,query:o};let s=T(e,r+2,a[1]),c=s[1]>s[0]?e[s[1]-1]:void 0,l=St(c)?c:void 0,u=l?T(e,s[0],s[1]-1):s;return{span:a,query:o,...u[1]>u[0]?{alias:u}:{},...l?{cardinality:l}:{}}}function N(e){if(e.length>16384){let t=T(e,0,e.length);return[{span:t,query:t,language:`css`}]}let t=new Map,{branches:n}=Ct(e,e=>{let{language:n}=bt(e,t);return{lexis:M[n],language:n}});return n.map(({span:t,query:n,alias:r,cardinality:i,reader:{language:a}})=>{let o=yt(e,n[0],n[1]),s=o?Tt(e,o[0]):Et(e,n[0]);return{span:t,...s?{source:s}:{},query:o?o[1]:n,language:a,...r?{alias:r}:{},...i?{cardinality:i}:{}}})}function Tt(e,t){let n=e.slice(...t);return{name:n,span:t,closed:!0,valid:mt.test(n)}}function Et(e,t){let n=vt(e,t);if(n===void 0)return;let r=T(e,n,e.length)[0],i=gt(e,r);return{name:i,span:[r,r+i.length],closed:!1,valid:!1}}var Dt=(e,t=0)=>/^closest\(/i.test(e.slice(t,t+8))?t+8:void 0;function Ot(e,t=0,n=e.length){let r=e.slice(0,n),i=j(r.slice(t),`@`),a=i===void 0?void 0:T(e,t+i+1,n),[o,s]=T(e,t,i===void 0?n:t+i,O),c=r[s-1],l=St(c)&&s>o&&!E(r,s-1)?{at:s-1,marker:c}:void 0,u=l?T(e,o,l.at,O)[1]:s,d=Dt(e,o),f=d===void 0?void 0:j(e.slice(o,u),`)`);return{selector:[o,u],...d===void 0||f===void 0?{}:{closest:T(e,d,o+f,O),closestEnd:o+f+1},...l?{cardinality:l}:{},...a?{property:a,propertyAt:t+i}:{}}}var P=Fe(document);function F(e){return P(`b`,{},e)}function I(e,t,n=`${t}s`){return`${e} ${e===1?t:n}`}function L(e,t,n){let r=t;for(;r<e.length&&n.test(e[r]);)r++;return r}function R(e,t,n){return e.lastIndex=n,e.exec(t)?.[0]}var z=`powerfx`;function kt(e){z=e}function At(){return z}var B=new Set;function jt(e){B=new Set(e)}function Mt(){return[...B]}var V=[];function Nt(e){V=e}function Pt(){return V}function H(e){if(z===`powerfx`)return V.find(t=>t.name===e);let t=e.toLowerCase();return V.find(e=>e.name.toLowerCase()===t)}function Ft(e){return H(e)!=null}var It=/[\p{L}_][\p{L}\p{N}_']*/uy,Lt=/[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?/y;function U(e,t=[]){return z===`powerfx`?Ht(e,t):Rt(e,t)}function Rt(e,t=[]){let n=new Set(t),r=[],i=[],a=0,o=0,s=!1,c=null,l=null,u=e=>n.has(e)||r.some(t=>t.names.has(e)),d=e=>s?`t-id`:c==null?u(e)?`t-binding`:Ft(e)?`t-builtin`:`t-unknown`:(c.names.add(e),`t-binding`),f=(e,t)=>{i.push({text:e,cls:t}),e.trim()!==``&&(s=e===`.`)},p=e=>{for(;r.length>0&&r[r.length-1].depth>=e;)r.pop()};for(;a<e.length;){let t=e[a];if(/\s/.test(t)){let t=a;a=L(e,a,/\s/),i.push({text:e.slice(t,a),cls:``});continue}if(t===`{`&&e[a+1]===`-`){let t=e.indexOf(`-}`,a+2),n=t===-1?e.length:t+2;i.push({text:e.slice(a,n),cls:`t-comment`}),a=n;continue}if(t===`'`||t===`"`){let t=a;a=k(e,a),f(e.slice(t,a),`t-str`);continue}if(t===`@`&&(e[a+1]===`'`||e[a+1]===`"`)){let t=a;a=k(e,a+1);let n=e.slice(t,a),r=n.length>2&&n.endsWith(e[t+1]);f(n,d(n.slice(2,r?-1:void 0)));continue}let n=R(Lt,e,a);if(n!=null){a+=n.length,f(n,`t-num`);continue}let s=R(It,e,a);if(s!=null){if(a+=s.length,B.has(s)){f(s,`t-kw`),s===`let`&&(l={depth:o,names:new Set},c=l);continue}f(s,d(s));continue}if(t===`\\`){c={depth:o,names:new Set},f(t,`t-kw`),a++;continue}if(t===`-`&&e[a+1]===`>`){c!=null&&c!==l&&(r.push(c),c=null),f(`->`,`t-punct`),a+=2;continue}if(t===`=`&&c!=null&&c===l&&e[a+1]!==`=`){r.push(l),c=null,l=null,f(t,`t-punct`),a++;continue}(t===`(`||t===`[`)&&o++,(t===`)`||t===`]`)&&(p(o),o=Math.max(0,o-1)),t===`,`&&p(o),f(t,`t-punct`),a++}return i}var zt=/[\p{L}_][\p{L}\p{N}_]*/uy,Bt=new Set([`Filter`,`CountIf`,`ForAll`,`Concat`,`Sort`,`Sum`,`Average`,`Min`,`Max`,`With`]);function W(e,t){let n=e[t],r=t+1;for(;r<e.length;)if(e[r]!==n)r++;else if(e[r+1]===n)r+=2;else return r+1;return e.length}function Vt(e,t){let n=0,r=t+1;for(;r<e.length;){let t=e[r];if(t===`"`&&n>0){r=W(e,r);continue}if(n===0&&(t===`"`||t===`{`||t===`}`)&&e[r+1]===t)r+=2;else if(t===`"`)return r+1;else t===`{`&&n++,t===`}`&&(n=Math.max(0,n-1)),r++}return e.length}function Ht(e,t=[]){let n=new Set(t),r=[],i=[],a=0,o=!1,s=!1,c=null,l=e=>n.has(e)||i.some(t=>t.inFormula&&((t.asName==null?e===`Value`:e===t.asName)||t.fields?.has(e))),u=t=>e.slice(t).trimStart()[0],d=(e,t)=>{if(o||u(t)===`:`&&i.at(-1)?.char===`{`){let t=i.at(-2);return!o&&t?.inFormula===!1&&t.fields?.add(e),`t-id`}if(s){let t=i.findLast(e=>e.scoped);return t!=null&&(t.asName=e),`t-binding`}return u(t)===`(`&&Ft(e)?`t-builtin`:l(e)?`t-binding`:`t-unknown`},f=(e,t,n=null)=>{r.push({text:e,cls:t}),e.trim()!==``&&(o=e===`.`,s=t===`t-kw`&&e===`As`,c=n)};for(;a<e.length;){let t=e[a],n=a;if(/\s/.test(t)){a=L(e,a,/\s/),r.push({text:e.slice(n,a),cls:``});continue}if(t===`/`&&(e[a+1]===`/`||e[a+1]===`*`)){let t=e[a+1]===`/`?e.indexOf(`
`,a):e.indexOf(`*/`,a+2);a=t===-1?e.length:e[a+1]===`/`?t:t+2,r.push({text:e.slice(n,a),cls:`t-comment`});continue}if(t===`"`||t===`$`&&e[a+1]===`"`){a=t===`$`?Vt(e,a+1):W(e,a),f(e.slice(n,a),`t-str`);continue}if(t===`'`){a=W(e,a);let t=e.slice(n,a),r=t.length>1&&t.endsWith(`'`),i=t.slice(1,r?-1:void 0).replaceAll(`''`,`'`);f(t,d(i,a),i);continue}let s=R(Lt,e,a);if(s!=null){a+=s.length,f(s,`t-num`);continue}let l=R(zt,e,a);if(l!=null){a+=l.length,o?f(l,`t-id`):B.has(l)?f(l,`t-kw`):f(l,d(l,a),l);continue}if(t===`(`||t===`[`||t===`{`){let e=t===`(`&&c!=null&&Bt.has(c);i.push({char:t,scoped:e,inFormula:!1,...e&&c===`With`?{fields:new Set}:{}})}if((t===`)`||t===`]`||t===`}`)&&i.pop(),t===`,`){let e=i.at(-1);e?.scoped&&(e.inFormula=!0)}let u=e.slice(a,a+2),p=[`<>`,`<=`,`>=`,`&&`,`||`].includes(u)?u:t;a+=p.length,f(p,`t-punct`)}return r}var Ut=/(?:[\p{L}\p{N}_]|\\[^]?|-(?!>))+/uy;function Wt(e){let t=[],n=0,r=(r,i)=>{i<=0||(t.push({text:e.slice(n,n+i),cls:r}),n+=i)},i=()=>r(``,L(e,n,/\s/)-n),a=(t,a)=>{for(;n<t;)/\s/.test(e[n])?i():a!=null&&n===a[0]?r(`t-alias`,a[1]-n):e.startsWith(`->`,n)?r(`t-punct`,2):r(e[n]===`!`||e[n]===`?`?`t-bang`:`t-punct`,1)};for(let o of N(e))a(o.span[0]),o.source!=null&&(r(`t-sel-fn`,4),r(`t-punct`,1),i(),r(o.source.closed&&!o.source.valid?``:`t-sel-id`,o.source.span[1]-n),i(),e[n]===`)`&&r(`t-punct`,1)),a(o.query[0]),o.language===`css`?Gt(e,n,o.query[1],t):Qt(e,n,o.query[1],o.language,t),n=Math.max(n,o.query[1]),a(o.span[1],o.alias);return a(e.length),t}function Gt(e,t,n,r){let{selector:i,closest:a,cardinality:o,property:s,propertyAt:c}=Ot(e,t,n);Kt(e,t,i[1],a==null?void 0:i[0],r);let l=i[1],u=(t,n)=>{n>l&&r.push({text:e.slice(l,n),cls:t}),l=n};o!=null&&(u(``,o.at),u(`t-bang`,o.at+1)),s!=null&&c!=null&&(u(``,c),u(`t-alias`,c+1),u(``,s[0]),u(`t-alias`,s[1])),u(``,n)}function Kt(e,t,n,r,i){let a=t,o=(t,r)=>{let o=e.slice(a,Math.min(a+r,n));o!==``&&(i.push({text:o,cls:t}),a+=o.length)};for(;a<n;){let t=e[a];if(/\s/.test(t)){o(``,L(e,a,/\s/)-a);continue}if(a===r){o(`t-sel-fn`,7);continue}if(t===`'`||t===`"`){o(`t-str`,k(e,a)-a);continue}if(t===`#`||t===`.`||t===`:`||t===`[`||t===`]`||t===`(`||t===`)`||t===`=`||t===`>`||t===`+`||t===`~`||t===`,`){if(o(t===`#`?`t-sel-id`:`t-punct`,1),t===`#`){let t=R(Ut,e,a);t!=null&&o(`t-sel-id`,t.length)}continue}let n=R(Ut,e,a);if(n!=null){o(i.length>0&&i[i.length-1].text===`:`?`t-sel-fn`:`t-id`,n.length);continue}o(`t-punct`,1)}}var qt={xpath:new Set([`and`,`or`,`div`,`mod`]),sparql:new Set(`select.ask.construct.describe.prefix.base.where.from.named.distinct.reduced.as.filter.optional.union.minus.graph.service.bind.values.order.by.asc.desc.limit.offset.group.having.not.exists.in.a.true.false.undef`.split(`.`))},Jt=/\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/y,Yt=/[\p{L}_](?:[\p{L}\p{N}_.]|-(?!>))*/uy,Xt=/(?:[\p{L}_][\p{L}\p{N}_-]*)?:[\p{L}\p{N}_-]*|[\p{L}_][\p{L}\p{N}_-]*/uy,Zt=/[?$][\p{L}\p{N}_]+/uy;function Qt(e,t,n,r,i){let a=t,o=(t,r)=>{let o=e.slice(a,Math.min(a+r,n));i.push({text:o,cls:t}),a+=o.length},s=t=>R(t,e,a),c=qt[r];for(;a<n;){let t=e[a];if(/\s/.test(t)){o(``,L(e,a,/\s/)-a);continue}if(t===`'`||t===`"`){o(`t-str`,k(e,a,M[r])-a);continue}if(r===`sparql`){let n=t===`<`||t===`#`?tt(e,a,M.sparql):void 0,r=n===void 0?t===`?`||t===`$`?s(Zt)?.length:void 0:n-a;if(r!==void 0){o(t===`<`?`t-str`:t===`#`?`t-comment`:`t-alias`,r);continue}}if(r===`jsonpath`&&(t===`$`||t===`@`)){o(`t-kw`,1);continue}let n=/\d/.test(t)?s(Jt):void 0;if(n!=null){o(`t-num`,n.length);continue}let i=s(r===`sparql`?Xt:Yt);if(i!=null&&i.length>0){let t=e.slice(a+i.length).trimStart(),n=t.startsWith(`(`)||r===`xpath`&&t.startsWith(`::`);o(c?.has(i.toLowerCase())?`t-kw`:n&&r!==`sparql`?`t-sel-fn`:`t-id`,i.length);continue}o(`t-punct`,1)}}var $t=[],en=[],tn=[],G=[];function nn(e){$t=e}function rn(e){en=e}function an(e){tn=e}function on(e){G=e}var sn={haskell:/[\p{L}\p{N}_']*$/u,powerfx:/[\p{L}\p{N}_]*$/u},cn={haskell:/([\p{L}_][\p{L}\p{N}_']*)\.$/u,powerfx:/(?:([\p{L}_][\p{L}\p{N}_]*)|'((?:[^']|'')*)')\.$/u},ln={haskell:`@`,powerfx:`'`};function un(e){return(t,n,r=!1)=>{let i=t.slice(0,n),a=At(),o=U(i).at(-1);if(o!=null&&(o.cls===`t-str`||o.cls===`t-comment`||o.text.startsWith(ln[a])))return null;let s=sn[a].exec(i)[0],c=n-s.length,l=cn[a].exec(i.slice(0,c));if(l!=null){let t=l[1]??l[2].replaceAll(`''`,`'`);return K((e().find(e=>e.alias===t)?.properties??[]).map(e=>({label:e,kind:`property`})),s,c)}return s===``&&!r?null:K([...e().map(e=>({label:e.alias,kind:`alias`,...v(`detail`,e.selectorText)})),...Pt().map(e=>({label:e.name,kind:`builtin`,...v(`detail`,e.signature),...v(`doc`,e.doc)})),...Mt().map(e=>({label:e,kind:`keyword`}))],s,c)}}var dn=/#([\p{L}\p{N}_-]*)$/u,fn=/^(?:[^@]*\s)?[^@\s]*\.([\p{L}\p{N}_-]*)$/u,pn=/^[\p{L}\p{N}_]*$/u,mn=/^\$\.(\w*)$/u;function hn(){return(e,t)=>{let n=e.slice(0,t),r=N(n).at(-1);if(r.source?.closed===!1&&r.source.span[1]===t)return K(G.filter(({name:e})=>mt.test(e)).map(({name:e})=>({label:e,kind:`source`})),r.source.name,r.source.span[0]);let i=r.source?.valid?mn.exec(n.slice(r.query[0])):null;if(i!=null)return K((G.find(({name:e})=>e===r.source.name)?.keys??[]).map(e=>({label:e,kind:`property`})),i[1],t-i[1].length);if(Wt(n).at(-1)?.cls===`t-str`)return null;let a=dn.exec(n);if(a!=null)return K($t.map(e=>({label:e,kind:`id`})),a[1],t-a[1].length);if(r.language!==`css`||r.query[1]!==t)return null;let{property:o}=Ot(n,r.query[0],t);if(o!=null){let e=n.slice(...o);return o[1]===t&&pn.test(e)?K(tn.map(e=>({label:e,kind:`property`})),e,o[0]):null}let s=fn.exec(n.slice(r.query[0]));return s==null?null:K(en.map(e=>({label:e,kind:`class`})),s[1],t-s[1].length)}}function K(e,t,n){let r=t.toLowerCase(),i=e.filter(e=>e.label.toLowerCase().startsWith(r)&&e.label!==t);return i.length===0?null:{from:n,candidates:i.slice(0,100)}}function gn(e,t){let n=[],r=null,i=0;for(let a of U(e)){if(i>=t)break;i+=a.text.length,a.cls===`t-punct`&&(a.text===`(`||a.text===`[`||a.text===`{`?n.push({name:a.text===`(`?r:null,parameter:0}):a.text===`)`||a.text===`]`||a.text===`}`?n.pop():a.text===`,`&&n.length>0&&n[n.length-1].parameter++),a.text.trim()!==``&&(r=a.cls===`t-builtin`?a.text:null)}for(let e of[...n].reverse()){let t=e.name==null?void 0:H(e.name);if(t!=null)return{builtin:t,parameter:e.parameter}}return null}function _n(e,t,n){if(t.includes(`t-builtin`)){let t=H(e);return t==null?``:[t.signature??t.name,t.doc].filter(e=>e!=null).join(` — `)}if(t.includes(`t-binding`)){let t=n.find(t=>t.alias===e);if(t?.selectorText==null)return``;let r=xt({...t,selectorText:t.selectorText}),i=t.source==null?`element`:`value`;return t.count==null?r:`${r} · ${I(t.count,i)}`}return``}function vn(e,t=globalThis){if(typeof t.requestAnimationFrame==`function`){let n=t.requestAnimationFrame(()=>e());return()=>t.cancelAnimationFrame(n)}let n=t.setTimeout(e,16);return()=>t.clearTimeout(n)}function yn(e,t){let n,r,i=0;return Object.assign((...a)=>{let o=n===void 0;if(n=a,!o)return;let s=i;r=e(()=>{if(s!==i)return;let e=n;n=r=void 0,t(...e)})},{cancel:()=>{typeof r==`function`&&r(),n=r=void 0,i++}})}function bn(e,t){let n,r=()=>clearTimeout(n);return Object.assign((...i)=>{r(),n=setTimeout(()=>t(...i),e)},{cancel:r})}function xn(e){return{label:e.label,sink:e.sink,gone:e.gone===!0,definition:e.definition??null,overrides:e.overrides===!0,others:e.others??[]}}function Sn(e){let t=y(e);return{formulaId:e.formulaId,...xn(e),text:t,baseline:t,conflict:null,draftSeq:0,sentSeq:0,analysis:null,lastResult:null,lastAliases:[],pending:null,pendingWrite:null,commitError:null,focused:!1,connection:`connected`}}function q(e){return!b(e.text,e.baseline)}function J(e){return e.analysis!=null&&e.analysis.draftSeq===e.draftSeq}function Cn(e){return J(e)?e.analysis.selectorError==null&&e.analysis.expressionError==null:null}function Y(e){return e.analysis?.slow===!0}function X(e){return!J(e)&&e.sentSeq===e.draftSeq}var wn=`Checking…`,Z=`Not checked yet: Apply checks it first`;function Tn(e){let t=$(e);return t===wn||t===Z}function En(e){return $(e)===Z}var Dn={connecting:`Connecting to the page…`,lost:`The page is not answering`,gone:`The page is gone`,incompatible:`The page runs another version of the editor`},Q=e=>e.connection===`connected`&&!e.gone&&e.sink.kind!==`denied`;function $(e){if(e.connection!==`connected`)return Dn[e.connection];if(e.gone)return`The element is no longer in the page`;if(e.sink.kind===`denied`)return`The write policy does not permit '${e.sink.name}'`;if(e.pending!=null)return`Writing…`;if(e.conflict!=null)return`The page changed: keep your edits or take the page's first`;if(!q(e))return`Nothing has changed`;let t=Cn(e);return t==null?Y(e)&&!X(e)?Z:wn:t?null:`The draft does not parse`}function On(e){return $(e)==null}function kn(e,t,n){return n?t!=null&&q(e)?`the page shows ${t}; Apply would change it`:Y(e)?`evaluated in the page when last checked, nothing written`:`evaluated in the page, nothing written`:En(e)?`not checked yet`:`checking…`}function An(e){return e.conflict==null?e.commitError==null?null:[`not applied`,e.commitError]:[`page changed`,`The page changed this formula meanwhile`]}function jn(e,t){let n=y(t),r={...e,...xn(t)},i={...r,baseline:n,conflict:null};return b(n,e.text)?i:q(e)?{...r,conflict:b(n,e.baseline)?null:n}:Mn(i,n)}function Mn(e,t){let n={...e,text:t,draftSeq:e.draftSeq+1,commitError:null};return e.conflict!=null&&b(t,e.conflict)?{...n,baseline:e.conflict,conflict:null}:n}function Nn(e){return e.sentSeq===e.draftSeq?e:{...e,sentSeq:e.draftSeq}}function Pn(e,t){return t.draftSeq<(e.analysis?.draftSeq??-1)?e:{...e,analysis:t,lastResult:t.result??e.lastResult,lastAliases:t.selectorError==null?t.bindings.map(e=>e.alias):e.lastAliases}}function Fn(e,t){return{...e,pending:{requestId:t,text:e.text},commitError:null}}function In(e,t){return{...e,pendingWrite:{requestId:t},commitError:null}}function Ln(e,t,n,r){return e.pendingWrite?.requestId===t?{...e,pendingWrite:null,commitError:n?null:r??Rn}:e.pending?.requestId===t?n?{...e,baseline:e.pending.text,pending:null,commitError:null}:{...e,pending:null,commitError:r??Rn}:e}var Rn=`The page did not take the change`;function zn(e,t){return e.conflict==null?e:t===`page`?Mn({...e,baseline:e.conflict,conflict:null},e.conflict):{...e,baseline:e.conflict,conflict:null}}var Bn=`/*
 * The design tokens and the control styles both editor windows share, the formula editor's and the SVG editor's.
 * Each window is written into a blank document with no file of its own to link, so the editors import this as
 * text. \`:root, :host\` makes the tokens reach a document and, through it, every shadow root inside, and a
 * component that is the host of its own shadow root (mmr-svg-editor) as well.
 */
:root, :host {
    color-scheme: light dark;

    --bg: #fbfbfa;
    --panel: #ffffff;
    --ink: #1d1d1f;
    --muted: #6b6b70;
    --line: #d9d9de;
    --accent: #2d5cd4;
    --accent-ink: #ffffff;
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

    --font: system-ui, -apple-system, "Segoe UI", sans-serif;
    --mono: "Cascadia Mono", Consolas, "SF Mono", ui-monospace, monospace;
    --font-size: 13px;
    --font-size-small: 12px;
    --radius: 3px;
    --accent-tint: color-mix(in srgb, var(--accent) 20%, transparent);
    --focus-ring: 2px solid var(--accent);
    --shadow: 0 4px 12px rgba(0, 0, 0, .15);

    /* What the @mmr/web-components-* elements read, so the canvas and its elements, inside the editor, follow the same tokens */
    --mmr-accent: var(--accent);
    --mmr-accent-text: var(--accent-ink);
    --mmr-focus-ring: var(--focus-ring);
    --mmr-danger: var(--bad);
}

@media (prefers-color-scheme: dark) {
    :root, :host {
        --bg: #1a1a1c;
        --panel: #232326;
        --ink: #ededf0;
        --muted: #9a9aa2;
        --line: #3a3a40;
        --accent: #7aa2ff;
        --accent-ink: #10162b;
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

/* ---------- controls ---------- */

/* :where() keeps these at the lowest specificity, so an editor's own rule for a control, however plain, wins */
:where(button) {
    font: inherit;
    padding: 3px 10px;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--panel);
    color: var(--ink);
    cursor: pointer;
}

:where(button:hover:not(:disabled)) { border-color: var(--accent); }
:where(button.primary) { border-color: var(--accent); background: var(--accent); color: var(--accent-ink); }
:where(button:disabled) { opacity: .45; cursor: default; }
:where(button, input, select, textarea):focus-visible { outline: var(--focus-ring); outline-offset: 1px; }

:where(input, select, textarea) {
    font: inherit;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg);
    color: var(--ink);
}

:where(code, pre, textarea.code) { font-family: var(--mono); }

/* The small head that titles a group of controls */
.section-title {
    margin: 0;
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: .03em;
    color: var(--muted);
}
`,Vn=`/*
 * The editor window's stylesheet, on the tokens and controls of @mmr/editor-window/editor-theme.css. The window is
 * written into a blank document with no file of its own to link, so ui.ts imports both as text.
 */
* { box-sizing: border-box; }

html, body { height: 100%; }

body {
    margin: 0;
    background: var(--panel);
    color: var(--ink);
    font: var(--font-size)/1.45 var(--font);
    display: flex;
    flex-direction: column;
}

code, .field pre, .field textarea { font-family: var(--mono); font-size: var(--font-size); }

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
    border-radius: var(--radius);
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

/* The selector: a field per branch, each with its remove button. */
.branches { display: flex; flex-direction: column; gap: 4px; }
.branch { display: flex; align-items: flex-start; gap: 4px; }
.branch .field { flex: 1; min-width: 0; }
.branch button.remove { border: 0; background: none; color: var(--muted); padding: 6px 4px; cursor: pointer; }
.branch button.remove:hover:not(:disabled) { color: var(--bad); }
.branch button.remove:disabled { visibility: hidden; }
.selectors > button.link { margin-top: 4px; }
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
.field:focus-within { outline: var(--focus-ring); outline-offset: 1px; }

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
.strip.conflict .theirs { flex-basis: 100%; }
.strip.properties .new-formula { width: 12em; font: inherit; }
.strip.conflict .theirs code { color: var(--ink); white-space: pre-wrap; }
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
.result .link { margin-inline-start: auto; }
.result .link[aria-pressed="true"] { font-weight: 600; }

.trace { display: flex; flex-direction: column; padding-top: 4px; font-size: 12px; color: var(--muted); }
.trace:empty { display: none; }
.trace .step {
    display: flex; gap: 10px; align-items: baseline; text-align: start;
    font: inherit; color: inherit; background: none; border: 0; padding-block: 1px; cursor: pointer;
}
.trace .step:hover, .trace .step:focus-visible { background: var(--panel); }
.trace code { font-family: var(--mono); color: var(--ink); }
.trace .value { font-family: var(--mono); }
.trace .value.bad { color: var(--bad); }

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
/* The copy starts from a browser's defaults, as the page does, not from the editor's colours; the page's own
   :host rules (its body, html and :root) override these, and without the page's styles the editor's apply. */
.mirror-root { color-scheme: normal; color: CanvasText; background: Canvas; }
.mirror-root:has(> .mirror-frame > .mirror.plain) { color-scheme: light dark; color: var(--ink); background: var(--bg); }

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
 * \`contain\` makes the frame the containing block of whatever the page's CSS fixes to the viewport
 * (a toolbar, a toast), and clips it, so page content cannot cover the editor's own controls. It is
 * on the frame around the mirror, not on the mirror: that is the shadow host, whose box the page's
 * CSS reaches through \`:host\`, and an !important declaration there beats this sheet.
 */
.mirror-frame { overflow-x: auto; contain: layout paint; }
.mirror { padding: 18px 10px 10px; pointer-events: none; user-select: text; }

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
.card:not(.focused) > .pane, .card:not(.focused) > .strip.conflict, .card:not(.focused) > .strip.references { display: none; }
.card-head .summary { display: none; font-family: var(--mono); color: var(--muted); }
.card:not(.focused) .card-head .summary:not(:empty) { display: inline; }
.card:not(.focused) .card-head .summary::before { content: "= "; }
.card-head .flag { display: none; color: var(--warn); font-size: 12px; }
.card:not(.focused) .card-head .flag:not(:empty) { display: inline; }
.card.dirty .card-head .card-target::after { content: " •"; color: var(--accent); }

.strip.references { align-items: flex-start; }
.strip.references details { display: flex; flex-direction: column; }
.strip.references details[open] { flex-basis: 100%; }
.strip.references summary { cursor: pointer; color: var(--muted); }
.strip.references details button.link { display: block; margin: 2px 0 0 14px; font-family: var(--mono); color: var(--accent); }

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

/* ---------- completion and signature help ---------- */

/* Holds a zero-width space, so it is one line tall and the list opens under the line, not on its descenders */
.caret-marker { display: inline; }

.completions {
    position: absolute;
    z-index: 2;
    margin: 0;
    padding: 2px 0;
    list-style: none;
    min-width: 12em;
    max-width: 100%;
    max-height: 12em;
    overflow: auto;
    background: var(--panel);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    font-size: 12.5px;
}

.completions li { display: flex; gap: 10px; padding: 2px 8px; cursor: pointer; }
.completions li.active { background: var(--accent-tint); }
.completions .name { font-family: var(--mono); }
.completions .name.alias, .completions .name.id, .completions .name.class { color: var(--tok-binding); }
.completions .name.builtin, .completions .name.source { color: var(--tok-builtin); }
.completions .name.keyword { color: var(--tok-keyword); }
.completions .detail { margin-left: auto; color: var(--muted); font-family: var(--mono); white-space: nowrap; }

.strip.signature code { font-family: var(--mono); color: var(--ink); }
.strip.signature b { color: var(--accent); }
.strip.signature .doc { color: var(--muted); }

.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}

/* ---------- the readers of a mirrored element ---------- */

.preview-body { position: relative; }

.readers {
    position: absolute;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 4px;
    padding: 4px 8px;
    background: var(--panel);
    border: 1px solid var(--line);
    box-shadow: 0 2px 6px rgb(0 0 0 / 15%);
    font-size: 12px;
}
.readers[hidden] { display: none; }
.readers .readers-title { color: var(--muted); }
.readers button.link { font-family: var(--mono); color: var(--accent); text-align: start; }
`,Hn=`data-fx-sel-`,Un=`data-fx-expr-`,Wn=`data-fx-offset-`;function Gn(e,t){return e.length>t?`${e.slice(0,t)}…`:e}var Kn={"(":`)`,"[":`]`,"{":`}`,"'":`'`,'"':`"`},qn=/[\p{L}\p{N}_']/u,Jn=new Set([`)`,`]`,`}`]),Yn=class{constructor(e,t,n){this.tokenize=e,this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.bracketMarks=[],this.tokenizeKey=null,this.lastTokens=null,this.replacing=!1,this.backdrop=P(`pre`,{attrs:{"aria-hidden":`true`}}),this.input=P(`textarea`,{spellcheck:!1,rows:1,autocapitalize:`off`,attrs:{autocomplete:`off`}}),this.element=P(`div`,{class:`field`},this.backdrop,this.input),this.input.addEventListener(`input`,()=>{this.forgetAnalysis(),this.markBrackets(),this.render(),t(this.input.value),n.onCaretMove?.()}),this.input.addEventListener(`scroll`,()=>{this.backdrop.scrollTop=this.input.scrollTop,this.backdrop.scrollLeft=this.input.scrollLeft});for(let e of[`keyup`,`click`,`focus`])this.input.addEventListener(e,()=>{this.markBrackets(!0),n.onCaretMove?.()});this.input.addEventListener(`blur`,()=>{this.bracketMarks=[],this.render()}),this.input.addEventListener(`keydown`,e=>this.onKeydown(e,n))}get value(){return this.input.value}set value(e){this.input.value!==e&&(this.input.value=e,this.setAnalysis(null,null))}retokenizeWith(e,t){t!==this.tokenizeKey&&(this.tokenizeKey=t,this.tokenize=e,this.render())}setAnalysis(e,t,n=[]){this.hostTokens=e,this.errorSpan=t,this.warningSpans=n,this.render()}forgetAnalysis(){this.hostTokens=null,this.errorSpan=null,this.warningSpans=[]}setInvalid(e){this.element.classList.toggle(`invalid`,e),this.input.setAttribute(`aria-invalid`,String(e))}focus(){this.input.focus()}select(e){this.input.focus(),this.input.setSelectionRange(e[0],Math.max(e[0],e[1]))}replace(e,t,n){this.input.focus(),this.input.setSelectionRange(e,t),this.replacing=!0;try{Xn(this.input,n)}finally{this.replacing=!1}}caretRect(){let e=P(`span`,{class:`caret-marker`},`​`),t=this.input.selectionEnd;for(let n of[...this.backdrop.childNodes]){let r=n.textContent?.length??0;if(t>r){t-=r;continue}let i=n.firstChild??n;i instanceof Text&&t<i.length?i.splitText(t).before(e):n.after(e);break}e.isConnected||this.backdrop.append(e);let n={left:e.offsetLeft,top:e.offsetTop,bottom:e.offsetTop+e.offsetHeight},r=e.parentNode;return e.remove(),r.normalize(),n}spanAt(e,t){let n=(document.elementsFromPoint?.(e,t)??[]).find(e=>e.parentElement===this.backdrop);return n instanceof HTMLElement?n:null}wordAt(e){let t=0;for(let n=e.previousSibling;n!=null;n=n.previousSibling)t+=n.textContent?.length??0;let n=this.input.value,r=t+(e.textContent?.length??0);for(;t>0&&qn.test(n[t-1]);)t--;for(;r<n.length&&qn.test(n[r]);)r++;return n.slice(t,r)}onKeydown(e,t){if(e.isComposing)return;if(e.key===`Enter`&&(e.ctrlKey||e.metaKey)){e.preventDefault(),t.onApplyAll();return}if(e.key===`Enter`&&!e.shiftKey&&!e.altKey){t.onEnter()&&e.preventDefault();return}if(e.key===`Escape`){e.preventDefault(),t.onRevert();return}if(e.ctrlKey||e.metaKey||e.altKey)return;let{selectionStart:n,selectionEnd:r,value:i}=this.input,a=i[r]??``;if((Jn.has(e.key)||e.key===`'`||e.key===`"`)&&n===r&&a===e.key){e.preventDefault(),this.input.setSelectionRange(r+1,r+1),this.markBrackets(!0);return}let o=Kn[e.key];if(o!=null&&n===r&&(a===``||/[\s)\]},]/.test(a))){let t=i[n-1]??``;if((e.key===`'`||e.key===`"`)&&/[\p{L}\p{N}_]/u.test(t))return;e.preventDefault(),Xn(this.input,e.key+o),this.input.setSelectionRange(n+1,n+1)}}markBrackets(e=!1){let t=[],{selectionStart:n,selectionEnd:r,value:i}=this.input;if(n===r&&document.activeElement===this.input){let e=this.tokensOf(i);for(let r of[n-1,n]){let n=Qn(e,r);if(n!=null){t.push({span:[r,r+1],cls:`t-bracket`},{span:[n,n+1],cls:`t-bracket`});break}}}let a=t.length!==this.bracketMarks.length||t.some((e,t)=>e.span[0]!==this.bracketMarks[t].span[0]);this.bracketMarks=t,e&&a&&this.render()}tokensOf(e){let t=this.lastTokens;if(t?.text===e&&t.tokenize===this.tokenize)return t.tokens;let n=this.tokenize(e);return this.lastTokens={text:e,tokenize:this.tokenize,tokens:n},n}render(){let e=this.input.value,t=this.hostTokens==null?this.tokensOf(e):$n(e,this.hostTokens);for(let e of this.bracketMarks)t=er(t,e.span,e.cls);for(let e of this.warningSpans)t=er(t,e,`t-warning`);this.errorSpan!=null&&(t=tr(t,this.errorSpan)),this.backdrop.replaceChildren(...t.map(e=>P(`span`,{class:e.cls||void 0},e.text)),`
`)}};function Xn(e,t){typeof document.execCommand==`function`&&document.execCommand(`insertText`,!1,t)||(e.setRangeText(t,e.selectionStart,e.selectionEnd,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0})))}var Zn=new Set([`(`,`[`,`{`]);function Qn(e,t){let n=[],r=0;for(let t of e)t.cls===`t-punct`&&(Zn.has(t.text)||Jn.has(t.text))&&n.push({char:t.text,at:r}),r+=t.text.length;let i=n.findIndex(e=>e.at===t);if(i<0)return null;let a=Zn.has(n[i].char),o=0;for(let e=i;e>=0&&e<n.length;e+=a?1:-1)if(o+=Zn.has(n[e].char)===a?1:-1,o===0)return n[e].at;return null}function $n(e,t){let n=[],r=0;for(let i of[...t].sort((e,t)=>e.start-t.start)){let t=Math.max(i.start,r),a=Math.min(i.end,e.length);a<=t||(t>r&&n.push({text:e.slice(r,t),cls:``}),n.push({text:e.slice(t,a),cls:i.cls}),r=a)}return r<e.length&&n.push({text:e.slice(r),cls:``}),n}function er(e,[t,n],r){let i=[],a=0;for(let o of e){let e=a,s=a+o.text.length;if(a=s,s<=t||e>=n){i.push(o);continue}let c=[e,Math.max(e,t),Math.min(s,n),s];for(let t=0;t<3;t++){let n=o.text.slice(c[t]-e,c[t+1]-e);n!==``&&i.push({text:n,cls:t===1?`${o.cls} ${r}`.trim():o.cls})}}return i}function tr(e,[t,n]){return t>=e.reduce((e,t)=>e+t.text.length,0)?[...e,{text:` `,cls:`t-error`}]:er(e,[t,n>t?n:t+1],`t-error`)}var nr=class{constructor(e,t,n){this.field=e,this.source=t,this.status=P(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.completion=null,this.active=0,this.list=P(`ul`,{id:n,class:`completions`,hidden:!0,attrs:{role:`listbox`,"aria-label":`Completions`}});let r=e.input;r.setAttribute(`aria-autocomplete`,`list`),r.setAttribute(`aria-controls`,n),r.setAttribute(`aria-expanded`,`false`),e.element.append(this.list,this.status),r.addEventListener(`input`,t=>e.replacing||t.inputType?.startsWith(`history`)?this.hide():this.refresh()),r.addEventListener(`blur`,()=>this.hide()),r.addEventListener(`click`,()=>this.hide()),r.addEventListener(`keydown`,e=>this.onKeydown(e),{capture:!0})}refresh(e=!1){let{selectionStart:t,selectionEnd:n,value:r}=this.field.input;if(this.completion=t===n?this.source(r,n,e):null,this.completion==null)return this.hide();this.list.replaceChildren(...this.completion.candidates.map((e,t)=>this.option(e,t)));let i=this.field.caretRect();this.list.hidden=!1;let a=Math.max(0,Math.min(i.left,this.field.element.clientWidth-this.list.offsetWidth));Object.assign(this.list.style,{left:`${a}px`,top:`${i.bottom}px`}),this.field.input.setAttribute(`aria-expanded`,`true`);let o=this.completion.candidates.length;this.status.textContent=I(o,`suggestion`),this.highlight(0)}option(e,t){return P(`li`,{id:`${this.list.id}-${t}`,title:e.doc??``,attrs:{role:`option`,"aria-selected":`false`},on:{pointerdown:e=>{e.preventDefault(),this.active=t,this.take()}}},P(`span`,{class:`name ${e.kind}`},e.label),P(`span`,{class:`visually-hidden`},`, ${e.kind}`),e.detail==null?null:P(`span`,{class:`detail`},e.detail))}highlight(e){let t=(e,t)=>{e?.classList.toggle(`active`,t),e?.setAttribute(`aria-selected`,String(t))};t(this.list.children[this.active],!1),this.active=e;let n=this.list.children[e];t(n,!0),this.field.input.setAttribute(`aria-activedescendant`,n.id),n.scrollIntoView?.({block:`nearest`})}hide(){this.completion!=null&&(this.completion=null,this.list.hidden=!0,this.list.replaceChildren(),this.status.textContent=``,this.field.input.setAttribute(`aria-expanded`,`false`),this.field.input.removeAttribute(`aria-activedescendant`))}onKeydown(e){if(e.isComposing)return;if(e.key===` `&&e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey)return e.preventDefault(),this.refresh(!0);if(this.completion==null)return;let t=()=>{e.preventDefault(),e.stopImmediatePropagation()};switch(e.key){case`ArrowDown`:case`ArrowUp`:{if(e.altKey||e.ctrlKey||e.metaKey)return;let n=this.completion.candidates.length;return this.highlight((this.active+(e.key===`ArrowDown`?1:n-1))%n),t()}case`Tab`:case`Enter`:return e.shiftKey||e.ctrlKey||e.metaKey||e.altKey?void 0:(this.take(),t());case`Escape`:return this.hide(),t();case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:return this.hide()}}take(){let{from:e,candidates:t}=this.completion,n=t[this.active];this.hide(),this.field.replace(e,this.field.input.selectionEnd,n.label)}};function rr({builtin:e,parameter:t}){let n=e.signature??`${e.name}()`,r=/^([^(]*)\((.*)\)$/s.exec(n),i=P(`code`,{});if(r==null)i.textContent=n;else{let e=r[2]===``?[]:r[2].split(`,`).map(e=>e.trim()),n=e.at(-1)?.endsWith(`...`)?Math.min(t,e.length-1):t;i.append(r[1],`(`),e.forEach((e,t)=>{t>0&&i.append(`, `),i.append(t===n?P(`b`,{},e):e)}),i.append(`)`)}return[i,...e.doc==null?[]:[P(`span`,{class:`doc`},e.doc)]]}var ir=`, `,ar=class{constructor(e,t){this.newField=e,this.onRemove=t,this.list=P(`div`,{class:`branches`}),this.rows=[],this.lead=``,this.trail=``,this.invalid=!1,this.errorSpan=null,this.element=P(`div`,{class:`selectors`},this.list,P(`button`,{class:`link`,textContent:`+ Add selector`,title:`Add a field for another branch`,on:{click:()=>this.add().focus()}})),this.add()}get fields(){return this.rows.map(e=>e.field)}get value(){return this.lead+this.placed().map(({row:e},t)=>(t===0?``:e.separator)+e.field.value).join(``)+this.trail}set value(e){if(e===this.value)return;let t=N(e).filter(({span:e})=>e[1]>e[0]);this.lead=e.slice(0,t[0]?.span[0]??e.length),this.trail=t.length===0?``:e.slice(t[t.length-1].span[1]);let n=Math.max(1,t.length);for(;this.rows.length<n;)this.add();for(let e of this.rows.splice(n))e.element.remove();this.rows.forEach((n,r)=>{let i=t[r];n.field.value=i==null?``:e.slice(...i.span),n.separator=r===0||i==null?ir:e.slice(t[r-1].span[1],i.span[0])}),this.renderRemovable()}fieldForAppend(){let e=this.rows[this.rows.length-1];return e.field.value===``?e.field:this.add()}holds(e){return this.rows.some(t=>t.field===e)}focus(){this.rows[0].field.focus()}setInvalid(e){this.invalid=e,this.markInvalid()}setAnalysis(e,t){this.errorSpan=e;let n=e==null?null:this.locate(e),r=t.map(e=>this.locate(e));for(let e of this.rows){let t=r.filter(t=>t.row===e).map(e=>e.span);e.field.setAnalysis(null,n?.row===e?n.span:null,t)}this.markInvalid()}select(e){let{row:t,span:n}=this.locate(e);t.field.select(n)}markInvalid(){let e=this.errorSpan==null?null:this.locate(this.errorSpan).row;for(let t of this.rows)t.field.setInvalid(this.invalid&&(e==null||e===t))}placed(){let e=this.lead.length;return this.rows.filter(e=>e.field.value!==``).map((t,n)=>{n>0&&(e+=t.separator.length);let r=e;return e+=t.field.value.length,{row:t,start:r}})}locate([e,t]){let n=this.placed(),{row:r,start:i}=n.findLast(t=>t.start<=e)??n[0]??{row:this.rows[0],start:0},a=r.field.value.length,o=e=>Math.min(a,Math.max(0,e-i));return{row:r,span:[o(e),Math.max(o(e),o(t))]}}add(){let e=this.newField(),t=P(`button`,{class:`remove`,textContent:`✕`,title:`Remove this selector`,attrs:{"aria-label":`Remove this selector`},on:{click:()=>this.remove(n)}}),n={field:e,remove:t,separator:ir,element:P(`div`,{class:`branch`},e.element,t)};return this.rows.push(n),this.list.append(n.element),this.renderRemovable(),e}remove(e){let t=this.value;this.rows=this.rows.filter(t=>t!==e),e.element.remove(),this.renderRemovable(),this.focus(),this.value!==t&&this.onRemove()}renderRemovable(){for(let e of this.rows)e.remove.disabled=this.rows.length===1}};function or(e,t,n){let r=new Map,i=0;for(let n of U(e,t))n.cls===`t-unknown`&&m(r,n.text,()=>[]).push(i),i+=n.text.length;return n.flatMap(({span:t,suggestion:n})=>{if(t==null||n==null)return[];let i=e.slice(...t),a=r.get(i);return a==null?[]:[{name:i,replacement:n,at:a}]})}var sr=class{constructor(e,t){this.formulaId=e,this.events=t,this.title=P(`span`,{class:`card-target`}),this.summary=P(`span`,{class:`summary`}),this.flag=P(`span`,{class:`flag`}),this.sink=P(`span`,{class:`sink`}),this.applyButton=P(`button`,{class:`primary`,textContent:`Apply`,on:{click:()=>this.applyNowOrWhenChecked()}}),this.checkButton=P(`button`,{textContent:`Check`,title:`This formula took over 2 seconds to check, so it is checked only on Check or Apply`,on:{click:()=>this.events.onCheck(this.formulaId)}}),this.closeButton=P(`button`,{class:`close`,textContent:`✕`,on:{click:()=>this.events.onClose(this.formulaId)}}),this.conflictStrip=P(`div`,{class:`strip conflict`}),this.definitionStrip=P(`div`,{class:`strip`}),this.propertyStrip=P(`div`,{class:`strip properties`}),this.newProperty=P(`input`,{class:`new-formula`,placeholder:`New formula…`,title:`A property of this element to write a formula for (class:name, disabled, …); Enter opens it`,on:{keydown:e=>{e.key===`Enter`&&this.newProperty.value.trim()!==``&&(this.events.onOpenProperty(this.formulaId,this.newProperty.value.trim()),this.newProperty.value=``)}}}),this.referencesStrip=P(`div`,{class:`strip references`}),this.bindingStrip=P(`div`,{class:`strip`}),this.pickButton=P(`button`,{textContent:`Pick in page`,title:`Press an element in the page to add a branch that matches it; Escape in the page cancels`,attrs:{"aria-pressed":`false`},on:{click:()=>this.setPicking(!this.picking,!0)}}),this.pickStrip=P(`div`,{class:`strip pick`}),this.selectorError=P(`div`,{class:`strip error`}),this.selectorWarnings=P(`div`,{class:`strip warning`}),this.signatureStrip=P(`div`,{class:`strip signature`}),this.signatureStatus=P(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.expressionHint=P(`div`,{class:`strip`}),this.suggestions=P(`div`,{class:`strip suggestions`}),this.expressionError=P(`div`,{class:`strip error`}),this.expressionWarnings=P(`div`,{class:`strip warning`}),this.commitError=P(`div`,{class:`strip error`}),this.resultValue=P(`span`,{class:`value`}),this.resultNote=P(`span`,{class:`note`}),this.explainButton=P(`button`,{class:`link`,textContent:`Explain`,title:`Show what each part of the expression evaluates to`,attrs:{"aria-pressed":`false`},on:{click:()=>this.toggleExplain()}}),this.traceList=P(`div`,{class:`trace`}),this.explaining=!1,this.offsetLine=P(`div`,{class:`strip offset`}),this.offsetField=P(`input`,{type:`number`,step:`any`,title:`${Wn}*: added to the result in the page. 0 removes it.`,on:{change:()=>this.events.onSetOffset(this.formulaId,Number(this.offsetField.value)||0)}}),this.state=null,this.drawn=void 0,this.drawnWritable=!1,this.bound=[],this.hoveredAlias=null,this.picking=!1,this.picked=null;let n=()=>this.events.onEdit(this.formulaId,this.text),r=e=>({onEnter:()=>this.applyNowOrWhenChecked(),onApplyAll:()=>this.events.onApplyAll(),onRevert:()=>this.revert(e),...e===`expression`?{onCaretMove:()=>this.renderSignature()}:{}}),i=0,a=()=>{let t=new Yn(Wt,n,r(`selector`)),a=++i;return new nr(t,hn(),`${e}-selector-completions${a===1?``:`-${a}`}`),this.describe(`selector`,t.input),t};this.fields={selector:new ar(a,n),expression:new Yn(e=>U(e),n,r(`expression`))},this.describe(`expression`,this.fields.expression.input),new nr(this.fields.expression,un(()=>this.bound),`${e}-expression-completions`);let o=this.fields.expression;o.input.addEventListener(`pointermove`,e=>{let t=o.spanAt(e.clientX,e.clientY),n=t==null?``:o.wordAt(t);o.input.title=t==null?``:_n(n,[...t.classList],this.bound);let r=t?.classList.contains(`t-binding`)&&this.bound.some(e=>e.alias===n&&e.selectorText!=null)?n:null;this.hoverAlias(r)}),o.input.addEventListener(`pointerleave`,()=>this.hoverAlias(null)),this.element=P(`section`,{class:`card`,on:{focusin:()=>this.events.onFocus(this.formulaId),pointerdown:()=>this.events.onFocus(this.formulaId)}},this.buildHeader(),this.conflictStrip,this.definitionStrip,this.propertyStrip,this.referencesStrip,this.buildPane(`selector`,`Selector`,`${Hn}*`,[this.bindingStrip,this.pickStrip,this.selectorError,this.selectorWarnings]),this.buildPane(`expression`,`Expression`,`${Un}*`,[this.signatureStrip,this.signatureStatus,this.expressionHint,this.suggestions,this.expressionError,this.expressionWarnings,P(`div`,{class:`result`},P(`span`,{class:`label`},`Result`),this.resultValue,this.resultNote,this.explainButton),this.traceList,this.offsetLine,this.commitError]))}setReferences(e,t){let n=[[`Read by`,e],[`Reads from`,t]];this.referencesStrip.replaceChildren(...n.filter(([,e])=>e.length>0).map(([e,t])=>P(`details`,{},P(`summary`,{},`${e} ${I(t.length,`formula`)}`),...t.map(e=>P(`button`,{class:`link`,textContent:e.label,on:{click:()=>this.events.onOpenReference(e.ref)}})))))}get text(){return{selector:this.fields.selector.value,expression:this.fields.expression.value}}setText(e){this.fields.selector.value=e.selector,this.fields.expression.value=e.expression}reveal(){this.element.scrollIntoView?.({block:`nearest`}),this.fields.selector.focus()}render(e){this.state=e,this.title.textContent=e.label,this.closeButton.title=`Close this formula`,this.closeButton.setAttribute(`aria-label`,`Close formula ${e.label}`),this.element.classList.toggle(`focused`,e.focused),this.element.classList.toggle(`dirty`,q(e)),this.renderSink(e.sink);let t=$(e);this.applyButton.disabled=t!=null&&!En(e),this.applyButton.title=t??`Write these two attributes back to ${e.label}`,this.applyButton.textContent=e.pending==null?`Apply`:`Writing…`,this.checkButton.hidden=!Y(e),this.checkButton.disabled=e.connection!==`connected`||e.gone||X(e),this.checkButton.textContent=X(e)?`Checking…`:`Check`,this.renderConflict(e),this.renderDefinition(e),this.renderProperties(e),this.commitError.replaceChildren(...e.commitError==null?[]:[P(`span`,{},`⚠`),P(`span`,{class:`msg`},e.commitError)]);let n=An(e);this.flag.textContent=n==null?``:`⚠ ${n[0]}`,this.flag.title=n?.[1]??``,this.pickButton.disabled=e.connection!==`connected`||e.gone,this.pickButton.disabled&&this.picking&&this.setPicking(!1,!1),this.renderPick(),this.offsetField.disabled=!Q(e),this.element.classList.toggle(`checking`,!J(e)),(e.analysis!==this.drawn||Q(e)!==this.drawnWritable||!J(e))&&this.renderAnalysis(e)}renderSink({kind:e,name:t}){this.sink.classList.toggle(`denied`,e===`denied`),this.sink.replaceChildren(...e===`denied`?[`cannot write `,F(t),` · not permitted`]:e===`class`?[`toggles class `,F(t)]:[`writes `,F(t),` · ${e}`])}renderConflict(e){let t=e.conflict;this.conflictStrip.replaceChildren(...t==null?[]:[P(`span`,{},`The page changed this formula meanwhile. It now has:`),...[`selector`,`expression`].filter(n=>t[n]!==e.text[n]).map(e=>P(`span`,{class:`theirs`},P(`span`,{class:`part`},e),` `,P(`code`,{},t[e]))),P(`button`,{textContent:`Use the page's`,on:{click:()=>this.events.onResolve(this.formulaId,`page`)}}),P(`button`,{textContent:`Keep mine`,on:{click:()=>this.events.onResolve(this.formulaId,`mine`)}})])}renderProperties(e){this.propertyStrip.replaceChildren(...e.others.length===0?[]:[P(`span`,{},`Also: `),...e.others.map(e=>P(`button`,{class:`link`,textContent:e,title:`Open this element's ${e} formula`,on:{click:()=>this.events.onOpenProperty(this.formulaId,e)}}))],this.newProperty)}renderDefinition(e){let t=()=>this.events.onRemoveOwnFormula(this.formulaId);if(e.definition==null){let n=e.baseline.selector!==``||e.baseline.expression!==``,r=P(`button`,{textContent:`Remove formula`,title:`Drop this field's formula and its offset`,disabled:!Q(e)||!n,on:{click:t}});return this.definitionStrip.replaceChildren(r)}let n=P(`button`,{textContent:`Reset to definition`,title:`Drop this field's own copy, so it reads #${e.definition} again`,disabled:!Q(e),on:{click:t}}),r=P(`button`,{textContent:`Apply to #${e.definition}`,title:$(e)??`Write these two attributes to #${e.definition}, which every field sharing it reads`,disabled:!On(e),on:{click:()=>this.events.onApplyToDefinition(this.formulaId)}});this.definitionStrip.replaceChildren(P(`span`,{},`${e.overrides?`Overrides`:`Shared from`} #${e.definition}. Applying writes this field only.`),r,...e.overrides?[n]:[])}renderAnalysis(e){let t=e.analysis;this.drawn=t,this.drawnWritable=Q(e);let n=J(e);this.renderBindings(e,t,n),this.renderResult(e,t,n),this.renderOffset(e,t)}renderBindings(e,t,n){let r=t?.bindings??[],i=e=>r.filter(t=>t.alias===e).length>1;this.bindingStrip.replaceChildren(...r.map(e=>this.chip(e,i(e.alias)))),this.showError(`selector`,this.selectorError,t?.selectorError),this.showError(`expression`,this.expressionError,t?.expressionError),this.selectorWarnings.replaceChildren(...(t?.selectorWarnings??[]).flatMap(e=>this.problemLine(`selector`,e))),this.expressionWarnings.replaceChildren(...(t?.expressionWarnings??[]).flatMap(e=>this.problemLine(`expression`,e)));let a=t?.selectorError!=null&&r.length===0&&e.lastAliases.length>0;this.bound=a?e.lastAliases.map(e=>({alias:e})):r;let o=this.bound.map(e=>e.alias);this.fields.expression.retokenizeWith(e=>U(e,o),o.join(` `)),n&&(this.fields.selector.setAnalysis(t?.selectorError?.span??null,lr(t?.selectorWarnings)),this.fields.expression.setAnalysis(t?.tokens??null,t?.expressionError?.span??null,lr(t?.expressionWarnings))),this.expressionHint.replaceChildren(o.length===0?`the selector binds nothing yet`:`binds ${o.join(`, `)}${a?` (as the selector last parsed)`:``}`),this.renderSuggestions(o,t?.expressionWarnings??[]),this.renderSignature()}renderResult(e,t,n){t?.result==null?(this.resultValue.className=`value bad`,this.resultValue.textContent=t?.resultError??`—`,this.resultNote.textContent=e.lastResult==null?``:`last value that evaluated: ${e.lastResult}`):(this.resultValue.className=`value`,this.resultValue.textContent=t.result,this.resultNote.textContent=kn(e,t.page,n)),this.summary.textContent=t?.result??t?.resultError??``,this.renderTrace(n?t?.trace:void 0)}toggleExplain(){this.explaining=!this.explaining,this.explainButton.setAttribute(`aria-pressed`,String(this.explaining)),this.events.onExplain(this.formulaId,this.explaining),this.renderTrace(void 0)}renderTrace(e){if(!this.explaining)return this.traceList.replaceChildren();if(e==null||e.length===0)return this.traceList.replaceChildren(`nothing to explain yet`);let t=this.fields.expression.value,n=[...new Map(e.map(e=>[`${e.start}:${e.end}`,e])).values()].sort((e,t)=>e.start-t.start||t.end-e.end);this.traceList.replaceChildren(...n.map(e=>{let r=n.filter(t=>t!==e&&t.start<=e.start&&t.end>=e.end).length,i=P(`button`,{class:`step`,title:`Select it in the expression`,on:{click:()=>this.fields.expression.select([e.start,e.end])}},P(`code`,{},Gn(t.slice(e.start,e.end),cr)),P(`span`,{class:e.error==null?`value`:`value bad`},e.error??e.value??``));return i.style.paddingInlineStart=`${r}em`,i}))}renderOffset(e,t){let n=t?.offset??0,r=t?.result!=null&&t.result.trim()!==``&&Number.isFinite(Number(t.result));if(this.offsetField.ownerDocument.activeElement!==this.offsetField&&(this.offsetField.value=String(n)),n===0&&!r)return this.offsetLine.replaceChildren();let i=[P(`span`,{},`computed ${t?.computed??`—`}, adjusted ${n>0?`+`:``}${n} by an edit in the page`),P(`button`,{textContent:`Reset`,title:`Remove the adjustment, so the page shows what the formula computes`,disabled:!Q(e),on:{click:()=>this.events.onSetOffset(this.formulaId,0)}})];this.offsetLine.replaceChildren(P(`label`,{},`Offset `,this.offsetField),...n===0?[]:i)}applyNowOrWhenChecked(){if(this.state==null)return!1;if(Tn(this.state))this.events.onApplyWhenChecked(this.formulaId);else if($(this.state)==null)this.events.onApply(this.formulaId);else return!1;return!0}chip(e,t){if(e.source!=null)return this.sourceChip(e,t);let{children:n,...r}=ur(e,t,{noun:`element`,zeroNote:``,hint:` · click to show it in the page`});return P(`button`,{...r,on:{pointerenter:()=>this.events.onShowAlias(this.formulaId,e.alias),pointerleave:()=>this.events.onShowAlias(this.formulaId,null),focus:()=>this.events.onShowAlias(this.formulaId,e.alias),blur:()=>this.events.onShowAlias(this.formulaId,null),click:()=>this.events.onScrollTo(this.formulaId,e.alias)}},...n)}sourceChip(e,t){let n=e.values??[],{children:r,...i}=ur(e,t,{noun:`value`,zeroNote:` yet`,hint:``,shown:n.length===0?``:`: ${n.join(`, `)}${e.count>n.length?`, …`:``}`});return P(`span`,i,...r)}setPicking(e,t){e!==this.picking&&(this.picking=e,this.pickButton.setAttribute(`aria-pressed`,String(e)),this.pickButton.textContent=e?`Picking… (Escape in the page cancels)`:`Pick in page`,t&&this.events.onPick(this.formulaId,e))}receivePick(e){if(this.setPicking(!1,!1),e.length===0)return;let t=this.fields.selector.fieldForAppend(),n=this.branchOf(e[0]);this.picked={field:t,text:n,candidates:e,chosen:0},t.replace(0,t.value.length,n)}choosePicked(e){let t=this.picked;if(t==null)return;let n=this.branchOf(t.candidates[e]);this.picked={...t,text:n,chosen:e},t.field.replace(0,t.field.value.length,n)}branchOf({selector:e,alias:t}){let n=new Set(this.bound.map(e=>e.alias)),r=t;for(let e=2;n.has(r);e++)r=`${t}${e}`;return`${e} -> ${r}`}renderPick(){let e=this.picked;if(e!=null&&(e.field.value!==e.text||!this.fields.selector.holds(e.field))&&(this.picked=null),this.picked==null)return this.pickStrip.replaceChildren(this.pickButton);let t=this.picked.candidates.flatMap((e,t)=>t===this.picked.chosen?[]:[P(`button`,{class:`link`,textContent:e.selector,title:`Use this selector instead`,on:{click:()=>this.choosePicked(t)}})]);this.pickStrip.replaceChildren(this.pickButton,...t.length===0?[]:[P(`span`,{},`or:`),...t])}hoverAlias(e){e!==this.hoveredAlias&&(this.hoveredAlias=e,this.events.onShowAlias(this.formulaId,e))}renderSuggestions(e,t){let n=this.fields.expression;this.suggestions.replaceChildren(...or(n.value,e,t).map(e=>P(`span`,{},P(`code`,{},e.name),` is not bound by the selector — did you mean `,P(`button`,{class:`link`,textContent:e.replacement,on:{click:()=>{for(let t of[...e.at].reverse())n.replace(t,t+e.name.length,e.replacement)}}}),`?`)))}renderSignature(){let{value:e,input:t}=this.fields.expression,n=gn(e,t.selectionEnd);this.signatureStrip.replaceChildren(...n==null?[]:rr(n));let r=n==null?``:[n.builtin.signature??n.builtin.name,this.signatureStrip.querySelector(`b`)?.textContent,n.builtin.doc].filter(e=>e!=null).join(`, `);this.signatureStatus.textContent!==r&&(this.signatureStatus.textContent=r)}showError(e,t,n){this.fields[e].setInvalid(n!=null),t.replaceChildren(...n==null?[]:this.problemLine(e,n))}problemLine(e,t){let n=t.span,r=P(`span`,{class:`msg`},t.message);return[P(`span`,{attrs:{"aria-hidden":`true`}},`⚠`),n==null?r:P(`button`,{class:`link`,title:`Go to it`,on:{click:()=>this.fields[e].select(n)}},r)]}revert(e){let t=this.state==null?null:(this.state.conflict??this.state.baseline)[e];if(t!=null&&this.fields[e].value!==t){if(e===`expression`)return this.fields.expression.replace(0,this.fields.expression.value.length,t);this.fields.selector.value=t,this.events.onEdit(this.formulaId,this.text)}}buildHeader(){return P(`header`,{class:`card-head`},P(`span`,{class:`fx`,attrs:{"aria-hidden":`true`}},`ƒ`),this.title,this.summary,this.flag,this.sink,P(`div`,{class:`spacer`}),this.checkButton,this.applyButton,this.closeButton)}describe(e,t){t.setAttribute(`aria-labelledby`,`${this.formulaId}-${e}-heading`),t.setAttribute(`aria-describedby`,`${this.formulaId}-${e}-error`)}buildPane(e,t,n,r){let i=e===`selector`?this.selectorError:this.expressionError;return i.id=`${this.formulaId}-${e}-error`,P(`div`,{class:`pane`},P(`h2`,{id:`${this.formulaId}-${e}-heading`},t,P(`span`,{class:`attr`},n)),this.fields[e].element,...r)}},cr=60;function lr(e){return(e??[]).flatMap(e=>e.span==null?[]:[e.span])}function ur(e,t,{noun:n,zeroNote:r,hint:i,shown:a=``}){let o=xt(e),s=e.count===0,c=t?`it adds nothing to the list '${e.alias}' evaluates as`:`'${e.alias}' evaluates as ${e.singular?`null`:`an empty list`}`,l=(s?`${o} matches nothing${r}, so ${c}`:`${o}${e.singular?` · singular`:``}${i}`)+(e.warning==null?``:` · ${e.warning}`),u=P(`span`,{class:`count`},`${I(e.count,n)}${a}`);return{class:s?`chip zero`:`chip`,title:l,children:[F(e.alias),` `,u]}}function dr(e,...t){return e instanceof HTMLInputElement&&t.includes(e.type)}function fr(e){return dr(e,`checkbox`,`radio`)}var pr=new Set([`new-password`,`current-password`,`one-time-code`,`cc-number`,`cc-csc`,`cc-exp`,`cc-exp-month`,`cc-exp-year`]);function mr(e){return dr(e,`file`,`password`)?!0:e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement?(e.getAttribute(`autocomplete`)??``).split(/\s+/).some(e=>pr.has(e.toLowerCase())):!1}function hr(e,{sensitive:t=!1}={}){let n=e instanceof HTMLOptionElement?e.closest(`select`):e;return n===null||!mr(n)?!1:dr(n,`file`)||!t}function gr(e){return e instanceof HTMLInputElement?fr(e)?{property:`checked`,element:e}:{property:`value`,element:e,shownAs:`attribute`}:e instanceof HTMLTextAreaElement?{property:`value`,element:e,shownAs:`text`}:e instanceof HTMLOptionElement?{property:`selected`,element:e}:null}function _r(e,t,n,r={}){let i=gr(e);if(i?.property!==t||hr(e,r))return!1;switch(i.property){case`checked`:i.element.checked=n!==null;break;case`selected`:i.element.selected=n!==null;break;case`value`:i.element.value=n??``}return!0}function vr(e,t){return t.shownAs===`text`?yr(e,t.live??``):e.getAttribute(t.property)!==t.live&&(t.live===null?e.removeAttribute(t.property):e.setAttribute(t.property,t.live),!0)}function yr(e,t){let n=e.firstChild;return n!==null&&n===e.lastChild&&n.nodeType===Node.TEXT_NODE?n.nodeValue!==t&&(n.nodeValue=t,!0):e.childNodes.length===0&&t===``?!1:(e.textContent=t,!0)}var br=e=>e.trim().replace(/^["']|["']$/g,``).toLowerCase();function xr(e,t){let n=getComputedStyle(t),r=new Set([`--mono`,`--font`].flatMap(e=>n.getPropertyValue(e).split(`,`)).map(br)),i=new CSSStyleSheet;return i.replaceSync(e),Array.from(i.cssRules).filter(e=>!(e instanceof CSSFontFaceRule&&r.has(br(e.style.getPropertyValue(`font-family`))))).map(e=>e.cssText).join(`
`)}var{CSSContainerRule:Sr,CSSLayerBlockRule:Cr}=globalThis,wr=new Set([`action`,`background`,`data`,`formaction`,`href`,`ping`,`poster`,`src`,`srcset`,`xlink:href`]),Tr=/^(?:javascript:|vbscript:|data:(?:text\/html|text\/xml|text\/xsl|application\/xml|[\w.+-]+\/[\w.+-]*\+xml))/i;function Er(e){let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(!(r<=32)&&(r===44||r===59||(t+=e[n],t.length===11&&!/^data:/i.test(t))))break}return Tr.test(t)}function Dr(e,t){let n=e.toLowerCase();return n.startsWith(`on`)||n===`srcdoc`||wr.has(n)&&Er(t)}var Or=new Set([`script`,`iframe`,`object`,`embed`,`link`,`style`,`base`,`meta`,`frame`,`frameset`,`portal`,`set`,`animate`,`animatemotion`,`animatetransform`,`discard`]);function kr(e){return Or.has(e.toLowerCase())}var Ar=new Set([`autofocus`,`autoplay`,`ping`]);function jr(e,t){return Dr(e,t)||Ar.has(e.toLowerCase())}var Mr=`/*
 * The mirror's own marks, inside each root's shadow root beside the page's
 * stylesheets (preview.ts). Its class names are prefixed so the page's CSS,
 * which shares the shadow root, does not style them by accident. The editor's
 * custom properties (--match, --ok, ...) inherit in from the window.
 */
:host { display: block; }

.dfe-content { position: relative; }

[data-formula-editor-match] { outline: 2px solid var(--match); outline-offset: 2px; }
[data-formula-editor-affected] { box-shadow: 0 0 0 2px var(--ok); }
[data-formula-editor-writes] { outline: 2px dashed var(--ok); outline-offset: 2px; }
/* The element whose readers are listed beside it: a shadow, so a match keeps its outline. */
[data-formula-editor-hover] { box-shadow: 0 0 0 1px var(--accent); }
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
`,Nr=`data-formula-editor-match`,Pr=`data-formula-editor-affected`,Fr=`data-formula-editor-writes`,Ir=`data-formula-editor-dim`,Lr=`data-formula-editor-hover`,Rr=class{constructor(e){this.onOpenReference=e,this.element=P(`div`,{class:`preview-body`}),this.revision=-1,this.nodes=new Map,this.ids=new WeakMap,this.rendered=[],this.pageCss=``,this.sheets=Ur()?{page:new CSSStyleSheet,mirror:Wr(Mr)}:null,this.fontFaces=P(`style`),this.pageStyles=!0,this.dimmedExcept=null,this.resizes=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>this.queueLabels()),this.readers=new Map,this.readersList=P(`div`,{class:`readers`,hidden:!0}),this.hovered=null,this.readerRects=null,this.queueHover=yn(vn,e=>this.showReaders(e==null?null:this.readElementAt(e.x,e.y))),this.labelFrame=yn(vn,()=>{this.readerRects=this.measureReaders(this.element.getBoundingClientRect());let e=this.rendered.map(e=>Br(e,this.matchedElements(e)));this.rendered.forEach((t,n)=>Vr(t,e[n]));for(let e of this.rendered)this.dim(e)}),window.addEventListener(`resize`,()=>this.queueLabels()),this.element.addEventListener(`pointermove`,e=>{this.readersList.contains(e.target)||this.queueHover({x:e.clientX,y:e.clientY})}),this.element.addEventListener(`pointerleave`,()=>this.queueHover(null)),this.element.addEventListener(`scroll`,()=>this.readerRects=null,{capture:!0})}clear(){this.revision=-1,this.readers=new Map,this.readerRects=null,this.showReaders(null),this.nodes.clear(),this.ids=new WeakMap,this.rendered=[],this.resizes?.disconnect(),this.element.replaceChildren()}render(e){this.clear(),this.revision=e.revision,this.element.replaceChildren(...e.roots.map(e=>this.renderRoot(e)),this.readersList),e.roots.length===0&&this.element.append(P(`div`,{class:`preview-foot`},`Nothing is selected.`)),e.total!=null&&this.element.append(P(`div`,{class:`preview-foot`},`Showing ${e.roots.length} of ${e.total}: the page has more than the preview holds.`)),this.queueLabels()}setReaders(e){e.revision===this.revision&&(this.readers=new Map(e.readers.map(({id:e,refs:t})=>[e,t])),this.readerRects=null,this.showReaders(null))}readElementAt(e,t){let n=this.element.getBoundingClientRect(),[r,i]=[e-n.left,t-n.top],a=null;for(let{element:e,rect:t}of this.readerRects??=this.measureReaders(n)){let n=t.width*t.height;r<t.left||r>t.right||i<t.top||i>t.bottom||a!=null&&a.area<=n||(a={element:e,area:n})}return a?.element??null}measureReaders(e){return[...this.readers.keys()].flatMap(t=>{let n=this.nodes.get(t);if(!(n instanceof Element))return[];let r=n.getBoundingClientRect();return[{element:n,rect:new DOMRectReadOnly(r.left-e.left,r.top-e.top,r.width,r.height)}]})}showReaders(e){if(e===this.hovered)return;this.hovered?.removeAttribute(Lr),this.hovered=e;let t=e==null?void 0:this.ids.get(e),n=t==null?void 0:this.readers.get(t);if(e==null||n==null){this.readersList.hidden=!0;return}e.setAttribute(Lr,``),this.readersList.replaceChildren(P(`span`,{class:`readers-title`},`Read by`),...n.map(e=>P(`button`,{class:`link`,textContent:e.label,on:{click:()=>this.onOpenReference(e.ref)}})));let r=e.getBoundingClientRect(),i=this.element.getBoundingClientRect();this.readersList.style.left=`${r.left-i.left+this.element.scrollLeft}px`,this.readersList.style.top=`${r.bottom-i.top+this.element.scrollTop}px`,this.readersList.hidden=!1}patch(e){if(e.revision===this.revision){if(e.patches.map(e=>this.applyPatch(e)).includes(!0))for(let e of this.rendered)this.mark(e);this.queueLabels()}}setPageCss({css:e=``,fontFaces:t=``}){this.fontFaces.textContent=xr(t,document.documentElement),this.fontFaces.isConnected||document.head.append(this.fontFaces),this.pageCss=e,this.restyle()}usePageStyles(e){this.pageStyles=e,this.restyle()}moveMatches(e){e.revision===this.revision&&(this.rendered=this.rendered.map(t=>{let n=e.roots.find(e=>e.rootId===t.rootId);if(n==null)return t;this.unmark(t);let r={...t,matches:n.matches,hostId:n.hostId,affectedIds:n.affectedIds};return r.roleLabel.textContent=Hr({role:t.role,...n}),this.mark(r),r}),this.queueLabels())}focusAlias(e){this.dimmedExcept=e;for(let e of this.rendered)this.dim(e)}renderRoot(e){let t=P(`div`,{class:`mirror`,attrs:{inert:``}}),n=t.attachShadow({mode:`open`}),r=P(`div`,{class:`dfe-content`}),i=P(`div`,{class:`dfe-labels`}),a=this.sheets==null?P(`style`):null;this.sheets==null?n.append(a,P(`style`,{textContent:Mr})):n.adoptedStyleSheets=[this.sheets.page,this.sheets.mirror],n.append(r);let o=this.build(e.tree);o!=null&&r.append(o),r.append(i);let s=P(`span`,{class:`role`},Hr(e)),c={rootId:e.rootId,role:e.role,roleLabel:s,shadow:n,pageStyle:a,content:r,labels:i,matches:e.matches,hostId:e.hostId,affectedIds:e.affectedIds};return this.rendered.push(c),this.resizes?.observe(r),this.styleRoot(c),this.mark(c),P(`div`,{class:`mirror-root`},P(`header`,{},P(`span`,{class:`root`},e.label),s),P(`div`,{class:`mirror-frame`},t))}restyle(){if(this.sheets!=null){this.sheets={...this.sheets,page:Wr(this.shownPageCss())};for(let e of this.rendered)e.shadow.adoptedStyleSheets=[this.sheets.page,this.sheets.mirror]}for(let e of this.rendered)this.styleRoot(e);this.queueLabels()}styleRoot(e){e.pageStyle!=null&&(e.pageStyle.textContent=this.shownPageCss()),e.shadow.host.classList.toggle(`plain`,this.shownPageCss()===``)}shownPageCss(){return this.pageStyles?this.pageCss:``}mark(e){for(let[t,n]of this.matchedElements(e))t.setAttribute(Nr,n.join(` `));for(let[t,n]of this.markedNodes(e))t.setAttribute(n,``);this.dim(e)}unmark(e){for(let t of this.matchedElements(e).keys())t.removeAttribute(Nr),t.removeAttribute(Ir);for(let[t,n]of this.markedNodes(e))t.removeAttribute(n)}markedNodes(e){return[[e.hostId,Fr],...(e.affectedIds??[]).map(e=>[e,Pr])].flatMap(([e,t])=>{let n=e==null?void 0:this.nodes.get(e);return n instanceof Element?[[n,t]]:[]})}matchedElements(e){let t=new Map;for(let{alias:n,id:r}of e.matches){let e=this.nodes.get(r);e instanceof Element&&m(t,e,()=>[]).push(n)}return t}dim(e){for(let[t,n]of this.matchedElements(e))t.toggleAttribute(Ir,this.dimmedExcept!=null&&!n.includes(this.dimmedExcept));for(let t of Array.from(e.labels.children)){let e=(t.textContent??``).split(`, `);t.toggleAttribute(Ir,this.dimmedExcept!=null&&!e.includes(this.dimmedExcept))}}build(e){if(`text`in e){let t=document.createTextNode(e.text);return this.nodes.set(e.id,t),this.ids.set(t,e.id),t}let t;try{t=document.createElementNS(e.ns??`http://www.w3.org/1999/xhtml`,e.tag)}catch{return null}if(kr(t.localName))return null;for(let[n,r]of e.attrs)zr(t,n,r);for(let n of e.children){let e=this.build(n);e!=null&&t.append(e)}return this.nodes.set(e.id,t),this.ids.set(t,e.id),t}applyPatch(e){let t=this.nodes.get(e.id);if(t==null||(e.text!=null&&t instanceof CharacterData&&(t.data=e.text),!(t instanceof Element)))return!1;for(let[n,r]of e.attrs??[])r==null?t.removeAttribute(n):zr(t,n,r);return e.children!=null&&(this.forget(t),t.replaceChildren(...e.children.flatMap(e=>this.build(e)??[]))),e.state!=null&&_r(t,e.state.property,e.state.live)&&vr(t,e.state),e.children!=null}forget(e){let t=document.createTreeWalker(e);for(let e=t.nextNode();e!=null;e=t.nextNode()){let t=this.ids.get(e);t!=null&&this.nodes.get(t)===e&&this.nodes.delete(t)}}queueLabels(){this.readerRects=null,this.labelFrame()}};function zr(e,t,n){if(!(jr(t,n)||t.startsWith(`data-formula-editor-`)))try{e.setAttribute(t,n)}catch{}}function Br(e,t){let n=e.content.getBoundingClientRect();return[...t].map(([e,t])=>{let r=e.getBoundingClientRect();return{text:t.join(`, `),left:`${r.left-n.left}px`,top:`${r.top-n.top}px`}})}function Vr(e,t){let n=Array.from(e.labels.children);t.forEach((t,r)=>{let i=n[r]??e.labels.appendChild(P(`span`,{class:`dfe-label`}));i.textContent!==t.text&&(i.textContent=t.text),i.style.left!==t.left&&(i.style.left=t.left),i.style.top!==t.top&&(i.style.top=t.top)});for(let e of n.slice(t.length))e.remove()}function Hr(e){let t=e.matches.length,n=[...new Set(e.matches.map(e=>e.alias))].join(`, `),r=I(t,`match`,`matches`),i=e.hostId==null?``:` · the formula writes here`;switch(e.role){case`scope`:return`pulled in as the scope of ${n} · ${r}${i}`;case`matched`:return`matched by ${n} · ${r}${i}`;case`host`:return`the formula lives here and writes here`;case`affected`:return`changes with this formula's result${i}`}}function Ur(){return typeof CSSStyleSheet==`function`&&`replaceSync`in CSSStyleSheet.prototype&&`adoptedStyleSheets`in ShadowRoot.prototype}function Wr(e){let t=new CSSStyleSheet;return t.replaceSync(e),t}var Gr={connecting:`connecting to the page…`,connected:`connected to the page`,lost:`the page is not answering`,gone:`the page is gone: the text here is kept, but to apply it, press F2 on it in the page again`,incompatible:`the page runs another version of the editor: reload the page`},Kr=150,qr=600,Jr=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%3E%3Crect%20width%3D%2216%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%232d5cd4%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2212.5%22%20font-family%3D%22serif%22%20font-style%3D%22italic%22%20font-weight%3D%22700%22%20font-size%3D%2213%22%20fill%3D%22%23fff%22%20text-anchor%3D%22middle%22%3E%C6%92%3C%2Ftext%3E%3C%2Fsvg%3E`,Yr=class{constructor(e){this.post=e,this.states=new Map,this.cards=new Map,this.draftTimers=new Map,this.applyWhenChecked=new Map,this.stack=P(`div`,{class:`cards`}),this.connection=P(`span`,{class:`status`}),this.applyAllButton=P(`button`,{on:{click:()=>this.applyAll()}}),this.previewLabel=P(`span`,{class:`preview-for`}),this.announcer=P(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.announced=``,this.announceLater=bn(qr,(e,t)=>{t!==this.announced&&(this.announced=t,this.announcer.textContent=`${e}: ${t}`)}),this.highlightToggle=P(`input`,{type:`checkbox`,checked:!0,on:{change:()=>this.post({kind:`highlight`,enabled:this.highlightToggle.checked})}}),this.pageStylesToggle=P(`input`,{type:`checkbox`,checked:!0,on:{change:()=>this.preview.usePageStyles(this.pageStylesToggle.checked)}}),this.preview=new Rr(e=>this.post({kind:`open-reference`,ref:e})),this.focusedId=null,this.connectionState=`connecting`,this.nextRequestId=1,document.head.append(P(`style`,{textContent:Bn+Vn}),P(`link`,{rel:`icon`,href:Jr})),document.body.append(this.buildTitleBar(),this.buildPanes(),this.announcer),document.addEventListener(`keydown`,e=>this.onKeydown(e)),this.setConnection(`connecting`)}welcome({highlight:e,language:t,builtins:n,keywords:r,ids:i,classes:a,readableProperties:o,sources:s}){kt(t),n!=null&&Nt(n),r!=null&&jt(r),nn(i??[]),rn(a??[]),an(o??[]),on(s??[]),this.highlightToggle.checked=e,this.setConnection(`connected`)}setSession(e){this.states.has(e.formulaId)?this.change(e.formulaId,t=>jn(t,e)):this.addCard(e)}addCard(e){let t=new sr(e.formulaId,this.cardEvents());this.cards.set(e.formulaId,t),this.stack.append(t.element),t.setText(y(e)),this.states.set(e.formulaId,{...Sn(e),connection:this.connectionState}),this.render(e.formulaId),this.updateTitle()}cardEvents(){return{onEdit:(e,t)=>this.edit(e,t),onApply:e=>this.apply(e),onApplyToDefinition:e=>this.apply(e,`definition`),onOpenProperty:(e,t)=>this.post({kind:`open-property`,formulaId:e,property:t}),onApplyWhenChecked:e=>this.applyOnceChecked(e),onCheck:e=>this.flushDraft(e),onApplyAll:()=>this.applyAll(),onFocus:e=>this.focus(e),onShowAlias:(e,t)=>{e===this.focusedId&&(this.preview.focusAlias(t),this.post({kind:`highlight-alias`,formulaId:e,alias:t}))},onScrollTo:(e,t)=>this.post({kind:`scroll-to`,formulaId:e,alias:t}),onExplain:(e,t)=>this.post({kind:`explain`,formulaId:e,enabled:t}),onOpenReference:e=>this.post({kind:`open-reference`,ref:e}),onPick:(e,t)=>{if(t)for(let[t,n]of this.cards)t!==e&&n.setPicking(!1,!1);this.post({kind:`pick`,formulaId:e,active:t})},onClose:e=>this.close(e),onResolve:(e,t)=>this.change(e,e=>zn(e,t)),onSetOffset:(e,t)=>this.post({kind:`set-offset`,formulaId:e,offset:t,requestId:this.startWrite(e)}),onRemoveOwnFormula:e=>this.post({kind:`remove-own-formula`,formulaId:e,requestId:this.startWrite(e)})}}applyOnceChecked(e){let t=this.states.get(e);t!=null&&(this.applyWhenChecked.set(e,t.draftSeq),t.sentSeq!==t.draftSeq&&this.flushDraft(e))}reveal(e){let t=this.cards.get(e);t!=null&&(this.focus(e),t.reveal())}setAnalysis(e){this.states.has(e.formulaId)&&(this.change(e.formulaId,t=>Pn(t,e)),this.applyWhenChecked.get(e.formulaId)===e.draftSeq&&(this.applyWhenChecked.delete(e.formulaId),this.apply(e.formulaId)))}startWrite(e){let t=this.nextRequest();return this.change(e,e=>In(e,t)),t}picked(e){this.cards.get(e.formulaId)?.receivePick(e.candidates)}committed(e){this.states.has(e.formulaId)&&this.change(e.formulaId,t=>Ln(t,e.requestId,e.ok,e.error))}setMirror(e){this.forFocused(e,e=>this.preview.render(e))}moveMirrorMatches(e){this.forFocused(e,e=>this.preview.moveMatches(e))}patchMirror(e){this.forFocused(e,e=>this.preview.patch(e))}setMirrorReaders(e){this.forFocused(e,e=>this.preview.setReaders(e))}forFocused(e,t){e.formulaId===this.focusedId&&t(e)}setReferences(e){this.cards.get(e.formulaId)?.setReferences(e.readBy,e.readsFrom)}setPageStyles(e){this.preview.setPageCss(e)}setConnection(e){if(this.connectionState!==`incompatible`){this.connectionState=e,this.connection.replaceChildren(P(`span`,{class:e===`connected`?`dot`:`dot gone`}),Gr[e]);for(let t of this.states.keys())this.change(t,t=>({...t,connection:e}));this.updateApplyAll()}}get connectionStatus(){return this.connectionState}get dirtyIds(){return[...this.states.values()].filter(e=>q(e)&&e.conflict==null).map(e=>e.formulaId)}get inConflict(){return[...this.states.values()].some(e=>q(e)&&e.conflict!=null)}apply(e,t){let n=this.states.get(e);n!=null&&On(n)&&this.commit(e,t)}commitAllDirty(){for(let e of this.dirtyIds)this.flushDraft(e),this.commit(e)}commit(e,t){let n=this.nextRequest(),r=this.states.get(e);r!=null&&(this.post({kind:`commit`,formulaId:e,requestId:n,...r.text,...t==null?{}:{to:t}}),this.change(e,e=>Fn(e,n)))}applyAll(){for(let e of[...this.states.keys()])this.apply(e)}edit(e,t){this.applyWhenChecked.delete(e),this.change(e,e=>Mn(e,t)),this.cancelDraft(e);let n=this.states.get(e);n==null||Y(n)||this.draftTimers.set(e,setTimeout(()=>this.flushDraft(e),Kr))}cancelDraft(e){let t=this.draftTimers.get(e);t!=null&&clearTimeout(t),this.draftTimers.delete(e)}nextRequest(){return this.nextRequestId++}flushDraft(e){this.cancelDraft(e);let t=this.states.get(e);t!=null&&(this.post({kind:`draft`,formulaId:e,draftSeq:t.draftSeq,...t.text,base:t.baseline}),this.change(e,Nn))}change(e,t){let n=this.states.get(e);if(n==null)return;let r=t(n);if(r===n)return;this.states.set(e,r);let i=this.cards.get(e),a=i!=null&&!b(r.text,i.text);a&&i.setText(r.text),(a||!b(r.baseline,n.baseline))&&this.flushDraft(e),this.render(e)}render(e){let t=this.states.get(e);t!=null&&this.cards.get(e)?.render(t),this.updateApplyAll(),this.updateTitle(),e===this.focusedId&&t!=null&&this.announce(t)}announce(e){let t=e.analysis;if(t==null||t.draftSeq!==e.draftSeq)return;let n=t.selectorError??t.expressionError,r=n==null?t.result==null?`does not evaluate: ${t.resultError}`:`result ${t.result}`:`error: ${n.message}`;this.announceLater(e.label,r)}onKeydown(e){if(!e.altKey||e.key!==`ArrowUp`&&e.key!==`ArrowDown`)return;let t=[...this.states.keys()];if(t.length===0)return;let n=e.key===`ArrowDown`,r=t[((this.focusedId==null?n?-1:t.length:t.indexOf(this.focusedId))+(n?1:-1)+t.length)%t.length];e.preventDefault(),this.reveal(r)}focus(e){if(this.focusedId!==e){this.focusedId=e;for(let t of this.states.keys())this.change(t,n=>n.focused===(t===e)?n:{...n,focused:t===e});this.previewLabel.textContent=this.states.get(e)?.label??``,this.preview.clear(),this.post({kind:`focus`,formulaId:e})}}close(e){let t=this.cards.get(e),n=this.states.get(e);if(t!=null&&n!=null&&(!q(n)||window.confirm(`${n.label} has changes that are not applied. Close it and lose them?`))){if(t.element.remove(),this.cards.delete(e),this.states.delete(e),this.cancelDraft(e),this.post({kind:`close-formula`,formulaId:e}),this.focusedId===e){this.focusedId=null,this.preview.clear();let e=[...this.states.keys()].pop();e==null?this.previewLabel.textContent=``:this.focus(e)}this.updateTitle(),this.updateApplyAll(),this.states.size===0&&window.close()}}updateTitle(){let e=[...this.states.values()],t=e.map(e=>e.label),n=e.some(q)?`• `:``;document.title=n+(t.length<=1?`ƒ ${t[0]??``}`.trim():`ƒ ${t[0]} +${t.length-1}`)}updateApplyAll(){let e=[...this.states.values()].filter(On).length;this.applyAllButton.disabled=e===0,this.applyAllButton.textContent=e>1?`Apply all (${e})`:`Apply all`}buildTitleBar(){return P(`div`,{class:`titlebar`},P(`span`,{class:`fx`},`ƒ`),P(`span`,{class:`target`},`data-formula`),P(`span`,{class:`hint`},`press F2 on another formula in the page to add it here`),P(`div`,{class:`spacer`}),this.connection,this.applyAllButton)}buildPanes(){return P(`div`,{class:`panes`},P(`div`,{class:`left`},this.stack),P(`div`,{class:`preview`},P(`div`,{class:`preview-head`},P(`h2`,{},`Pulled in from the page`,this.previewLabel),P(`label`,{},this.highlightToggle,`Highlight in the original window`),P(`label`,{},this.pageStylesToggle,`Page styles`)),this.preview.element,P(`div`,{class:`preview-foot`},`Live · values follow the page, for the `,F(`focused`),` formula. Editing here does nothing; only Apply changes the page.`)))}};function Xr(){let e=Ne(C);if(e==null){document.body.textContent=`This window is opened from a page that uses data-formula.`;return}let t,n=new Yr(e=>t.post(e));t=Pe(C,e,{handlers:{welcome:e=>n.welcome(e),sources:e=>on(e.sources),session:e=>n.setSession(e),reveal:e=>n.reveal(e.formulaId),analysis:e=>n.setAnalysis(e),mirror:e=>n.setMirror(e),"mirror-matches":e=>n.moveMirrorMatches(e),patch:e=>n.patchMirror(e),styles:e=>n.setPageStyles(e),committed:e=>n.committed(e),picked:e=>n.picked(e),references:e=>n.setReferences(e),"mirror-readers":e=>n.setMirrorReaders(e)},onStatus:e=>{let t=n.connectionStatus;e===`lost`&&t!==`connected`||e===`connected`&&t!==`lost`||n.setConnection(e)},writeBack:()=>n.commitAllDirty()}),window.onbeforeunload=e=>{n.inConflict&&e.preventDefault()}}Xr()})();