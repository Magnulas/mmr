(function(){var e=e=>typeof e==`string`,t=e=>typeof e==`number`&&Number.isFinite(e),n=e=>Number.isSafeInteger(e),r=e=>n(e)&&e>=0,i=e=>typeof e==`boolean`;function a(e){return t=>t===void 0||e(t)}function o(e){return t=>t===null||e(t)}function s(...e){return t=>e.includes(t)}function c(e){return t=>Array.isArray(t)&&t.every(e)}function l(...e){return t=>Array.isArray(t)&&t.length===e.length&&e.every((e,n)=>e(t[n]))}function u(e,t){return e.every(([e,n])=>n(t[e]))}function d(e){let t=Object.entries(e);return e=>typeof e==`object`&&!!e&&u(t,e)}function f(e){let t=null;return n=>(t??=e())(n)}var p=new WeakMap;function m(e){let t=p.get(e);return t??p.set(e,t=d(e)),t}function h(e,t){let n=t.kind;return typeof n!=`string`||!Object.hasOwn(e,n)?null:m(e[n])(t)?t:null}function ee(e,t){e[t.kind](t)}function g(e){return{protocol:e.name,version:e.version}}function te(e,t){return{...g(e),sessionId:t}}function ne(e,t){return{...te(e,t),kind:`port`}}function re(e){return{...g(e),kind:`port-request`}}function ie(e,t){return typeof t==`object`&&!!t&&t.protocol===e.name}function ae(e,n,r){return ie(e,n)&&t(n.version)&&n.sessionId===r}function oe(e,t,n){return ae(e,t,n)&&t.kind===`port-invite`}function se(e,n,r){return!ae(e,n,r)||!t(n.seq)?!1:n.version===e.version||n.kind===`hello`||n.kind===`incompatible`}function ce(e,t,n,r){return se(e,n,r)?h(t,n):null}var le={hello:{supportedVersions:a(c(t))},ping:{},bye:{}},ue={incompatible:{hostVersion:t},pong:{},"close-request":{},closing:{}};function de(e){return Object.hasOwn(ue,e.kind)}function fe(e){let t=(t,n)=>{try{let r=e();return r===void 0?n:t(r)}catch{return n}};return{getItem:e=>t(t=>t.getItem(e)??null,null),setItem:(e,n)=>t(t=>t.setItem(e,n),void 0),removeItem:e=>t(t=>t.removeItem(e),void 0)}}var _=fe(()=>localStorage),pe={getItem:e=>_.getItem(e),setItem:(e,t)=>_.setItem(e,t),removeItem:e=>_.removeItem(e)};function me(e){return`${e.name}:window`}function he(e,t){pe.setItem(me(e),JSON.stringify(t))}function ge(e){he(e,{width:window.innerWidth,height:window.innerHeight,left:window.screenX,top:window.screenY})}function _e(e,t){return`${e.name}:${t}`}function ve(e){return`${e.name}-config`}function ye(e,t,n){let r={...t.hostSchema,...ue},i={...t.editorSchema,...le};return{protocol:e,kind:{protocol:e,...n},acceptHost:(t,n)=>ce(e,r,t,n),acceptEditor:(t,n)=>ce(e,i,t,n)}}var be=class{protocol;sessionId;accept;broadcast;port=null;portHeard=!1;outgoingSeq=0;seenThrough=-1;seenAhead=new Set;listener=null;constructor(e,t,n){this.protocol=e,this.sessionId=t,this.accept=n,this.broadcast=Ce(_e(e,t)),this.broadcast&&(this.broadcast.onmessage=e=>this.receive(e.data))}onMessage(e){this.listener=e}get hasPort(){return this.port!=null}usePort(e){this.port?.close(),this.port=e,this.portHeard=!1,e.onmessage=e=>{this.portHeard=!0,this.receive(e.data)},e.start()}post(e){let t={...e,...te(this.protocol,this.sessionId),seq:this.outgoingSeq++};this.portHeard||xe(this.broadcast,t),xe(this.port,t)}close(){this.listener=null,Se(this.broadcast),Se(this.port),this.broadcast=null,this.port=null}receive(e){let t=e?.seq;if(this.seen(t))return;if(r(t))for(this.seenAhead.add(t);this.seenAhead.delete(this.seenThrough+1);)this.seenThrough++;let n=this.accept(e,this.sessionId);n!=null&&this.listener?.(n)}seen(e){return typeof e==`number`&&(e<=this.seenThrough||this.seenAhead.has(e))}};function xe(e,t){try{e?.postMessage(t)}catch{}}function Se(e){e!=null&&(e.onmessage=null,e.close())}function Ce(e){if(typeof BroadcastChannel>`u`)return null;try{return new BroadcastChannel(e)}catch{return null}}var we=2e3,Te=3*we;function Ee(e,t,n){let r=new be(e,t,n),i=new MessageChannel;r.usePort(i.port1);let a=window.origin===`null`?`*`:window.origin,o=window.opener;if(o==null)return r;let s=()=>o.postMessage(ne(e,t),a,[i.port2]);return a!==`*`||Oe(o)?s():De(e,t,o,s),r}function De(e,t,n,r){let i=new AbortController;window.addEventListener(`message`,a=>{a.source===n&&oe(e,a.data,t)&&(i.abort(),r())},{signal:i.signal}),n.postMessage(re(e),`*`)}function Oe(e){try{return e.document,!0}catch{return!1}}function ke(e,t){let n=Date.now(),r=setInterval(()=>{document.visibilityState===`visible`&&(Date.now()-n>Te&&t(),e())},we);return document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&(n=Date.now())}),{heard:()=>{n=Date.now()},stop:()=>clearInterval(r)}}function Ae(e){let t=document.getElementById(ve(e));if(t==null)return null;try{let e=JSON.parse(t.textContent??``);return typeof e?.sessionId==`string`?e:null}catch{return null}}function je(e,t,n){let{protocol:r}=e;window.name=``;let i=Ee(r,t,e.acceptHost),a=!1,o=ke(()=>i.post({kind:`ping`}),()=>{a||(a=!0,n.onStatus(`lost`))}),s=!1,c=e=>{o.stop(),!s&&(s=!0,e&&n.writeBack(),i.post({kind:`bye`}))},l=e=>{c(e),window.close()};i.onMessage(e=>{if(o.heard(),a&&(a=!1,n.onStatus(`connected`)),!de(e))return ee(n.handlers,e);switch(e.kind){case`pong`:return;case`close-request`:return l(!0);case`closing`:case`incompatible`:return o.stop(),n.onStatus(e.kind===`closing`?`gone`:`incompatible`)}});let u=window,d=Symbol.for(r.name);return u[d]?.(),u[d]=()=>{c(!0),i.close()},window.addEventListener(`pagehide`,()=>{c(!0),window.parent===window&&ge(r)}),i.post({kind:`hello`,supportedVersions:[r.version]}),{post:e=>i.post(e),leave:l}}var v={name:`data-formula-editor`,version:15};ve(v);function y(e,t){return t==null?{}:{[e]:t}}function b({selector:e,expression:t}){return{selector:e,expression:t}}function x(e,t){return e.selector===t.selector&&e.expression===t.expression}var S=d({message:e,span:a(l(t,t)),suggestion:a(e)}),Me=d({alias:e,selectorText:e,singular:i,count:t,warning:a(e),properties:a(c(e)),source:a(e),root:a(e),values:a(c(e))}),Ne=d({name:e,keys:a(c(e))}),Pe=d({name:e,signature:a(e),doc:a(e)}),C=d({ref:e,label:e}),Fe=d({start:t,end:t,cls:e}),Ie=l(e,e),Le=f(()=>d({id:t,tag:e,ns:a(e),attrs:c(Ie),children:c(ze)})),Re=d({id:t,text:e}),ze=e=>typeof e==`object`&&e&&`text`in e?Re(e):Le(e),Be=d({alias:e,id:t}),Ve=d({rootId:e,label:e,role:s(`matched`,`scope`,`host`,`affected`),tree:Le,matches:c(Be),hostId:a(t),affectedIds:a(c(t))}),He=d({id:t,attrs:a(c(l(e,o(e)))),text:a(e),state:a(d({property:s(`value`,`checked`,`selected`),shownAs:s(`attribute`,`text`),live:o(e),authored:o(e)})),children:a(c(ze))}),w=ye(v,{hostSchema:{welcome:{version:t,highlight:i,language:s(`powerfx`,`haskell`),builtins:a(c(Pe)),keywords:a(c(e)),ids:a(c(e)),classes:a(c(e)),readableProperties:a(c(e)),sources:a(c(Ne))},sources:{sources:c(Ne)},session:{formulaId:e,label:e,property:e,sink:d({kind:s(`property`,`attribute`,`class`,`denied`),name:e}),selector:e,expression:e,definition:a(e),overrides:a(i),gone:a(i)},reveal:{formulaId:e},analysis:{formulaId:e,draftSeq:t,selectorError:a(S),expressionError:a(S),selectorWarnings:a(c(S)),expressionWarnings:a(c(S)),bindings:c(Me),tokens:a(c(Fe)),result:a(e),resultError:a(e),page:a(e),offset:t,computed:a(e),slow:a(i),trace:a(c(d({start:t,end:t,value:a(e),error:a(e)})))},mirror:{formulaId:e,revision:t,roots:c(Ve),total:a(t)},"mirror-matches":{formulaId:e,revision:t,roots:c(d({rootId:e,matches:c(Be),hostId:a(t),affectedIds:a(c(t))}))},patch:{formulaId:e,revision:t,patches:c(He)},styles:{css:e},committed:{formulaId:e,requestId:t,ok:i,error:a(e)},picked:{formulaId:e,candidates:c(d({selector:e,alias:e}))},references:{formulaId:e,readBy:c(C),readsFrom:c(C)},"mirror-readers":{formulaId:e,revision:t,readers:c(d({id:t,refs:c(C)}))}},editorSchema:{draft:{formulaId:e,draftSeq:t,selector:e,expression:e,base:d({selector:e,expression:e})},commit:{formulaId:e,requestId:t,selector:e,expression:e},"set-offset":{formulaId:e,requestId:t,offset:t},"reset-to-definition":{formulaId:e,requestId:t},focus:{formulaId:e},"close-formula":{formulaId:e},highlight:{enabled:i},"highlight-alias":{formulaId:e,alias:o(e)},"scroll-to":{formulaId:e,alias:e},pick:{formulaId:e,active:i},explain:{formulaId:e,enabled:i},"open-reference":{ref:e}}},{title:`data-formula editor`,notLoaded:e=>`The formula editor could not be loaded from ${e}`});w.acceptEditor,w.acceptHost;var T=new Set(`	
\v\f\r \xA0            \u2028\u2029  　`),Ue=e=>e!==void 0&&T.has(e),We=(e,t,n)=>{for(;t<n&&T.has(e[t]);)t++;return t},Ge=(e,t,n,r)=>{for(;n>t&&T.has(e[n-1])&&!(r?.escapes&&D(e,n-1));)n--;return n},Ke=e=>e.slice(We(e,0,e.length));function E(e,t,n,r){let i=We(e,t,n);return[i,Ge(e,i,n,r)]}function D(e,t){let n=0;for(;e[t-1-n]===`\\`;)n++;return n%2==1}var qe=e=>e!==void 0&&/^[0-9a-fA-F]$/.test(e),O=(e,t)=>(e.codePointAt(t)??0)>65535?t+1:t;function Je(e,t){let n=t+1;if(!qe(e[n]))return n<e.length?O(e,n):n;for(let t=1;t<6&&qe(e[n+1]);t++)n++;return e.startsWith(`\r
`,n+1)?n+2:Ue(e[n+1])?n+1:n}var k={escapes:!0},Ye={escapes:!1},Xe={escapes:!0,iris:!0,lineComment:`#`,longStrings:!0};function A(e,t,n=k){let r=e[t],i=n.longStrings&&e[t+1]===r&&e[t+2]===r?r.repeat(3):r;for(let r=t+i.length;r<e.length;r++)if(e[r]===`\\`&&n.escapes)r=O(e,r+1);else if(e.startsWith(i,r))return r+i.length;return e.length}function j(e,t=k,n=0,r,i){let a=0,o=0,s=0,c=0,l,u=0,d=e.length,f=()=>a===0&&o===0&&s===0;for(let p=n;p<e.length;p++){let n=e[p];if(n===`\\`&&t.escapes){p=Je(e,p);continue}let m=Qe(e,p,t),h=n===`'`||n===`"`;if(m!==void 0&&!h){i?.(p,m-1),p=m-1;continue}let ee=f(),g=h?m:void 0;if(n===`(`?a++:n===`[`?o++:n===`{`?s++:(n===`)`&&--a<0||n===`]`&&--o<0||n===`}`&&--s<0)&&(l??=[p,n]),c=Math.max(c,a+o+s),ee&&`([{`.includes(n)&&(u=p),f()){let t=O(e,p);if(r?.(p,t===p?n:e.slice(p,t+1))){d=p+1;break}p=t}g!==void 0&&(i?.(p,g-1),p=g-1)}let p=!f();return{stop:d,depth:c,...l?{unbalanced:`unbalanced '${l[1]}'`,unbalancedAt:l[0]}:p?{unbalanced:`unbalanced brackets`,unbalancedAt:u}:{}}}function Ze(e,t){let n=``,r=0;for(let[i,a]of t)n+=e.slice(r,i)+` `.repeat(a+1-i),r=a+1;return n+e.slice(r)}function Qe(e,t,n=k){let r=e[t];if(r===`'`||r===`"`)return A(e,t,n);if(n.iris&&r===`<`){let n=$e(e,t);return n===void 0?void 0:n+1}if(r!==n.lineComment)return;let i=e.indexOf(`
`,t);return i<0?e.length:i}function $e(e,t){for(let n=t+1;n<e.length;n++){if(e[n]===`>`)return n;if(/[\s<"{}|^`\\]/.test(e[n]))return}}function M(e,t,n=k){let r;return j(e,n,0,n=>e.startsWith(t,n)&&(r=n,!0)),r}var et=[`descendant-or-self`,`ancestor-or-self`,`following-sibling`,`preceding-sibling`,`descendant`,`ancestor`,`following`,`preceding`,`attribute`,`namespace`,`child`,`parent`,`self`],tt=/(?:select\s*(?:(?:distinct|reduced)\s*)?[?$*(]|(?:ask|construct|describe|prefix|base)\b)/iy,nt=RegExp(`^(?:/|\\.\\.?/|\\(|(?:${et.join(`|`)})::)`);function rt(e,t){return e.startsWith(`$`)?`jsonpath`:it(e,t)?`sparql`:nt.test(e)?`xpath`:`css`}function it(e,t=new Map){let n=[],r;for(let i=0;r===void 0;){for(;/\s/.test(e[i]??``);)i++;if(r=t.get(e.length-i),r!==void 0)break;if(n.push(e.length-i),e[i]!==`#`){tt.lastIndex=i,r=tt.test(e)&&ot(e.slice(i),t=>n.push(e.length-i-t));break}let a=e.indexOf(`
`,i),o=e.slice(i,a<0?e.length:a);a<0||at(o)?r=!1:i=a+1}for(let e of n)t.set(e,r);return r}var at=e=>/^#(?:[\w-]|\\|[^\0-\x7f])/.test(e)&&M(e,`,`)!==void 0;function ot(e,t){let n=[],r=[],i;j(e,Xe,0,(e,t)=>{if(i!==void 0)return!0;if(n.push(e),t===`,`)return i=e,!0},(t,n)=>{r.push([t,n]),i===void 0&&at(e.slice(t,n+1))&&(i=t)});let a=Ze(e.slice(0,i),r),o=[...a.matchAll(/\{/g)].some(({index:e})=>!D(a,e));if(!o)for(let e of n)t(e);return o}var N={css:k,jsonpath:k,xpath:Ye,sparql:Xe},st=/^from\(/i,ct=`[A-Za-z_][\\w-]*`,lt=RegExp(`^${ct}$`),ut=new RegExp(ct,`y`);function dt(e,t){return ut.lastIndex=t,ut.exec(e)?.[0]??``}var ft=5,pt=(e,t)=>st.test(e.slice(t,t+ft))?t+ft:void 0;function mt(e,t=0,n=e.length){let r=pt(e,t),i=r===void 0?-1:e.indexOf(`)`,r);return r===void 0||i<0?void 0:[E(e,r,i),E(e,i+1,n)]}function ht(e,t){let n=mt(e);return n?{source:e.slice(...n[0]),language:rt(e.slice(n[1][0]),t)}:{language:rt(e,t)}}function gt(e){let t=e.source??e.root;return t===void 0?e.selectorText:`from(${t}) ${e.selectorText}`}var _t=e=>e===`!`||e===`?`;function vt(e,t){let n=[],r,i;for(let a=0;;){let o=t(Ke(e.slice(a))),s,c,l=j(e,o.lexis,a,(t,n)=>{if(n===`,`)return s=t,!0;c===void 0&&e.startsWith(`->`,t)&&(c=t)});r===void 0&&({unbalanced:r,unbalancedAt:i}=l);let u=s!==void 0&&n.length===255,d=s!==void 0&&!u?s:e.length;if(n.push({...yt(e,a,d,c,o.lexis),reader:o}),d===e.length)return{branches:n,...r?{unbalanced:r,unbalancedAt:i}:{},...u?{tooMany:u}:{}};a=d+1}}function yt(e,t,n,r,i){let a=E(e,t,n,i),o=E(e,a[0],r??a[1],i);if(r===void 0)return{span:a,query:o};let s=E(e,r+2,a[1]),c=s[1]>s[0]?e[s[1]-1]:void 0,l=_t(c)?c:void 0,u=l?E(e,s[0],s[1]-1):s;return{span:a,query:o,...u[1]>u[0]?{alias:u}:{},...l?{cardinality:l}:{}}}function P(e){if(e.length>16384){let t=E(e,0,e.length);return[{span:t,query:t,language:`css`}]}let t=new Map,{branches:n}=vt(e,e=>{let{language:n}=ht(e,t);return{lexis:N[n],language:n}});return n.map(({span:t,query:n,alias:r,cardinality:i,reader:{language:a}})=>{let o=mt(e,n[0],n[1]),s=o?bt(e,o[0]):xt(e,n[0]);return{span:t,...s?{source:s}:{},query:o?o[1]:n,language:a,...r?{alias:r}:{},...i?{cardinality:i}:{}}})}function bt(e,t){let n=e.slice(...t);return{name:n,span:t,closed:!0,valid:lt.test(n)}}function xt(e,t){let n=pt(e,t);if(n===void 0)return;let r=E(e,n,e.length)[0],i=dt(e,r);return{name:i,span:[r,r+i.length],closed:!1,valid:!1}}function St(e,t=0,n=e.length){let r=e.slice(0,n),i=M(r.slice(t),`@`),a=i===void 0?void 0:E(e,t+i+1,n),[o,s]=E(e,t,i===void 0?n:t+i,k),c=r[s-1],l=_t(c)&&s>o&&!D(r,s-1)?{at:s-1,marker:c}:void 0,u=l?E(e,o,l.at,k)[1]:s,d=/^closest\(/i.test(e.slice(o,o+8))?M(e.slice(o,u),`)`):void 0;return{selector:[o,u],...d===void 0?{}:{closest:E(e,o+8,o+d,k),closestEnd:o+d+1},...l?{cardinality:l}:{},...a?{property:a}:{}}}function F(e,t,n){let r=t;for(;r<e.length&&n.test(e[r]);)r++;return r}function I(e,t,n){return e.lastIndex=n,e.exec(t)?.[0]}var L=`powerfx`;function Ct(e){L=e}function wt(){return L}var R=new Set;function Tt(e){R=new Set(e)}function Et(){return[...R]}var z=[];function Dt(e){z=e}function Ot(){return z}function B(e){if(L===`powerfx`)return z.find(t=>t.name===e);let t=e.toLowerCase();return z.find(e=>e.name.toLowerCase()===t)}function kt(e){return B(e)!=null}var At=/[\p{L}_][\p{L}\p{N}_']*/uy,jt=/[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?/y;function V(e,t=[]){return L===`powerfx`?It(e,t):Mt(e,t)}function Mt(e,t=[]){let n=new Set(t),r=[],i=[],a=0,o=0,s=!1,c=null,l=null,u=e=>n.has(e)||r.some(t=>t.names.has(e)),d=e=>s?`t-id`:c==null?u(e)?`t-binding`:kt(e)?`t-builtin`:`t-unknown`:(c.names.add(e),`t-binding`),f=(e,t)=>{i.push({text:e,cls:t}),e.trim()!==``&&(s=e===`.`)},p=e=>{for(;r.length>0&&r[r.length-1].depth>=e;)r.pop()};for(;a<e.length;){let t=e[a];if(/\s/.test(t)){let t=a;a=F(e,a,/\s/),i.push({text:e.slice(t,a),cls:``});continue}if(t===`{`&&e[a+1]===`-`){let t=e.indexOf(`-}`,a+2),n=t===-1?e.length:t+2;i.push({text:e.slice(a,n),cls:`t-comment`}),a=n;continue}if(t===`'`||t===`"`){let t=a;a=A(e,a),f(e.slice(t,a),`t-str`);continue}if(t===`@`&&(e[a+1]===`'`||e[a+1]===`"`)){let t=a;a=A(e,a+1);let n=e.slice(t,a),r=n.length>2&&n.endsWith(e[t+1]);f(n,d(n.slice(2,r?-1:void 0)));continue}let n=I(jt,e,a);if(n!=null){a+=n.length,f(n,`t-num`);continue}let s=I(At,e,a);if(s!=null){if(a+=s.length,R.has(s)){f(s,`t-kw`),s===`let`&&(l={depth:o,names:new Set},c=l);continue}f(s,d(s));continue}if(t===`\\`){c={depth:o,names:new Set},f(t,`t-kw`),a++;continue}if(t===`-`&&e[a+1]===`>`){c!=null&&c!==l&&(r.push(c),c=null),f(`->`,`t-punct`),a+=2;continue}if(t===`=`&&c!=null&&c===l&&e[a+1]!==`=`){r.push(l),c=null,l=null,f(t,`t-punct`),a++;continue}(t===`(`||t===`[`)&&o++,(t===`)`||t===`]`)&&(p(o),o=Math.max(0,o-1)),t===`,`&&p(o),f(t,`t-punct`),a++}return i}var Nt=/[\p{L}_][\p{L}\p{N}_]*/uy,Pt=new Set([`Filter`,`CountIf`,`ForAll`,`Concat`,`Sort`,`Sum`,`Average`,`Min`,`Max`,`With`]);function H(e,t){let n=e[t],r=t+1;for(;r<e.length;)if(e[r]!==n)r++;else if(e[r+1]===n)r+=2;else return r+1;return e.length}function Ft(e,t){let n=0,r=t+1;for(;r<e.length;){let t=e[r];if(t===`"`&&n>0){r=H(e,r);continue}if(n===0&&(t===`"`||t===`{`||t===`}`)&&e[r+1]===t)r+=2;else if(t===`"`)return r+1;else t===`{`&&n++,t===`}`&&(n=Math.max(0,n-1)),r++}return e.length}function It(e,t=[]){let n=new Set(t),r=[],i=[],a=0,o=!1,s=!1,c=null,l=e=>n.has(e)||i.some(t=>t.inFormula&&(t.asName==null?e===`Value`:e===t.asName)),u=t=>e.slice(t).trimStart()[0],d=(e,t)=>{if(o||u(t)===`:`&&i.at(-1)?.char===`{`)return`t-id`;if(s){let t=i.findLast(e=>e.scoped);return t!=null&&(t.asName=e),`t-binding`}return u(t)===`(`&&kt(e)?`t-builtin`:l(e)?`t-binding`:`t-unknown`},f=(e,t,n=null)=>{r.push({text:e,cls:t}),e.trim()!==``&&(o=e===`.`,s=t===`t-kw`&&e===`As`,c=n)};for(;a<e.length;){let t=e[a],n=a;if(/\s/.test(t)){a=F(e,a,/\s/),r.push({text:e.slice(n,a),cls:``});continue}if(t===`/`&&(e[a+1]===`/`||e[a+1]===`*`)){let t=e[a+1]===`/`?e.indexOf(`
`,a):e.indexOf(`*/`,a+2);a=t===-1?e.length:e[a+1]===`/`?t:t+2,r.push({text:e.slice(n,a),cls:`t-comment`});continue}if(t===`"`||t===`$`&&e[a+1]===`"`){a=t===`$`?Ft(e,a+1):H(e,a),f(e.slice(n,a),`t-str`);continue}if(t===`'`){a=H(e,a);let t=e.slice(n,a),r=t.length>1&&t.endsWith(`'`),i=t.slice(1,r?-1:void 0).replaceAll(`''`,`'`);f(t,d(i,a),i);continue}let s=I(jt,e,a);if(s!=null){a+=s.length,f(s,`t-num`);continue}let l=I(Nt,e,a);if(l!=null){a+=l.length,o?f(l,`t-id`):R.has(l)?f(l,`t-kw`):f(l,d(l,a),l);continue}if((t===`(`||t===`[`||t===`{`)&&i.push({char:t,scoped:t===`(`&&c!=null&&Pt.has(c),inFormula:!1}),(t===`)`||t===`]`||t===`}`)&&i.pop(),t===`,`){let e=i.at(-1);e?.scoped&&(e.inFormula=!0)}let u=e.slice(a,a+2),p=[`<>`,`<=`,`>=`,`&&`,`||`].includes(u)?u:t;a+=p.length,f(p,`t-punct`)}return r}var Lt=/(?:[\p{L}\p{N}_]|\\[^]?|-(?!>))+/uy;function Rt(e){let t=[],n=0,r=(r,i)=>{i<=0||(t.push({text:e.slice(n,n+i),cls:r}),n+=i)},i=()=>r(``,F(e,n,/\s/)-n),a=(t,a)=>{for(;n<t;)/\s/.test(e[n])?i():a!=null&&n===a[0]?r(`t-alias`,a[1]-n):e.startsWith(`->`,n)?r(`t-punct`,2):r(e[n]===`!`||e[n]===`?`?`t-bang`:`t-punct`,1)};for(let o of P(e))a(o.span[0]),o.source!=null&&(r(`t-sel-fn`,4),r(`t-punct`,1),i(),r(o.source.closed&&!o.source.valid?``:`t-sel-id`,o.source.span[1]-n),i(),e[n]===`)`&&r(`t-punct`,1)),a(o.query[0]),o.language===`css`?zt(e,n,o.query[1],t):Kt(e,n,o.query[1],o.language,t),n=Math.max(n,o.query[1]),a(o.span[1],o.alias);return a(e.length),t}function zt(e,t,n,r){let{selector:i,closest:a,cardinality:o,property:s}=St(e,t,n);Bt(e,t,i[1],a==null?void 0:i[0],r);let c=i[1],l=(t,n)=>{n>c&&r.push({text:e.slice(c,n),cls:t}),c=n};if(o!=null&&(l(``,o.at),l(`t-bang`,o.at+1)),s!=null){let t=e.lastIndexOf(`@`,s[0]-1);l(``,t),l(`t-alias`,t+1),l(``,s[0]),l(`t-alias`,s[1])}l(``,n)}function Bt(e,t,n,r,i){let a=t,o=(t,r)=>{let o=e.slice(a,Math.min(a+r,n));o!==``&&(i.push({text:o,cls:t}),a+=o.length)};for(;a<n;){let t=e[a];if(/\s/.test(t)){o(``,F(e,a,/\s/)-a);continue}if(a===r){o(`t-sel-fn`,7);continue}if(t===`'`||t===`"`){o(`t-str`,A(e,a)-a);continue}if(t===`#`||t===`.`||t===`:`||t===`[`||t===`]`||t===`(`||t===`)`||t===`=`||t===`>`||t===`+`||t===`~`||t===`,`){if(o(t===`#`?`t-sel-id`:`t-punct`,1),t===`#`){let t=I(Lt,e,a);t!=null&&o(`t-sel-id`,t.length)}continue}let n=I(Lt,e,a);if(n!=null){o(i.length>0&&i[i.length-1].text===`:`?`t-sel-fn`:`t-id`,n.length);continue}o(`t-punct`,1)}}var Vt={xpath:new Set([`and`,`or`,`div`,`mod`]),sparql:new Set(`select.ask.construct.describe.prefix.base.where.from.named.distinct.reduced.as.filter.optional.union.minus.graph.service.bind.values.order.by.asc.desc.limit.offset.group.having.not.exists.in.a.true.false.undef`.split(`.`))},Ht=/\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/y,Ut=/[\p{L}_](?:[\p{L}\p{N}_.]|-(?!>))*/uy,Wt=/(?:[\p{L}_][\p{L}\p{N}_-]*)?:[\p{L}\p{N}_-]*|[\p{L}_][\p{L}\p{N}_-]*/uy,Gt=/[?$][\p{L}\p{N}_]+/uy;function Kt(e,t,n,r,i){let a=t,o=(t,r)=>{let o=e.slice(a,Math.min(a+r,n));i.push({text:o,cls:t}),a+=o.length},s=t=>I(t,e,a),c=Vt[r];for(;a<n;){let t=e[a];if(/\s/.test(t)){o(``,F(e,a,/\s/)-a);continue}if(t===`'`||t===`"`){o(`t-str`,A(e,a,N[r])-a);continue}if(r===`sparql`){let n=t===`<`||t===`#`?Qe(e,a,N.sparql):void 0,r=n===void 0?t===`?`||t===`$`?s(Gt)?.length:void 0:n-a;if(r!==void 0){o(t===`<`?`t-str`:t===`#`?`t-comment`:`t-alias`,r);continue}}if(r===`jsonpath`&&(t===`$`||t===`@`)){o(`t-kw`,1);continue}let n=/\d/.test(t)?s(Ht):void 0;if(n!=null){o(`t-num`,n.length);continue}let i=s(r===`sparql`?Wt:Ut);if(i!=null&&i.length>0){let t=e.slice(a+i.length).trimStart(),n=t.startsWith(`(`)||r===`xpath`&&t.startsWith(`::`);o(c?.has(i.toLowerCase())?`t-kw`:n&&r!==`sparql`?`t-sel-fn`:`t-id`,i.length);continue}o(`t-punct`,1)}}var qt=[],Jt=[],Yt=[],U=[];function Xt(e){qt=e}function Zt(e){Jt=e}function Qt(e){Yt=e}function $t(e){U=e}var en={haskell:/[\p{L}\p{N}_']*$/u,powerfx:/[\p{L}\p{N}_]*$/u},tn={haskell:/([\p{L}_][\p{L}\p{N}_']*)\.$/u,powerfx:/(?:([\p{L}_][\p{L}\p{N}_]*)|'((?:[^']|'')*)')\.$/u},nn={haskell:`@`,powerfx:`'`};function rn(e){return(t,n,r=!1)=>{let i=t.slice(0,n),a=wt(),o=V(i).at(-1);if(o!=null&&(o.cls===`t-str`||o.cls===`t-comment`||o.text.startsWith(nn[a])))return null;let s=en[a].exec(i)[0],c=n-s.length,l=tn[a].exec(i.slice(0,c));if(l!=null){let t=l[1]??l[2].replaceAll(`''`,`'`);return W((e().find(e=>e.alias===t)?.properties??[]).map(e=>({label:e,kind:`property`})),s,c)}return s===``&&!r?null:W([...e().map(e=>({label:e.alias,kind:`alias`,...y(`detail`,e.selectorText)})),...Ot().map(e=>({label:e.name,kind:`builtin`,...y(`detail`,e.signature),...y(`doc`,e.doc)})),...Et().map(e=>({label:e,kind:`keyword`}))],s,c)}}var an=/#([\p{L}\p{N}_-]*)$/u,on=/^(?:[^@]*\s)?[^@\s]*\.([\p{L}\p{N}_-]*)$/u,sn=/^[\p{L}\p{N}_]*$/u,cn=/^\$\.(\w*)$/u;function ln(){return(e,t)=>{let n=e.slice(0,t),r=P(n).at(-1);if(r.source?.closed===!1&&r.source.span[1]===t)return W(U.filter(({name:e})=>lt.test(e)).map(({name:e})=>({label:e,kind:`source`})),r.source.name,r.source.span[0]);let i=r.source?.valid?cn.exec(n.slice(r.query[0])):null;if(i!=null)return W((U.find(({name:e})=>e===r.source.name)?.keys??[]).map(e=>({label:e,kind:`property`})),i[1],t-i[1].length);if(Rt(n).at(-1)?.cls===`t-str`)return null;let a=an.exec(n);if(a!=null)return W(qt.map(e=>({label:e,kind:`id`})),a[1],t-a[1].length);if(r.language!==`css`||r.query[1]!==t)return null;let{property:o}=St(n,r.query[0],t);if(o!=null){let e=n.slice(...o);return o[1]===t&&sn.test(e)?W(Yt.map(e=>({label:e,kind:`property`})),e,o[0]):null}let s=on.exec(n.slice(r.query[0]));return s==null?null:W(Jt.map(e=>({label:e,kind:`class`})),s[1],t-s[1].length)}}function W(e,t,n){let r=t.toLowerCase(),i=e.filter(e=>e.label.toLowerCase().startsWith(r)&&e.label!==t);return i.length===0?null:{from:n,candidates:i.slice(0,100)}}function un(e,t){let n=[],r=null,i=0;for(let a of V(e)){if(i>=t)break;i+=a.text.length,a.cls===`t-punct`&&(a.text===`(`||a.text===`[`||a.text===`{`?n.push({name:a.text===`(`?r:null,parameter:0}):a.text===`)`||a.text===`]`||a.text===`}`?n.pop():a.text===`,`&&n.length>0&&n[n.length-1].parameter++),a.text.trim()!==``&&(r=a.cls===`t-builtin`?a.text:null)}for(let e of[...n].reverse()){let t=e.name==null?void 0:B(e.name);if(t!=null)return{builtin:t,parameter:e.parameter}}return null}function dn(e,t,n){if(t.includes(`t-builtin`)){let t=B(e);return t==null?``:[t.signature??t.name,t.doc].filter(e=>e!=null).join(` — `)}if(t.includes(`t-binding`)){let t=n.find(t=>t.alias===e);if(t?.selectorText==null)return``;let r=gt({...t,selectorText:t.selectorText}),i=t.source==null?`element`:`value`;return t.count==null?r:`${r} · ${t.count} ${i}${t.count===1?``:`s`}`}return``}function G(e,t={},...n){let r=document.createElement(e),{class:i,style:a,attrs:o,on:s,...c}=t;if(i!=null&&(r.className=i),a!=null&&Object.assign(r.style,a),o!=null)for(let[e,t]of Object.entries(o))r.setAttribute(e,t);if(s!=null)for(let[e,t]of Object.entries(s))t!=null&&r.addEventListener(e,t);return Object.assign(r,c),r.append(...fn(n)),r}function fn(e){return e.filter(e=>e!=null&&e!==!1)}function K(e){return G(`b`,{},e)}function pn(e){let t=b(e);return{formulaId:e.formulaId,label:e.label,sink:e.sink,gone:e.gone===!0,definition:e.definition??null,overrides:e.overrides===!0,text:t,baseline:t,conflict:null,draftSeq:0,sentSeq:0,analysis:null,lastResult:null,lastAliases:[],pending:null,pendingWrite:null,commitError:null,focused:!1,connection:`connected`}}function q(e){return!x(e.text,e.baseline)}function J(e){return e.analysis!=null&&e.analysis.draftSeq===e.draftSeq}function mn(e){return J(e)?e.analysis.selectorError==null&&e.analysis.expressionError==null:null}function Y(e){return e.analysis?.slow===!0}function X(e){return!J(e)&&e.sentSeq===e.draftSeq}var hn=`Checking…`,Z=`Not checked yet: Apply checks it first`;function gn(e){let t=$(e);return t===hn||t===Z}function _n(e){return $(e)===Z}var vn={connecting:`Connecting to the page…`,lost:`The page is not answering`,gone:`The page is gone`,incompatible:`The page runs another version of the editor`},Q=e=>e.connection===`connected`&&!e.gone&&e.sink.kind!==`denied`;function $(e){if(e.connection!==`connected`)return vn[e.connection];if(e.gone)return`The element is no longer in the page`;if(e.sink.kind===`denied`)return`The write policy does not permit '${e.sink.name}'`;if(e.pending!=null)return`Writing…`;if(e.conflict!=null)return`The page changed: keep your edits or take the page's first`;if(!q(e))return`Nothing has changed`;let t=mn(e);return t==null?Y(e)&&!X(e)?Z:hn:t?null:`The draft does not parse`}function yn(e){return $(e)==null}function bn(e,t,n){return n?t!=null&&q(e)?`the page shows ${t}; Apply would change it`:Y(e)?`evaluated in the page when last checked, nothing written`:`evaluated in the page, nothing written`:_n(e)?`not checked yet`:`checking…`}function xn(e){return e.conflict==null?e.commitError==null?null:[`not applied`,e.commitError]:[`page changed`,`The page changed this formula meanwhile`]}function Sn(e,t){let n=b(t),r={...e,label:t.label,sink:t.sink,gone:t.gone===!0,definition:t.definition??null,overrides:t.overrides===!0},i={...r,baseline:n,conflict:null};return x(n,e.text)?i:q(e)?{...r,conflict:x(n,e.baseline)?null:n}:Cn(i,n)}function Cn(e,t){let n={...e,text:t,draftSeq:e.draftSeq+1,commitError:null};return e.conflict!=null&&x(t,e.conflict)?{...n,baseline:e.conflict,conflict:null}:n}function wn(e){return e.sentSeq===e.draftSeq?e:{...e,sentSeq:e.draftSeq}}function Tn(e,t){return t.draftSeq<(e.analysis?.draftSeq??-1)?e:{...e,analysis:t,lastResult:t.result??e.lastResult,lastAliases:t.selectorError==null?t.bindings.map(e=>e.alias):e.lastAliases}}function En(e,t){return{...e,pending:{requestId:t,text:e.text},commitError:null}}function Dn(e,t){return{...e,pendingWrite:{requestId:t},commitError:null}}function On(e,t,n,r){return e.pendingWrite?.requestId===t?{...e,pendingWrite:null,commitError:n?null:r??kn}:e.pending?.requestId===t?n?{...e,baseline:e.pending.text,pending:null,commitError:null}:{...e,pending:null,commitError:r??kn}:e}var kn=`The page did not take the change`;function An(e,t){return e.conflict==null?e:t===`page`?Cn({...e,baseline:e.conflict,conflict:null},e.conflict):{...e,baseline:e.conflict,conflict:null}}var jn=`/*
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
`,Mn=`/*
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
.mirror-root:has(> .mirror.plain) { color-scheme: light dark; color: var(--ink); background: var(--bg); }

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
`,Nn=`data-fx-sel-`,Pn=`data-fx-expr-`,Fn=`data-fx-offset-`,In={"(":`)`,"[":`]`,"{":`}`,"'":`'`,'"':`"`},Ln=/[\p{L}\p{N}_']/u,Rn=new Set([`)`,`]`,`}`]),zn=class{constructor(e,t,n){this.tokenize=e,this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.bracketMarks=[],this.tokenizeKey=null,this.lastTokens=null,this.replacing=!1,this.backdrop=G(`pre`,{attrs:{"aria-hidden":`true`}}),this.input=G(`textarea`,{spellcheck:!1,rows:1,autocapitalize:`off`,attrs:{autocomplete:`off`}}),this.element=G(`div`,{class:`field`},this.backdrop,this.input),this.input.addEventListener(`input`,()=>{this.forgetAnalysis(),this.markBrackets(),this.render(),t(this.input.value),n.onCaretMove?.()}),this.input.addEventListener(`scroll`,()=>{this.backdrop.scrollTop=this.input.scrollTop,this.backdrop.scrollLeft=this.input.scrollLeft});for(let e of[`keyup`,`click`,`focus`])this.input.addEventListener(e,()=>{this.markBrackets(!0),n.onCaretMove?.()});this.input.addEventListener(`blur`,()=>{this.bracketMarks=[],this.render()}),this.input.addEventListener(`keydown`,e=>this.onKeydown(e,n))}get value(){return this.input.value}set value(e){this.input.value!==e&&(this.input.value=e,this.setAnalysis(null,null))}retokenizeWith(e,t){t!==this.tokenizeKey&&(this.tokenizeKey=t,this.tokenize=e,this.render())}setAnalysis(e,t,n=[]){this.hostTokens=e,this.errorSpan=t,this.warningSpans=n,this.render()}forgetAnalysis(){this.hostTokens=null,this.errorSpan=null,this.warningSpans=[]}setInvalid(e){this.element.classList.toggle(`invalid`,e),this.input.setAttribute(`aria-invalid`,String(e))}focus(){this.input.focus()}select(e){this.input.focus(),this.input.setSelectionRange(e[0],Math.max(e[0],e[1]))}replace(e,t,n){this.input.focus(),this.input.setSelectionRange(e,t),this.replacing=!0;try{Bn(this.input,n)}finally{this.replacing=!1}}caretRect(){let e=G(`span`,{class:`caret-marker`},`​`),t=this.input.selectionEnd;for(let n of[...this.backdrop.childNodes]){let r=n.textContent?.length??0;if(t>r){t-=r;continue}let i=n.firstChild??n;i instanceof Text&&t<i.length?i.splitText(t).before(e):n.after(e);break}e.isConnected||this.backdrop.append(e);let n={left:e.offsetLeft,top:e.offsetTop,bottom:e.offsetTop+e.offsetHeight},r=e.parentNode;return e.remove(),r.normalize(),n}spanAt(e,t){let n=(document.elementsFromPoint?.(e,t)??[]).find(e=>e.parentElement===this.backdrop);return n instanceof HTMLElement?n:null}wordAt(e){let t=0;for(let n=e.previousSibling;n!=null;n=n.previousSibling)t+=n.textContent?.length??0;let n=this.input.value,r=t+(e.textContent?.length??0);for(;t>0&&Ln.test(n[t-1]);)t--;for(;r<n.length&&Ln.test(n[r]);)r++;return n.slice(t,r)}onKeydown(e,t){if(e.isComposing)return;if(e.key===`Enter`&&(e.ctrlKey||e.metaKey)){e.preventDefault(),t.onApplyAll();return}if(e.key===`Enter`&&!e.shiftKey&&!e.altKey){t.onEnter()&&e.preventDefault();return}if(e.key===`Escape`){e.preventDefault(),t.onRevert();return}if(e.ctrlKey||e.metaKey||e.altKey)return;let{selectionStart:n,selectionEnd:r,value:i}=this.input,a=i[r]??``;if((Rn.has(e.key)||e.key===`'`||e.key===`"`)&&n===r&&a===e.key){e.preventDefault(),this.input.setSelectionRange(r+1,r+1),this.markBrackets(!0);return}let o=In[e.key];if(o!=null&&n===r&&(a===``||/[\s)\]},]/.test(a))){let t=i[n-1]??``;if((e.key===`'`||e.key===`"`)&&/[\p{L}\p{N}_]/u.test(t))return;e.preventDefault(),Bn(this.input,e.key+o),this.input.setSelectionRange(n+1,n+1)}}markBrackets(e=!1){let t=[],{selectionStart:n,selectionEnd:r,value:i}=this.input;if(n===r&&document.activeElement===this.input){let e=this.tokensOf(i);for(let r of[n-1,n]){let n=Hn(e,r);if(n!=null){t.push({span:[r,r+1],cls:`t-bracket`},{span:[n,n+1],cls:`t-bracket`});break}}}let a=t.length!==this.bracketMarks.length||t.some((e,t)=>e.span[0]!==this.bracketMarks[t].span[0]);this.bracketMarks=t,e&&a&&this.render()}tokensOf(e){let t=this.lastTokens;if(t?.text===e&&t.tokenize===this.tokenize)return t.tokens;let n=this.tokenize(e);return this.lastTokens={text:e,tokenize:this.tokenize,tokens:n},n}render(){let e=this.input.value,t=this.hostTokens==null?this.tokensOf(e):Un(e,this.hostTokens);for(let e of this.bracketMarks)t=Wn(t,e.span,e.cls);for(let e of this.warningSpans)t=Wn(t,e,`t-warning`);this.errorSpan!=null&&(t=Gn(t,this.errorSpan)),this.backdrop.replaceChildren(...t.map(e=>G(`span`,{class:e.cls||void 0},e.text)),`
`)}};function Bn(e,t){typeof document.execCommand==`function`&&document.execCommand(`insertText`,!1,t)||(e.setRangeText(t,e.selectionStart,e.selectionEnd,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0})))}var Vn=new Set([`(`,`[`,`{`]);function Hn(e,t){let n=[],r=0;for(let t of e)t.cls===`t-punct`&&(Vn.has(t.text)||Rn.has(t.text))&&n.push({char:t.text,at:r}),r+=t.text.length;let i=n.findIndex(e=>e.at===t);if(i<0)return null;let a=Vn.has(n[i].char),o=0;for(let e=i;e>=0&&e<n.length;e+=a?1:-1)if(o+=Vn.has(n[e].char)===a?1:-1,o===0)return n[e].at;return null}function Un(e,t){let n=[],r=0;for(let i of[...t].sort((e,t)=>e.start-t.start)){let t=Math.max(i.start,r),a=Math.min(i.end,e.length);a<=t||(t>r&&n.push({text:e.slice(r,t),cls:``}),n.push({text:e.slice(t,a),cls:i.cls}),r=a)}return r<e.length&&n.push({text:e.slice(r),cls:``}),n}function Wn(e,[t,n],r){let i=[],a=0;for(let o of e){let e=a,s=a+o.text.length;if(a=s,s<=t||e>=n){i.push(o);continue}let c=[e,Math.max(e,t),Math.min(s,n),s];for(let t=0;t<3;t++){let n=o.text.slice(c[t]-e,c[t+1]-e);n!==``&&i.push({text:n,cls:t===1?`${o.cls} ${r}`.trim():o.cls})}}return i}function Gn(e,[t,n]){return t>=e.reduce((e,t)=>e+t.text.length,0)?[...e,{text:` `,cls:`t-error`}]:Wn(e,[t,n>t?n:t+1],`t-error`)}var Kn=class{constructor(e,t,n){this.field=e,this.source=t,this.status=G(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.completion=null,this.active=0,this.list=G(`ul`,{id:n,class:`completions`,hidden:!0,attrs:{role:`listbox`,"aria-label":`Completions`}});let r=e.input;r.setAttribute(`aria-autocomplete`,`list`),r.setAttribute(`aria-controls`,n),r.setAttribute(`aria-expanded`,`false`),e.element.append(this.list,this.status),r.addEventListener(`input`,t=>e.replacing||t.inputType?.startsWith(`history`)?this.hide():this.refresh()),r.addEventListener(`blur`,()=>this.hide()),r.addEventListener(`click`,()=>this.hide()),r.addEventListener(`keydown`,e=>this.onKeydown(e),{capture:!0})}refresh(e=!1){let{selectionStart:t,selectionEnd:n,value:r}=this.field.input;if(this.completion=t===n?this.source(r,n,e):null,this.completion==null)return this.hide();this.list.replaceChildren(...this.completion.candidates.map((e,t)=>this.option(e,t)));let i=this.field.caretRect();this.list.hidden=!1;let a=Math.max(0,Math.min(i.left,this.field.element.clientWidth-this.list.offsetWidth));Object.assign(this.list.style,{left:`${a}px`,top:`${i.bottom}px`}),this.field.input.setAttribute(`aria-expanded`,`true`);let o=this.completion.candidates.length;this.status.textContent=`${o} suggestion${o===1?``:`s`}`,this.highlight(0)}option(e,t){return G(`li`,{id:`${this.list.id}-${t}`,title:e.doc??``,attrs:{role:`option`,"aria-selected":`false`},on:{pointerdown:e=>{e.preventDefault(),this.active=t,this.take()}}},G(`span`,{class:`name ${e.kind}`},e.label),G(`span`,{class:`visually-hidden`},`, ${e.kind}`),e.detail==null?null:G(`span`,{class:`detail`},e.detail))}highlight(e){let t=(e,t)=>{e?.classList.toggle(`active`,t),e?.setAttribute(`aria-selected`,String(t))};t(this.list.children[this.active],!1),this.active=e;let n=this.list.children[e];t(n,!0),this.field.input.setAttribute(`aria-activedescendant`,n.id),n.scrollIntoView?.({block:`nearest`})}hide(){this.completion!=null&&(this.completion=null,this.list.hidden=!0,this.list.replaceChildren(),this.status.textContent=``,this.field.input.setAttribute(`aria-expanded`,`false`),this.field.input.removeAttribute(`aria-activedescendant`))}onKeydown(e){if(e.isComposing)return;if(e.key===` `&&e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey)return e.preventDefault(),this.refresh(!0);if(this.completion==null)return;let t=()=>{e.preventDefault(),e.stopImmediatePropagation()};switch(e.key){case`ArrowDown`:case`ArrowUp`:{if(e.altKey||e.ctrlKey||e.metaKey)return;let n=this.completion.candidates.length;return this.highlight((this.active+(e.key===`ArrowDown`?1:n-1))%n),t()}case`Tab`:case`Enter`:return e.shiftKey||e.ctrlKey||e.metaKey||e.altKey?void 0:(this.take(),t());case`Escape`:return this.hide(),t();case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:return this.hide()}}take(){let{from:e,candidates:t}=this.completion,n=t[this.active];this.hide(),this.field.replace(e,this.field.input.selectionEnd,n.label)}};function qn({builtin:e,parameter:t}){let n=e.signature??`${e.name}()`,r=/^([^(]*)\((.*)\)$/s.exec(n),i=G(`code`,{});if(r==null)i.textContent=n;else{let e=r[2]===``?[]:r[2].split(`,`).map(e=>e.trim()),n=e.at(-1)?.endsWith(`...`)?Math.min(t,e.length-1):t;i.append(r[1],`(`),e.forEach((e,t)=>{t>0&&i.append(`, `),i.append(t===n?G(`b`,{},e):e)}),i.append(`)`)}return[i,...e.doc==null?[]:[G(`span`,{class:`doc`},e.doc)]]}var Jn=`, `,Yn=class{constructor(e,t){this.newField=e,this.onRemove=t,this.list=G(`div`,{class:`branches`}),this.rows=[],this.lead=``,this.trail=``,this.invalid=!1,this.errorSpan=null,this.element=G(`div`,{class:`selectors`},this.list,G(`button`,{class:`link`,textContent:`+ Add selector`,title:`Add a field for another branch`,on:{click:()=>this.add().focus()}})),this.add()}get fields(){return this.rows.map(e=>e.field)}get value(){return this.lead+this.placed().map(({row:e},t)=>(t===0?``:e.separator)+e.field.value).join(``)+this.trail}set value(e){if(e===this.value)return;let t=P(e).filter(({span:e})=>e[1]>e[0]);this.lead=e.slice(0,t[0]?.span[0]??e.length),this.trail=t.length===0?``:e.slice(t[t.length-1].span[1]);let n=Math.max(1,t.length);for(;this.rows.length<n;)this.add();for(let e of this.rows.splice(n))e.element.remove();this.rows.forEach((n,r)=>{let i=t[r];n.field.value=i==null?``:e.slice(...i.span),n.separator=r===0||i==null?Jn:e.slice(t[r-1].span[1],i.span[0])}),this.renderRemovable()}fieldForAppend(){let e=this.rows[this.rows.length-1];return e.field.value===``?e.field:this.add()}holds(e){return this.rows.some(t=>t.field===e)}focus(){this.rows[0].field.focus()}setInvalid(e){this.invalid=e,this.markInvalid()}setAnalysis(e,t){this.errorSpan=e;let n=e==null?null:this.locate(e),r=t.map(e=>this.locate(e));for(let e of this.rows){let t=r.filter(t=>t.row===e).map(e=>e.span);e.field.setAnalysis(null,n?.row===e?n.span:null,t)}this.markInvalid()}select(e){let{row:t,span:n}=this.locate(e);t.field.select(n)}markInvalid(){let e=this.errorSpan==null?null:this.locate(this.errorSpan).row;for(let t of this.rows)t.field.setInvalid(this.invalid&&(e==null||e===t))}placed(){let e=this.lead.length;return this.rows.filter(e=>e.field.value!==``).map((t,n)=>{n>0&&(e+=t.separator.length);let r=e;return e+=t.field.value.length,{row:t,start:r}})}locate([e,t]){let n=this.placed(),{row:r,start:i}=n.findLast(t=>t.start<=e)??n[0]??{row:this.rows[0],start:0},a=r.field.value.length,o=e=>Math.min(a,Math.max(0,e-i));return{row:r,span:[o(e),Math.max(o(e),o(t))]}}add(){let e=this.newField(),t=G(`button`,{class:`remove`,textContent:`✕`,title:`Remove this selector`,attrs:{"aria-label":`Remove this selector`},on:{click:()=>this.remove(n)}}),n={field:e,remove:t,separator:Jn,element:G(`div`,{class:`branch`},e.element,t)};return this.rows.push(n),this.list.append(n.element),this.renderRemovable(),e}remove(e){let t=this.value;this.rows=this.rows.filter(t=>t!==e),e.element.remove(),this.renderRemovable(),this.focus(),this.value!==t&&this.onRemove()}renderRemovable(){for(let e of this.rows)e.remove.disabled=this.rows.length===1}};function Xn(e,t,n){let r=new Map,i=0;for(let n of V(e,t))n.cls===`t-unknown`&&r.set(n.text,[...r.get(n.text)??[],i]),i+=n.text.length;return n.flatMap(({span:t,suggestion:n})=>{if(t==null||n==null)return[];let i=e.slice(...t),a=r.get(i);return a==null?[]:[{name:i,replacement:n,at:a}]})}var Zn=class{constructor(e,t){this.formulaId=e,this.events=t,this.title=G(`span`,{class:`card-target`}),this.summary=G(`span`,{class:`summary`}),this.flag=G(`span`,{class:`flag`}),this.sink=G(`span`,{class:`sink`}),this.applyButton=G(`button`,{class:`primary`,textContent:`Apply`,on:{click:()=>this.applyNowOrWhenChecked()}}),this.checkButton=G(`button`,{textContent:`Check`,title:`This formula took over 2 seconds to check, so it is checked only on Check or Apply`,on:{click:()=>this.events.onCheck(this.formulaId)}}),this.closeButton=G(`button`,{class:`close`,textContent:`✕`,on:{click:()=>this.events.onClose(this.formulaId)}}),this.conflictStrip=G(`div`,{class:`strip conflict`}),this.definitionStrip=G(`div`,{class:`strip`}),this.referencesStrip=G(`div`,{class:`strip references`}),this.bindingStrip=G(`div`,{class:`strip`}),this.pickButton=G(`button`,{textContent:`Pick in page`,title:`Press an element in the page to add a branch that matches it; Escape in the page cancels`,attrs:{"aria-pressed":`false`},on:{click:()=>this.setPicking(!this.picking,!0)}}),this.pickStrip=G(`div`,{class:`strip pick`}),this.selectorError=G(`div`,{class:`strip error`}),this.selectorWarnings=G(`div`,{class:`strip warning`}),this.signatureStrip=G(`div`,{class:`strip signature`}),this.signatureStatus=G(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.expressionHint=G(`div`,{class:`strip`}),this.suggestions=G(`div`,{class:`strip suggestions`}),this.expressionError=G(`div`,{class:`strip error`}),this.expressionWarnings=G(`div`,{class:`strip warning`}),this.commitError=G(`div`,{class:`strip error`}),this.resultValue=G(`span`,{class:`value`}),this.resultNote=G(`span`,{class:`note`}),this.explainButton=G(`button`,{class:`link`,textContent:`Explain`,title:`Show what each part of the expression evaluates to`,attrs:{"aria-pressed":`false`},on:{click:()=>this.toggleExplain()}}),this.traceList=G(`div`,{class:`trace`}),this.explaining=!1,this.offsetLine=G(`div`,{class:`strip offset`}),this.offsetField=G(`input`,{type:`number`,step:`any`,title:`${Fn}*: added to the result in the page. 0 removes it.`,on:{change:()=>this.events.onSetOffset(this.formulaId,Number(this.offsetField.value)||0)}}),this.state=null,this.drawn=void 0,this.drawnWritable=!1,this.bound=[],this.hoveredAlias=null,this.picking=!1,this.picked=null;let n=()=>this.events.onEdit(this.formulaId,this.text),r=e=>({onEnter:()=>this.applyNowOrWhenChecked(),onApplyAll:()=>this.events.onApplyAll(),onRevert:()=>this.revert(e),...e===`expression`?{onCaretMove:()=>this.renderSignature()}:{}}),i=0,a=()=>{let t=new zn(Rt,n,r(`selector`)),a=++i;return new Kn(t,ln(),`${e}-selector-completions${a===1?``:`-${a}`}`),this.describe(`selector`,t.input),t};this.fields={selector:new Yn(a,n),expression:new zn(e=>V(e),n,r(`expression`))},this.describe(`expression`,this.fields.expression.input),new Kn(this.fields.expression,rn(()=>this.bound),`${e}-expression-completions`);let o=this.fields.expression;o.input.addEventListener(`pointermove`,e=>{let t=o.spanAt(e.clientX,e.clientY),n=t==null?``:o.wordAt(t);o.input.title=t==null?``:dn(n,[...t.classList],this.bound);let r=t?.classList.contains(`t-binding`)&&this.bound.some(e=>e.alias===n&&e.selectorText!=null)?n:null;this.hoverAlias(r)}),o.input.addEventListener(`pointerleave`,()=>this.hoverAlias(null)),this.element=G(`section`,{class:`card`,on:{focusin:()=>this.events.onFocus(this.formulaId),pointerdown:()=>this.events.onFocus(this.formulaId)}},this.buildHeader(),this.conflictStrip,this.definitionStrip,this.referencesStrip,this.buildPane(`selector`,`Selector`,`${Nn}*`,[this.bindingStrip,this.pickStrip,this.selectorError,this.selectorWarnings]),this.buildPane(`expression`,`Expression`,`${Pn}*`,[this.signatureStrip,this.signatureStatus,this.expressionHint,this.suggestions,this.expressionError,this.expressionWarnings,G(`div`,{class:`result`},G(`span`,{class:`label`},`Result`),this.resultValue,this.resultNote,this.explainButton),this.traceList,this.offsetLine,this.commitError]))}setReferences(e,t){let n=[[`Read by`,e],[`Reads from`,t]];this.referencesStrip.replaceChildren(...n.filter(([,e])=>e.length>0).map(([e,t])=>G(`details`,{},G(`summary`,{},`${e} ${t.length} formula${t.length===1?``:`s`}`),...t.map(e=>G(`button`,{class:`link`,textContent:e.label,on:{click:()=>this.events.onOpenReference(e.ref)}})))))}get text(){return{selector:this.fields.selector.value,expression:this.fields.expression.value}}setText(e){this.fields.selector.value=e.selector,this.fields.expression.value=e.expression}reveal(){this.element.scrollIntoView?.({block:`nearest`}),this.fields.selector.focus()}render(e){this.state=e,this.title.textContent=e.label,this.closeButton.title=`Close this formula`,this.closeButton.setAttribute(`aria-label`,`Close formula ${e.label}`),this.element.classList.toggle(`focused`,e.focused),this.element.classList.toggle(`dirty`,q(e)),this.renderSink(e.sink);let t=$(e);this.applyButton.disabled=t!=null&&!_n(e),this.applyButton.title=t??`Write these two attributes back to ${e.label}`,this.applyButton.textContent=e.pending==null?`Apply`:`Writing…`,this.checkButton.hidden=!Y(e),this.checkButton.disabled=e.connection!==`connected`||e.gone||X(e),this.checkButton.textContent=X(e)?`Checking…`:`Check`,this.renderConflict(e),this.renderDefinition(e),this.commitError.replaceChildren(...e.commitError==null?[]:[G(`span`,{},`⚠`),G(`span`,{class:`msg`},e.commitError)]);let n=xn(e);this.flag.textContent=n==null?``:`⚠ ${n[0]}`,this.flag.title=n?.[1]??``,this.pickButton.disabled=e.connection!==`connected`||e.gone,this.pickButton.disabled&&this.picking&&this.setPicking(!1,!1),this.renderPick(),this.offsetField.disabled=!Q(e),this.element.classList.toggle(`checking`,!J(e)),(e.analysis!==this.drawn||Q(e)!==this.drawnWritable||!J(e))&&this.renderAnalysis(e)}renderSink({kind:e,name:t}){this.sink.classList.toggle(`denied`,e===`denied`),this.sink.replaceChildren(...e===`denied`?[`cannot write `,K(t),` · not permitted`]:e===`class`?[`toggles class `,K(t)]:[`writes `,K(t),` · ${e}`])}renderConflict(e){let t=e.conflict;this.conflictStrip.replaceChildren(...t==null?[]:[G(`span`,{},`The page changed this formula meanwhile. It now has:`),...[`selector`,`expression`].filter(n=>t[n]!==e.text[n]).map(e=>G(`span`,{class:`theirs`},G(`span`,{class:`part`},e),` `,G(`code`,{},t[e]))),G(`button`,{textContent:`Use the page's`,on:{click:()=>this.events.onResolve(this.formulaId,`page`)}}),G(`button`,{textContent:`Keep mine`,on:{click:()=>this.events.onResolve(this.formulaId,`mine`)}})])}renderDefinition(e){if(e.definition==null)return this.definitionStrip.replaceChildren();let t=G(`button`,{textContent:`Reset to definition`,title:`Drop this field's own copy, so it reads #${e.definition} again`,disabled:!Q(e),on:{click:()=>this.events.onResetToDefinition(this.formulaId)}});this.definitionStrip.replaceChildren(G(`span`,{},`${e.overrides?`Overrides`:`Shared from`} #${e.definition}. Applying writes this field only.`),...e.overrides?[t]:[])}renderAnalysis(e){let t=e.analysis;this.drawn=t,this.drawnWritable=Q(e);let n=J(e);this.renderBindings(e,t,n),this.renderResult(e,t,n),this.renderOffset(e,t)}renderBindings(e,t,n){let r=t?.bindings??[];this.bindingStrip.replaceChildren(...r.map(e=>this.chip(e))),this.showError(`selector`,this.selectorError,t?.selectorError),this.showError(`expression`,this.expressionError,t?.expressionError),this.selectorWarnings.replaceChildren(...(t?.selectorWarnings??[]).flatMap(e=>this.problemLine(`selector`,e))),this.expressionWarnings.replaceChildren(...(t?.expressionWarnings??[]).flatMap(e=>this.problemLine(`expression`,e)));let i=t?.selectorError!=null&&r.length===0&&e.lastAliases.length>0;this.bound=i?e.lastAliases.map(e=>({alias:e})):r;let a=this.bound.map(e=>e.alias);this.fields.expression.retokenizeWith(e=>V(e,a),a.join(` `)),n&&(this.fields.selector.setAnalysis(t?.selectorError?.span??null,$n(t?.selectorWarnings)),this.fields.expression.setAnalysis(t?.tokens??null,t?.expressionError?.span??null,$n(t?.expressionWarnings))),this.expressionHint.replaceChildren(a.length===0?`the selector binds nothing yet`:`binds ${a.join(`, `)}${i?` (as the selector last parsed)`:``}`),this.renderSuggestions(a,t?.expressionWarnings??[]),this.renderSignature()}renderResult(e,t,n){t?.result==null?(this.resultValue.className=`value bad`,this.resultValue.textContent=t?.resultError??`—`,this.resultNote.textContent=e.lastResult==null?``:`last value that evaluated: ${e.lastResult}`):(this.resultValue.className=`value`,this.resultValue.textContent=t.result,this.resultNote.textContent=bn(e,t.page,n)),this.summary.textContent=t?.result??t?.resultError??``,this.renderTrace(n?t?.trace:void 0)}toggleExplain(){this.explaining=!this.explaining,this.explainButton.setAttribute(`aria-pressed`,String(this.explaining)),this.events.onExplain(this.formulaId,this.explaining),this.renderTrace(void 0)}renderTrace(e){if(!this.explaining)return this.traceList.replaceChildren();if(e==null||e.length===0)return this.traceList.replaceChildren(`nothing to explain yet`);let t=this.fields.expression.value,n=[...new Map(e.map(e=>[`${e.start}:${e.end}`,e])).values()].sort((e,t)=>e.start-t.start||t.end-e.end);this.traceList.replaceChildren(...n.map(e=>{let r=n.filter(t=>t!==e&&t.start<=e.start&&t.end>=e.end).length,i=t.slice(e.start,e.end),a=G(`button`,{class:`step`,title:`Select it in the expression`,on:{click:()=>this.fields.expression.select([e.start,e.end])}},G(`code`,{},i.length>Qn?`${i.slice(0,Qn)}…`:i),G(`span`,{class:e.error==null?`value`:`value bad`},e.error??e.value??``));return a.style.paddingInlineStart=`${r}em`,a}))}renderOffset(e,t){let n=t?.offset??0,r=t?.result!=null&&t.result.trim()!==``&&Number.isFinite(Number(t.result));if(this.offsetField.ownerDocument.activeElement!==this.offsetField&&(this.offsetField.value=String(n)),n===0&&!r)return this.offsetLine.replaceChildren();let i=[G(`span`,{},`computed ${t?.computed??`—`}, adjusted ${n>0?`+`:``}${n} by an edit in the page`),G(`button`,{textContent:`Reset`,title:`Remove the adjustment, so the page shows what the formula computes`,disabled:!Q(e),on:{click:()=>this.events.onSetOffset(this.formulaId,0)}})];this.offsetLine.replaceChildren(G(`label`,{},`Offset `,this.offsetField),...n===0?[]:i)}applyNowOrWhenChecked(){if(this.state==null)return!1;if(gn(this.state))this.events.onApplyWhenChecked(this.formulaId);else if($(this.state)==null)this.events.onApply(this.formulaId);else return!1;return!0}chip(e){if(e.source!=null)return this.sourceChip(e);let{children:t,...n}=er(e,{noun:`element`,zeroNote:``,hint:` · click to show it in the page`});return G(`button`,{...n,on:{pointerenter:()=>this.events.onShowAlias(this.formulaId,e.alias),pointerleave:()=>this.events.onShowAlias(this.formulaId,null),focus:()=>this.events.onShowAlias(this.formulaId,e.alias),blur:()=>this.events.onShowAlias(this.formulaId,null),click:()=>this.events.onScrollTo(this.formulaId,e.alias)}},...t)}sourceChip(e){let t=e.values??[],{children:n,...r}=er(e,{noun:`value`,zeroNote:` yet`,hint:``,shown:t.length===0?``:`: ${t.join(`, `)}${e.count>t.length?`, …`:``}`});return G(`span`,r,...n)}setPicking(e,t){e!==this.picking&&(this.picking=e,this.pickButton.setAttribute(`aria-pressed`,String(e)),this.pickButton.textContent=e?`Picking… (Escape in the page cancels)`:`Pick in page`,t&&this.events.onPick(this.formulaId,e))}receivePick(e){if(this.setPicking(!1,!1),e.length===0)return;let t=this.fields.selector.fieldForAppend(),n=this.branchOf(e[0]);this.picked={field:t,text:n,candidates:e,chosen:0},t.replace(0,t.value.length,n)}choosePicked(e){let t=this.picked;if(t==null)return;let n=this.branchOf(t.candidates[e]);this.picked={...t,text:n,chosen:e},t.field.replace(0,t.field.value.length,n)}branchOf({selector:e,alias:t}){let n=new Set(this.bound.map(e=>e.alias)),r=t;for(let e=2;n.has(r);e++)r=`${t}${e}`;return`${e} -> ${r}`}renderPick(){let e=this.picked;if(e!=null&&(e.field.value!==e.text||!this.fields.selector.holds(e.field))&&(this.picked=null),this.picked==null)return this.pickStrip.replaceChildren(this.pickButton);let t=this.picked.candidates.flatMap((e,t)=>t===this.picked.chosen?[]:[G(`button`,{class:`link`,textContent:e.selector,title:`Use this selector instead`,on:{click:()=>this.choosePicked(t)}})]);this.pickStrip.replaceChildren(this.pickButton,...t.length===0?[]:[G(`span`,{},`or:`),...t])}hoverAlias(e){e!==this.hoveredAlias&&(this.hoveredAlias=e,this.events.onShowAlias(this.formulaId,e))}renderSuggestions(e,t){let n=this.fields.expression;this.suggestions.replaceChildren(...Xn(n.value,e,t).map(e=>G(`span`,{},G(`code`,{},e.name),` is not bound by the selector — did you mean `,G(`button`,{class:`link`,textContent:e.replacement,on:{click:()=>{for(let t of[...e.at].reverse())n.replace(t,t+e.name.length,e.replacement)}}}),`?`)))}renderSignature(){let{value:e,input:t}=this.fields.expression,n=un(e,t.selectionEnd);this.signatureStrip.replaceChildren(...n==null?[]:qn(n));let r=n==null?``:[n.builtin.signature??n.builtin.name,this.signatureStrip.querySelector(`b`)?.textContent,n.builtin.doc].filter(e=>e!=null).join(`, `);this.signatureStatus.textContent!==r&&(this.signatureStatus.textContent=r)}showError(e,t,n){this.fields[e].setInvalid(n!=null),t.replaceChildren(...n==null?[]:this.problemLine(e,n))}problemLine(e,t){let n=t.span,r=G(`span`,{class:`msg`},t.message);return[G(`span`,{attrs:{"aria-hidden":`true`}},`⚠`),n==null?r:G(`button`,{class:`link`,title:`Go to it`,on:{click:()=>this.fields[e].select(n)}},r)]}revert(e){let t=this.state==null?null:(this.state.conflict??this.state.baseline)[e];if(t!=null&&this.fields[e].value!==t){if(e===`expression`)return this.fields.expression.replace(0,this.fields.expression.value.length,t);this.fields.selector.value=t,this.events.onEdit(this.formulaId,this.text)}}buildHeader(){return G(`header`,{class:`card-head`},G(`span`,{class:`fx`,attrs:{"aria-hidden":`true`}},`ƒ`),this.title,this.summary,this.flag,this.sink,G(`div`,{class:`spacer`}),this.checkButton,this.applyButton,this.closeButton)}describe(e,t){t.setAttribute(`aria-labelledby`,`${this.formulaId}-${e}-heading`),t.setAttribute(`aria-describedby`,`${this.formulaId}-${e}-error`)}buildPane(e,t,n,r){let i=e===`selector`?this.selectorError:this.expressionError;return i.id=`${this.formulaId}-${e}-error`,G(`div`,{class:`pane`},G(`h2`,{id:`${this.formulaId}-${e}-heading`},t,G(`span`,{class:`attr`},n)),this.fields[e].element,...r)}},Qn=60;function $n(e){return(e??[]).flatMap(e=>e.span==null?[]:[e.span])}function er(e,{noun:t,zeroNote:n,hint:r,shown:i=``}){let a=gt(e),o=e.count===0,s=(o?`${a} matches nothing${n}, so '${e.alias}' evaluates as null`:`${a}${e.singular?` · singular`:``}${r}`)+(e.warning==null?``:` · ${e.warning}`),c=G(`span`,{class:`count`},`${e.count} ${t}${e.count===1?``:`s`}${i}`);return{class:o?`chip zero`:`chip`,title:s,children:[K(e.alias),` `,c]}}function tr(e,...t){return e instanceof HTMLInputElement&&t.includes(e.type)}function nr(e){return tr(e,`checkbox`,`radio`)}var rr=new Set([`new-password`,`current-password`,`one-time-code`,`cc-number`,`cc-csc`,`cc-exp`,`cc-exp-month`,`cc-exp-year`]);function ir(e){return tr(e,`file`,`password`)?!0:e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement?(e.getAttribute(`autocomplete`)??``).split(/\s+/).some(e=>rr.has(e.toLowerCase())):!1}function ar(e,{sensitive:t=!1}={}){let n=e instanceof HTMLOptionElement?e.closest(`select`):e;return n===null||!ir(n)?!1:or(n)||!t}function or(e){return tr(e,`file`)}function sr(e){return e instanceof HTMLInputElement?nr(e)?{property:`checked`,element:e}:{property:`value`,element:e,shownAs:`attribute`}:e instanceof HTMLTextAreaElement?{property:`value`,element:e,shownAs:`text`}:e instanceof HTMLOptionElement?{property:`selected`,element:e}:null}function cr(e,t,n,r={}){let i=sr(e);if(i?.property!==t||ar(e,r))return!1;switch(i.property){case`checked`:i.element.checked=n!==null;break;case`selected`:i.element.selected=n!==null;break;case`value`:i.element.value=n??``}return!0}function lr(e,t){return t.shownAs===`text`?ur(e,t.live??``):e.getAttribute(t.property)!==t.live&&(t.live===null?e.removeAttribute(t.property):e.setAttribute(t.property,t.live),!0)}function ur(e,t){let n=e.firstChild;return n!==null&&n===e.lastChild&&n.nodeType===Node.TEXT_NODE?n.nodeValue!==t&&(n.nodeValue=t,!0):e.childNodes.length===0&&t===``?!1:(e.textContent=t,!0)}var dr=new Set([`action`,`background`,`data`,`formaction`,`href`,`ping`,`poster`,`src`,`srcset`,`xlink:href`]),fr=/^(?:javascript:|vbscript:|data:(?:text\/html|text\/xml|text\/xsl|application\/xml|[\w.+-]+\/[\w.+-]*\+xml))/i;function pr(e){let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(!(r<=32)&&(r===44||r===59||(t+=e[n],t.length===11&&!/^data:/i.test(t))))break}return fr.test(t)}function mr(e,t){let n=e.toLowerCase();return n.startsWith(`on`)||n===`srcdoc`||dr.has(n)&&pr(t)}var hr=new Set([`script`,`iframe`,`object`,`embed`,`link`,`style`,`base`,`meta`,`frame`,`frameset`,`portal`,`set`,`animate`,`animatemotion`,`animatetransform`,`discard`]);function gr(e){return hr.has(e.toLowerCase())}var _r=new Set([`autofocus`,`autoplay`,`ping`]);function vr(e,t){return mr(e,t)||_r.has(e.toLowerCase())}var yr=`/*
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
`,br=`data-formula-editor-match`,xr=`data-formula-editor-affected`,Sr=`data-formula-editor-writes`,Cr=`data-formula-editor-dim`,wr=`data-formula-editor-hover`,Tr=/@font-face\s*\{[^}]*\}/g,Er=class{constructor(e){this.onOpenReference=e,this.element=G(`div`,{class:`preview-body`}),this.revision=-1,this.nodes=new Map,this.ids=new WeakMap,this.rendered=[],this.pageCss=``,this.sheets=jr()?{page:new CSSStyleSheet,mirror:Mr(yr)}:null,this.fontFaces=G(`style`),this.pageStyles=!0,this.dimmedExcept=null,this.labelFrame=null,this.resizes=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>this.queueLabels()),this.readers=new Map,this.readersList=G(`div`,{class:`readers`,hidden:!0}),this.hovered=null,this.hoverFrame=null,window.addEventListener(`resize`,()=>this.queueLabels()),this.element.addEventListener(`pointermove`,e=>{this.readersList.contains(e.target)||this.queueHover({x:e.clientX,y:e.clientY})}),this.element.addEventListener(`pointerleave`,()=>this.queueHover(null))}clear(){this.revision=-1,this.readers=new Map,this.showReaders(null),this.nodes.clear(),this.ids=new WeakMap,this.rendered=[],this.resizes?.disconnect(),this.element.replaceChildren()}render(e){this.clear(),this.revision=e.revision,this.element.replaceChildren(...e.roots.map(e=>this.renderRoot(e)),this.readersList),e.roots.length===0&&this.element.append(G(`div`,{class:`preview-foot`},`Nothing is selected.`)),e.total!=null&&this.element.append(G(`div`,{class:`preview-foot`},`Showing ${e.roots.length} of ${e.total}: the page has more than the preview holds.`)),this.queueLabels()}setReaders(e){e.revision===this.revision&&(this.readers=new Map(e.readers.map(({id:e,refs:t})=>[e,t])),this.showReaders(null))}queueHover(e){this.hoverFrame!=null&&cancelAnimationFrame(this.hoverFrame),this.hoverFrame=requestAnimationFrame(()=>{this.hoverFrame=null,this.showReaders(e==null?null:this.readElementAt(e.x,e.y))})}readElementAt(e,t){let n=null;for(let r of this.readers.keys()){let i=this.nodes.get(r);if(!(i instanceof Element))continue;let a=i.getBoundingClientRect(),o=a.width*a.height;e<a.left||e>a.right||t<a.top||t>a.bottom||n!=null&&n.area<=o||(n={element:i,area:o})}return n?.element??null}showReaders(e){if(e===this.hovered)return;this.hovered?.removeAttribute(wr),this.hovered=e;let t=e==null?void 0:this.ids.get(e),n=t==null?void 0:this.readers.get(t);if(e==null||n==null){this.readersList.hidden=!0;return}e.setAttribute(wr,``),this.readersList.replaceChildren(G(`span`,{class:`readers-title`},`Read by`),...n.map(e=>G(`button`,{class:`link`,textContent:e.label,on:{click:()=>this.onOpenReference(e.ref)}})));let r=e.getBoundingClientRect(),i=this.element.getBoundingClientRect();this.readersList.style.left=`${r.left-i.left+this.element.scrollLeft}px`,this.readersList.style.top=`${r.bottom-i.top+this.element.scrollTop}px`,this.readersList.hidden=!1}patch(e){if(e.revision===this.revision){for(let t of e.patches)this.applyPatch(t);this.queueLabels()}}setPageCss(e){this.fontFaces.textContent=(e.match(Tr)??[]).join(`
`),this.fontFaces.isConnected||document.head.append(this.fontFaces),this.pageCss=e.replace(Tr,``),this.restyle()}usePageStyles(e){this.pageStyles=e,this.restyle()}moveMatches(e){e.revision===this.revision&&(this.rendered=this.rendered.map(t=>{let n=e.roots.find(e=>e.rootId===t.rootId);if(n==null)return t;this.unmark(t);let r={...t,matches:n.matches,hostId:n.hostId,affectedIds:n.affectedIds};return r.roleLabel.textContent=Ar({role:t.role,...n}),this.mark(r),this.dim(r),r}),this.queueLabels())}focusAlias(e){this.dimmedExcept=e;for(let e of this.rendered)this.dim(e)}renderRoot(e){let t=G(`div`,{class:`mirror`,attrs:{inert:``}}),n=t.attachShadow({mode:`open`}),r=G(`div`,{class:`dfe-content`}),i=G(`div`,{class:`dfe-labels`}),a=this.sheets==null?G(`style`):null;this.sheets==null?n.append(a,G(`style`,{textContent:yr})):n.adoptedStyleSheets=[this.sheets.page,this.sheets.mirror],n.append(r);let o=this.build(e.tree);o!=null&&r.append(o),r.append(i);let s=G(`span`,{class:`role`},Ar(e)),c={rootId:e.rootId,role:e.role,roleLabel:s,shadow:n,pageStyle:a,content:r,labels:i,matches:e.matches,hostId:e.hostId,affectedIds:e.affectedIds};return this.rendered.push(c),this.resizes?.observe(r),this.styleRoot(c),this.mark(c),this.dim(c),G(`div`,{class:`mirror-root`},G(`header`,{},G(`span`,{class:`root`},e.label),s),t)}restyle(){if(this.sheets!=null){this.sheets={...this.sheets,page:Mr(this.shownPageCss())};for(let e of this.rendered)e.shadow.adoptedStyleSheets=[this.sheets.page,this.sheets.mirror]}for(let e of this.rendered)this.styleRoot(e);this.queueLabels()}styleRoot(e){e.pageStyle!=null&&(e.pageStyle.textContent=this.shownPageCss()),e.shadow.host.classList.toggle(`plain`,this.shownPageCss()===``)}shownPageCss(){return this.pageStyles?this.pageCss:``}mark(e){for(let[t,n]of this.matchedElements(e))t.setAttribute(br,n.join(` `));let t=e.hostId==null?void 0:this.nodes.get(e.hostId);t instanceof Element&&t.setAttribute(Sr,``);for(let t of e.affectedIds??[]){let e=this.nodes.get(t);e instanceof Element&&e.setAttribute(xr,``)}}unmark(e){for(let t of this.matchedElements(e).keys())t.removeAttribute(br),t.removeAttribute(Cr);let t=e.hostId==null?void 0:this.nodes.get(e.hostId);t instanceof Element&&t.removeAttribute(Sr);for(let t of e.affectedIds??[]){let e=this.nodes.get(t);e instanceof Element&&e.removeAttribute(xr)}}matchedElements(e){let t=new Map;for(let{alias:n,id:r}of e.matches){let e=this.nodes.get(r);e instanceof Element&&t.set(e,[...t.get(e)??[],n])}return t}dim(e){for(let[t,n]of this.matchedElements(e))t.toggleAttribute(Cr,this.dimmedExcept!=null&&!n.includes(this.dimmedExcept));for(let t of Array.from(e.labels.children)){let e=(t.textContent??``).split(`, `);t.toggleAttribute(Cr,this.dimmedExcept!=null&&!e.includes(this.dimmedExcept))}}build(e){if(`text`in e){let t=document.createTextNode(e.text);return this.nodes.set(e.id,t),this.ids.set(t,e.id),t}let t;try{t=document.createElementNS(e.ns??`http://www.w3.org/1999/xhtml`,e.tag)}catch{return null}if(gr(t.localName))return null;for(let[n,r]of e.attrs)Dr(t,n,r);for(let n of e.children){let e=this.build(n);e!=null&&t.append(e)}return this.nodes.set(e.id,t),this.ids.set(t,e.id),t}applyPatch(e){let t=this.nodes.get(e.id);if(t!=null&&(e.text!=null&&t instanceof CharacterData&&(t.data=e.text),t instanceof Element)){for(let[n,r]of e.attrs??[])r==null?t.removeAttribute(n):Dr(t,n,r);if(e.children!=null){this.forget(t),t.replaceChildren(...e.children.flatMap(e=>this.build(e)??[]));for(let e of this.rendered)this.mark(e),this.dim(e)}e.state!=null&&cr(t,e.state.property,e.state.live)&&lr(t,e.state)}}forget(e){let t=document.createTreeWalker(e);for(let e=t.nextNode();e!=null;e=t.nextNode()){let t=this.ids.get(e);t!=null&&this.nodes.get(t)===e&&this.nodes.delete(t)}}queueLabels(){this.labelFrame??=requestAnimationFrame(()=>{this.labelFrame=null;let e=this.rendered.map(e=>Or(e,this.matchedElements(e)));this.rendered.forEach((t,n)=>kr(t,e[n]));for(let e of this.rendered)this.dim(e)})}};function Dr(e,t,n){if(!(vr(t,n)||t.startsWith(`data-formula-editor-`)))try{e.setAttribute(t,n)}catch{}}function Or(e,t){let n=e.content.getBoundingClientRect();return[...t].map(([e,t])=>{let r=e.getBoundingClientRect();return{text:t.join(`, `),left:`${r.left-n.left}px`,top:`${r.top-n.top}px`}})}function kr(e,t){let n=Array.from(e.labels.children);t.forEach((t,r)=>{let i=n[r]??e.labels.appendChild(G(`span`,{class:`dfe-label`}));i.textContent!==t.text&&(i.textContent=t.text),i.style.left!==t.left&&(i.style.left=t.left),i.style.top!==t.top&&(i.style.top=t.top)});for(let e of n.slice(t.length))e.remove()}function Ar(e){let t=e.matches.length,n=[...new Set(e.matches.map(e=>e.alias))].join(`, `),r=`${t} match${t===1?``:`es`}`,i=e.hostId==null?``:` · the formula writes here`;switch(e.role){case`scope`:return`pulled in as the scope of ${n} · ${r}${i}`;case`matched`:return`matched by ${n} · ${r}${i}`;case`host`:return`the formula lives here and writes here`;case`affected`:return`changes with this formula's result${i}`}}function jr(){return typeof CSSStyleSheet==`function`&&`replaceSync`in CSSStyleSheet.prototype&&`adoptedStyleSheets`in ShadowRoot.prototype}function Mr(e){let t=new CSSStyleSheet;return t.replaceSync(e),t}var Nr={connecting:`connecting to the page…`,connected:`connected to the page`,lost:`the page is not answering`,gone:`the page is gone: the text here is kept, but to apply it, press F2 on it in the page again`,incompatible:`the page runs another version of the editor: reload the page`},Pr=150,Fr=600,Ir=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%3E%3Crect%20width%3D%2216%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%232d5cd4%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2212.5%22%20font-family%3D%22serif%22%20font-style%3D%22italic%22%20font-weight%3D%22700%22%20font-size%3D%2213%22%20fill%3D%22%23fff%22%20text-anchor%3D%22middle%22%3E%C6%92%3C%2Ftext%3E%3C%2Fsvg%3E`,Lr=class{constructor(e){this.post=e,this.states=new Map,this.cards=new Map,this.draftTimers=new Map,this.applyWhenChecked=new Map,this.stack=G(`div`,{class:`cards`}),this.connection=G(`span`,{class:`status`}),this.applyAllButton=G(`button`,{on:{click:()=>this.applyAll()}}),this.previewLabel=G(`span`,{class:`preview-for`}),this.announcer=G(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.announceTimer=null,this.announced=``,this.highlightToggle=G(`input`,{type:`checkbox`,checked:!0,on:{change:()=>this.post({kind:`highlight`,enabled:this.highlightToggle.checked})}}),this.pageStylesToggle=G(`input`,{type:`checkbox`,checked:!0,on:{change:()=>this.preview.usePageStyles(this.pageStylesToggle.checked)}}),this.preview=new Er(e=>this.post({kind:`open-reference`,ref:e})),this.focusedId=null,this.connectionState=`connecting`,this.nextRequestId=1,document.head.append(G(`style`,{textContent:jn+Mn}),G(`link`,{rel:`icon`,href:Ir})),document.body.append(this.buildTitleBar(),this.buildPanes(),this.announcer),document.addEventListener(`keydown`,e=>this.onKeydown(e)),this.setConnection(`connecting`)}welcome({highlight:e,language:t,builtins:n,keywords:r,ids:i,classes:a,readableProperties:o,sources:s}){Ct(t),n!=null&&Dt(n),r!=null&&Tt(r),Xt(i??[]),Zt(a??[]),Qt(o??[]),$t(s??[]),this.highlightToggle.checked=e,this.setConnection(`connected`)}setSession(e){this.states.has(e.formulaId)?this.change(e.formulaId,t=>Sn(t,e)):this.addCard(e)}addCard(e){let t=new Zn(e.formulaId,this.cardEvents());this.cards.set(e.formulaId,t),this.stack.append(t.element),t.setText(b(e)),this.states.set(e.formulaId,{...pn(e),connection:this.connectionState}),this.render(e.formulaId),this.updateTitle()}cardEvents(){return{onEdit:(e,t)=>this.edit(e,t),onApply:e=>this.apply(e),onApplyWhenChecked:e=>this.applyOnceChecked(e),onCheck:e=>this.flushDraft(e),onApplyAll:()=>this.applyAll(),onFocus:e=>this.focus(e),onShowAlias:(e,t)=>{e===this.focusedId&&(this.preview.focusAlias(t),this.post({kind:`highlight-alias`,formulaId:e,alias:t}))},onScrollTo:(e,t)=>this.post({kind:`scroll-to`,formulaId:e,alias:t}),onExplain:(e,t)=>this.post({kind:`explain`,formulaId:e,enabled:t}),onOpenReference:e=>this.post({kind:`open-reference`,ref:e}),onPick:(e,t)=>{if(t)for(let[t,n]of this.cards)t!==e&&n.setPicking(!1,!1);this.post({kind:`pick`,formulaId:e,active:t})},onClose:e=>this.close(e),onResolve:(e,t)=>this.change(e,e=>An(e,t)),onSetOffset:(e,t)=>this.post({kind:`set-offset`,formulaId:e,offset:t,requestId:this.startWrite(e)}),onResetToDefinition:e=>this.post({kind:`reset-to-definition`,formulaId:e,requestId:this.startWrite(e)})}}applyOnceChecked(e){let t=this.states.get(e);t!=null&&(this.applyWhenChecked.set(e,t.draftSeq),t.sentSeq!==t.draftSeq&&this.flushDraft(e))}reveal(e){let t=this.cards.get(e);t!=null&&(this.focus(e),t.reveal())}setAnalysis(e){this.states.has(e.formulaId)&&(this.change(e.formulaId,t=>Tn(t,e)),this.applyWhenChecked.get(e.formulaId)===e.draftSeq&&(this.applyWhenChecked.delete(e.formulaId),this.apply(e.formulaId)))}startWrite(e){let t=this.nextRequest();return this.change(e,e=>Dn(e,t)),t}picked(e){this.cards.get(e.formulaId)?.receivePick(e.candidates)}committed(e){this.states.has(e.formulaId)&&this.change(e.formulaId,t=>On(t,e.requestId,e.ok,e.error))}setMirror(e){e.formulaId===this.focusedId&&this.preview.render(e)}moveMirrorMatches(e){e.formulaId===this.focusedId&&this.preview.moveMatches(e)}patchMirror(e){e.formulaId===this.focusedId&&this.preview.patch(e)}setMirrorReaders(e){e.formulaId===this.focusedId&&this.preview.setReaders(e)}setReferences(e){this.cards.get(e.formulaId)?.setReferences(e.readBy,e.readsFrom)}setPageStyles(e){this.preview.setPageCss(e)}setConnection(e){if(this.connectionState!==`incompatible`){this.connectionState=e,this.connection.replaceChildren(G(`span`,{class:e===`connected`?`dot`:`dot gone`}),Nr[e]);for(let t of this.states.keys())this.change(t,t=>({...t,connection:e}));this.updateApplyAll()}}get connectionStatus(){return this.connectionState}get dirtyIds(){return[...this.states.values()].filter(e=>q(e)&&e.conflict==null).map(e=>e.formulaId)}get inConflict(){return[...this.states.values()].some(e=>q(e)&&e.conflict!=null)}apply(e){let t=this.states.get(e);t!=null&&yn(t)&&this.commit(e)}commitAllDirty(){for(let e of this.dirtyIds)this.flushDraft(e),this.commit(e)}commit(e){let t=this.nextRequest(),n=this.states.get(e);n!=null&&(this.post({kind:`commit`,formulaId:e,requestId:t,...n.text}),this.change(e,e=>En(e,t)))}applyAll(){for(let e of[...this.states.keys()])this.apply(e)}edit(e,t){this.applyWhenChecked.delete(e),this.change(e,e=>Cn(e,t)),this.cancelDraft(e);let n=this.states.get(e);n==null||Y(n)||this.draftTimers.set(e,setTimeout(()=>this.flushDraft(e),Pr))}cancelDraft(e){let t=this.draftTimers.get(e);t!=null&&clearTimeout(t),this.draftTimers.delete(e)}nextRequest(){return this.nextRequestId++}flushDraft(e){this.cancelDraft(e);let t=this.states.get(e);t!=null&&(this.post({kind:`draft`,formulaId:e,draftSeq:t.draftSeq,...t.text,base:t.baseline}),this.change(e,wn))}change(e,t){let n=this.states.get(e);if(n==null)return;let r=t(n);if(r===n)return;this.states.set(e,r);let i=this.cards.get(e),a=i!=null&&!x(r.text,i.text);a&&i.setText(r.text),(a||!x(r.baseline,n.baseline))&&this.flushDraft(e),this.render(e)}render(e){let t=this.states.get(e);t!=null&&this.cards.get(e)?.render(t),this.updateApplyAll(),this.updateTitle(),e===this.focusedId&&t!=null&&this.announce(t)}announce(e){let t=e.analysis;if(t==null||t.draftSeq!==e.draftSeq)return;let n=t.selectorError??t.expressionError,r=n==null?t.result==null?`does not evaluate: ${t.resultError}`:`result ${t.result}`:`error: ${n.message}`;this.announceTimer!=null&&clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{r!==this.announced&&(this.announced=r,this.announcer.textContent=`${e.label}: ${r}`)},Fr)}onKeydown(e){if(!e.altKey||e.key!==`ArrowUp`&&e.key!==`ArrowDown`)return;let t=[...this.states.keys()];if(t.length===0)return;let n=e.key===`ArrowDown`,r=t[((this.focusedId==null?n?-1:t.length:t.indexOf(this.focusedId))+(n?1:-1)+t.length)%t.length];e.preventDefault(),this.reveal(r)}focus(e){if(this.focusedId!==e){this.focusedId=e;for(let t of this.states.keys())this.change(t,n=>n.focused===(t===e)?n:{...n,focused:t===e});this.previewLabel.textContent=this.states.get(e)?.label??``,this.preview.clear(),this.post({kind:`focus`,formulaId:e})}}close(e){let t=this.cards.get(e),n=this.states.get(e);if(t!=null&&n!=null&&(!q(n)||window.confirm(`${n.label} has changes that are not applied. Close it and lose them?`))){if(t.element.remove(),this.cards.delete(e),this.states.delete(e),this.cancelDraft(e),this.post({kind:`close-formula`,formulaId:e}),this.focusedId===e){this.focusedId=null,this.preview.clear();let e=[...this.states.keys()].pop();e==null?this.previewLabel.textContent=``:this.focus(e)}this.updateTitle(),this.updateApplyAll(),this.states.size===0&&window.close()}}updateTitle(){let e=[...this.states.values()],t=e.map(e=>e.label),n=e.some(q)?`• `:``;document.title=n+(t.length<=1?`ƒ ${t[0]??``}`.trim():`ƒ ${t[0]} +${t.length-1}`)}updateApplyAll(){let e=[...this.states.values()].filter(yn).length;this.applyAllButton.disabled=e===0,this.applyAllButton.textContent=e>1?`Apply all (${e})`:`Apply all`}buildTitleBar(){return G(`div`,{class:`titlebar`},G(`span`,{class:`fx`},`ƒ`),G(`span`,{class:`target`},`data-formula`),G(`span`,{class:`hint`},`press F2 on another formula in the page to add it here`),G(`div`,{class:`spacer`}),this.connection,this.applyAllButton)}buildPanes(){return G(`div`,{class:`panes`},G(`div`,{class:`left`},this.stack),G(`div`,{class:`preview`},G(`div`,{class:`preview-head`},G(`h2`,{},`Pulled in from the page`,this.previewLabel),G(`label`,{},this.highlightToggle,`Highlight in the original window`),G(`label`,{},this.pageStylesToggle,`Page styles`)),this.preview.element,G(`div`,{class:`preview-foot`},`Live · values follow the page, for the `,K(`focused`),` formula. Editing here does nothing; only Apply changes the page.`)))}};function Rr(){let e=Ae(v);if(e==null){document.body.textContent=`This window is opened from a page that uses data-formula.`;return}let t,n=new Lr(e=>t.post(e));t=je(w,e.sessionId,{handlers:{welcome:e=>n.welcome(e),sources:e=>$t(e.sources),session:e=>n.setSession(e),reveal:e=>n.reveal(e.formulaId),analysis:e=>n.setAnalysis(e),mirror:e=>n.setMirror(e),"mirror-matches":e=>n.moveMirrorMatches(e),patch:e=>n.patchMirror(e),styles:e=>n.setPageStyles(e.css),committed:e=>n.committed(e),picked:e=>n.picked(e),references:e=>n.setReferences(e),"mirror-readers":e=>n.setMirrorReaders(e)},onStatus:e=>{let t=n.connectionStatus;e===`lost`&&t!==`connected`||e===`connected`&&t!==`lost`||n.setConnection(e)},writeBack:()=>n.commitAllDirty()}),window.onbeforeunload=e=>{n.inConflict&&e.preventDefault()}}Rr()})();