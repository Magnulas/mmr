(function(){var e=e=>typeof e==`string`,t=e=>typeof e==`number`&&Number.isFinite(e),n=e=>typeof e==`boolean`;function r(e){return t=>t===void 0||e(t)}function i(e){return t=>t===null||e(t)}function a(...e){return t=>e.includes(t)}function o(e){return t=>Array.isArray(t)&&t.every(e)}function s(...e){return t=>Array.isArray(t)&&t.length===e.length&&e.every((e,n)=>e(t[n]))}function c(e,t){return e.every(([e,n])=>n(t[e]))}function l(e){let t=Object.entries(e);return e=>typeof e==`object`&&!!e&&c(t,e)}function u(e){let t=null;return n=>(t??=e())(n)}function d(e,t){let n=t.kind;return typeof n!=`string`||!Object.hasOwn(e,n)?null:l(e[n])(t)?t:null}function f(e,t){e[t.kind](t)}function p(e,t){return`${e.name}:${t}`}function m(e){return`${e.name}-config`}function ee(e){return`${e.name}:window`}function te(e,t){try{localStorage.setItem(ee(e),JSON.stringify(t))}catch{}}function ne(e,t){return{protocol:e.name,version:e.version,sessionId:t,kind:`port`}}function re(e,n,r){if(typeof n!=`object`||!n)return!1;let i=n;return i.protocol===e.name&&t(i.version)&&i.sessionId===r}function ie(e,n,r){return!re(e,n,r)||!t(n.seq)?!1:n.version===e.version||n.kind===`hello`||n.kind===`incompatible`}function ae(e,t,n,r){return ie(e,n,r)?d(t,n):null}var oe={hello:{supportedVersions:r(o(t))},ping:{},bye:{}},se={incompatible:{hostVersion:t},pong:{},"close-request":{},closing:{}},ce=class{protocol;sessionId;accept;broadcast;port=null;portHeard=!1;outgoingSeq=0;seenThrough=-1;seenAhead=new Set;listener=null;constructor(e,t,n){this.protocol=e,this.sessionId=t,this.accept=n,this.broadcast=de(p(e,t)),this.broadcast&&(this.broadcast.onmessage=e=>this.receive(e.data))}onMessage(e){this.listener=e}get hasPort(){return this.port!=null}usePort(e){this.port?.close(),this.port=e,this.portHeard=!1,e.onmessage=e=>{this.portHeard=!0,this.receive(e.data)},e.start()}post(e){let t={...e,protocol:this.protocol.name,version:this.protocol.version,sessionId:this.sessionId,seq:this.outgoingSeq++};this.portHeard||le(this.broadcast,t),le(this.port,t)}close(){this.listener=null,ue(this.broadcast),ue(this.port),this.broadcast=null,this.port=null}receive(e){let t=e?.seq;if(this.seen(t))return;if(Number.isInteger(t)&&t>=0)for(this.seenAhead.add(t);this.seenAhead.delete(this.seenThrough+1);)this.seenThrough++;let n=this.accept(e,this.sessionId);n!=null&&this.listener?.(n)}seen(e){return typeof e==`number`&&(e<=this.seenThrough||this.seenAhead.has(e))}};function le(e,t){try{e?.postMessage(t)}catch{}}function ue(e){e!=null&&(e.onmessage=null,e.close())}function de(e){if(typeof BroadcastChannel>`u`)return null;try{return new BroadcastChannel(e)}catch{return null}}var h=2e3,fe=3*h;function pe(e){let t=document.getElementById(m(e));if(t==null)return null;try{let e=JSON.parse(t.textContent??``);return typeof e?.sessionId==`string`?e:null}catch{return null}}function me(e,t,n){let r=new ce(e,t,n),i=new MessageChannel;r.usePort(i.port1);let a=window.origin===`null`?`*`:window.origin,o=window.opener;return o!=null&&(a!==`*`||he(o))&&o.postMessage(ne(e,t),a,[i.port2]),r}function he(e){try{return e.document,!0}catch{return!1}}function ge(e,t){let n=Date.now(),r=setInterval(()=>{document.visibilityState===`visible`&&(Date.now()-n>fe&&t(),e())},h);return document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&(n=Date.now())}),{heard:()=>{n=Date.now()},stop:()=>clearInterval(r)}}function _e(e){te(e,{width:window.innerWidth,height:window.innerHeight,left:window.screenX,top:window.screenY})}function ve(e,t,n,r){let i=me(e,t,n),a=!1,o=e=>{a||(a=!0,e&&r.writeBack(),i.post({kind:`bye`}))},s=!1,c=ge(()=>i.post({kind:`ping`}),()=>{s||(s=!0,r.onStatus(`lost`))});i.onMessage(e=>{switch(c.heard(),s&&(s=!1,r.onStatus(`connected`)),e.kind){case`pong`:return;case`close-request`:o(!0),window.close();return;case`closing`:return r.onStatus(`gone`);case`incompatible`:return r.onStatus(`incompatible`)}f(r.handlers,e)});let l=window,u=Symbol.for(e.name);return l[u]?.(),l[u]=()=>{c.stop(),i.close()},window.addEventListener(`pagehide`,()=>{c.stop(),o(!0),_e(e)}),i.post({kind:`hello`,supportedVersions:[e.version]}),{post:e=>i.post(e),leave:o}}var g={name:`data-formula-editor`,version:10};m(g),ee(g);function _(e,t){return e.selector===t.selector&&e.expression===t.expression}var v=l({message:e,span:r(s(t,t))}),ye=l({alias:e,selectorText:e,singular:n,count:t,warning:r(e),properties:r(o(e)),source:r(e),root:r(e),values:r(o(e))}),y=l({name:e,keys:r(o(e))}),be=l({name:e,signature:r(e),doc:r(e)}),xe=l({start:t,end:t,cls:e}),Se=s(e,e),Ce=u(()=>l({id:t,tag:e,ns:r(e),attrs:o(Se),children:o(Te)})),we=l({id:t,text:e}),Te=e=>typeof e==`object`&&e&&`text`in e?we(e):Ce(e),Ee=l({rootId:e,label:e,role:a(`matched`,`scope`,`host`),tree:Ce,matches:o(l({alias:e,id:t})),hostId:r(t)}),De=l({id:t,attrs:r(o(s(e,i(e)))),text:r(e),state:r(l({property:a(`value`,`checked`,`selected`),shownAs:a(`attribute`,`text`),live:i(e),authored:i(e)})),children:r(o(Te))}),Oe={welcome:{version:t,highlight:n,builtins:r(o(be)),ids:r(o(e)),classes:r(o(e)),readableProperties:r(o(e)),sources:r(o(y))},sources:{sources:o(y)},...se,session:{formulaId:e,label:e,property:e,sink:l({kind:a(`property`,`attribute`,`class`,`denied`),name:e}),selector:e,expression:e,definition:r(e),overrides:r(n),gone:r(n)},reveal:{formulaId:e},analysis:{formulaId:e,draftSeq:t,selectorError:r(v),expressionError:r(v),selectorWarnings:r(o(v)),expressionWarnings:r(o(v)),bindings:o(ye),tokens:r(o(xe)),result:r(e),resultDetail:r(e),resultError:r(e),page:r(e),offset:t,computed:r(e),slow:r(n),trace:r(o(l({start:t,end:t,value:r(e),error:r(e)})))},mirror:{formulaId:e,revision:t,roots:o(Ee),total:r(t)},patch:{formulaId:e,revision:t,patches:o(De)},styles:{css:e},committed:{formulaId:e,requestId:t,ok:n,error:r(e)},picked:{formulaId:e,candidates:o(l({selector:e,alias:e}))}};({...oe}),l({selector:e,expression:e});function ke(e,t){return ae(g,Oe,e,t)}var b=new Set(`	
\v\f\r \xA0            \u2028\u2029  　`),Ae=e=>e!==void 0&&b.has(e),je=(e,t,n)=>{for(;t<n&&b.has(e[t]);)t++;return t},Me=(e,t,n)=>{for(;n>t&&b.has(e[n-1]);)n--;return n},Ne=e=>e.slice(je(e,0,e.length)),Pe=e=>e.slice(...x(e,0,e.length));function x(e,t,n){let r=je(e,t,n);return[r,Me(e,r,n)]}function Fe(e,t){let n=0;for(;e[t-1-n]===`\\`;)n++;return n%2==1}var Ie=e=>e!==void 0&&/^[0-9a-fA-F]$/.test(e),S=(e,t)=>(e.codePointAt(t)??0)>65535?t+1:t;function Le(e,t){let n=t+1;if(!Ie(e[n]))return n<e.length?S(e,n):n;for(let t=1;t<6&&Ie(e[n+1]);t++)n++;return Ae(e[n+1])?n+1:n}var C={escapes:!0},Re={escapes:!1},w={escapes:!0,iris:!0,lineComment:`#`,longStrings:!0};function T(e,t,n,r,i){let a=0,o=0,s=0,c,l,u=0,d=e.length;for(let f=n;f<e.length;f++){let n=e[f];if(c){let r=f;n===`\\`&&t.escapes?f=Math.min(S(e,f+1),e.length-1):e.startsWith(c,f)&&(f+=c.length-1,c=void 0),i?.(r,f);continue}if(n===`\\`&&t.escapes){f=Le(e,f);continue}let p=t.iris&&n===`<`?Ve(e,f):void 0;if(p!==void 0){i?.(f,p),f=p;continue}if(n===t.lineComment){let t=e.indexOf(`
`,f),n=(t<0?e.length:t)-1;i?.(f,n),f=n;continue}let m=a===0&&o===0&&s===0;if(n===`'`||n===`"`?(c=t.longStrings&&e[f+1]===n&&e[f+2]===n?n.repeat(3):n,i?.(f,f+c.length-1)):n===`(`?a++:n===`[`?o++:n===`{`?s++:(n===`)`&&--a<0||n===`]`&&--o<0||n===`}`&&--s<0)&&(l??=[f,n]),m&&`([{`.includes(n)&&(u=f),a===0&&o===0&&s===0){let t=S(e,f);if(r(f,t===f?n:e.slice(f,t+1))){d=f+1;break}f=t}c&&(f+=c.length-1)}return{stop:d,...l?{unbalanced:`unbalanced '${l[1]}'`,unbalancedAt:l[0]}:a!==0||o!==0||s!==0?{unbalanced:`unbalanced brackets`,unbalancedAt:u}:{}}}function ze(e,t=C,{from:n=0,until:r}={}){let i=[],a=[],{stop:o,...s}=T(e,t,n,(t,n)=>(i.push([t,n]),r!==void 0&&e.startsWith(r,t)),(e,t)=>a.push([e,t]));return{topLevel:i,get code(){return Be(e.slice(0,o),a)},...s}}function Be(e,t){let n=``,r=0;for(let[i,a]of t)n+=e.slice(r,i)+` `.repeat(a+1-i),r=a+1;return n+e.slice(r)}function Ve(e,t){for(let n=t+1;n<e.length;n++){if(e[n]===`>`)return n;if(/[\s<"{}|^`\\]/.test(e[n]))return}}function He(e,t,n=C){let r;return T(e,n,0,n=>e.startsWith(t,n)&&(r=n,!0)),r}function Ue(e,t){let n=[];for(let r=0;;){let i=t(Ne(e.slice(r))),a,o,{unbalanced:s,unbalancedAt:c}=T(e,i.lexis,r,(t,n)=>{if(n===`,`)return a=t,!0;o===void 0&&e.startsWith(`->`,t)&&(o=t)}),l=a!==void 0&&n.length===255,u=a!==void 0&&!l?a:e.length;if(n.push({...We(e,r,u,o),reader:i}),u===e.length)return{branches:n,...s?{unbalanced:s,unbalancedAt:c}:{},...l?{tooMany:l}:{}};r=u+1}}function We(e,t,n,r){let i=x(e,t,n),a=x(e,i[0],r??i[1]);if(r===void 0)return{span:i,query:a};let o=x(e,r+2,i[1]),s=o[1]>o[0]?e[o[1]-1]:void 0,c=s===`!`||s===`?`?s:void 0,l=c?x(e,o[0],o[1]-1):o;return{span:i,query:a,...l[1]>l[0]?{alias:l}:{},...c?{cardinality:c}:{}}}var Ge=[`descendant-or-self`,`ancestor-or-self`,`following-sibling`,`preceding-sibling`,`descendant`,`ancestor`,`following`,`preceding`,`attribute`,`namespace`,`child`,`parent`,`self`],Ke=/(?:select\s*(?:(?:distinct|reduced)\s*)?[?$*(]|(?:ask|construct|describe|prefix|base)\b)/iy,qe=RegExp(`^(?:/|\\.\\.?/|\\(|(?:${Ge.join(`|`)})::)`);function Je(e,t){return e.startsWith(`$`)?`jsonpath`:Ye(e,t)?`sparql`:qe.test(e)?`xpath`:`css`}function Ye(e,t=new Map){let n=[],r;for(let i=0;r===void 0;){for(;/\s/.test(e[i]??``);)i++;if(r=t.get(e.length-i),r!==void 0)break;if(n.push(e.length-i),e[i]!==`#`){Ke.lastIndex=i,r=Ke.test(e)&&Xe(e.slice(i),t=>n.push(e.length-i-t));break}let a=e.indexOf(`
`,i),o=e.slice(i,a<0?e.length:a);a<0||/^#(?:[\w-]|\\|[^\0-\x7f])/.test(o)&&He(o,`,`)!==void 0?r=!1:i=a+1}for(let e of n)t.set(e,r);return r}function Xe(e,t){let{code:n,topLevel:r}=ze(e,w,{until:`,`}),i=[...n.slice(0,r.find(([,e])=>e===`,`)?.[0]).matchAll(/\{/g)].some(({index:e})=>!Fe(n,e));if(!i)for(let[e]of r)t(e);return i}var Ze={css:C,jsonpath:C,xpath:Re,sparql:w},E=/^from\(/i,D=/^[A-Za-z_][\w-]*$/;function Qe(e,t=0,n=e.length){let r=E.test(e.slice(t,t+5))?e.indexOf(`)`,t):-1;return r<0?void 0:[x(e,t+5,r),x(e,r+1,n)]}function $e(e,t){let n=E.test(e)?e.indexOf(`)`):-1;return n<0?{language:Je(e,t)}:{source:Pe(e.slice(5,n)),language:Je(Ne(e.slice(n+1)),t)}}function et(e){if(e.length>16384){let t=x(e,0,e.length);return[{span:t,query:t,language:`css`}]}let t=new Map,{branches:n}=Ue(e,e=>{let{language:n}=$e(e,t);return{lexis:Ze[n],language:n}});return n.map(({span:t,query:n,alias:r,cardinality:i,reader:{language:a}})=>{let o=Qe(e,n[0],n[1]);return{span:t,...o?{source:{name:e.slice(...o[0]),span:o[0]}}:{},query:o?o[1]:n,language:a,...r?{alias:r}:{},...i?{cardinality:i}:{}}})}function O(e,t,{escapes:n,longStrings:r}=C){let i=r&&e.startsWith(e[t].repeat(3),t)?e[t].repeat(3):e[t],a=t+i.length;for(;a<e.length&&!e.startsWith(i,a);)a+=n&&e[a]===`\\`?2:1;return Math.min(a+i.length,e.length)}function k(e,t,n){let r=t;for(;r<e.length&&n.test(e[r]);)r++;return r}var tt=new Set([`let`,`in`,`if`,`then`,`else`,`not`,`True`,`False`,`Nothing`]);function nt(){return[...tt]}var A=[`all`,`any`,`sum`,`average`,`mean`,`count`,`min`,`minimum`,`max`,`maximum`,`floor`,`ceil`,`ceiling`,`abs`,`round`,`length`,`head`,`at`,`elem`].map(e=>({name:e}));function rt(e){A=e}function it(){return A}function at(){return A.map(e=>e.name.toLowerCase())}function j(e){let t=e.toLowerCase();return A.find(e=>e.name.toLowerCase()===t)}function ot(e){return j(e)!=null}var st=/[\p{L}_][\p{L}\p{N}_']*/uy,ct=/[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?/y;function M(e,t=[]){let n=new Set(t),r=[],i=[],a=0,o=0,s=!1,c=null,l=null,u=e=>n.has(e)||r.some(t=>t.names.has(e)),d=e=>s?`t-id`:c==null?u(e)?`t-binding`:ot(e)?`t-builtin`:`t-unknown`:(c.names.add(e),`t-binding`),f=(e,t)=>{i.push({text:e,cls:t}),e.trim()!==``&&(s=e===`.`)},p=e=>{for(;r.length>0&&r[r.length-1].depth>=e;)r.pop()};for(;a<e.length;){let t=e[a];if(/\s/.test(t)){let t=a;a=k(e,a,/\s/),i.push({text:e.slice(t,a),cls:``});continue}if(t===`{`&&e[a+1]===`-`){let t=e.indexOf(`-}`,a+2),n=t===-1?e.length:t+2;i.push({text:e.slice(a,n),cls:`t-comment`}),a=n;continue}if(t===`'`||t===`"`){let t=a;a=O(e,a),f(e.slice(t,a),`t-str`);continue}if(t===`@`&&(e[a+1]===`'`||e[a+1]===`"`)){let t=a;a=O(e,a+1);let n=e.slice(t,a),r=n.length>2&&n.endsWith(e[t+1]);f(n,d(n.slice(2,r?-1:void 0)));continue}ct.lastIndex=a;let n=ct.exec(e);if(n!=null&&n.index===a){a+=n[0].length,f(n[0],`t-num`);continue}st.lastIndex=a;let s=st.exec(e);if(s!=null&&s.index===a){if(a+=s[0].length,tt.has(s[0])){f(s[0],`t-kw`),s[0]===`let`&&(l={depth:o,names:new Set},c=l);continue}f(s[0],d(s[0]));continue}if(t===`\\`){c={depth:o,names:new Set},f(t,`t-kw`),a++;continue}if(t===`-`&&e[a+1]===`>`){c!=null&&c!==l&&(r.push(c),c=null),f(`->`,`t-punct`),a+=2;continue}if(t===`=`&&c!=null&&c===l&&e[a+1]!==`=`){r.push(l),c=null,l=null,f(t,`t-punct`),a++;continue}(t===`(`||t===`[`)&&o++,(t===`)`||t===`]`)&&(p(o),o=Math.max(0,o-1)),t===`,`&&p(o),f(t,`t-punct`),a++}return i}var N=/(?:[\p{L}\p{N}_\\]|-(?!>))+/uy,P=RegExp(`(?:${D.source.slice(1,-1)})?`,`y`);function F(e){let t=[],n=0,r=(r,i)=>{i<=0||(t.push({text:e.slice(n,n+i),cls:r}),n+=i)},i=()=>r(``,k(e,n,/\s/)-n),a=(t,a)=>{for(;n<t;)/\s/.test(e[n])?i():a!=null&&n===a[0]?r(`t-alias`,a[1]-n):e.startsWith(`->`,n)?r(`t-punct`,2):r(e[n]===`!`||e[n]===`?`?`t-bang`:`t-punct`,1)};for(let o of et(e))a(o.span[0]),(o.source!=null||E.test(e.slice(n,o.query[1])))&&(r(`t-sel-fn`,4),r(`t-punct`,1),i(),P.lastIndex=n,o.source==null?r(`t-sel-id`,P.exec(e)[0].length):r(D.test(o.source.name)?`t-sel-id`:``,o.source.span[1]-n),i(),e[n]===`)`&&r(`t-punct`,1)),a(o.query[0]),o.language===`css`?lt(e,n,o.query[1],t):_t(e,n,o.query[1],o.language,t),n=Math.max(n,o.query[1]),a(o.span[1],o.alias);return a(e.length),t}function lt(e,t,n,r){let i=t,a=!1,o=(t,a)=>{let o=e.slice(i,Math.min(i+a,n));o!==``&&(r.push({text:o,cls:t}),i+=o.length)};for(;i<n;){let t=e[i];if(/\s/.test(t)){a=!1,o(``,k(e,i,/\s/)-i);continue}if(t===`!`){o(`t-bang`,1);continue}if(t===`@`){a=!0,o(`t-alias`,1);continue}if(t===`'`||t===`"`){o(`t-str`,O(e,i)-i);continue}if(t===`#`||t===`.`||t===`:`||t===`[`||t===`]`||t===`(`||t===`)`||t===`=`||t===`>`||t===`+`||t===`~`||t===`,`){if(o(t===`#`?`t-sel-id`:`t-punct`,1),t===`#`){N.lastIndex=i;let t=N.exec(e);t!=null&&t.index===i&&o(`t-sel-id`,t[0].length)}continue}N.lastIndex=i;let n=N.exec(e);if(n!=null&&n.index===i){let t=n[0],s=`t-id`;a?s=`t-alias`:(t===`closest`&&e[i+t.length]===`(`||r.length>0&&r[r.length-1].text===`:`)&&(s=`t-sel-fn`),o(s,t.length);continue}o(`t-punct`,1)}}var ut={xpath:new Set([`and`,`or`,`div`,`mod`]),sparql:new Set(`select.ask.construct.describe.prefix.base.where.from.named.distinct.reduced.as.filter.optional.union.minus.graph.service.bind.values.order.by.asc.desc.limit.offset.group.having.not.exists.in.a.true.false.undef`.split(`.`))},dt=/\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/y,ft=/[\p{L}_](?:[\p{L}\p{N}_.]|-(?!>))*/uy,pt=/(?:[\p{L}_][\p{L}\p{N}_-]*)?:[\p{L}\p{N}_-]*|[\p{L}_][\p{L}\p{N}_-]*/uy,mt=/[?$][\p{L}\p{N}_]+/uy,ht=/<[^<>"{}|^`\\\s]*>/y,gt=/#[^\n\r]*/y;function _t(e,t,n,r,i){let a=t,o=(t,r)=>{let o=e.slice(a,Math.min(a+r,n));i.push({text:o,cls:t}),a+=o.length},s=t=>(t.lastIndex=a,t.exec(e)?.[0]),c=ut[r];for(;a<n;){let t=e[a];if(/\s/.test(t)){o(``,k(e,a,/\s/)-a);continue}if(t===`'`||t===`"`){o(`t-str`,O(e,a,Ze[r])-a);continue}if(r===`sparql`){let e=t===`<`?s(ht):t===`#`?s(gt):t===`?`||t===`$`?s(mt):void 0;if(e!=null){o(t===`<`?`t-str`:t===`#`?`t-comment`:`t-alias`,e.length);continue}}if(r===`jsonpath`&&(t===`$`||t===`@`)){o(`t-kw`,1);continue}let n=/\d/.test(t)?s(dt):void 0;if(n!=null){o(`t-num`,n.length);continue}let i=s(r===`sparql`?pt:ft);if(i!=null&&i.length>0){let t=e.slice(a+i.length).trimStart(),n=t.startsWith(`(`)||r===`xpath`&&t.startsWith(`::`);o(c?.has(i.toLowerCase())?`t-kw`:n&&r!==`sparql`?`t-sel-fn`:`t-id`,i.length);continue}o(`t-punct`,1)}}var I=[],L=[],R=[],z=[];function vt(e){I=e}function yt(e){L=e}function bt(e){R=e}function B(e){z=e}var xt=/[\p{L}\p{N}_']*$/u,St=/([\p{L}_][\p{L}\p{N}_']*)\.$/u;function Ct(e){return(t,n,r=!1)=>{let i=t.slice(0,n),a=M(i).at(-1);if(a!=null&&(a.cls===`t-str`||a.cls===`t-comment`||a.text.startsWith(`@`)))return null;let o=xt.exec(i)[0],s=n-o.length,c=St.exec(i.slice(0,s));return c==null?o===``&&!r?null:V([...e().map(e=>({label:e.alias,kind:`alias`,...e.selectorText==null?{}:{detail:e.selectorText}})),...it().map(e=>({label:e.name,kind:`builtin`,...e.signature==null?{}:{detail:e.signature},...e.doc==null?{}:{doc:e.doc}})),...nt().map(e=>({label:e,kind:`keyword`}))],o,s):V((e().find(e=>e.alias===c[1])?.properties??[]).map(e=>({label:e,kind:`property`})),o,s)}}var wt=/#([\p{L}\p{N}_-]*)$/u,Tt=/^(?:[^@]*\s)?[^@\s]*\.([\p{L}\p{N}_-]*)$/u,Et=/@([\p{L}\p{N}_]*)$/u,Dt=RegExp(`^from\\(\\s*((?:${D.source.slice(1,-1)})?)$`,`i`),Ot=/^\$\.(\w*)$/u;function kt(){return(e,t)=>{let n=e.slice(0,t),r=et(n).at(-1),i=r.source==null?Dt.exec(n.slice(r.query[0])):null;if(i!=null)return V(z.filter(({name:e})=>D.test(e)).map(({name:e})=>({label:e,kind:`source`})),i[1],t-i[1].length);let a=r.source!=null&&D.test(r.source.name)?Ot.exec(n.slice(r.query[0])):null;if(a!=null)return V((z.find(({name:e})=>e===r.source.name)?.keys??[]).map(e=>({label:e,kind:`property`})),a[1],t-a[1].length);if(F(n).at(-1)?.cls===`t-str`)return null;let o=wt.exec(n);if(o!=null)return V(I.map(e=>({label:e,kind:`id`})),o[1],t-o[1].length);if(r.language!==`css`||r.query[1]!==t)return null;let s=n.slice(r.query[0]),c=Et.exec(s);if(c!=null)return V(R.map(e=>({label:e,kind:`property`})),c[1],t-c[1].length);let l=Tt.exec(s);return l==null?null:V(L.map(e=>({label:e,kind:`class`})),l[1],t-l[1].length)}}function V(e,t,n){let r=t.toLowerCase(),i=e.filter(e=>e.label.toLowerCase().startsWith(r)&&e.label!==t);return i.length===0?null:{from:n,candidates:i.slice(0,100)}}function At(e,t){let n=[],r=null,i=0;for(let a of M(e)){if(i>=t)break;i+=a.text.length,a.cls===`t-punct`&&(a.text===`(`||a.text===`[`?n.push({name:a.text===`(`?r:null,parameter:0}):a.text===`)`||a.text===`]`?n.pop():a.text===`,`&&n.length>0&&n[n.length-1].parameter++),a.text.trim()!==``&&(r=a.cls===`t-builtin`?a.text:null)}for(let e of[...n].reverse()){let t=e.name==null?void 0:j(e.name);if(t!=null)return{builtin:t,parameter:e.parameter}}return null}function jt(e,t,n){if(t.includes(`t-builtin`)){let t=j(e);return t==null?``:[t.signature??t.name,t.doc].filter(e=>e!=null).join(` — `)}if(t.includes(`t-binding`)){let t=n.find(t=>t.alias===e);if(t?.selectorText==null)return``;let r=t.source??t.root,i=r==null?t.selectorText:`from(${r}) ${t.selectorText}`,a=t.source==null?`element`:`value`;return t.count==null?i:`${i} · ${t.count} ${a}${t.count===1?``:`s`}`}return``}function H(e,t={},...n){let r=document.createElement(e),{class:i,style:a,attrs:o,on:s,...c}=t;if(i!=null&&(r.className=i),a!=null&&Object.assign(r.style,a),o!=null)for(let[e,t]of Object.entries(o))r.setAttribute(e,t);if(s!=null)for(let[e,t]of Object.entries(s))t!=null&&r.addEventListener(e,t);return Object.assign(r,c),r.append(...Mt(n)),r}function Mt(e){return e.filter(e=>e!=null&&e!==!1)}function U(e){return H(`b`,{},e)}function Nt(e){return{selector:e.selector,expression:e.expression}}function Pt(e){let t=Nt(e);return{formulaId:e.formulaId,label:e.label,sink:e.sink,gone:e.gone===!0,definition:e.definition??null,overrides:e.overrides===!0,text:t,baseline:t,conflict:null,draftSeq:0,sentSeq:0,analysis:null,lastResult:null,lastAliases:[],pending:null,pendingWrite:null,commitError:null,focused:!1,connection:`connected`}}function W(e){return!_(e.text,e.baseline)}function G(e){return e.analysis!=null&&e.analysis.draftSeq===e.draftSeq}function Ft(e){return G(e)?e.analysis.selectorError==null&&e.analysis.expressionError==null:null}function K(e){return e.analysis?.slow===!0}function q(e){return!G(e)&&e.sentSeq===e.draftSeq}var It=`Checking…`,J=`Not checked yet: Apply checks it first`;function Lt(e){let t=X(e);return t===It||t===J}function Rt(e){return X(e)===J}var zt={connecting:`Connecting to the page…`,lost:`The page is not answering`,gone:`The page is gone`,incompatible:`The page runs another version of the editor`},Y=e=>e.connection===`connected`&&!e.gone&&e.sink.kind!==`denied`;function X(e){if(e.connection!==`connected`)return zt[e.connection];if(e.gone)return`The element is no longer in the page`;if(e.sink.kind===`denied`)return`The write policy does not permit '${e.sink.name}'`;if(e.pending!=null)return`Writing…`;if(e.conflict!=null)return`The page changed: keep your edits or take the page's first`;if(!W(e))return`Nothing has changed`;let t=Ft(e);return t==null?K(e)&&!q(e)?J:It:t?null:`The draft does not parse`}function Bt(e){return X(e)==null}function Vt(e,t,n){return n?t!=null&&W(e)?`the page shows ${t}; Apply would change it`:K(e)?`evaluated in the page when last checked, nothing written`:`evaluated in the page, nothing written`:Rt(e)?`not checked yet`:`checking…`}function Ht(e){return e.conflict==null?e.commitError==null?null:[`not applied`,e.commitError]:[`page changed`,`The page changed this formula meanwhile`]}function Ut(e,t){let n=Nt(t),r={...e,label:t.label,sink:t.sink,gone:t.gone===!0,definition:t.definition??null,overrides:t.overrides===!0};return!W(e)||_(n,e.text)?_(n,e.text)?{...r,baseline:n,conflict:null}:Z({...r,baseline:n,conflict:null},n):_(n,e.baseline)?{...r,conflict:null}:{...r,conflict:n}}function Z(e,t){return{...e,text:t,draftSeq:e.draftSeq+1,commitError:null}}function Wt(e){return e.sentSeq===e.draftSeq?e:{...e,sentSeq:e.draftSeq}}function Gt(e,t){return t.draftSeq<(e.analysis?.draftSeq??-1)?e:{...e,analysis:t,lastResult:t.result??e.lastResult,lastAliases:t.selectorError==null?t.bindings.map(e=>e.alias):e.lastAliases}}function Kt(e,t){return{...e,pending:{requestId:t,text:e.text},commitError:null}}function qt(e,t){return{...e,pendingWrite:{requestId:t},commitError:null}}function Jt(e,t,n,r){return e.pendingWrite?.requestId===t?{...e,pendingWrite:null,commitError:n?null:r??`The page did not take the change`}:e.pending?.requestId===t?n?{...e,baseline:e.pending.text,pending:null,commitError:null}:{...e,pending:null,commitError:r??`The page did not take the change`}:e}function Yt(e,t){return e.conflict==null?e:t===`page`?Z({...e,baseline:e.conflict,conflict:null},e.conflict):{...e,baseline:e.conflict,conflict:null}}var Xt=`/*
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
    box-shadow: 0 4px 12px rgba(0, 0, 0, .15);
    font-size: 12.5px;
}

.completions li { display: flex; gap: 10px; padding: 2px 8px; cursor: pointer; }
.completions li.active { background: color-mix(in srgb, var(--accent) 18%, transparent); }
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
`,Zt=`data-fx-sel-`,Qt=`data-fx-expr-`,$t=`data-fx-offset-`,en={"(":`)`,"[":`]`,"{":`}`,"'":`'`,'"':`"`},tn=/[\p{L}\p{N}_']/u,nn=new Set([`)`,`]`,`}`]),rn=class{constructor(e,t,n){this.tokenize=e,this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.bracketMarks=[],this.tokenizeKey=null,this.lastTokens=null,this.replacing=!1,this.backdrop=H(`pre`,{attrs:{"aria-hidden":`true`}}),this.input=H(`textarea`,{spellcheck:!1,rows:1,autocapitalize:`off`,attrs:{autocomplete:`off`}}),this.element=H(`div`,{class:`field`},this.backdrop,this.input),this.input.addEventListener(`input`,()=>{this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.markBrackets(),this.render(),t(this.input.value),n.onCaretMove?.()}),this.input.addEventListener(`scroll`,()=>{this.backdrop.scrollTop=this.input.scrollTop,this.backdrop.scrollLeft=this.input.scrollLeft});for(let e of[`keyup`,`click`,`focus`])this.input.addEventListener(e,()=>{this.markBrackets(!0),n.onCaretMove?.()});this.input.addEventListener(`blur`,()=>{this.bracketMarks=[],this.render()}),this.input.addEventListener(`keydown`,e=>this.onKeydown(e,n))}get value(){return this.input.value}set value(e){this.input.value!==e&&(this.input.value=e,this.hostTokens=null,this.errorSpan=null,this.warningSpans=[],this.render())}retokenizeWith(e,t){t!==this.tokenizeKey&&(this.tokenizeKey=t,this.tokenize=e,this.render())}setAnalysis(e,t,n=[]){this.hostTokens=e,this.errorSpan=t,this.warningSpans=n,this.render()}setInvalid(e){this.element.classList.toggle(`invalid`,e),this.input.setAttribute(`aria-invalid`,String(e))}focus(){this.input.focus()}select(e){this.input.focus(),this.input.setSelectionRange(e[0],Math.max(e[0],e[1]))}replace(e,t,n){this.input.focus(),this.input.setSelectionRange(e,t),this.replacing=!0;try{an(this.input,n)}finally{this.replacing=!1}}caretRect(){let e=H(`span`,{class:`caret-marker`},`​`),t=this.input.selectionEnd;for(let n of[...this.backdrop.childNodes]){let r=n.textContent?.length??0;if(t>r){t-=r;continue}let i=n.firstChild??n;i instanceof Text&&t<i.length?i.splitText(t).before(e):n.after(e);break}e.isConnected||this.backdrop.append(e);let n={left:e.offsetLeft,top:e.offsetTop,bottom:e.offsetTop+e.offsetHeight},r=e.parentNode;return e.remove(),r.normalize(),n}spanAt(e,t){let n=(document.elementsFromPoint?.(e,t)??[]).find(e=>e.parentElement===this.backdrop);return n instanceof HTMLElement?n:null}wordAt(e){let t=0;for(let n=e.previousSibling;n!=null;n=n.previousSibling)t+=n.textContent?.length??0;let n=this.input.value,r=t+(e.textContent?.length??0);for(;t>0&&tn.test(n[t-1]);)t--;for(;r<n.length&&tn.test(n[r]);)r++;return n.slice(t,r)}onKeydown(e,t){if(e.isComposing)return;if(e.key===`Enter`&&(e.ctrlKey||e.metaKey)){e.preventDefault(),t.onApplyAll();return}if(e.key===`Enter`&&!e.shiftKey&&!e.altKey){t.onEnter()&&e.preventDefault();return}if(e.key===`Escape`){e.preventDefault(),t.onRevert();return}if(e.ctrlKey||e.metaKey||e.altKey)return;let{selectionStart:n,selectionEnd:r,value:i}=this.input,a=i[r]??``;if((nn.has(e.key)||e.key===`'`||e.key===`"`)&&n===r&&a===e.key){e.preventDefault(),this.input.setSelectionRange(r+1,r+1),this.markBrackets(!0);return}let o=en[e.key];if(o!=null&&n===r&&(a===``||/[\s)\]},]/.test(a))){let t=i[n-1]??``;if((e.key===`'`||e.key===`"`)&&/[\p{L}\p{N}_]/u.test(t))return;e.preventDefault(),an(this.input,e.key+o),this.input.setSelectionRange(n+1,n+1)}}markBrackets(e=!1){let t=[],{selectionStart:n,selectionEnd:r,value:i}=this.input;if(n===r&&document.activeElement===this.input){let e=this.tokensOf(i);for(let r of[n-1,n]){let n=on(e,r);if(n!=null){t.push({span:[r,r+1],cls:`t-bracket`},{span:[n,n+1],cls:`t-bracket`});break}}}let a=t.length!==this.bracketMarks.length||t.some((e,t)=>e.span[0]!==this.bracketMarks[t].span[0]);this.bracketMarks=t,e&&a&&this.render()}tokensOf(e){let t=this.lastTokens;if(t?.text===e&&t.tokenize===this.tokenize)return t.tokens;let n=this.tokenize(e);return this.lastTokens={text:e,tokenize:this.tokenize,tokens:n},n}render(){let e=this.input.value,t=this.hostTokens==null?this.tokensOf(e):sn(e,this.hostTokens);for(let e of this.bracketMarks)t=$(t,e.span,e.cls);for(let e of this.warningSpans)t=$(t,e,`t-warning`);this.errorSpan!=null&&(t=cn(t,this.errorSpan)),this.backdrop.replaceChildren(...t.map(e=>H(`span`,{class:e.cls||void 0},e.text)),`
`)}};function an(e,t){typeof document.execCommand==`function`&&document.execCommand(`insertText`,!1,t)||(e.setRangeText(t,e.selectionStart,e.selectionEnd,`end`),e.dispatchEvent(new Event(`input`,{bubbles:!0})))}var Q=new Set([`(`,`[`,`{`]);function on(e,t){let n=[],r=0;for(let t of e)t.cls===`t-punct`&&(Q.has(t.text)||nn.has(t.text))&&n.push({char:t.text,at:r}),r+=t.text.length;let i=n.findIndex(e=>e.at===t);if(i<0)return null;let a=Q.has(n[i].char),o=0;for(let e=i;e>=0&&e<n.length;e+=a?1:-1)if(o+=Q.has(n[e].char)===a?1:-1,o===0)return n[e].at;return null}function sn(e,t){let n=[],r=0;for(let i of[...t].sort((e,t)=>e.start-t.start)){let t=Math.max(i.start,r),a=Math.min(i.end,e.length);a<=t||(t>r&&n.push({text:e.slice(r,t),cls:``}),n.push({text:e.slice(t,a),cls:i.cls}),r=a)}return r<e.length&&n.push({text:e.slice(r),cls:``}),n}function $(e,[t,n],r){let i=[],a=0;for(let o of e){let e=a,s=a+o.text.length;if(a=s,s<=t||e>=n){i.push(o);continue}let c=[e,Math.max(e,t),Math.min(s,n),s];for(let t=0;t<3;t++){let n=o.text.slice(c[t]-e,c[t+1]-e);n!==``&&i.push({text:n,cls:t===1?`${o.cls} ${r}`.trim():o.cls})}}return i}function cn(e,[t,n]){return t>=e.reduce((e,t)=>e+t.text.length,0)?[...e,{text:` `,cls:`t-error`}]:$(e,[t,n>t?n:t+1],`t-error`)}var ln=class{constructor(e,t,n){this.field=e,this.source=t,this.status=H(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.completion=null,this.active=0,this.list=H(`ul`,{id:n,class:`completions`,hidden:!0,attrs:{role:`listbox`,"aria-label":`Completions`}});let r=e.input;r.setAttribute(`aria-autocomplete`,`list`),r.setAttribute(`aria-controls`,n),r.setAttribute(`aria-expanded`,`false`),e.element.append(this.list,this.status),r.addEventListener(`input`,t=>e.replacing||t.inputType?.startsWith(`history`)?this.hide():this.refresh()),r.addEventListener(`blur`,()=>this.hide()),r.addEventListener(`click`,()=>this.hide()),r.addEventListener(`keydown`,e=>this.onKeydown(e),{capture:!0})}refresh(e=!1){let{selectionStart:t,selectionEnd:n,value:r}=this.field.input;if(this.completion=t===n?this.source(r,n,e):null,this.completion==null)return this.hide();this.list.replaceChildren(...this.completion.candidates.map((e,t)=>this.option(e,t)));let i=this.field.caretRect();this.list.hidden=!1;let a=Math.max(0,Math.min(i.left,this.field.element.clientWidth-this.list.offsetWidth));Object.assign(this.list.style,{left:`${a}px`,top:`${i.bottom}px`}),this.field.input.setAttribute(`aria-expanded`,`true`);let o=this.completion.candidates.length;this.status.textContent=`${o} suggestion${o===1?``:`s`}`,this.highlight(0)}option(e,t){return H(`li`,{id:`${this.list.id}-${t}`,title:e.doc??``,attrs:{role:`option`,"aria-selected":`false`},on:{pointerdown:e=>{e.preventDefault(),this.active=t,this.take()}}},H(`span`,{class:`name ${e.kind}`},e.label),H(`span`,{class:`visually-hidden`},`, ${e.kind}`),e.detail==null?null:H(`span`,{class:`detail`},e.detail))}highlight(e){let t=(e,t)=>{e?.classList.toggle(`active`,t),e?.setAttribute(`aria-selected`,String(t))};t(this.list.children[this.active],!1),this.active=e;let n=this.list.children[e];t(n,!0),this.field.input.setAttribute(`aria-activedescendant`,n.id),n.scrollIntoView?.({block:`nearest`})}hide(){this.completion!=null&&(this.completion=null,this.list.hidden=!0,this.list.replaceChildren(),this.status.textContent=``,this.field.input.setAttribute(`aria-expanded`,`false`),this.field.input.removeAttribute(`aria-activedescendant`))}onKeydown(e){if(e.isComposing)return;if(e.key===` `&&e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey)return e.preventDefault(),this.refresh(!0);if(this.completion==null)return;let t=()=>{e.preventDefault(),e.stopImmediatePropagation()};switch(e.key){case`ArrowDown`:case`ArrowUp`:{if(e.altKey||e.ctrlKey||e.metaKey)return;let n=this.completion.candidates.length;return this.highlight((this.active+(e.key===`ArrowDown`?1:n-1))%n),t()}case`Tab`:case`Enter`:return e.shiftKey||e.ctrlKey||e.metaKey||e.altKey?void 0:(this.take(),t());case`Escape`:return this.hide(),t();case`ArrowLeft`:case`ArrowRight`:case`Home`:case`End`:return this.hide()}}take(){let{from:e,candidates:t}=this.completion,n=t[this.active];this.hide(),this.field.replace(e,this.field.input.selectionEnd,n.label)}};function un({builtin:e,parameter:t}){let n=e.signature??`${e.name}()`,r=/^([^(]*)\((.*)\)$/s.exec(n),i=H(`code`,{});if(r==null)i.textContent=n;else{let e=r[2]===``?[]:r[2].split(`,`).map(e=>e.trim()),n=e.at(-1)?.endsWith(`...`)?Math.min(t,e.length-1):t;i.append(r[1],`(`),e.forEach((e,t)=>{t>0&&i.append(`, `),i.append(t===n?H(`b`,{},e):e)}),i.append(`)`)}return[i,...e.doc==null?[]:[H(`span`,{class:`doc`},e.doc)]]}var dn=2;function fn(e,t){let n=new Map,r=0;for(let i of M(e,t))i.cls===`t-unknown`&&n.set(i.text,[...n.get(i.text)??[],r]),r+=i.text.length;let i=[...t,...at()],a=[];for(let[e,t]of n){let n=pn(e,i);n!=null&&a.push({name:e,replacement:n,at:t})}return a}function pn(e,t){let n=null,r=Math.min(dn,Math.floor(e.length/3))+1;for(let i of t){let t=mn(e,i);t<r&&(n=i,r=t)}return n}function mn(e,t){let n=Array.from({length:t.length+1},(e,t)=>t);for(let r=1;r<=e.length;r++){let i=[r];for(let a=1;a<=t.length;a++)i[a]=Math.min(n[a]+1,i[a-1]+1,n[a-1]+(e[r-1]===t[a-1]?0:1));n=i}return n[t.length]}var hn=class{constructor(e,t){this.formulaId=e,this.events=t,this.title=H(`span`,{class:`card-target`}),this.summary=H(`span`,{class:`summary`}),this.flag=H(`span`,{class:`flag`}),this.sink=H(`span`,{class:`sink`}),this.applyButton=H(`button`,{class:`primary`,textContent:`Apply`,on:{click:()=>this.applyNowOrWhenChecked()}}),this.checkButton=H(`button`,{textContent:`Check`,title:`This formula took over 2 seconds to check, so it is checked only on Check or Apply`,on:{click:()=>this.events.onCheck(this.formulaId)}}),this.closeButton=H(`button`,{class:`close`,textContent:`✕`,on:{click:()=>this.events.onClose(this.formulaId)}}),this.conflictStrip=H(`div`,{class:`strip conflict`}),this.definitionStrip=H(`div`,{class:`strip`}),this.bindingStrip=H(`div`,{class:`strip`}),this.pickButton=H(`button`,{textContent:`Pick in page`,title:`Press an element in the page to add a branch that matches it; Escape in the page cancels`,attrs:{"aria-pressed":`false`},on:{click:()=>this.setPicking(!this.picking,!0)}}),this.pickStrip=H(`div`,{class:`strip pick`}),this.selectorError=H(`div`,{class:`strip error`}),this.selectorWarnings=H(`div`,{class:`strip warning`}),this.signatureStrip=H(`div`,{class:`strip signature`}),this.signatureStatus=H(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.expressionHint=H(`div`,{class:`strip`}),this.suggestions=H(`div`,{class:`strip suggestions`}),this.expressionError=H(`div`,{class:`strip error`}),this.expressionWarnings=H(`div`,{class:`strip warning`}),this.commitError=H(`div`,{class:`strip error`}),this.resultValue=H(`span`,{class:`value`}),this.resultNote=H(`span`,{class:`note`}),this.explainButton=H(`button`,{class:`link`,textContent:`Explain`,title:`Show what each part of the expression evaluates to`,attrs:{"aria-pressed":`false`},on:{click:()=>this.toggleExplain()}}),this.traceList=H(`div`,{class:`trace`}),this.explaining=!1,this.offsetLine=H(`div`,{class:`strip offset`}),this.offsetField=H(`input`,{type:`number`,step:`any`,title:`${$t}*: added to the result in the page. 0 removes it.`,on:{change:()=>this.events.onSetOffset(this.formulaId,Number(this.offsetField.value)||0)}}),this.state=null,this.drawn=void 0,this.drawnWritable=!1,this.bound=[],this.hoveredAlias=null,this.picking=!1,this.picked=null;let n=()=>this.events.onEdit(this.formulaId,this.text),r=e=>({onEnter:()=>this.applyNowOrWhenChecked(),onApplyAll:()=>this.events.onApplyAll(),onRevert:()=>this.revert(e),...e===`expression`?{onCaretMove:()=>this.renderSignature()}:{}});this.fields={selector:new rn(F,n,r(`selector`)),expression:new rn(e=>M(e),n,r(`expression`))},new ln(this.fields.selector,kt(),`${e}-selector-completions`),new ln(this.fields.expression,Ct(()=>this.bound),`${e}-expression-completions`);let i=this.fields.expression;i.input.addEventListener(`pointermove`,e=>{let t=i.spanAt(e.clientX,e.clientY),n=t==null?``:i.wordAt(t);i.input.title=t==null?``:jt(n,[...t.classList],this.bound);let r=t?.classList.contains(`t-binding`)&&this.bound.some(e=>e.alias===n&&e.selectorText!=null)?n:null;this.hoverAlias(r)}),i.input.addEventListener(`pointerleave`,()=>this.hoverAlias(null)),this.element=H(`section`,{class:`card`,on:{focusin:()=>this.events.onFocus(this.formulaId),pointerdown:()=>this.events.onFocus(this.formulaId)}},this.buildHeader(),this.conflictStrip,this.definitionStrip,this.buildPane(`selector`,`Selector`,`${Zt}*`,[this.bindingStrip,this.pickStrip,this.selectorError,this.selectorWarnings]),this.buildPane(`expression`,`Expression`,`${Qt}*`,[this.signatureStrip,this.signatureStatus,this.expressionHint,this.suggestions,this.expressionError,this.expressionWarnings,H(`div`,{class:`result`},H(`span`,{class:`label`},`Result`),this.resultValue,this.resultNote,this.explainButton),this.traceList,this.offsetLine,this.commitError]))}get text(){return{selector:this.fields.selector.value,expression:this.fields.expression.value}}setText(e){this.fields.selector.value=e.selector,this.fields.expression.value=e.expression}reveal(){this.element.scrollIntoView?.({block:`nearest`}),this.fields.selector.focus()}render(e){this.state=e,this.title.textContent=e.label,this.closeButton.title=`Close this formula`,this.closeButton.setAttribute(`aria-label`,`Close formula ${e.label}`),this.element.classList.toggle(`focused`,e.focused),this.element.classList.toggle(`dirty`,W(e)),this.renderSink(e.sink);let t=X(e);this.applyButton.disabled=t!=null&&!Rt(e),this.applyButton.title=t??`Write these two attributes back to ${e.label}`,this.applyButton.textContent=e.pending==null?`Apply`:`Writing…`,this.checkButton.hidden=!K(e),this.checkButton.disabled=e.connection!==`connected`||e.gone||q(e),this.checkButton.textContent=q(e)?`Checking…`:`Check`,this.renderConflict(e),this.renderDefinition(e),this.commitError.replaceChildren(...e.commitError==null?[]:[H(`span`,{},`⚠`),H(`span`,{class:`msg`},e.commitError)]);let n=Ht(e);this.flag.textContent=n==null?``:`⚠ ${n[0]}`,this.flag.title=n?.[1]??``,this.pickButton.disabled=e.connection!==`connected`||e.gone,this.pickButton.disabled&&this.picking&&this.setPicking(!1,!1),this.renderPick(),this.offsetField.disabled=!Y(e),this.element.classList.toggle(`checking`,!G(e)),(e.analysis!==this.drawn||Y(e)!==this.drawnWritable||!G(e))&&this.renderAnalysis(e)}renderSink({kind:e,name:t}){this.sink.classList.toggle(`denied`,e===`denied`),this.sink.replaceChildren(...e===`denied`?[`cannot write `,U(t),` · not permitted`]:e===`class`?[`toggles class `,U(t)]:[`writes `,U(t),` · ${e}`])}renderConflict(e){let t=e.conflict;this.conflictStrip.replaceChildren(...t==null?[]:[H(`span`,{},`The page changed this formula meanwhile. It now has:`),...[`selector`,`expression`].filter(n=>t[n]!==e.text[n]).map(e=>H(`span`,{class:`theirs`},H(`span`,{class:`part`},e),` `,H(`code`,{},t[e]))),H(`button`,{textContent:`Use the page's`,on:{click:()=>this.events.onResolve(this.formulaId,`page`)}}),H(`button`,{textContent:`Keep mine`,on:{click:()=>this.events.onResolve(this.formulaId,`mine`)}})])}renderDefinition(e){if(e.definition==null)return this.definitionStrip.replaceChildren();let t=H(`button`,{textContent:`Reset to definition`,title:`Drop this field's own copy, so it reads #${e.definition} again`,disabled:!Y(e),on:{click:()=>this.events.onResetToDefinition(this.formulaId)}});this.definitionStrip.replaceChildren(H(`span`,{},`${e.overrides?`Overrides`:`Shared from`} #${e.definition}. Applying writes this field only.`),...e.overrides?[t]:[])}renderAnalysis(e){let t=e.analysis;this.drawn=t,this.drawnWritable=Y(e);let n=G(e);this.renderBindings(e,t,n),this.renderResult(e,t,n),this.renderOffset(e,t)}renderBindings(e,t,n){let r=t?.bindings??[];this.bindingStrip.replaceChildren(...r.map(e=>this.chip(e))),this.showError(`selector`,this.selectorError,t?.selectorError),this.showError(`expression`,this.expressionError,t?.expressionError),this.selectorWarnings.replaceChildren(...(t?.selectorWarnings??[]).flatMap(e=>this.problemLine(`selector`,e))),this.expressionWarnings.replaceChildren(...(t?.expressionWarnings??[]).flatMap(e=>this.problemLine(`expression`,e)));let i=t?.selectorError!=null&&r.length===0&&e.lastAliases.length>0;this.bound=i?e.lastAliases.map(e=>({alias:e})):r;let a=this.bound.map(e=>e.alias);this.fields.expression.retokenizeWith(e=>M(e,a),a.join(` `)),n&&(this.fields.selector.setAnalysis(null,t?.selectorError?.span??null,_n(t?.selectorWarnings)),this.fields.expression.setAnalysis(t?.tokens??null,t?.expressionError?.span??null,_n(t?.expressionWarnings))),this.expressionHint.replaceChildren(a.length===0?`the selector binds nothing yet`:`binds ${a.join(`, `)}${i?` (as the selector last parsed)`:``}`),this.renderSuggestions(a),this.renderSignature()}renderResult(e,t,n){t?.result==null?(this.resultValue.className=`value bad`,this.resultValue.textContent=t?.resultError??`—`,this.resultValue.title=``,this.resultNote.textContent=e.lastResult==null?``:`last value that evaluated: ${e.lastResult}`):(this.resultValue.className=`value`,this.resultValue.textContent=t.result,this.resultValue.title=t.resultDetail??``,this.resultNote.textContent=Vt(e,t.page,n)),this.summary.textContent=t?.result??t?.resultError??``,this.renderTrace(n?t?.trace:void 0)}toggleExplain(){this.explaining=!this.explaining,this.explainButton.setAttribute(`aria-pressed`,String(this.explaining)),this.events.onExplain(this.formulaId,this.explaining),this.renderTrace(void 0)}renderTrace(e){if(!this.explaining)return this.traceList.replaceChildren();if(e==null||e.length===0)return this.traceList.replaceChildren(`nothing to explain yet`);let t=this.fields.expression.value,n=[...new Map(e.map(e=>[`${e.start}:${e.end}`,e])).values()].sort((e,t)=>e.start-t.start||t.end-e.end);this.traceList.replaceChildren(...n.map(e=>{let r=n.filter(t=>t!==e&&t.start<=e.start&&t.end>=e.end).length,i=t.slice(e.start,e.end),a=H(`button`,{class:`step`,title:`Select it in the expression`,on:{click:()=>this.fields.expression.select([e.start,e.end])}},H(`code`,{},i.length>gn?`${i.slice(0,gn)}…`:i),H(`span`,{class:e.error==null?`value`:`value bad`},e.error??e.value??``));return a.style.paddingInlineStart=`${r}em`,a}))}renderOffset(e,t){let n=t?.offset??0,r=t?.result!=null&&t.result.trim()!==``&&Number.isFinite(Number(t.result));if(this.offsetField.ownerDocument.activeElement!==this.offsetField&&(this.offsetField.value=String(n)),n===0&&!r)return this.offsetLine.replaceChildren();let i=[H(`span`,{},`computed ${t?.computed??`—`}, adjusted ${n>0?`+`:``}${n} by an edit in the page`),H(`button`,{textContent:`Reset`,title:`Remove the adjustment, so the page shows what the formula computes`,disabled:!Y(e),on:{click:()=>this.events.onSetOffset(this.formulaId,0)}})];this.offsetLine.replaceChildren(H(`label`,{},`Offset `,this.offsetField),...n===0?[]:i)}applyNowOrWhenChecked(){if(this.state==null)return!1;if(Lt(this.state))this.events.onApplyWhenChecked(this.formulaId);else if(X(this.state)==null)this.events.onApply(this.formulaId);else return!1;return!0}chip(e){if(e.source!=null)return this.sourceChip(e);let t=e.count===0,n=e.root==null?e.selectorText:`from(${e.root}) ${e.selectorText}`;return H(`button`,{class:t?`chip zero`:`chip`,title:(t?`${n} matches nothing, so '${e.alias}' evaluates as null`:`${n}${e.singular?` · singular`:``} · click to show it in the page`)+(e.warning==null?``:` · ${e.warning}`),on:{pointerenter:()=>this.events.onShowAlias(this.formulaId,e.alias),pointerleave:()=>this.events.onShowAlias(this.formulaId,null),focus:()=>this.events.onShowAlias(this.formulaId,e.alias),blur:()=>this.events.onShowAlias(this.formulaId,null),click:()=>this.events.onScrollTo(this.formulaId,e.alias)}},U(e.alias),` `,H(`span`,{class:`count`},`${e.count} element${e.count===1?``:`s`}`))}sourceChip(e){let t=`from(${e.source}) ${e.selectorText}`,n=e.values??[],r=n.length===0?``:`: ${n.join(`, `)}${e.count>n.length?`, …`:``}`;return H(`span`,{class:e.count===0?`chip zero`:`chip`,title:(e.count===0?`${t} matches nothing yet, so '${e.alias}' evaluates as null`:`${t}${e.singular?` · singular`:``}`)+(e.warning==null?``:` · ${e.warning}`)},U(e.alias),` `,H(`span`,{class:`count`},`${e.count} value${e.count===1?``:`s`}${r}`))}setPicking(e,t){e!==this.picking&&(this.picking=e,this.pickButton.setAttribute(`aria-pressed`,String(e)),this.pickButton.textContent=e?`Picking… (Escape in the page cancels)`:`Pick in page`,t&&this.events.onPick(this.formulaId,e))}receivePick(e){if(this.setPicking(!1,!1),e.length===0)return;let t=this.fields.selector,n=t.value.trimEnd(),r=n===``?``:n.endsWith(`,`)?` `:`, `,i=this.branchOf(e[0]);this.picked={at:n.length+r.length,text:i,candidates:e,chosen:0},t.replace(n.length,t.value.length,r+i)}choosePicked(e){let t=this.picked;if(t==null)return;let n=this.branchOf(t.candidates[e]);this.picked={...t,text:n,chosen:e},this.fields.selector.replace(t.at,t.at+t.text.length,n)}branchOf({selector:e,alias:t}){let n=new Set(this.bound.map(e=>e.alias)),r=t;for(let e=2;n.has(r);e++)r=`${t}${e}`;return`${e} -> ${r}`}renderPick(){let e=this.picked,t=this.fields.selector;if(e!=null&&t.value.slice(e.at,e.at+e.text.length)!==e.text&&(this.picked=null),this.picked==null)return this.pickStrip.replaceChildren(this.pickButton);let n=this.picked.candidates.flatMap((e,t)=>t===this.picked.chosen?[]:[H(`button`,{class:`link`,textContent:e.selector,title:`Use this selector instead`,on:{click:()=>this.choosePicked(t)}})]);this.pickStrip.replaceChildren(this.pickButton,...n.length===0?[]:[H(`span`,{},`or:`),...n])}hoverAlias(e){e!==this.hoveredAlias&&(this.hoveredAlias=e,this.events.onShowAlias(this.formulaId,e))}renderSuggestions(e){let t=this.fields.expression;this.suggestions.replaceChildren(...fn(t.value,e).map(e=>H(`span`,{},H(`code`,{},e.name),` is not bound by the selector — did you mean `,H(`button`,{class:`link`,textContent:e.replacement,on:{click:()=>{for(let n of[...e.at].reverse())t.replace(n,n+e.name.length,e.replacement)}}}),`?`)))}renderSignature(){let{value:e,input:t}=this.fields.expression,n=At(e,t.selectionEnd);this.signatureStrip.replaceChildren(...n==null?[]:un(n));let r=n==null?``:[n.builtin.signature??n.builtin.name,this.signatureStrip.querySelector(`b`)?.textContent,n.builtin.doc].filter(e=>e!=null).join(`, `);this.signatureStatus.textContent!==r&&(this.signatureStatus.textContent=r)}showError(e,t,n){this.fields[e].setInvalid(n!=null),t.replaceChildren(...n==null?[]:this.problemLine(e,n))}problemLine(e,t){let n=t.span,r=H(`span`,{class:`msg`},t.message);return[H(`span`,{attrs:{"aria-hidden":`true`}},`⚠`),n==null?r:H(`button`,{class:`link`,title:`Go to it`,on:{click:()=>this.fields[e].select(n)}},r)]}revert(e){let t=this.state?.baseline[e],n=this.fields[e];t!=null&&n.value!==t&&n.replace(0,n.value.length,t)}buildHeader(){return H(`header`,{class:`card-head`},H(`span`,{class:`fx`,attrs:{"aria-hidden":`true`}},`ƒ`),this.title,this.summary,this.flag,this.sink,H(`div`,{class:`spacer`}),this.checkButton,this.applyButton,this.closeButton)}buildPane(e,t,n,r){let i=`${this.formulaId}-${e}-heading`,a=`${this.formulaId}-${e}-error`,o=this.fields[e].input;o.setAttribute(`aria-labelledby`,i),o.setAttribute(`aria-describedby`,a);let s=e===`selector`?this.selectorError:this.expressionError;return s.id=a,H(`div`,{class:`pane`},H(`h2`,{id:i},t,H(`span`,{class:`attr`},n)),this.fields[e].element,...r)}},gn=60;function _n(e){return(e??[]).flatMap(e=>e.span==null?[]:[e.span])}function vn(e){return e instanceof HTMLInputElement&&(e.type===`checkbox`||e.type===`radio`)}var yn=new Set([`new-password`,`current-password`,`one-time-code`,`cc-number`,`cc-csc`,`cc-exp`,`cc-exp-month`,`cc-exp-year`]);function bn(e){return Sn(e)||e instanceof HTMLInputElement&&e.type===`password`?!0:e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement?(e.getAttribute(`autocomplete`)??``).split(/\s+/).some(e=>yn.has(e.toLowerCase())):!1}function xn(e,{sensitive:t=!1}={}){let n=e instanceof HTMLOptionElement?e.closest(`select`):e;return n===null||!bn(n)?!1:Sn(n)||!t}function Sn(e){return e instanceof HTMLInputElement&&e.type===`file`}function Cn(e){return e instanceof HTMLInputElement?vn(e)?{property:`checked`,element:e}:{property:`value`,element:e,shownAs:`attribute`}:e instanceof HTMLTextAreaElement?{property:`value`,element:e,shownAs:`text`}:e instanceof HTMLOptionElement?{property:`selected`,element:e}:null}function wn(e,t,n,r={}){let i=Cn(e);if(i?.property!==t||xn(e,r))return!1;switch(i.property){case`checked`:i.element.checked=n!==null;break;case`selected`:i.element.selected=n!==null;break;case`value`:i.element.value=n??``}return!0}function Tn(e,t){return t.shownAs===`text`?En(e,t.live??``):e.getAttribute(t.property)!==t.live&&(t.live===null?e.removeAttribute(t.property):e.setAttribute(t.property,t.live),!0)}function En(e,t){let n=e.firstChild;return n!==null&&n===e.lastChild&&n.nodeType===Node.TEXT_NODE?n.nodeValue!==t&&(n.nodeValue=t,!0):e.childNodes.length===0&&t===``?!1:(e.textContent=t,!0)}var Dn=new Set([`script`,`iframe`,`object`,`embed`,`link`,`style`,`base`,`meta`,`frame`,`frameset`,`portal`,`set`,`animate`,`animatemotion`,`animatetransform`,`discard`]);function On(e){return Dn.has(e.toLowerCase())}var kn=new Set([`href`,`xlink:href`,`action`,`formaction`,`src`]),An=new Set([`srcdoc`,`autofocus`,`autoplay`,`ping`]);function jn(e,t){let n=e.toLowerCase();return n.startsWith(`on`)||An.has(n)?!0:kn.has(n)&&/^javascript:/i.test(Mn(t))}var Mn=e=>e.replace(/[\t\n\r]/g,``).replace(/^[\x00-\x20]+/,``),Nn=`/*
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
`,Pn=`data-formula-editor-match`,Fn=`data-formula-editor-writes`,In=`data-formula-editor-dim`,Ln=/@font-face\s*\{[^}]*\}/g,Rn=class{constructor(){this.element=H(`div`,{class:`preview-body`}),this.revision=-1,this.nodes=new Map,this.ids=new WeakMap,this.rendered=[],this.pageCss=``,this.sheets=Un()?{page:new CSSStyleSheet,mirror:Wn(Nn)}:null,this.fontFaces=H(`style`),this.pageStyles=!0,this.dimmedExcept=null,this.labelFrame=null,this.resizes=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>this.queueLabels()),window.addEventListener(`resize`,()=>this.queueLabels())}clear(){this.revision=-1,this.nodes.clear(),this.ids=new WeakMap,this.rendered=[],this.resizes?.disconnect(),this.element.replaceChildren()}render(e){this.clear(),this.revision=e.revision,this.element.replaceChildren(...e.roots.map(e=>this.renderRoot(e))),e.roots.length===0&&this.element.append(H(`div`,{class:`preview-foot`},`Nothing is selected.`)),e.total!=null&&this.element.append(H(`div`,{class:`preview-foot`},`Showing ${e.roots.length} of ${e.total}: the page has more than the preview holds.`)),this.queueLabels()}patch(e){if(e.revision===this.revision){for(let t of e.patches)this.applyPatch(t);this.queueLabels()}}setPageCss(e){this.fontFaces.textContent=(e.match(Ln)??[]).join(`
`),this.fontFaces.isConnected||document.head.append(this.fontFaces),this.pageCss=e.replace(Ln,``),this.restyle()}usePageStyles(e){this.pageStyles=e,this.restyle()}focusAlias(e){this.dimmedExcept=e;for(let e of this.rendered)this.dim(e)}renderRoot(e){let t=H(`div`,{class:`mirror`,attrs:{inert:``}}),n=t.attachShadow({mode:`open`}),r=H(`div`,{class:`dfe-content`}),i=H(`div`,{class:`dfe-labels`}),a=this.sheets==null?H(`style`):null;this.sheets==null?n.append(a,H(`style`,{textContent:Nn})):n.adoptedStyleSheets=[this.sheets.page,this.sheets.mirror],n.append(r);let o=this.build(e.tree);o!=null&&r.append(o),r.append(i);let s=[];for(let t of e.matches){let e=this.nodes.get(t.id);if(!(e instanceof Element))continue;let n=e.getAttribute(Pn);e.setAttribute(Pn,n==null?t.alias:`${n} ${t.alias}`),s.push({alias:t.alias,element:e})}if(e.hostId!=null){let t=this.nodes.get(e.hostId);t instanceof Element&&t.setAttribute(Fn,``)}let c={shadow:n,pageStyle:a,content:r,labels:i,matches:s};return this.rendered.push(c),this.resizes?.observe(r),this.styleRoot(c),this.dim(c),H(`div`,{class:`mirror-root`},H(`header`,{},H(`span`,{class:`root`},e.label),H(`span`,{class:`role`},Hn(e))),t)}restyle(){if(this.sheets!=null){this.sheets={...this.sheets,page:Wn(this.shownPageCss())};for(let e of this.rendered)e.shadow.adoptedStyleSheets=[this.sheets.page,this.sheets.mirror]}for(let e of this.rendered)this.styleRoot(e);this.queueLabels()}styleRoot(e){e.pageStyle!=null&&(e.pageStyle.textContent=this.shownPageCss()),e.shadow.host.classList.toggle(`plain`,this.shownPageCss()===``)}shownPageCss(){return this.pageStyles?this.pageCss:``}dim(e){for(let{alias:t,element:n}of e.matches)n.toggleAttribute(In,this.dimmedExcept!=null&&t!==this.dimmedExcept);for(let t of Array.from(e.labels.children)){let e=(t.textContent??``).split(`, `);t.toggleAttribute(In,this.dimmedExcept!=null&&!e.includes(this.dimmedExcept))}}build(e){if(`text`in e){let t=document.createTextNode(e.text);return this.nodes.set(e.id,t),this.ids.set(t,e.id),t}let t;try{t=document.createElementNS(e.ns??`http://www.w3.org/1999/xhtml`,e.tag)}catch{return null}if(On(t.localName))return null;for(let[n,r]of e.attrs)zn(t,n,r);for(let n of e.children){let e=this.build(n);e!=null&&t.append(e)}return this.nodes.set(e.id,t),this.ids.set(t,e.id),t}applyPatch(e){let t=this.nodes.get(e.id);if(t!=null&&(e.text!=null&&t instanceof CharacterData&&(t.data=e.text),t instanceof Element)){for(let[n,r]of e.attrs??[])r==null?t.removeAttribute(n):zn(t,n,r);e.children!=null&&(this.forget(t),t.replaceChildren(...e.children.flatMap(e=>this.build(e)??[]))),e.state!=null&&wn(t,e.state.property,e.state.live)&&Tn(t,e.state)}}forget(e){let t=document.createTreeWalker(e);for(let e=t.nextNode();e!=null;e=t.nextNode()){let t=this.ids.get(e);t!=null&&this.nodes.get(t)===e&&this.nodes.delete(t)}}queueLabels(){this.labelFrame??=requestAnimationFrame(()=>{this.labelFrame=null;let e=this.rendered.map(Bn);this.rendered.forEach((t,n)=>Vn(t,e[n]));for(let e of this.rendered)this.dim(e)})}};function zn(e,t,n){if(!(jn(t,n)||t.startsWith(`data-formula-editor-`)))try{e.setAttribute(t,n)}catch{}}function Bn(e){let t=e.content.getBoundingClientRect(),n=new Map;for(let{alias:t,element:r}of e.matches)r.isConnected&&n.set(r,[...n.get(r)??[],t]);return[...n].map(([e,n])=>{let r=e.getBoundingClientRect();return{text:n.join(`, `),left:`${r.left-t.left}px`,top:`${r.top-t.top}px`}})}function Vn(e,t){let n=Array.from(e.labels.children);t.forEach((t,r)=>{let i=n[r]??e.labels.appendChild(H(`span`,{class:`dfe-label`}));i.textContent!==t.text&&(i.textContent=t.text),i.style.left!==t.left&&(i.style.left=t.left),i.style.top!==t.top&&(i.style.top=t.top)});for(let e of n.slice(t.length))e.remove()}function Hn(e){let t=e.matches.length,n=[...new Set(e.matches.map(e=>e.alias))].join(`, `),r=`${t} match${t===1?``:`es`}`,i=e.hostId==null?``:` · the formula writes here`;switch(e.role){case`scope`:return`pulled in as the scope of ${n} · ${r}${i}`;case`matched`:return`matched by ${n} · ${r}${i}`;case`host`:return`the formula lives here and writes here`}}function Un(){return typeof CSSStyleSheet==`function`&&`replaceSync`in CSSStyleSheet.prototype&&`adoptedStyleSheets`in ShadowRoot.prototype}function Wn(e){let t=new CSSStyleSheet;return t.replaceSync(e),t}var Gn={connecting:`connecting to the page…`,connected:`connected to the page`,lost:`the page is not answering`,gone:`the page is gone: the text here is kept, but to apply it, click ƒ in the page again`,incompatible:`the page runs another version of the editor: reload the page`},Kn=150,qn=600,Jn=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%3E%3Crect%20width%3D%2216%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%232d5cd4%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2212.5%22%20font-family%3D%22serif%22%20font-style%3D%22italic%22%20font-weight%3D%22700%22%20font-size%3D%2213%22%20fill%3D%22%23fff%22%20text-anchor%3D%22middle%22%3E%C6%92%3C%2Ftext%3E%3C%2Fsvg%3E`,Yn=class{constructor(e){this.post=e,this.states=new Map,this.cards=new Map,this.draftTimers=new Map,this.applyWhenChecked=new Map,this.stack=H(`div`,{class:`cards`}),this.connection=H(`span`,{class:`status`}),this.applyAllButton=H(`button`,{on:{click:()=>this.applyAll()}}),this.previewLabel=H(`span`,{class:`preview-for`}),this.announcer=H(`div`,{class:`visually-hidden`,attrs:{"aria-live":`polite`,role:`status`}}),this.announceTimer=null,this.announced=``,this.highlightToggle=H(`input`,{type:`checkbox`,checked:!0,on:{change:()=>this.post({kind:`highlight`,enabled:this.highlightToggle.checked})}}),this.pageStylesToggle=H(`input`,{type:`checkbox`,checked:!0,on:{change:()=>this.preview.usePageStyles(this.pageStylesToggle.checked)}}),this.preview=new Rn,this.focusedId=null,this.connectionState=`connecting`,this.nextRequestId=1,document.head.append(H(`style`,{textContent:Xt}),H(`link`,{rel:`icon`,href:Jn})),document.body.append(this.buildTitleBar(),this.buildPanes(),this.announcer),document.addEventListener(`keydown`,e=>this.onKeydown(e)),this.setConnection(`connecting`)}welcome({highlight:e,builtins:t,ids:n,classes:r,readableProperties:i,sources:a}){t!=null&&rt(t),vt(n??[]),yt(r??[]),bt(i??[]),B(a??[]),this.highlightToggle.checked=e,this.setConnection(`connected`)}setSession(e){this.states.has(e.formulaId)?this.change(e.formulaId,t=>Ut(t,e)):this.addCard(e)}addCard(e){let t=new hn(e.formulaId,this.cardEvents());this.cards.set(e.formulaId,t),this.stack.append(t.element),t.setText({selector:e.selector,expression:e.expression}),this.states.set(e.formulaId,{...Pt(e),connection:this.connectionState}),this.render(e.formulaId),this.updateTitle()}cardEvents(){return{onEdit:(e,t)=>this.edit(e,t),onApply:e=>this.apply(e),onApplyWhenChecked:e=>this.applyOnceChecked(e),onCheck:e=>this.flushDraft(e),onApplyAll:()=>this.applyAll(),onFocus:e=>this.focus(e),onShowAlias:(e,t)=>{e===this.focusedId&&(this.preview.focusAlias(t),this.post({kind:`highlight-alias`,formulaId:e,alias:t}))},onScrollTo:(e,t)=>this.post({kind:`scroll-to`,formulaId:e,alias:t}),onExplain:(e,t)=>this.post({kind:`explain`,formulaId:e,enabled:t}),onPick:(e,t)=>{if(t)for(let[t,n]of this.cards)t!==e&&n.setPicking(!1,!1);this.post({kind:`pick`,formulaId:e,active:t})},onClose:e=>this.close(e),onResolve:(e,t)=>this.change(e,e=>Yt(e,t)),onSetOffset:(e,t)=>this.post({kind:`set-offset`,formulaId:e,offset:t,requestId:this.startWrite(e)}),onResetToDefinition:e=>this.post({kind:`reset-to-definition`,formulaId:e,requestId:this.startWrite(e)})}}applyOnceChecked(e){let t=this.states.get(e);t!=null&&(this.applyWhenChecked.set(e,t.draftSeq),t.sentSeq!==t.draftSeq&&this.flushDraft(e))}reveal(e){let t=this.cards.get(e);t!=null&&(this.focus(e),t.reveal())}setAnalysis(e){this.states.has(e.formulaId)&&(this.change(e.formulaId,t=>Gt(t,e)),this.applyWhenChecked.get(e.formulaId)===e.draftSeq&&(this.applyWhenChecked.delete(e.formulaId),this.apply(e.formulaId)))}startWrite(e){let t=this.nextRequest();return this.change(e,e=>qt(e,t)),t}picked(e){this.cards.get(e.formulaId)?.receivePick(e.candidates)}committed(e){this.states.has(e.formulaId)&&this.change(e.formulaId,t=>Jt(t,e.requestId,e.ok,e.error))}setMirror(e){e.formulaId===this.focusedId&&this.preview.render(e)}patchMirror(e){e.formulaId===this.focusedId&&this.preview.patch(e)}setPageStyles(e){this.preview.setPageCss(e)}setConnection(e){if(this.connectionState!==`incompatible`){this.connectionState=e,this.connection.replaceChildren(H(`span`,{class:e===`connected`?`dot`:`dot gone`}),Gn[e]);for(let t of this.states.keys())this.change(t,t=>({...t,connection:e}));this.updateApplyAll()}}get connectionStatus(){return this.connectionState}get dirtyIds(){return[...this.states.values()].filter(e=>W(e)&&e.conflict==null).map(e=>e.formulaId)}apply(e){let t=this.states.get(e);t!=null&&Bt(t)&&this.commit(e)}commitAllDirty(){for(let e of this.dirtyIds)this.flushDraft(e),this.commit(e)}commit(e){let t=this.nextRequest(),n=this.states.get(e);n!=null&&(this.post({kind:`commit`,formulaId:e,requestId:t,...n.text}),this.change(e,e=>Kt(e,t)))}applyAll(){for(let e of[...this.states.keys()])this.apply(e)}edit(e,t){this.applyWhenChecked.delete(e),this.change(e,e=>Z(e,t)),this.cancelDraft(e);let n=this.states.get(e);n==null||K(n)||this.draftTimers.set(e,setTimeout(()=>this.flushDraft(e),Kn))}cancelDraft(e){let t=this.draftTimers.get(e);t!=null&&clearTimeout(t),this.draftTimers.delete(e)}nextRequest(){return this.nextRequestId++}flushDraft(e){this.cancelDraft(e);let t=this.states.get(e);t!=null&&(this.post({kind:`draft`,formulaId:e,draftSeq:t.draftSeq,...t.text,base:t.baseline}),this.change(e,Wt))}change(e,t){let n=this.states.get(e);if(n==null)return;let r=t(n);if(r===n)return;this.states.set(e,r);let i=this.cards.get(e),a=i!=null&&!_(r.text,i.text);a&&i.setText(r.text),(a||!_(r.baseline,n.baseline))&&this.flushDraft(e),this.render(e)}render(e){let t=this.states.get(e);t!=null&&this.cards.get(e)?.render(t),this.updateApplyAll(),this.updateTitle(),e===this.focusedId&&t!=null&&this.announce(t)}announce(e){let t=e.analysis;if(t==null||t.draftSeq!==e.draftSeq)return;let n=t.selectorError??t.expressionError,r=n==null?t.result==null?`does not evaluate: ${t.resultError}`:`result ${t.result}`:`error: ${n.message}`;this.announceTimer!=null&&clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{r!==this.announced&&(this.announced=r,this.announcer.textContent=`${e.label}: ${r}`)},qn)}onKeydown(e){if(!e.altKey||e.key!==`ArrowUp`&&e.key!==`ArrowDown`)return;let t=[...this.states.keys()];if(t.length===0)return;let n=e.key===`ArrowDown`,r=t[((this.focusedId==null?n?-1:t.length:t.indexOf(this.focusedId))+(n?1:-1)+t.length)%t.length];e.preventDefault(),this.reveal(r)}focus(e){if(this.focusedId!==e){this.focusedId=e;for(let t of this.states.keys())this.change(t,n=>n.focused===(t===e)?n:{...n,focused:t===e});this.previewLabel.textContent=this.states.get(e)?.label??``,this.preview.clear(),this.post({kind:`focus`,formulaId:e})}}close(e){let t=this.cards.get(e),n=this.states.get(e);if(t!=null&&n!=null&&(!W(n)||window.confirm(`${n.label} has changes that are not applied. Close it and lose them?`))){if(t.element.remove(),this.cards.delete(e),this.states.delete(e),this.cancelDraft(e),this.post({kind:`close-formula`,formulaId:e}),this.focusedId===e){this.focusedId=null,this.preview.clear();let e=[...this.states.keys()].pop();e==null?this.previewLabel.textContent=``:this.focus(e)}this.updateTitle(),this.updateApplyAll(),this.states.size===0&&window.close()}}updateTitle(){let e=[...this.states.values()],t=e.map(e=>e.label),n=e.some(W)?`• `:``;document.title=n+(t.length<=1?`ƒ ${t[0]??``}`.trim():`ƒ ${t[0]} +${t.length-1}`)}updateApplyAll(){let e=[...this.states.values()].filter(Bt).length;this.applyAllButton.disabled=e===0,this.applyAllButton.textContent=e>1?`Apply all (${e})`:`Apply all`}buildTitleBar(){return H(`div`,{class:`titlebar`},H(`span`,{class:`fx`},`ƒ`),H(`span`,{class:`target`},`data-formula`),H(`span`,{class:`hint`},`click another ƒ in the page to add it here`),H(`div`,{class:`spacer`}),this.connection,this.applyAllButton)}buildPanes(){return H(`div`,{class:`panes`},H(`div`,{class:`left`},this.stack),H(`div`,{class:`preview`},H(`div`,{class:`preview-head`},H(`h2`,{},`Pulled in from the page`,this.previewLabel),H(`label`,{},this.highlightToggle,`Highlight in the original window`),H(`label`,{},this.pageStylesToggle,`Page styles`)),this.preview.element,H(`div`,{class:`preview-foot`},`Live · values follow the page, for the `,U(`focused`),` formula. Editing here does nothing; only Apply changes the page.`)))}};function Xn(){let e=pe(g);if(e==null){document.body.textContent=`This window is opened from a page that uses data-formula.`;return}let t,n=new Yn(e=>t.post(e));t=ve(g,e.sessionId,ke,{handlers:{welcome:e=>n.welcome(e),sources:e=>B(e.sources),session:e=>n.setSession(e),reveal:e=>n.reveal(e.formulaId),analysis:e=>n.setAnalysis(e),mirror:e=>n.setMirror(e),patch:e=>n.patchMirror(e),styles:e=>n.setPageStyles(e.css),committed:e=>n.committed(e),picked:e=>n.picked(e)},onStatus:e=>{let t=n.connectionStatus;e===`lost`&&t!==`connected`||e===`connected`&&t!==`lost`||n.setConnection(e)},writeBack:()=>n.commitAllDirty()})}Xn()})();