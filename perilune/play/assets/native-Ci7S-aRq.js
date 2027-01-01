import{$ as nn,B as on,C as lr,E as N,H as i,J as a,K as o,Q as s,S as c,T as l,V as u,X as d,Z as f,at as p,b as m,c as j,d as g,f as _,h as v,l as y,m as b,n as x,pt as S,q,r as w,tt as T,u as E,w as ee,x as te}from"./index-DUlHyvYs.js";import{r as ne,t as re}from"./pad-slab-DC7Wpd01.js";import{$ as ie,A as ae,B as oe,Bt as se,F as ce,Ht as D,I as le,L as ue,M as de,Mt as rn,Nt as O,O as nr,P as nt,Pt as tr,Q as it,R as at,S as ot,Tt as st,U as ct,V as ln,Vt as k,W as ut,X as e,Y as en,Z,a as tn,dt,et,h,ht as an,k as t,kt as sn,l as cn,lt,mt as un,o as dn,pt as er,rt,tt}from"./three-a1lS7N2C.js";import{g as rr,h as ir,n as ar,t as or}from"./shaders-dYlkpkE9.js";var M=[[-7,-1],[-5,5],[-3,-7],[-1,3],[1,-3],[3,7],[5,-5],[7,1]];function sr(e,t,n,r){return!!e.photograph&&!t&&n===1&&r&&e.quality!==`low`}function cr(e,t,n,r,i){let a=n[0]/(8*r),o=n[1]/(8*i);for(let n=t;n<t+16;n+=4){let t=e[n+3];e[n]+=t*a,e[n+1]+=t*o}}var n={arrayStride:56,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x2`},{shaderLocation:3,offset:32,format:`float32x4`},{shaderLocation:9,offset:48,format:`float32x2`}]},r={arrayStride:64,stepMode:`instance`,attributes:[0,1,2,3].map(e=>({shaderLocation:4+e,offset:16*e,format:`float32x4`}))},ur=e=>({arrayStride:e?0:12,stepMode:`instance`,attributes:[{shaderLocation:8,offset:0,format:`float32x3`}]}),dr=[n],ei=[n,r,ur(!1)],ti=[n,r,ur(!0)],ni=e=>e?e instanceof at?e.data.version:e.version:-1,ri=e=>e===1?`float32`:`float32x`+e,ii=(e,t)=>{if(e instanceof ue){if(t===`instanceMatrix`)return e.instanceMatrix;if(t===`instanceColor`)return e.instanceColor??void 0}return e.geometry.getAttribute(t)},ai=e=>e instanceof nt||e instanceof at&&e.data instanceof le;function oi(e,t){let n=e.size/e.columns;return{arrayStride:e.size*4,stepMode:t?`instance`:`vertex`,attributes:Array.from({length:e.columns},(t,r)=>({shaderLocation:e.location+r,offset:4*r*n,format:ri(n)}))}}var si=class{device;objects=new Map;white;origin;constructor(e){this.device=e,this.white=e.createBuffer({label:`Neutral instance colour`,size:16,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(this.white,0,new Float32Array([1,1,1,1])),this.origin=e.createBuffer({label:`Unmapped UV`,size:16,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})}slot(e,t,n,r=GPUBufferUsage.VERTEX){let i=this.objects.get(e);if(!i){let t=new Map,n=e,r=()=>{n.removeEventListener(`dispose`,r);for(let e of t.values())e.buffer.destroy();this.objects.delete(e)};this.objects.set(e,i={slots:t,release:r}),n.addEventListener(`dispose`,r)}let a=i.slots.get(t),o=Math.max(4,Math.ceil(n/4)*4);if(a&&a.buffer.size<o&&(a.buffer.destroy(),a=void 0),!a){let n=this.device.createBuffer({label:t,size:o,usage:r|GPUBufferUsage.COPY_DST});i.slots.set(t,a={buffer:n,owner:e,version:-1})}return a}index(e,t){let n=t.array,r=n instanceof Uint32Array,i=this.slot(e,`Index`,t.count*(r?4:2),GPUBufferUsage.INDEX);if(i.version!==t.version||i.source!==t){let e=r||n instanceof Uint16Array&&t.count%2==0?n:new Uint16Array(t.count+(t.count&1));e!==n&&e.set(n),this.device.queue.writeBuffer(i.buffer,0,e.buffer,e.byteOffset,e.byteLength),i.version=t.version,i.source=t}return i.buffer}loopIndex(e,t,n,r){let i=e.index??void 0,a=i?.array instanceof Uint32Array||(e.getAttribute(`position`)?.count??0)>65535,o=r?`/`+r.start+`/`+r.count:``,s=a?4:2,c=this.slot(e,`Line loop index`+o,(n+1)*s,GPUBufferUsage.INDEX),l=i?.version??0;if(c.source!==i||c.version!==l||c.stamp?.[0]!==t||c.stamp?.[1]!==n){let e=a?new Uint32Array(n+1):new Uint16Array(n+1+(n+1&1));for(let r=0;r<n;r++)e[r]=i?i.array[t+r]:t+r;e[n]=e[0],this.device.queue.writeBuffer(c.buffer,0,e),c.source=i,c.version=l,c.stamp=[t,n]}return{index:c.buffer,format:a?`uint32`:`uint16`}}attribute(e,t,n,r){let i=n.count,a=this.slot(e,t+`/`+r,i*r*4),o=ni(n);if(a.source!==n||a.version!==o){if(n instanceof cn&&n.array instanceof Float32Array&&n.itemSize===r){let e=n.array,t=e.BYTES_PER_ELEMENT,r=a.source===n&&a.array===e&&o===a.version+1?function(e,t,n){let r=e.slice(t?e.lastIndexOf(t)+1:0);if(!r.length||r.some(({start:e,count:t})=>!Number.isInteger(e)||!Number.isInteger(t)||e<0||t<=0||e+t>n))return;r.sort((e,t)=>e.start-t.start);let i=[];for(let{start:e,count:t}of r){let n=e+t,r=i.at(-1);r&&e<=r.start+r.count?r.count=Math.max(r.count,n-r.start):i.push({start:e,count:t})}let a=i.reduce((e,t)=>e+t.count,0);if(i.length<=8&&a<n*.75)return i}(n.updateRanges,a.lastRange,e.length):void 0;if(r)for(let{start:n,count:i}of r)this.device.queue.writeBuffer(a.buffer,n*t,e.buffer,e.byteOffset+n*t,i*t);else this.device.queue.writeBuffer(a.buffer,0,e.buffer,e.byteOffset,e.byteLength);a.array=e,a.lastRange=n.updateRanges.at(-1)}else{let e=a.staging??=new Float32Array(i*r);for(let t=0,a=0;t<i;t++)for(let i=0;i<r;i++)e[a++]=i<n.itemSize?n.getComponent(t,i):+(i===3);this.device.queue.writeBuffer(a.buffer,0,e)}a.source=n,a.version=o}return a.buffer}physical(e){let t=e.attributes,n=t.position,r=t.normal,i=t.uv,a=t.color,o=t.uv1??i,s=this.slot(e,`Physical mesh`,n.count*56),c=[n,r,i,a,o],l=c.map(ni);if(s.attributes&&s.stamp&&c.every((e,t)=>s.attributes[t]===e&&s.stamp[t]===l[t]))return s.buffer;let u=s.staging??new Float32Array(n.count*14);for(let e=0,t=0;e<n.count;e++,t+=14)u[t]=n.getX(e),u[t+1]=n.getY(e),u[t+2]=n.getZ(e),u[t+3]=r?.getX(e)??0,u[t+4]=r?.getY(e)??0,u[t+5]=r?.getZ(e)??1,u[t+6]=i?.getX(e)??0,u[t+7]=i?.getY(e)??0,u[t+8]=a?.getX(e)??1,u[t+9]=a?.getY(e)??1,u[t+10]=a?.getZ(e)??1,u[t+11]=a&&a.itemSize>3?a.getW(e):1,u[t+12]=o?.getX(e)??0,u[t+13]=o?.getY(e)??0;return this.device.queue.writeBuffer(s.buffer,0,u),s.stamp&&(s.staging=u),s.attributes=c,s.stamp=l,s.buffer}bind(e,t,n){let r=e.geometry,i=r.index,a=e instanceof ue,{first:o,count:s}=function(e,t){let{start:n,count:r}=e.drawRange,i=Math.max(0,n,t?.start??0),a=Math.min(e.index?.count??e.getAttribute(`position`)?.count??0,n+r,t?t.start+t.count:1/0);return{first:i,count:Math.max(0,a-i)}}(r,n),c=a?e.count:r instanceof ce?r.instanceCount:1;if(!s||!c||e instanceof ct&&s<2)return;let l=dr,u=`mesh`,d=!!t?.points,f=[];if(t){l=[],u=``;for(let n of t.attributes){let i=ii(e,n.name);if(!i&&[`uv`,`uv1`,`color`].includes(n.name)){l.push({...oi(n,d),arrayStride:0}),f.push(n.name===`color`?this.white:this.origin),u+=`c`;continue}if(!i)throw Error(`Missing attribute `+n.name+` in `+t.label);let o=d||ai(i);l.push(oi(n,o)),u+=o?`i`:`v`;let s=a&&(i===e.instanceMatrix||i===e.instanceColor)?e:r;f.push(this.attribute(s,n.name,i,n.size)),o&&!d&&(c=Math.min(i.count,c))}}else if(f.push(this.physical(r)),a){let t=e.instanceColor;f.push(this.attribute(e,`instanceMatrix`,e.instanceMatrix,16),t?this.attribute(e,`instanceColor`,t,3):this.white),l=t?ei:ti,u=t?`coloured`:`instances`}Number.isFinite(c)||(c=1);let p={buffers:f,layout:l,key:u,instances:c,first:o,count:s,points:d};if(e instanceof ct&&!d){let e=this.loopIndex(r,o,s,n);p.index=e.index,p.format=e.format,p.first=0,p.count=s+1}else i&&!d&&(p.index=this.index(r,i),p.format=i.array instanceof Uint32Array?`uint32`:`uint16`);return p}dispose(){for(let e of this.objects.values())e.release();this.white.destroy(),this.origin.destroy()}};function ci(e,t){for(let n=0;n<t.buffers.length;n++)e.setVertexBuffer(n,t.buffers[n]);t.index?(e.setIndexBuffer(t.index,t.format),e.drawIndexed(t.count,t.instances,t.first)):t.points?e.draw(6,t.count,0,t.first):e.draw(t.count,t.instances,t.first)}var li=new Z,ui=new e,di=new k,ea=new se;function ta(e){return typeof e==`number`?e:typeof e==`boolean`?+e:0}var na=class{device;heap=new ArrayBuffer(0);get blocks(){return this.heap}alignment;buffer;used=0;constructor(e){this.device=e,this.alignment=e.limits.minUniformBufferOffsetAlignment}stride(e){return Math.ceil(e/this.alignment)*this.alignment}begin(e){if(this.used=0,e<=this.heap.byteLength)return;let t=Math.max(65536,2**Math.ceil(Math.log2(e)));this.heap=new ArrayBuffer(t),this.buffer?.destroy(),this.buffer=this.device.createBuffer({label:`Flight draw uniforms`,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}allocate(e){let t=this.used;return this.used+=this.stride(e),new Float32Array(this.heap,t,e/4)}flush(){this.used&&this.device.queue.writeBuffer(this.buffer,0,this.heap,0,this.used)}dispose(){this.buffer?.destroy()}},P=new Z,ra=new t,ia=new k,aa=new D,oa=new t,sa=(e,t)=>e.order-t.order||e.object.renderOrder-t.object.renderOrder||(e.material.transparent?t.depth-e.depth:e.material.id-t.material.id||e.depth-t.depth)||e.object.id-t.object.id;function F(e,t,n){let r=[],i=[];P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ra.setFromProjectionMatrix(P);let a=(e,o)=>{if(e.visible){if(e.layers.test(t.layers)&&(e instanceof ae&&(o=e.renderOrder),e instanceof it||e instanceof O||e instanceof un||e instanceof ln)){let a=e,s=!a.frustumCulled||(e instanceof O?ra.intersectsSprite(e):ra.intersectsObject(e)),c=n&&a.castShadow&&e instanceof it&&(!a.frustumCulled||oa.intersectsObject(e));if(s||c){ia.setFromMatrixPosition(a.matrixWorld).applyMatrix4(P);let n=ia.z,l,u=(u,d)=>{if(!u?.visible)return;let f=c&&!(u instanceof st);if(!s&&!f)return;let p=u.transparent&&s?l??=function(e,t){if(e instanceof O)aa.setFromMatrixPosition(e.matrixWorld);else{let t=e instanceof ue||e instanceof sn||e instanceof dn?e:e.geometry;t.boundingSphere===null&&t.computeBoundingSphere();let n=t.boundingSphere.center;aa.set(n.x,n.y,n.z,1).applyMatrix4(e.matrixWorld)}let n=aa.applyMatrix4(P).z;return t.reversedDepth?-n:n}(e,t):n,m={object:a,material:u,order:o,depth:p,group:d,side:u.side,visible:s,shadow:f};u.transparent?(u.side===2&&!u.forceSinglePass&&(i.push({...m,side:1,shadow:!1}),m.side=0),i.push(m)):r.push(m)};if(Array.isArray(a.material))for(let e of a.geometry.groups)u(a.material[e.materialIndex??0],e);else u(a.material)}}for(let t of e.children)a(t,o)}};return a(e,0),r.sort(sa).concat(i.sort(sa))}var ca=4,la=2,ua=6,da=228,I={shadowMatrix:16,shadow:44,ambient:72,directional:76,hemisphere:108,local:132,counts:da,fog:232,cloud:236,vault:240,directionalCount:ca,hemisphereCount:la,localCount:ua},L=(I.vault+12)*Float32Array.BYTES_PER_ELEMENT,eo=120,R=124*Float32Array.BYTES_PER_ELEMENT,to=new Map([[`Asterion · pearl ceramic`,8],[`Asterion · brushed titanium`,9],[`Asterion · copper`,10],[`Asterion · panoramic glazing`,11],[`Enterprise · pearl duranium`,12],[`Asterion · indigo graphite`,13]]),no=[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`emissiveMap`,`alphaMap`,`bumpMap`],ro=[...no,`tankNoise`],io=new Z().set(1,0,0,0,0,1,0,0,0,0,.5,.5,0,0,0,1),ao=new Z,oo=new Z,so=new k,z=new k,B=new k,co=new h,lo=new h,uo=new h;function es(e,t,n){ao.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),n.coordinateSystem!==2001&&ao.premultiply(io),e.set(ao.elements,t)}function V(e,t,n,r=0){e[t]=n.x,e[t+1]=n.y,e[t+2]=n.z,e[t+3]=r}function H(e,t,n,r=0,i=1){e[t]=n.r*i,e[t+1]=n.g*i,e[t+2]=n.b*i,e[t+3]=r}function ts(e){return e.target.updateWorldMatrix(!0,!1),B.setFromMatrixPosition(e.matrixWorld).sub(z.setFromMatrixPosition(e.target.matrixWorld)).normalize()}var ns=new k,rs=new k;function U(e,t,n,r={}){e.fill(0,0,L/4),n.updateWorldMatrix(!0,!1),es(e,0,n);let c=n.matrixWorld.elements;V(e,32,B.fromArray(c,0).normalize()),V(e,36,B.fromArray(c,4).normalize(),+(n instanceof dt)),so.setFromMatrixPosition(n.matrixWorld),V(e,40,so,t.environment?t.environmentIntensity:0);let l=r.shadow?.shadow;l&&r.shadow?.castShadow&&r.shadow.intensity>0&&(es(e,I.shadowMatrix,l.camera),e[44]=l.bias,e[45]=l.normalBias,e[46]=l.radius,e[47]=1),t.fog instanceof nr&&H(e,I.fog,t.fog.color,t.fog.density);let{flight:u,sky:p}=r;if(p?(V(e,48,p.sun,p.sunSize),p.second>0&&V(e,64,p.secondary,p.second),e[68]=p.visibility):(V(e,48,B.set(.4,.8,.42).normalize(),.03),e[68]=.8),u){let{id:t,b:n,n:r,alt:c}=u.d,l=j(t),m=q(t),g=o(t)?0:n.r,v=g/Math.max(g+Math.max(1,c),1),y=n.atmos?Math.max(0,1-c/Math.min(n.atmos*(m?.63:.54),m?222e3:86e3)):0;H(e,52,co.set(l?.sky??(m?n.color:8698609)),y),V(e,56,r,v),H(e,60,lo.set(i[t].color),t===`earth`?2:m?1:a(t)?3:0);let b=_(u,p?.storm??0,uo);H(e,I.cloud,uo,b),e[69]=1;let x=te(u);e[70]=x.phase,e[71]=x.radius,u.s.deep&&function(e,t){let n=t.s.deep,r=d(t).eye,i=0,a=f[0];for(let e of f){let t=e.radius/Math.max(1,e.center.distanceTo(r));t>i&&(a=e,i=t)}B.copy(a.center).sub(r),B.lengthSq()<1&&B.copy(a.axis),B.normalize(),ns.crossVectors(a.axis,B),ns.lengthSq()<1e-10&&ns.crossVectors(B,Math.abs(B.y)>.9?rs.set(1,0,0):rs.set(0,1,0)),rs.crossVectors(B,ns).normalize();let o=a.kind===`elliptical`?.91:Math.min(1,Math.hypot(a.axis.dot(B),.135));H(e,52,co.set(a.tint),o),V(e,56,B,Math.min(1,i)),V(e,60,rs),e[69]=2,s(n.id)&&Math.hypot(...n.local)<115e3&&(V(e,48,z.fromArray(nn),T),V(e,64,z.fromArray(n.local).multiplyScalar(1/T),n.answer==null?0:en.smoothstep(t.time-n.answer,0,12)),e[69]=3)}(e,u)}let m=r.vault;if(m&&m.weight>0){let t=I.vault;V(e,t,m.axis,m.weight),V(e,t+4,m.up,m.phase),V(e,t+8,m.origin)}let g=0,v=0,y=0,b=t=>{if(g>=ca)return;let n=I.directional+8*g++;V(e,n,ts(t),+(t===r.shadow)),H(e,n+4,t.color,0,t.intensity)};return r.shadow?.visible&&r.shadow.intensity>0&&b(r.shadow),t.traverseVisible(t=>{if(!(!(t instanceof oe)||t.intensity<=0||!t.layers.test(n.layers))){if(t instanceof ot)t!==r.shadow&&b(t);else if(t instanceof de){if(v>=la)return;let n=I.hemisphere+12*v++;V(e,n,z.setFromMatrixPosition(t.matrixWorld).normalize()),H(e,n+4,t.color,0,t.intensity),H(e,n+8,t.groundColor,0,t.intensity)}else if(t instanceof tn){let n=I.ambient;e[n]+=t.color.r*t.intensity,e[n+1]+=t.color.g*t.intensity,e[n+2]+=t.color.b*t.intensity}else if(t instanceof er||t instanceof rn){if(y>=ua)return;let n=I.local+16*y++;V(e,n,z.setFromMatrixPosition(t.matrixWorld),t.distance),H(e,n+4,t.color,t.decay,t.intensity),t instanceof rn?(V(e,n+8,ts(t),Math.cos(t.angle)),e[n+12]=Math.cos(t.angle*(1-t.penumbra))):e[n+11]=-2}}}),e[da]=g,e[229]=v,e[230]=y,e}function is(e){let t=e;return[...no.map(e=>t[e]??null),ne(e)?.texture??null]}var as=0;async function W(e){let t=new URL(e,import.meta.url);return t.searchParams.set(`shader-retry`,Date.now().toString(36)+`-`+ ++as),import(t.href)}var os={"7y-1layc7o:7yj-141an1a::0":e=>e?W(new URL(`solar-eJJnGJQG.js`,import.meta.url).href):N(()=>import(`./solar-eJJnGJQG.js`),[],import.meta.url),"7y-1layc7o:4i2-pvs9be::0":e=>e?W(new URL(`monolith-shell-MFx24EBw.js`,import.meta.url).href):N(()=>import(`./monolith-shell-MFx24EBw.js`),[],import.meta.url),"3vy-fetdza:2pe-ze234z::0":e=>e?W(new URL(`monolith-flight-B_4KtAGZ.js`,import.meta.url).href):N(()=>import(`./monolith-flight-B_4KtAGZ.js`),[],import.meta.url),"7y-1layc7o:a6x-33yk0h::0":e=>e?W(new URL(`jovian-nova-CfhEgd1Q.js`,import.meta.url).href):N(()=>import(`./jovian-nova-CfhEgd1Q.js`),[],import.meta.url),"28-1todeoq:dn0-zi4ac5::0":e=>e?W(new URL(`jump-CqedwbHC.js`,import.meta.url).href):N(()=>import(`./jump-CqedwbHC.js`),[],import.meta.url),"28-1todeoq:qt-1juvy0z::0":e=>e?W(new URL(`heighliner-DsXn0nDI.js`,import.meta.url).href):N(()=>import(`./heighliner-DsXn0nDI.js`),[],import.meta.url),"4b-1ii0tqc:pu-5utys6::0":e=>e?W(new URL(`heighliner-lights-DMCit27F.js`,import.meta.url).href):N(()=>import(`./heighliner-lights-DMCit27F.js`),[],import.meta.url),"28-1todeoq:6mk-18trit1::0":e=>e?W(new URL(`spacetime-aberration-DrvGHYMy.js`,import.meta.url).href):N(()=>import(`./spacetime-aberration-DrvGHYMy.js`),[],import.meta.url),"28-1todeoq:bh4-6khhu6::0":e=>e?W(new URL(`spacetime-bounce-CaTaW5Vz.js`,import.meta.url).href):N(()=>import(`./spacetime-bounce-CaTaW5Vz.js`),[],import.meta.url),"28-1todeoq:9u5-1aa0zrr::0":e=>e?W(new URL(`spacetime-boundary-Bx8D7bb6.js`,import.meta.url).href):N(()=>import(`./spacetime-boundary-Bx8D7bb6.js`),[],import.meta.url),"28-1todeoq:8k3-19res4r::0":e=>e?W(new URL(`spacetime-branches-BIZJs8DG.js`,import.meta.url).href):N(()=>import(`./spacetime-branches-BIZJs8DG.js`),[],import.meta.url),"28-1todeoq:9hu-1c0a9md::0":e=>e?W(new URL(`spacetime-branes-Dmz12lra.js`,import.meta.url).href):N(()=>import(`./spacetime-branes-Dmz12lra.js`),[],import.meta.url),"28-1todeoq:9we-dujiu7::0":e=>e?W(new URL(`spacetime-bridge-BlWWbudd.js`,import.meta.url).href):N(()=>import(`./spacetime-bridge-BlWWbudd.js`),[],import.meta.url),"28-1todeoq:9v3-nmi4h::0":e=>e?W(new URL(`spacetime-bubbles-BavFuCTH.js`,import.meta.url).href):N(()=>import(`./spacetime-bubbles-BavFuCTH.js`),[],import.meta.url),"28-1todeoq:aft-yao9jj::0":e=>e?W(new URL(`spacetime-compact-kXWmb-di.js`,import.meta.url).href):N(()=>import(`./spacetime-compact-kXWmb-di.js`),[],import.meta.url),"28-1todeoq:ag2-o6xprq::0":e=>e?W(new URL(`spacetime-ergosphere-Bsp5Xsc2.js`,import.meta.url).href):N(()=>import(`./spacetime-ergosphere-Bsp5Xsc2.js`),[],import.meta.url),"28-1todeoq:7ra-59atuw::0":e=>e?W(new URL(`spacetime-foam-KjqlvJPL.js`,import.meta.url).href):N(()=>import(`./spacetime-foam-KjqlvJPL.js`),[],import.meta.url),"28-1todeoq:7yd-1pvl3qj::0":e=>e?W(new URL(`spacetime-hypercube-B7enGM12.js`,import.meta.url).href):N(()=>import(`./spacetime-hypercube-B7enGM12.js`),[],import.meta.url),"28-1todeoq:6hb-16v6up7::0":e=>e?W(new URL(`spacetime-loop-DnflOYus.js`,import.meta.url).href):N(()=>import(`./spacetime-loop-DnflOYus.js`),[],import.meta.url),"28-1todeoq:6z0-tk4tak::0":e=>e?W(new URL(`spacetime-metric-BgphnheE.js`,import.meta.url).href):N(()=>import(`./spacetime-metric-BgphnheE.js`),[],import.meta.url),"28-1todeoq:9nb-1jkb80t::0":e=>e?W(new URL(`spacetime-strain-DJ6dOCDG.js`,import.meta.url).href):N(()=>import(`./spacetime-strain-DJ6dOCDG.js`),[],import.meta.url),"28-1todeoq:8tl-1frvl6c::0":e=>e?W(new URL(`spacetime-string-9zeVY9nG.js`,import.meta.url).href):N(()=>import(`./spacetime-string-9zeVY9nG.js`),[],import.meta.url),"28-1todeoq:att-rfvx7v::0":e=>e?W(new URL(`spacetime-torus-BBot0m1W.js`,import.meta.url).href):N(()=>import(`./spacetime-torus-BBot0m1W.js`),[],import.meta.url),"7y-1layc7o:20b-16kcgyw::0":e=>e?W(new URL(`deep-field-BJzNHGP4.js`,import.meta.url).href):N(()=>import(`./deep-field-BJzNHGP4.js`),[],import.meta.url),"7y-1layc7o:h3l-kq19pn::0":e=>e?W(new URL(`deep-galaxy-0C6uGY2y.js`,import.meta.url).href):N(()=>import(`./deep-galaxy-0C6uGY2y.js`),[],import.meta.url),"7y-1layc7o:6il-atx4ss::0":e=>e?W(new URL(`galaxy-interior-f5vPBFP_.js`,import.meta.url).href):N(()=>import(`./galaxy-interior-f5vPBFP_.js`),[],import.meta.url),"262-1deqn59:51-11efkt9::1":e=>e?W(new URL(`catalogue-DGVkiPSm.js`,import.meta.url).href):N(()=>import(`./catalogue-DGVkiPSm.js`),[],import.meta.url),"7y-1layc7o:3ra-1eojlea::0":e=>e?W(new URL(`magnetosphere-BY-OzCto.js`,import.meta.url).href):N(()=>import(`./magnetosphere-BY-OzCto.js`),[],import.meta.url),"7y-1layc7o:5wa-fhpcqp::0":e=>e?W(new URL(`polar-I8rB2wlq.js`,import.meta.url).href):N(()=>import(`./polar-I8rB2wlq.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=0,WORLD=0:0":e=>e?W(new URL(`earth-HCbo5pBO.js`,import.meta.url).href):N(()=>import(`./earth-HCbo5pBO.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=1,WORLD=0:0":e=>e?W(new URL(`earth-air-BcOJi07N.js`,import.meta.url).href):N(()=>import(`./earth-air-BcOJi07N.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=0,WORLD=1:0":e=>e?W(new URL(`moon-D_VwPiA9.js`,import.meta.url).href):N(()=>import(`./moon-D_VwPiA9.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=0,WORLD=2:0":e=>e?W(new URL(`giant-CNm7lnvZ.js`,import.meta.url).href):N(()=>import(`./giant-CNm7lnvZ.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=1,WORLD=2:0":e=>e?W(new URL(`giant-air-C9LM-SZ5.js`,import.meta.url).href):N(()=>import(`./giant-air-C9LM-SZ5.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=1,ROCK_MESH=0,VOLUME=0,WORLD=2:0":e=>e?W(new URL(`giant-rings-BEAOyd_y.js`,import.meta.url).href):N(()=>import(`./giant-rings-BEAOyd_y.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=1,ROCK_MESH=0,VOLUME=1,WORLD=2:0":e=>e?W(new URL(`giant-air-rings-B8TVEn4V.js`,import.meta.url).href):N(()=>import(`./giant-air-rings-B8TVEn4V.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=0,WORLD=3:0":e=>e?W(new URL(`distant-Bl49aQXi.js`,import.meta.url).href):N(()=>import(`./distant-Bl49aQXi.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=1,WORLD=3:0":e=>e?W(new URL(`distant-air-CTD0_T1D.js`,import.meta.url).href):N(()=>import(`./distant-air-CTD0_T1D.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=0,WORLD=4:0":e=>e?W(new URL(`frontier-DTvklxCI.js`,import.meta.url).href):N(()=>import(`./frontier-DTvklxCI.js`),[],import.meta.url),"7y-1layc7o:2dh5-1tkbddt:RINGED=0,ROCK_MESH=0,VOLUME=1,WORLD=4:0":e=>e?W(new URL(`frontier-air-Ceo_MT8g.js`,import.meta.url).href):N(()=>import(`./frontier-air-Ceo_MT8g.js`),[],import.meta.url),"7y-1layc7o:hcr-nkdbg8:RINGED=0,ROCK_MESH=0,VOLUME=0,WORLD=5:0":e=>e?W(new URL(`charted-nPmd5wtO.js`,import.meta.url).href):N(()=>import(`./charted-nPmd5wtO.js`),[],import.meta.url),"fu-8apocu:hcr-nkdbg8:RINGED=0,ROCK_MESH=1,VOLUME=0,WORLD=5:0":e=>e?W(new URL(`charted-rock-2mWQWtE4.js`,import.meta.url).href):N(()=>import(`./charted-rock-2mWQWtE4.js`),[],import.meta.url),"7y-1layc7o:4g8-h1d92c::0":e=>e?W(new URL(`imperial-front-BCtzZ9dq.js`,import.meta.url).href):N(()=>import(`./imperial-front-BCtzZ9dq.js`),[],import.meta.url),"3d-vmfe1x:3xc-kvegnu::0":e=>e?W(new URL(`imperial-vault-Bb6mSRki.js`,import.meta.url).href):N(()=>import(`./imperial-vault-Bb6mSRki.js`),[],import.meta.url),"3d-vmfe1x:1ff-1brk099::0":e=>e?W(new URL(`imperial-beam-DxVAiM95.js`,import.meta.url).href):N(()=>import(`./imperial-beam-DxVAiM95.js`),[],import.meta.url),"4u-gj3tuc:c96-1m3o9cj::0":e=>e?W(new URL(`imperial-ground-DbTflgD2.js`,import.meta.url).href):N(()=>import(`./imperial-ground-DbTflgD2.js`),[],import.meta.url),"7y-1layc7o:bke-1jbuwuh:RINGED=0,ROCK_MESH=0,VOLUME=0,WORLD=6:0":e=>e?W(new URL(`imperium-CFMZA65d.js`,import.meta.url).href):N(()=>import(`./imperium-CFMZA65d.js`),[],import.meta.url),"7y-1layc7o:lhc-1lfv6iq:RINGED=0,ROCK_MESH=0,VOLUME=0,WORLD=5:0":e=>e?W(new URL(`charted-external-UnocdsUj.js`,import.meta.url).href):N(()=>import(`./charted-external-UnocdsUj.js`),[],import.meta.url),"7y-1layc7o:hwu-1jpb074:CHARTED=0,REGION=1:0":e=>e?W(new URL(`star-1-D_RM2pIq.js`,import.meta.url).href):N(()=>import(`./star-1-D_RM2pIq.js`),[],import.meta.url),"7y-1layc7o:rm0-1adik5k:CHARTED=0,REGION=2:0":e=>e?W(new URL(`star-2-CiODQJts.js`,import.meta.url).href):N(()=>import(`./star-2-CiODQJts.js`),[],import.meta.url),"7y-1layc7o:m0w-xmazu3:CHARTED=0,REGION=2:0":e=>e?W(new URL(`star-2-spin-BnyVYwp6.js`,import.meta.url).href):N(()=>import(`./star-2-spin-BnyVYwp6.js`),[],import.meta.url),"7y-1layc7o:lzz-tx5oe:CHARTED=0,REGION=3:0":e=>e?W(new URL(`star-3-D8Rlvlk-.js`,import.meta.url).href):N(()=>import(`./star-3-D8Rlvlk-.js`),[],import.meta.url),"7y-1layc7o:rm0-1adik5k:CHARTED=0,REGION=4:0":e=>e?W(new URL(`star-4-BX6npSt0.js`,import.meta.url).href):N(()=>import(`./star-4-BX6npSt0.js`),[],import.meta.url),"7y-1layc7o:m0w-xmazu3:CHARTED=0,REGION=4:0":e=>e?W(new URL(`star-4-spin-FURVd_6y.js`,import.meta.url).href):N(()=>import(`./star-4-spin-FURVd_6y.js`),[],import.meta.url),"7y-1layc7o:158v-gdltt1:CHARTED=0,REGION=5:0":e=>e?W(new URL(`star-5-DPNiucLp.js`,import.meta.url).href):N(()=>import(`./star-5-DPNiucLp.js`),[],import.meta.url),"7y-1layc7o:m0w-xmazu3:CHARTED=0,REGION=5:0":e=>e?W(new URL(`star-5-spin-CXNso0g3.js`,import.meta.url).href):N(()=>import(`./star-5-spin-CXNso0g3.js`),[],import.meta.url),"7y-1layc7o:hwu-1jpb074:CHARTED=0,REGION=6:0":e=>e?W(new URL(`star-6-B3wD8i5J.js`,import.meta.url).href):N(()=>import(`./star-6-B3wD8i5J.js`),[],import.meta.url),"7y-1layc7o:hwu-1jpb074:CHARTED=1,REGION=6:0":e=>e?W(new URL(`star-6-chart-CwNxCozW.js`,import.meta.url).href):N(()=>import(`./star-6-chart-CwNxCozW.js`),[],import.meta.url),"7y-1layc7o:hwu-1jpb074:CHARTED=0,EXTERNAL=1,REGION=6:0":e=>e?W(new URL(`star-6-external-Bbb39-jp.js`,import.meta.url).href):N(()=>import(`./star-6-external-Bbb39-jp.js`),[],import.meta.url),"13o-1c44lll:5x-1r3hmg3::1":e=>e?W(new URL(`plumes-BGLL3DTN.js`,import.meta.url).href):N(()=>import(`./plumes-BGLL3DTN.js`),[],import.meta.url),"11n-4a9fvh:2nc-gx6o0b::0":e=>e?W(new URL(`tesseract-beam-BbQsZUzR.js`,import.meta.url).href):N(()=>import(`./tesseract-beam-BbQsZUzR.js`),[],import.meta.url),"11n-4a9fvh:2nc-gx6o0b:HYPERCUBE=1:0":e=>e?W(new URL(`tesseract-beam-projected-DxPKVA_c.js`,import.meta.url).href):N(()=>import(`./tesseract-beam-projected-DxPKVA_c.js`),[],import.meta.url),"jt-1jlz91y:1sf-mnjued::0":e=>e?W(new URL(`tesseract-pane-DGgvbhGU.js`,import.meta.url).href):N(()=>import(`./tesseract-pane-DGgvbhGU.js`),[],import.meta.url),"1h8-1xtddn1:45-1wyj8v0::0":e=>e?W(new URL(`tesseract-fiber-2-kR6wXh.js`,import.meta.url).href):N(()=>import(`./tesseract-fiber-2-kR6wXh.js`),[],import.meta.url),"12r-1wti9on:dz-ssmifv::0":e=>e?W(new URL(`tesseract-spark-vhRp7yZD.js`,import.meta.url).href):N(()=>import(`./tesseract-spark-vhRp7yZD.js`),[],import.meta.url),"25-7gda8x:xf-1psep7t::0":e=>e?W(new URL(`tesseract-sky-BrXX05xe.js`,import.meta.url).href):N(()=>import(`./tesseract-sky-BrXX05xe.js`),[],import.meta.url),"25-7gda8x:2c3-15w4rrs::0":e=>e?W(new URL(`tesseract-echo-Dry0Br20.js`,import.meta.url).href):N(()=>import(`./tesseract-echo-Dry0Br20.js`),[],import.meta.url),"25-7gda8x:19c-56wieq::0":e=>e?W(new URL(`tesseract-film-tG4hIpQe.js`,import.meta.url).href):N(()=>import(`./tesseract-film-tG4hIpQe.js`),[],import.meta.url),"6y-dsgcbr:oj-4b2585::0":e=>e?W(new URL(`navigation-table-B2dNha_2.js`,import.meta.url).href):N(()=>import(`./navigation-table-B2dNha_2.js`),[],import.meta.url),"4l-x1dhtu:27o-1na53lr::0":e=>e?W(new URL(`water-sky-FBkxm21w.js`,import.meta.url).href):N(()=>import(`./water-sky-FBkxm21w.js`),[],import.meta.url),"3z-10gnz5r:34x-1ct3pw::0":e=>e?W(new URL(`water-boundary-BOPRxk4J.js`,import.meta.url).href):N(()=>import(`./water-boundary-BOPRxk4J.js`),[],import.meta.url),"16l-172it46:4f-1kafpa4::1":e=>e?W(new URL(`water-suspension-CtmNm8fh.js`,import.meta.url).href):N(()=>import(`./water-suspension-CtmNm8fh.js`),[],import.meta.url),"17v-2pzfie:80-zdca4m::1":e=>e?W(new URL(`water-crystals-BIBxkpnI.js`,import.meta.url).href):N(()=>import(`./water-crystals-BIBxkpnI.js`),[],import.meta.url),"cx-1dsq3ff:7s-17ax023::1":e=>e?W(new URL(`bubbles-CvlFRIq_.js`,import.meta.url).href):N(()=>import(`./bubbles-CvlFRIq_.js`),[],import.meta.url),"zq-413jqp:42-23iudv::0":e=>e?W(new URL(`shoal-C982MRcX.js`,import.meta.url).href):N(()=>import(`./shoal-C982MRcX.js`),[],import.meta.url),"zq-413jqp:42-23iudv:RAY=1:0":e=>e?W(new URL(`manta-BuL9OLrg.js`,import.meta.url).href):N(()=>import(`./manta-BuL9OLrg.js`),[],import.meta.url),"5y-8opgtg:d7-1kn61v7::0":e=>e?W(new URL(`exhaust-ClS0k67p.js`,import.meta.url).href):N(()=>import(`./exhaust-ClS0k67p.js`),[],import.meta.url),"bc-22rzep:xc-16z1b9o::0":e=>e?W(new URL(`shock-BjnbhLMp.js`,import.meta.url).href):N(()=>import(`./shock-BjnbhLMp.js`),[],import.meta.url),"bd-cwe3h8:1y-1ykl8ja::0":e=>e?W(new URL(`sparks-PRMoYxSe.js`,import.meta.url).href):N(()=>import(`./sparks-PRMoYxSe.js`),[],import.meta.url),"bp-3cgx8o:6d-t86dq9::0":e=>e?W(new URL(`jets-BM8h1Ts_.js`,import.meta.url).href):N(()=>import(`./jets-BM8h1Ts_.js`),[],import.meta.url),"hk-hu6cer:lw-zc97ub::0":e=>e?W(new URL(`raptor-BrBmFPWf.js`,import.meta.url).href):N(()=>import(`./raptor-BrBmFPWf.js`),[],import.meta.url),"65-1f2b720:43-1p3x321::0":e=>e?W(new URL(`raptor-glow-DspmVwD_.js`,import.meta.url).href):N(()=>import(`./raptor-glow-DspmVwD_.js`),[],import.meta.url),"3b-1dl8gld:2a-q7hv90::0":e=>e?W(new URL(`raptor-jet-BLW2J7NS.js`,import.meta.url).href):N(()=>import(`./raptor-jet-BLW2J7NS.js`),[],import.meta.url),"oi-eiqrdk:m3-104u0nm:DRIVE=0:0":e=>e?W(new URL(`carrier-glow-DHB0h2bD.js`,import.meta.url).href):N(()=>import(`./carrier-glow-DHB0h2bD.js`),[],import.meta.url),"oi-eiqrdk:m3-104u0nm:DRIVE=1:0":e=>e?W(new URL(`carrier-drive-BRAqbOiw.js`,import.meta.url).href):N(()=>import(`./carrier-drive-BRAqbOiw.js`),[],import.meta.url),"rd-1aealz:od-hie4hu::0":e=>e?W(new URL(`vapour-BNIDT0YB.js`,import.meta.url).href):N(()=>import(`./vapour-BNIDT0YB.js`),[],import.meta.url),"6b-g4eer1:11a-x5ebm0::0":e=>e?W(new URL(`blast-gfhEVoe9.js`,import.meta.url).href):N(()=>import(`./blast-gfhEVoe9.js`),[],import.meta.url),"xz-978khn:ck-1mblfyh::0":e=>e?W(new URL(`grain-CjvCt5r-.js`,import.meta.url).href):N(()=>import(`./grain-CjvCt5r-.js`),[],import.meta.url),"rp-1cav1nl:j5-1jzjxn6::0":e=>e?W(new URL(`drift-DvFiCqXR.js`,import.meta.url).href):N(()=>import(`./drift-DvFiCqXR.js`),[],import.meta.url),"o2-lrwr5v:6n-18adx2u::1":e=>e?W(new URL(`snow-kzlToben.js`,import.meta.url).href):N(()=>import(`./snow-kzlToben.js`),[],import.meta.url),"7o-s7bwqi:bv-1xeju7y::0":e=>e?W(new URL(`engine-DgMjzk8c.js`,import.meta.url).href):N(()=>import(`./engine-DgMjzk8c.js`),[],import.meta.url),"zk-1er2qvf:ky-1myr5w0::0":e=>e?W(new URL(`fragments-CcvL4S8u.js`,import.meta.url).href):N(()=>import(`./fragments-CcvL4S8u.js`),[],import.meta.url),"118-1iw7mb1:164-1pox9w4:ICE_MESH=1:0":e=>e?W(new URL(`ice-DOirr-zT.js`,import.meta.url).href):N(()=>import(`./ice-DOirr-zT.js`),[],import.meta.url),"118-1iw7mb1:164-1pox9w4::1":e=>e?W(new URL(`ice-dust-CK1Q6rwY.js`,import.meta.url).href):N(()=>import(`./ice-dust-CK1Q6rwY.js`),[],import.meta.url),"9d-1rg07js:256-1e4wkod::0":e=>e?W(new URL(`regolith-Bpc-MNbv.js`,import.meta.url).href):N(()=>import(`./regolith-Bpc-MNbv.js`),[],import.meta.url),"cn-1bwe76d:4h-n4xjdw::1":e=>e?W(new URL(`knot-CP1U2jTq.js`,import.meta.url).href):N(()=>import(`./knot-CP1U2jTq.js`),[],import.meta.url),"fa-s3q6r6:3p-1rh95ry::1":e=>e?W(new URL(`jet-dust-DZQszEtT.js`,import.meta.url).href):N(()=>import(`./jet-dust-DZQszEtT.js`),[],import.meta.url),"mv-r8w9ky:51-11efkt9::1":e=>e?W(new URL(`neighbours-K_qJP_qU.js`,import.meta.url).href):N(()=>import(`./neighbours-K_qJP_qU.js`),[],import.meta.url),"x4-vn50vm:hz-1eff7aa::0":e=>e?W(new URL(`launch-flame-CPkIgJ07.js`,import.meta.url).href):N(()=>import(`./launch-flame-CPkIgJ07.js`),[],import.meta.url),"a8-15msi7q:45-gsy3zs::0":e=>e?W(new URL(`launch-glow-BROiaWb7.js`,import.meta.url).href):N(()=>import(`./launch-glow-BROiaWb7.js`),[],import.meta.url),"u9-1ulkrwe:e4-1yk9eli::0":e=>e?W(new URL(`vent-BDMt2yly.js`,import.meta.url).href):N(()=>import(`./vent-BDMt2yly.js`),[],import.meta.url),"ij-9krl3t:k7-qzx523::0":e=>e?W(new URL(`deflect-_8EKOMml.js`,import.meta.url).href):N(()=>import(`./deflect-_8EKOMml.js`),[],import.meta.url),"ma-ru6ftx:eo-1h63bpr::0":e=>e?W(new URL(`mist-DASYwuYN.js`,import.meta.url).href):N(()=>import(`./mist-DASYwuYN.js`),[],import.meta.url),"gh-112ssc4:aa-6ym4qn::0":e=>e?W(new URL(`flash-osub83p9.js`,import.meta.url).href):N(()=>import(`./flash-osub83p9.js`),[],import.meta.url),"ud-1wic115:6s-i3fr2v::0":e=>e?W(new URL(`spray-ByVL1WVF.js`,import.meta.url).href):N(()=>import(`./spray-ByVL1WVF.js`),[],import.meta.url),"sj-s5b742:cr-u0mvfj::0":e=>e?W(new URL(`trail-CYg9SE8r.js`,import.meta.url).href):N(()=>import(`./trail-CYg9SE8r.js`),[],import.meta.url),"5x-oqj6wm:29x-1lo7nz2:STEPS=5:0":e=>e?W(new URL(`plume-low-cMdLMV0A.js`,import.meta.url).href):N(()=>import(`./plume-low-cMdLMV0A.js`),[],import.meta.url),"3m-vr8rhf:5fv-ohh1ia:COAST_DETAIL=0:0":e=>e?W(new URL(`coast-low-BaX7mufF.js`,import.meta.url).href):N(()=>import(`./coast-low-BaX7mufF.js`),[],import.meta.url),"tr-15g11ok:2bo-1ehqw5c:PAD_DETAIL=0:0":e=>e?W(new URL(`steam-low-CLhroCYp.js`,import.meta.url).href):N(()=>import(`./steam-low-CLhroCYp.js`),[],import.meta.url),"5x-oqj6wm:29x-1lo7nz2:STEPS=9:0":e=>e?W(new URL(`plume-high-Cdczp4Y9.js`,import.meta.url).href):N(()=>import(`./plume-high-Cdczp4Y9.js`),[],import.meta.url),"3m-vr8rhf:5fv-ohh1ia:COAST_DETAIL=1:0":e=>e?W(new URL(`coast-high-BRcVQnZU.js`,import.meta.url).href):N(()=>import(`./coast-high-BRcVQnZU.js`),[],import.meta.url),"tr-15g11ok:2bo-1ehqw5c:PAD_DETAIL=1:0":e=>e?W(new URL(`steam-high-BQy0q5W7.js`,import.meta.url).href):N(()=>import(`./steam-high-BQy0q5W7.js`),[],import.meta.url),"3xg-crq9qs:qc8-10cv9iw::0":e=>e?W(new URL(`terrain-ground-kEVIOMM-.js`,import.meta.url).href):N(()=>import(`./terrain-ground-kEVIOMM-.js`),[],import.meta.url),"3xg-crq9qs:qc8-10cv9iw:OPEN_OCEAN=1:0":e=>e?W(new URL(`terrain-ocean-BMeEZTqN.js`,import.meta.url).href):N(()=>import(`./terrain-ocean-BMeEZTqN.js`),[],import.meta.url),"zv-547lbe:86d-hmxfph::0":e=>e?W(new URL(`terrain-glacier-CuWtHNro.js`,import.meta.url).href):N(()=>import(`./terrain-glacier-CuWtHNro.js`),[],import.meta.url),"zv-547lbe:86d-hmxfph:ICE_SLAB=1,USE_INSTANCING=1,USE_INSTANCING_COLOR=1:0":e=>e?W(new URL(`terrain-slab-BNIgBgrt.js`,import.meta.url).href):N(()=>import(`./terrain-slab-BNIgBgrt.js`),[],import.meta.url),"q1-eo8xio:35s-12npxxt:USE_INSTANCING=1,USE_INSTANCING_COLOR=1:0":e=>e?W(new URL(`terrain-rock-Bf4dJjdK.js`,import.meta.url).href):N(()=>import(`./terrain-rock-Bf4dJjdK.js`),[],import.meta.url),"1bv-5lai39:a3d-a71f2q:DOUBLE_SIDED=1,USE_COLOR=1:0":e=>e?W(new URL(`terrain-landscape-XLukfRMV.js`,import.meta.url).href):N(()=>import(`./terrain-landscape-XLukfRMV.js`),[],import.meta.url),"qa-1f9c6yg:7rd-1b6u141::0":e=>e?W(new URL(`terrain-apron-DV4xdMmA.js`,import.meta.url).href):N(()=>import(`./terrain-apron-DV4xdMmA.js`),[],import.meta.url),"rq-1szf210:3qi-hd8jb2:USE_COLOR=1:0":e=>e?W(new URL(`terrain-padSteel-BxWjpTyj.js`,import.meta.url).href):N(()=>import(`./terrain-padSteel-BxWjpTyj.js`),[],import.meta.url),"4q-1tqg73f:5es-1jm8w0v:SURFACE_STEPS=5:0":e=>e?W(new URL(`cloud-deck-5-DEu2x-xj.js`,import.meta.url).href):N(()=>import(`./cloud-deck-5-DEu2x-xj.js`),[],import.meta.url),"4q-1tqg73f:5es-1jm8w0v:SURFACE_STEPS=9:0":e=>e?W(new URL(`cloud-deck-9-BbNhL6Bx.js`,import.meta.url).href):N(()=>import(`./cloud-deck-9-BbNhL6Bx.js`),[],import.meta.url),"1od-1ojwtcp:7u-10dkbnh::0":e=>e?W(new URL(`surface-precipitation-DXcSfxgj.js`,import.meta.url).href):N(()=>import(`./surface-precipitation-DXcSfxgj.js`),[],import.meta.url),"11i-17k4fej:11f-wzstuj::0":e=>e?W(new URL(`surface-vortex-BwyWZnmo.js`,import.meta.url).href):N(()=>import(`./surface-vortex-BwyWZnmo.js`),[],import.meta.url),"12i-1dwygau:76-1v0rrlq::0":e=>e?W(new URL(`surface-vortex-spray-9tKiNtUX.js`,import.meta.url).href):N(()=>import(`./surface-vortex-spray-9tKiNtUX.js`),[],import.meta.url),"ml-88q1fa:9a-1uw1va8::0":e=>e?W(new URL(`meadow-DqzsX1oA.js`,import.meta.url).href):N(()=>import(`./meadow-DqzsX1oA.js`),[],import.meta.url),"g3-qbt9wg:10c-zzaf09::0":e=>e?W(new URL(`forest-BSH_CKr5.js`,import.meta.url).href):N(()=>import(`./forest-BSH_CKr5.js`),[],import.meta.url),"42-5p6ue2:1kh-18pwio1::0":e=>e?W(new URL(`terrain-traces-C8NrnlB3.js`,import.meta.url).href):N(()=>import(`./terrain-traces-C8NrnlB3.js`),[],import.meta.url),"rz-16r8k8p:6d-18wcuf3::1":e=>e?W(new URL(`bow-spray-k-wtwdLa.js`,import.meta.url).href):N(()=>import(`./bow-spray-k-wtwdLa.js`),[],import.meta.url),"1z4-zrk44s:at-1vwyooq::0":e=>e?W(new URL(`surface-vents-BSGsvv40.js`,import.meta.url).href):N(()=>import(`./surface-vents-BSGsvv40.js`),[],import.meta.url),"l5-es62wb:g7-1drk2xk::0":e=>e?W(new URL(`volcanic-ash-1JOkvw83.js`,import.meta.url).href):N(()=>import(`./volcanic-ash-1JOkvw83.js`),[],import.meta.url),"2q-nddhbz:2vg-ks2yak::0":e=>e?W(new URL(`event-scenery-B-09FFBP.js`,import.meta.url).href):N(()=>import(`./event-scenery-B-09FFBP.js`),[],import.meta.url),"2q-nddhbz:66x-bm5efu::0":e=>e?W(new URL(`event-observer-CJeKPjaX.js`,import.meta.url).href):N(()=>import(`./event-observer-CJeKPjaX.js`),[],import.meta.url),"2q-nddhbz:8ka-s3mda1::0":e=>e?W(new URL(`event-orion-B93PHlOS.js`,import.meta.url).href):N(()=>import(`./event-orion-B93PHlOS.js`),[],import.meta.url),"2q-nddhbz:8ka-535pa6::0":e=>e?W(new URL(`event-eagle-BF8a8RI0.js`,import.meta.url).href):N(()=>import(`./event-eagle-BF8a8RI0.js`),[],import.meta.url),"2q-nddhbz:8ka-l7adif::0":e=>e?W(new URL(`event-crab-pieqI4BS.js`,import.meta.url).href):N(()=>import(`./event-crab-pieqI4BS.js`),[],import.meta.url),"2q-nddhbz:4jw-vgutcj::0":e=>e?W(new URL(`event-collision-BZLvmjJR.js`,import.meta.url).href):N(()=>import(`./event-collision-BZLvmjJR.js`),[],import.meta.url),"2q-nddhbz:3jt-sqrjhs::0":e=>e?W(new URL(`event-meteors-DLOaaRJd.js`,import.meta.url).href):N(()=>import(`./event-meteors-DLOaaRJd.js`),[],import.meta.url),"2q-nddhbz:4n6-ohxmpi::0":e=>e?W(new URL(`event-disruption-D14BasgF.js`,import.meta.url).href):N(()=>import(`./event-disruption-D14BasgF.js`),[],import.meta.url),"2q-nddhbz:5sl-g0f954::0":e=>e?W(new URL(`event-supernova-OEwKhe3p.js`,import.meta.url).href):N(()=>import(`./event-supernova-OEwKhe3p.js`),[],import.meta.url),"2q-nddhbz:5sj-1iny7b3::0":e=>e?W(new URL(`event-kilonova-BnCBNr15.js`,import.meta.url).href):N(()=>import(`./event-kilonova-BnCBNr15.js`),[],import.meta.url),"2q-nddhbz:7h0-1ttloi::0":e=>e?W(new URL(`event-plasma-DWOo5w6X.js`,import.meta.url).href):N(()=>import(`./event-plasma-DWOo5w6X.js`),[],import.meta.url),"4x-k1i4u5:1bz-1x9ffsc::0":e=>e?W(new URL(`event-planet-CF_newbG.js`,import.meta.url).href):N(()=>import(`./event-planet-CF_newbG.js`),[],import.meta.url),"9j-1vbnhpk:3f-152bf85::1":e=>e?W(new URL(`event-belt-map-EM8pcUSm.js`,import.meta.url).href):N(()=>import(`./event-belt-map-EM8pcUSm.js`),[],import.meta.url),"2b-jxi0zw:236-5ngbyn::0":e=>e?W(new URL(`galaxy-arms-CHHxvpp8.js`,import.meta.url).href):N(()=>import(`./galaxy-arms-CHHxvpp8.js`),[],import.meta.url),"2b-jxi0zw:1ey-1kgoies::0":e=>e?W(new URL(`galaxy-disk-DznVEc8N.js`,import.meta.url).href):N(()=>import(`./galaxy-disk-DznVEc8N.js`),[],import.meta.url),"by-cgrk21:8j-18gvcpl::1":e=>e?W(new URL(`galaxy-stars-BRZAlDQb.js`,import.meta.url).href):N(()=>import(`./galaxy-stars-BRZAlDQb.js`),[],import.meta.url),"24-1ol63wk:1k-1nag1m5::0":e=>e?W(new URL(`stone-shadow-Bu3Prnes.js`,import.meta.url).href):N(()=>import(`./stone-shadow-Bu3Prnes.js`),[],import.meta.url)},ss=new Map;function cs(e){let t=ss.get(e);if(t!==void 0)return t;let n=0x811c9dc5;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619);return t=e.length.toString(36)+`-`+(n>>>0).toString(36),ss.set(e,t),t}var G=class extends Error{},ls=[250,1e3],us={now:()=>performance.now(),delay:e=>new Promise(t=>setTimeout(t,e))},ds=class{label;load;time;value;waiting=!1;failures=0;retryAt=0;reason;constructor(e,t,n=us){this.label=e,this.load=t,this.time=n}read(e){if(this.value)return this.value;if(this.waiting)return null;if(this.failures>ls.length)throw new G(`Cannot load shader `+this.label,{cause:this.reason});this.waiting=!0;let t=this.retryAt-this.time.now();return e((t>0?this.time.delay(t):Promise.resolve().then(()=>this.load(this.failures>0)).then(e=>{this.value=e},e=>{this.reason=e,this.retryAt=this.time.now()+(ls[this.failures]??0),this.failures++})).finally(()=>{this.waiting=!1})),null}},ec=`diagnostic(off, derivative_uniformity);

struct DirectionalLight {
 direction: vec4f,
 color: vec4f,
}
struct HemisphereLight {
 direction: vec4f,
 sky: vec4f,
 ground: vec4f,
}
struct LocalLight {
 position: vec4f,
 color: vec4f,
 direction: vec4f,
 cone: vec4f,
}
struct Scene {
 viewProjection: mat4x4f,
 lightViewProjection: mat4x4f,
 cameraRight: vec4f,
 cameraUp: vec4f,
 camera: vec4f,
 shadow: vec4f,
 probeSun: vec4f,
 probeSky: vec4f,
 probePlanet: vec4f,
 probeGround: vec4f,
 probeBinary: vec4f,
 probeState: vec4f,
 ambient: vec4f,
 directional: array<DirectionalLight,4>,
 hemisphere: array<HemisphereLight,2>,
 local: array<LocalLight,6>,
 counts: vec4f,
 fog: vec4f,
 cloud: vec4f,
 vaultAxis: vec4f,
 vaultUp: vec4f,
 vaultOrigin: vec4f,
}
struct UVTransform {
 u: vec4f,
 v: vec4f,
}
struct Draw {
 model: mat4x4f,
 normal: mat4x4f,
 color: vec4f,
 emissive: vec4f,
 properties: vec4f,
 surface: vec4f,
 modes: vec4f,
 sprite: vec4f,
 coordinates: array<UVTransform,8>,
 effects: vec4f,
}
@group(0) @binding(0) var<uniform> scene: Scene;
@group(0) @binding(1) var shadowDepth: texture_depth_2d;
@group(0) @binding(2) var shadowSampler: sampler_comparison;
@group(1) @binding(0) var<uniform> draw: Draw;
@group(2) @binding(0) var albedoMap: texture_2d<f32>;
@group(2) @binding(1) var albedoSampler: sampler;
@group(2) @binding(2) var normalMap: texture_2d<f32>;
@group(2) @binding(3) var normalSampler: sampler;
@group(2) @binding(4) var roughnessMap: texture_2d<f32>;
@group(2) @binding(5) var roughnessSampler: sampler;
@group(2) @binding(6) var metalnessMap: texture_2d<f32>;
@group(2) @binding(7) var metalnessSampler: sampler;
@group(2) @binding(8) var aoMap: texture_2d<f32>;
@group(2) @binding(9) var aoSampler: sampler;
@group(2) @binding(10) var emissiveMap: texture_2d<f32>;
@group(2) @binding(11) var emissiveSampler: sampler;
@group(2) @binding(12) var alphaMap: texture_2d<f32>;
@group(2) @binding(13) var alphaSampler: sampler;
@group(2) @binding(14) var bumpMap: texture_2d<f32>;
@group(2) @binding(15) var bumpSampler: sampler;
@group(2) @binding(16) var tankNoise: texture_2d<f32>;
@group(2) @binding(17) var tankSampler: sampler;

struct Vertex {
 @location(0) point: vec3f,
 @location(1) normal: vec3f,
 @location(2) uv: vec2f,
 @location(3) color: vec4f,
 @location(9) uv1: vec2f,
}
struct Instance {
 @location(4) column0: vec4f,
 @location(5) column1: vec4f,
 @location(6) column2: vec4f,
 @location(7) column3: vec4f,
 @location(8) color: vec3f,
}
struct Varyings {
 @builtin(position) clip: vec4f,
 @location(0) world: vec3f,
 @location(1) normal: vec3f,
 @location(2) local: vec3f,
 @location(3) uv: vec4f,
 @location(4) color: vec4f,
 @location(5) longitudinal: vec3f,
}
struct ShadowVaryings {
 @builtin(position) clip: vec4f,
 @location(0) uv: vec4f,
 @location(1) colorAlpha: f32,
}

fn unit(v: vec3f) -> vec3f {
 return v * inverseSqrt(max(1e-12,dot(v,v)));
}
fn cameraBack() -> vec3f {
 return cross(scene.cameraRight.xyz,scene.cameraUp.xyz);
}
fn mode(bit: u32) -> bool {
 return (u32(draw.modes.x)&bit)!=0u;
}
fn mapped(index: u32) -> bool {
 return (u32(draw.modes.y)&(1u<<index))!=0u;
}
fn mapUV(index: u32,uv: vec4f) -> vec2f {
 let transform=draw.coordinates[index];
 let coords=vec3f(select(uv.xy,uv.zw,transform.u.w==1.),1.);
 return vec2f(dot(coords,transform.u.xyz),dot(coords,transform.v.xyz));
}
fn vertex(point: vec3f,normal: vec3f,input: Vertex,color: vec3f,axis: vec3f) -> Varyings {
 let world=draw.model*vec4f(point,1.);
 let tint=select(vec4f(1.),input.color,mode(2u));
 return Varyings(scene.viewProjection*world,world.xyz,unit((draw.normal*vec4f(normal,0.)).xyz),
  input.point,vec4f(input.uv,input.uv1),tint*vec4f(color,1.),unit((draw.normal*vec4f(axis,0.)).xyz));
}
@vertex fn meshVertex(input: Vertex) -> Varyings {
 return vertex(input.point,input.normal,input,vec3f(1.),vec3f(0.,0.,1.));
}
@vertex fn instanceVertex(input: Vertex,inst: Instance) -> Varyings {
 let transform=mat4x4f(inst.column0,inst.column1,inst.column2,inst.column3);
 let a=inst.column0.xyz;
 let b=inst.column1.xyz;
 let c=inst.column2.xyz;
 let cofactor=mat3x3f(cross(b,c),cross(c,a),cross(a,b));
 let normal=cofactor*input.normal*select(-1.,1.,dot(a,cofactor[0])>=0.);
 return vertex((transform*vec4f(input.point,1.)).xyz,normal,input,inst.color,cofactor[2]);
}
@vertex fn spriteVertex(input: Vertex) -> Varyings {
 let center=draw.model[3];
 var size=vec2f(length(draw.model[0].xyz),length(draw.model[1].xyz));
 if(draw.sprite.w==0. && scene.cameraUp.w>0.) {
  size*=max(0.,(scene.viewProjection*center).w);
 }
 let point=(input.point.xy-draw.sprite.xy+vec2f(.5))*size;
 let cosT=cos(draw.sprite.z);
 let sinT=sin(draw.sprite.z);
 let xy=mat2x2f(vec2f(cosT,sinT),vec2f(-sinT,cosT))*point;
 let world=center.xyz+scene.cameraRight.xyz*xy.x+scene.cameraUp.xyz*xy.y;
 let normal=cross(scene.cameraRight.xyz,scene.cameraUp.xyz);
 return Varyings(scene.viewProjection*vec4f(world,1.),world,normal,input.point,
  vec4f(input.uv,input.uv1),vec4f(1.),normal);
}
@vertex fn shadowVertex(input: Vertex) -> ShadowVaryings {
 let clip=scene.lightViewProjection*draw.model*vec4f(input.point,1.);
 return ShadowVaryings(clip,vec4f(input.uv,input.uv1),select(1.,input.color.a,mode(2u)));
}
@vertex fn shadowInstanceVertex(input: Vertex,inst: Instance) -> ShadowVaryings {
 let transform=mat4x4f(inst.column0,inst.column1,inst.column2,inst.column3);
 let clip=scene.lightViewProjection*draw.model*transform*vec4f(input.point,1.);
 return ShadowVaryings(clip,vec4f(input.uv,input.uv1),select(1.,input.color.a,mode(2u)));
}
@fragment fn shadowFragment(input: ShadowVaryings) {
 if(draw.properties.z<=0.) { return; }
 var alpha=draw.color.a*input.colorAlpha;
 if(mapped(0u)) { alpha*=textureSample(albedoMap,albedoSampler,mapUV(0u,input.uv)).a; }
 if(mapped(6u)) { alpha*=textureSample(alphaMap,alphaSampler,mapUV(6u,input.uv)).g; }
 if(alpha<draw.properties.z) { discard; }
}

fn baseColor(input: Varyings) -> vec4f {
 var base=draw.color*input.color;
 if(mapped(0u)) { base*=textureSample(albedoMap,albedoSampler,mapUV(0u,input.uv)); }
 if(mapped(6u)) { base.a*=textureSample(alphaMap,alphaSampler,mapUV(6u,input.uv)).g; }
 if(base.a<draw.properties.z) { discard; }
 if(mode(32u)) { base.a=1.; }
 return base;
}
fn outputColor(rgb: vec3f,alpha: f32,world: vec3f,display: bool) -> vec4f {
 var positive=max(vec3f(0.),rgb);
 if(scene.fog.w>0. && mode(256u)) {
  let depth=max(0.,dot(scene.camera.xyz-world,cameraBack()));
  let optical=scene.fog.w*depth;
  positive=mix(positive,scene.fog.xyz,1.-exp(-optical*optical));
 }
 // A scene inside an aperture is composited into the display-space sky.
 // The normal linear hull continues through the full film pass.
 if(mode(1024u)){
  let s=positive*1.65;
  positive=saturate(s*(s+.02458)/(s*(.98373*s+.43295)+.23808));
 }
 if(display || mode(1024u)) {
  positive=select(1.055*pow(positive,vec3f(1./2.4))-.055,12.92*positive,positive<=vec3f(.0031308));
 }
 return vec4f(select(positive,positive*alpha,mode(8u)),alpha);
}
@fragment fn basicFragment(input: Varyings) -> @location(0) vec4f {
 let base=baseColor(input);
 return outputColor(base.rgb,base.a,input.world,false);
}
// Panels with an unorm canvas bypass the flight film pass. Transfer the
// stock material's linear color before blending it with display-space art.
@fragment fn basicDisplayFragment(input: Varyings) -> @location(0) vec4f {
 let base=baseColor(input);
 return outputColor(base.rgb,base.a,input.world,true);
}

fn surfaceNormal(input: Varyings,front: bool) -> vec3f {
 let dx=dpdx(input.world);
 let dy=-dpdy(input.world);
 let face=select(-1.,1.,front);
 // WebGPU fragment Y increases toward the bottom of the framebuffer.
 let geometric=unit(cross(dx,dy));
 var n=unit(input.normal)*face;
 if(mode(16u)||dot(n,n)<.5) { n=geometric; }
 if(mapped(1u)) {
  let uv=mapUV(1u,input.uv);
  var mapN=textureSample(normalMap,normalSampler,uv).xyz*2.-1.;
  if(mode(128u)) {
   n=unit((draw.normal*vec4f(mapN,0.)).xyz)*face;
  }else{
   let du=dpdx(uv);
   let dv=-dpdy(uv);
   let r1=cross(dy,n);
   let r2=cross(n,dx);
   let tangent=r1*du.x+r2*dv.x;
   let bitangent=r1*du.y+r2*dv.y;
   let scale=inverseSqrt(max(1e-10,max(dot(tangent,tangent),dot(bitangent,bitangent))));
   mapN=vec3f(mapN.xy*draw.surface.xy,mapN.z);
   n=unit((tangent*mapN.x+bitangent*mapN.y)*scale+n*mapN.z);
  }
 }else if(mapped(7u)&&draw.effects.z!=0.) {
  let uv=mapUV(7u,input.uv);
  let h=textureSample(bumpMap,bumpSampler,uv).r;
  let hx=textureSample(bumpMap,bumpSampler,uv+dpdx(uv)).r-h;
  let hy=textureSample(bumpMap,bumpSampler,uv-dpdy(uv)).r-h;
  let r1=cross(dy,n);
  let r2=cross(n,dx);
  let determinant=dot(dx,r1)*face;
  let gradient=sign(determinant)*(r1*hx+r2*hy)*draw.effects.z;
  if(abs(determinant)>1e-10) { n=unit(n-gradient/abs(determinant)); }
 }
 return n;
}

fn periodic(x: f32,period: f32) -> f32 { return x-period*floor(x/period); }
fn carrierEmission(station: vec3f,color: vec3f) -> vec3f {
 let bay=vec3f(abs(station.x)-213.,station.yz);
 if(any(bay<vec3f(-34.6,-17.1,-433.))||any(bay>=vec3f(53.,10.1,472.))) { return vec3f(0.); }
 let passage=max(abs(periodic(bay.z+379.,26.)-13.)-8.,0.);
 let lamp=max(abs(periodic(bay.z+411.25,20.5)-10.25)-6.9,0.);
 let amber=vec3f(bay.x+34.,bay.y-3.,passage*2.);
 let white=vec3f(abs(bay.x)-15.,bay.y-8.86,lamp*3.);
 let blue=vec3f(abs(bay.x)-22.,bay.y+16.45,lamp*3.);
 var ports=min(min(abs(bay.z+277.)-42.,abs(bay.z-282.)-44.),min(abs(bay.z+126.)-49.,abs(bay.z-127.)-49.));
 if(station.x>0.) { ports=min(ports,abs(bay.z)-20.); }
 let mouth=vec3f(bay.x-48.,min(abs(bay.y-5.6),abs(bay.y+14.5)),max(ports,0.));
 let spill=vec3f(.06,.12,.19)+vec3f(3.2,1.36,.41)/(1.+dot(amber,amber)*.041)
  +vec3f(.91,1.65,2.4)/(1.+dot(white,white)*.0076)+vec3f(.12,.49,1.61)/(1.+dot(blue,blue)*.057)
  +vec3f(.69,1.44,2.56)/(1.+dot(mouth,mouth)*.043);
 return (color+.074)*spill*(1.-smoothstep(49.,53.,abs(bay.x)));
}
fn cabinFinish(at: vec3f,light: vec3f) -> vec3f {
 let corridor=step(5.35,at.z)*(1.-step(17.,at.z));
 var width=1.55;
 if(at.z<5.35) { width=6.14; }
 else if(at.z<17.) { width=1.48; }
 else if(at.z<44.) { width=12.47; }
 let wall=abs(abs(at.x)-width);
 let edge=select(wall,abs(at.y),abs(at.y)>.03);
 let rail=abs(abs(at.x)-width*.85);
 let slot=abs(fract((at.z-5.50)/1.424+.5)-.5);
 let bounce=exp(-rail*4.)*(.60+.40*cos(at.z*2.7));
 return light*(.37+.63*smoothstep(.01,.63,edge))+vec3f(.014,.028,.052)*bounce
  +vec3f(.024,.045,.07)*corridor*exp(-slot*6.)*smoothstep(.08,.38,wall);
}
struct Surface {
 base: vec3f,
 normal: vec3f,
 emissive: vec3f,
 roughness: f32,
 metalness: f32,
 ao: f32,
 reflection: vec3f,
 tangent: vec3f,
 anisotropy: f32,
}

// Filter the fine tooling and material grain below the pixel footprint.
fn finishWave(phase: f32) -> f32 {
 let footprint=fwidth(phase);
 return cos(phase)*(1.-smoothstep(.76,3.8,footprint));
}
fn finishTangent(input: Varyings,n: vec3f) -> vec3f {
 let px=dpdx(input.world);
 let py=dpdy(input.world);
 let tx=dpdx(input.uv.xy);
 let ty=dpdy(input.uv.xy);
 let det=tx.x*ty.y-tx.y*ty.x;
 let alongU=px*ty.y-py*tx.y;
 let axial=input.longitudinal-n*dot(n,input.longitudinal);
 let fallback=select(cross(n,scene.cameraRight.xyz),axial,dot(axial,axial)>.003);
 let tangent=select(fallback,alongU,abs(det)>1e-10);
 return unit(tangent-dot(tangent,n)*n);
}
fn explorerFinish(input: Varyings,source: Surface,detail: u32) -> Surface {
 var s=source;
 let p=input.local;
 let v=select(cameraBack(),unit(scene.camera.xyz-input.world),scene.cameraUp.w>0.);
 let facing=clamp(dot(v,s.normal),0.,1.);
 let edge=(1.-facing)*(1.-facing);
 let waviness=finishWave(dot(p,vec3f(.22,.39,.18))+.57*sin(.61*p.y));
 let flakes=.44*finishWave(dot(p,vec3f(37.1,14.4,28.2)))+
  .34*finishWave(dot(p,vec3f(16.6,42.5,-25.5)))+.22*finishWave(dot(p,vec3f(-34.5,26.6,18.43)));
 if(detail==8u||detail==12u) {
  // Embedded ceramic flakes tint the specular lobe at shallow angles.
  let phase=5.8*facing+.36*waviness;
  let enamel=.5+.5*cos(vec3f(phase)+vec3f(2.2,3.1,4.35));
  let strength=select(.34,.18,detail==12u);
  let conduction=select(vec3f(.79,.90,1.14),vec3f(.85,.96,1.09),detail==12u);
  s.reflection=mix(vec3f(1.),conduction+.28*enamel,strength*(.32+.68*edge));
  let metallicShade=smoothstep(.04,.40,s.base.r+s.base.g+s.base.b);
  s.base*=1.+(.014*waviness+.042*flakes)*metallicShade;
  s.roughness=clamp(s.roughness+.025*waviness+.031*flakes,.15,.68);
  s.tangent=finishTangent(input,s.normal);
  s.anisotropy=select(.18,.12,detail==12u);
 }else if(detail==9u||detail==10u) {
  let tangent=finishTangent(input,s.normal);
  let brush=.59*finishWave(dot(p,vec3f(8.76,35.9,.61)))+
   .41*finishWave(dot(p,vec3f(3.43,-21.6,4.17)));
  let oxide=waviness*waviness*(.73+.27*flakes);
  let warm=detail==10u;
  let patina=select(vec3f(.88,.95,1.04),vec3f(.91,.70,.53),warm);
  s.base*=mix(vec3f(1.),patina,oxide*.24)*(1.+.037*brush+.026*flakes);
  s.reflection=mix(vec3f(1.),select(vec3f(.93,1.02,1.12),vec3f(1.11,.96,.81),warm),.33+.36*edge);
  s.tangent=tangent;
  s.anisotropy=select(.63,.48,warm);
  let across=unit(cross(s.normal,tangent));
  s.normal=unit(s.normal+tangent*(flakes*.013)+across*(brush*.029));
  s.roughness=clamp(s.roughness+.07*brush+.045*oxide,.20,.64);
 }else if(detail==11u) {
  // A blue-violet coating leaves the interior dark and catches a cool rim.
  s.base*=mix(vec3f(1.03,1.08,1.13),vec3f(.78,.97,1.28),edge);
  s.reflection=mix(vec3f(.76,.88,1.10),vec3f(.66,.88,1.46),edge);
  s.roughness=clamp(s.roughness+.017*waviness,.17,.28);
  s.emissive+=vec3f(.006,.013,.024)*(.17+.75*facing);
 }else if(detail==13u) {
  let rib=finishWave(dot(p,vec3f(19.2,3.8,6.43)))*finishWave(dot(p,vec3f(2.42,20.4,14.7)));
  s.base*=1.+.073*rib+.034*waviness;
  s.reflection=vec3f(.84,.91,1.05);
  s.roughness=clamp(s.roughness+.08*rib,.39,.67);
 }
 return s;
}

fn details(input: Varyings,source: Surface) -> Surface {
 var s=source;
 let plate=input.uv.xy;
 let detail=u32(draw.modes.z);
 if(detail==1u) {
  let band=(plate.y-25.87)/1.825;
  let sheet=fract(sin(floor(band)*84.172+7.13)*763.392);
  let join=(fract(band+.5)-.5)*1.825;
  let dy=max(.002,fwidth(plate.y));
  let dx=max(.002,fwidth(plate.x));
  let weld=1.-smoothstep(.012,.036+dy*.45,abs(join));
  let stitch=1.-smoothstep(.004,.016+dx*.5,abs(plate.x-10.4*(sheet-.5)));
  let patina=exp(-19.*abs(join));
  let brush=sin(plate.y*151.+sin(plate.x*2.7))*.023*(1.-smoothstep(.01,.08,dy));
  let ripple=sin(plate.x*3.1+sheet*11.+plate.y*.34)*sin(band*3.14159265);
  s.base*=.875+.185*sheet+brush+.031*ripple;
  s.base*=1.-.41*weld*min(1.,.092/dy)-.32*stitch*min(1.,.053/dx);
  s.base*=mix(vec3f(1.),vec3f(.95,.83,.73),patina);
  let around=cross(input.longitudinal,s.normal);
  let axial=cross(s.normal,around);
  let curl=sin(join*45.)*patina*.099*min(1.,.07/dy);
  let scallop=.022*sin(band*6.2831853)+.016*ripple+.029*(sheet-.5);
  s.normal=unit(s.normal+around*(.009*ripple+.008*sin(plate.x*8.))+axial*(curl+scallop));
  s.roughness=clamp(s.roughness+.115*(sheet-.5)+.095*patina+.062*stitch,.19,.53);
  if(draw.effects.x>0.) {
   let rime=textureSample(tankNoise,tankSampler,plate*vec2f(.0707355,.033));
   let grain=textureSample(tankNoise,tankSampler,plate*vec2f(.565884,.25));
   let speck=dot(grain,vec4f(.17,.28,.22,.33))-.48;
   let mottling=dot(rime,vec4f(.43,.29,.19,.09))-.5;
   let station=plate.y+mottling*.35+.112*speck;
   let upper=draw.effects.x==1.;
   let shipBand=smoothstep(2.84,3.35,station)*(1.-smoothstep(20.3,20.77,station))*step(plate.x,10.);
   let boosterBand=smoothstep(-28.94,-28.61,station)*(1.-smoothstep(30.48,30.77,station))*step(plate.x,29.);
   let oxide=select(boosterBand,shipBand,upper);
   let thickness=draw.effects.y-select(.192,.365,upper)+mottling*.84+.42*speck-.22*patina-.12*stitch;
   let edge=select(.085*(1.-smoothstep(-5.4,-5.27,station)),.08*smoothstep(3.,4.,abs(plate.x)),upper);
   let frost=oxide*smoothstep(.05,.98,thickness-edge)*smoothstep(0.,.26,draw.effects.y);
   let fine=.97-.21*patina-.135*stitch+.196*mottling+.237*speck+.095*(sheet-.5);
   s.base=mix(s.base,vec3f(.701,.756,.791)*fine,frost);
   s.metalness=mix(s.metalness,.015,frost);
   s.roughness=mix(s.roughness,.79+.11*speck,frost);
   if(!upper) {
    let braced=smoothstep(-7.3,-4.8,plate.y)*(1.-smoothstep(31.3,32.1,plate.y));
    let rib=abs(fract(plate.x*4.52707+.5)-.5);
    let seam=(1.-smoothstep(.035,.078+dx,rib))*min(1.,.04/dx);
    s.base*=1.-braced*(1.-frost)*(.091*seam+.04*cos(28.44*plate.x)*min(1.,.09/dx));
    s.base*=mix(vec3f(1.),vec3f(.47,.37,.31),smoothstep(30.8,34.4,plate.y));
   }
  }
 }else if(detail==2u) {
  let q=plate/.303;
  let sz=vec2f(1.,1.7320508);
  let a=(fract(q/sz)-.5)*sz;
  let b=(fract(q/sz+.5)-.5)*sz;
  let c=select(b,a,dot(a,a)<dot(b,b));
  let id=floor((q-c)*vec2f(2.,1.1547005)+.5);
  let ceramic=fract(sin(dot(fract(id/173.)*173.,vec2f(41.193,12.731)))*791.982);
  let w=max(.001,max(fwidth(q.x),fwidth(q.y)));
  let visible=1.-smoothstep(.46,1.35,w);
  let wall=max(abs(c.x),dot(abs(c),vec2f(.5,.8660254)));
  let gap=smoothstep(.467-w*.4,.493+w*.4,wall)*min(1.,.154/w);
  let chamfer=exp(-abs(wall-.437)*65.)*min(1.,.14/w);
  s.base*=1.+visible*(.34*(ceramic-.5)-.88*gap+chamfer*(.32+.44*c.y));
  let nose=exp(-.235*(plate.y+26.));
  var hot=.078+.82*nose+.29*smoothstep(4.7,7.4,abs(plate.x));
  hot+=.083*exp(-.41*abs(plate.x))+.117*smoothstep(22.,26.,plate.y);
  if(plate.x>10.) {
   let leading=max(0.,plate.y-1.6*(plate.x-16.));
   hot=.096+.68*exp(-1.3*leading)+.22*smoothstep(18.5,20.,plate.y);
  }
  s.emissive*=hot*(1.+visible*(1.12*gap+.45*(ceramic-.5)));
 }else if(detail==3u) {
  let d=plate.y;
  let ribs=sin(plate.x*603.18579)*min(1.,.008/max(.0001,fwidth(plate.x)));
  let seam=pow(max(0.,cos(d*37.6991)),17.);
  s.base*=mix(vec3f(.073,.056,.043),vec3f(.88,.96,1.12),smoothstep(.04,1.,d));
  s.base*=1.+ribs*.19-.25*seam;
  s.emissive*=(1.-d)*(1.-d)+.07;
 }else if(detail==4u) {
  s.emissive+=carrierEmission(input.local,s.base);
 }else if(detail==6u) {
  // The staggered rows match the ceramic sheet map. The larger sheets
  // have variable surface polish and a second set of recessed fasteners.
  let grid=plate*4.;
  let fw=max(vec2f(.0004),fwidth(grid));
  let p=vec2f(grid.x+.5*fract(floor(grid.y)*.5)*2.,grid.y);
  let tile=floor(p);
  let local=fract(p)-.5;
  let hash=fract(vec3f(tile.x,tile.y,tile.x)*vec3f(.1031,.1030,.0973));
  let seed=hash+dot(hash,hash.yzx+33.33);
  let selectPanel=fract((seed.x+seed.y)*seed.z);
  let wear=selectPanel-.5;
  let ridge=.5-abs(local);
  let broad=min(1.,.51/max(fw.x,fw.y));
  let edge=(1.-smoothstep(vec2f(.008),.041+.42*fw,ridge))*min(vec2f(1.),.18/fw);
  let join=max(edge.x,edge.y);
  let panel=abs(local+vec2f(.04,.016))-vec2f(.279,.196);
  let seam=abs(max(panel.x,panel.y));
  let density=max(fw.x,fw.y);
  let service=select(0.,(1.-smoothstep(.004,.024+.36*density,seam))*min(1.,.12/density),selectPanel>.71);
  let groove=clamp(.65*join+.67*service,0.,.9);
  let channels=cos(31.4159*grid.x)*min(1.,.043/fw.x);
  let face=cos(6.28318*local.x)*cos(6.28318*local.y);
  s.base*=1.+broad*(.261*wear-.043*channels-.053*face-groove);
  s.roughness=clamp(s.roughness+.18*wear+.17*groove-.051*face*broad,.19,.68);
  s.ao=1.-groove*.67;
  // Taper minute relief at grazing angles to prevent camera-pan sparkle.
  let side=unit(cross(s.normal,input.longitudinal));
  let axial=cross(side,s.normal);
  let bevel=sign(local)*edge;
  let arc=sin(local*6.28318);
  let relief=(broad*.019)*arc+.083*bevel;
  s.normal=unit(s.normal+side*relief.x+axial*relief.y);
 }else if(detail==7u) {
  // Angle-dependent, thin-film colours on the laminated vessel. Local
  // coordinates keep the growth bands attached as the sail spars unfold.
  let alt=abs(input.local.x)*.066+input.local.z*.037;
  let view=unit(scene.camera.xyz-input.world);
  let incidence=abs(dot(view,s.normal));
  let crest=sin(alt*2.7+.61*sin(.171*input.local.z));
  let phase=incidence*8.6+.81*crest+3.24;
  let film=.5+.5*cos(vec3f(phase)+vec3f(0.,3.91,1.63));
  let band=abs(fract(alt*1.7+.5)-.5);
  let fw=max(.0004,fwidth(alt*1.7));
  let seam=(1.-smoothstep(.007,.032+fw*.43,band))*min(1.,.18/fw);
  let wing=smoothstep(18.,50.,abs(input.local.x));
  s.base*=mix(vec3f(1.),.66+.77*film,.28+.52*wing)*(1.-.53*seam);
  s.roughness=clamp(s.roughness+.033*crest+.19*seam,.22,.71);
  let fresnel=pow(1.-clamp(incidence,0.,1.),2.);
  s.emissive+=mix(vec3f(.011,.005,.014),vec3f(.1,.045,.163),wing)
   *(.43+film+1.4*seam)*(.18+.82*fresnel);
 }else if(detail>=8u&&detail<=13u) {
  s=explorerFinish(input,s,detail);
 }
 return s;
}

const pi=3.14159265359;
fn fresnel(f0: vec3f,cosine: f32) -> vec3f {
 return f0+(1.-f0)*pow(1.-clamp(cosine,0.,1.),5.);
}
fn specular(ndl: f32,ndv: f32,ndh: f32,vdh: f32,roughness: f32,f0: vec3f) -> vec3f {
 let alpha=roughness*roughness;
 let a2=alpha*alpha;
 let d=ndh*ndh*(a2-1.)+1.;
 let distribution=a2/max(1e-7,pi*d*d);
 let gv=ndl*sqrt(ndv*ndv*(1.-a2)+a2);
 let gl=ndv*sqrt(ndl*ndl*(1.-a2)+a2);
 return distribution*(.5/max(1e-6,gv+gl))*fresnel(f0,vdh);
}
fn brushedSpecular(s: Surface,v: vec3f,l: vec3f,h: vec3f,ndl: f32,ndv: f32,ndh: f32,vdh: f32,f0: vec3f) -> vec3f {
 let tangent=unit(s.tangent-s.normal*dot(s.normal,s.tangent));
 let across=cross(s.normal,tangent);
 let alpha=s.roughness*s.roughness;
 let aspect=sqrt(1.-.85*s.anisotropy);
 let widths=vec2f(alpha*aspect,alpha/aspect);
 let coords=vec3f(dot(tangent,h)/widths.x,dot(across,h)/widths.y,ndh);
 let d=dot(coords,coords);
 let distribution=1./max(1e-7,pi*widths.x*widths.y*d*d);
 let gv=ndl*length(vec3f(dot(tangent,v)*widths.x,dot(across,v)*widths.y,ndv));
 let gl=ndv*length(vec3f(dot(tangent,l)*widths.x,dot(across,l)*widths.y,ndl));
 return distribution*(.5/max(1e-6,gv+gl))*fresnel(f0,vdh);
}
fn brdf(s: Surface,v: vec3f,l: vec3f,irradiance: vec3f) -> vec3f {
 let ndl=max(0.,dot(s.normal,l));
 let ndv=max(1e-4,dot(s.normal,v));
 let h=unit(l+v);
 let ndh=max(0.,dot(s.normal,h));
 let vdh=max(0.,dot(v,h));
 let f0=mix(vec3f(.04),s.base,s.metalness)*s.reflection;
 let diffuse=s.base*((1.-s.metalness)/pi);
 var gloss: vec3f;
 if(s.anisotropy>.01&&dot(s.tangent,s.tangent)>.1) {
  gloss=brushedSpecular(s,v,l,h,ndl,ndv,ndh,vdh,f0);
 }else {
  gloss=specular(ndl,ndv,ndh,vdh,s.roughness,f0);
 }
 let direct=diffuse+gloss;
 if(draw.surface.w<=0.) { return ndl*irradiance*direct; }
 let coat=specular(ndl,ndv,ndh,vdh,max(.0525,draw.modes.w),vec3f(.04))*draw.surface.w;
 return ndl*irradiance*(direct*(1.-draw.surface.w*fresnel(vec3f(.04),ndv))+coat);
}
fn shadowAt(world: vec3f,n: vec3f) -> f32 {
 if(scene.shadow.w==0. || !mode(4u)) { return 1.; }
 let clip=scene.lightViewProjection*vec4f(world+n*scene.shadow.y,1.);
 let projected=clip.xyz/max(1e-6,clip.w);
 let uv=projected.xy*vec2f(.5,-.5)+.5;
 if(clip.w<=0.||projected.z<=0.||projected.z>=1.||any(uv<vec2f(0.))||any(uv>vec2f(1.))) { return 1.; }
 let depth=projected.z+scene.shadow.x;
 let texel=max(.5,scene.shadow.z)/vec2f(textureDimensions(shadowDepth));
 var light=0.;
 for(var y=-1;y<=1;y+=1) {
  for(var x=-1;x<=1;x+=1) {
   let offset=vec2f(f32(x),f32(y))*texel;
   light+=textureSampleCompareLevel(shadowDepth,shadowSampler,uv+offset,depth);
  }
 }
 return light/9.;
}
fn attenuation(distance: f32,limit: f32,decay: f32) -> f32 {
 let loss=1./max(.01,pow(distance,decay));
 if(limit<=0.) { return loss; }
 let q=distance/limit;
 let factor=max(0.,1.-q*q*q*q);
 return loss*factor*factor;
}

// Analytic convolution of the projected stellar disk and central bulge.
// This is evaluated in world space even for surfaces outside the camera.
// A broader lobe spreads flux rather than brightening a rough panel.
fn deepLight(ray: vec3f,blur: f32) -> vec3f {
 let center=scene.probePlanet.xyz;
 let delta=ray-center;
 let minor=scene.probeGround.xyz;
 let r=max(.00001,scene.probePlanet.w);
 let b=r*scene.probeSky.w;
 let dx2=max(0.,dot(delta,delta)-dot(delta,minor)*dot(delta,minor));
 let y=dot(delta,minor);
 let spread=.004+blur*.72;
 let lobe=spread*spread;
 let axes=vec2f(r*r,b*b)*.325+vec2f(lobe);
 let light=exp(-dx2/axes.x-y*y/axes.y)*(.325*r*b)*inverseSqrt(axes.x*axes.y);
 let core=r*r*.024;
 let peak=exp(-dot(delta,delta)/(core+lobe))*core/(core+lobe);
 var incoming=vec3f(.009,.014,.032)+scene.probeSky.xyz*(light*2.7)+vec3f(1.,.729,.437)*(peak*8.6);
 // Local reflection of the illuminated annulus. Project the reflection ray
 // onto its plane, using an angular footprint at grazing incidence.
 if(scene.probeState.y==3.) {
  let axis=scene.probeSun.xyz;
  let p=scene.probeBinary.xyz;
  let cosine=dot(ray,axis);
  let forward=-dot(p,axis)*sign(cosine);
  let distance=forward/max(.0001,abs(cosine));
  if(distance>0. && abs(cosine)>.0001){
   let hit=p+distance*ray;
   let radius=length(hit);
   let sigma=.109+spread*distance/max(.23,abs(cosine));
   let ring=(radius-.834)/sigma;
   let hub=radius/(sigma+.061);
   let transfer=.109/sigma;
   let lightBand=mix(vec3f(1.,.73,.42),vec3f(.22,1.,1.43),scene.probeBinary.w);
   incoming+=transfer*(lightBand*3.1*exp(-ring*ring)+vec3f(.74,1.3,1.41)*3.6*exp(-hub*hub)*transfer);
  }
 }
 return incoming;
}

// Reflect the inside of the liner on the travelling ship. Intersect a
// finite unit cylinder in the shared bore frame. The ribs stay in place
// during rolls and during the change of orbital reference at its centre.
fn vaultLight(ray: vec3f,roughness: f32) -> vec3f {
 let axis=scene.vaultAxis.xyz;
 let up=scene.vaultUp.xyz;
 let origin=scene.vaultOrigin.xyz;
 let r=vec3f(dot(ray,cross(up,axis)),dot(ray,up),dot(ray,axis));
 let a=max(.00001,dot(r.xy,r.xy));
 let b=dot(origin.xy,r.xy);
 let t=(sqrt(max(0.,b*b+a*(1.-dot(origin.xy,origin.xy))))-b)/a;
 let p=origin+t*r;
 let blur=roughness*roughness;
 let z=abs(p.z);
 let wall=1.-smoothstep(2.72-.4*blur,2.85+.5*blur,z);
 let day=vec3f(.041,.062,.105);
 if(wall<.001){return day;}
 let collar=min(abs(z-.91),min(abs(z-1.49),abs(z-2.16)));
 let width=.026+.49*blur;
 let glow=exp(-collar*collar/(width*width))*.097/width;
 let sky=smoothstep(-.8,.78,p.y);
 let metal=mix(vec3f(.094,.057,.032),vec3f(.061,.098,.16),sky);
 // Twelve longitudinal guide lanes. Evaluate cos(12*angle) without
 // branch cuts where the azimuth wraps, then convolve each highlight.
 let doubleAngle=p.x*p.x-p.y*p.y;
 let six=doubleAngle*(4.*doubleAngle*doubleAngle-3.);
 let laneWidth=.032+.89*blur;
 let lane=exp(-2.*six*six/laneWidth)*.135/laneWidth;
 let pulse=.5+.5*cos(p.z*7.2454+scene.vaultUp.w);
 let warm=vec3f(1.,.51,.18)*lane*(.41+.6*pulse*pulse);
 return mix(day,metal+warm+vec3f(1.34,.99,.63)*glow,wall);
}
fn probe(ray: vec3f,roughness: f32) -> vec3f {
 if(scene.vaultAxis.w>=1.){return vaultLight(ray,roughness);}
 if(scene.probeState.y>1.5) { return deepLight(ray,roughness*roughness); }
 if(scene.probeState.y==0.) {
  // The hangar and other standalone stages share a broad overhead panel.
  let top=smoothstep(-.4,.43,ray.y);
  let strip=exp(-abs(ray.y-.36)/(max(.05,roughness*.44)));
  return mix(vec3f(.043,.058,.084),vec3f(.31,.38,.48),top)+strip*vec3f(.34,.37,.45);
 }
 let blur=roughness*roughness;
 let up=scene.probePlanet.xyz;
 let height=dot(ray,up);
 let angle=max(.008,scene.probeSun.w);
 let eclipse=scene.probeState.x;
 let jovian=scene.probeState.zw;
 let sun=scene.probeSun.xyz;
 let radius=scene.probePlanet.w;
 let rim=sqrt(max(0.,1.-radius*radius));
 let horizon=exp(-abs(height+rim)/(max(.076,blur*.55)));
 let day=smoothstep(-.2,.25,dot(up,sun));
 let skyDensity=scene.probeSky.w*(.08+.87*eclipse*(.08+.92*day));
 var radiance=vec3f(.012,.019,.032)+scene.probeSky.xyz*skyDensity*(.54+.77*horizon);
 let coverage=(1.-smoothstep(-.009-blur*.55,.009+blur*.55,height+rim))*smoothstep(.003,.018,radius);
 if(coverage>0.) {
  let depth=-height-sqrt(max(0.,height*height+radius*radius-1.));
  let planetN=unit(up+ray*depth);
  let lighting=max(0.,dot(planetN,sun));
  let limb=smoothstep(.35,1.,1.+dot(ray,planetN));
  var ground=scene.probeGround.xyz*(.036+1.6*lighting*eclipse);
  if(scene.probeGround.w==2.) {
   let cloud=.32+.16*sin(planetN.x*11.+planetN.y*8.)*cos(planetN.z*8.3-planetN.x*3.);
   let earth=mix(scene.probeGround.xyz,vec3f(.51,.63,.77),cloud);
   ground=mix(earth*(.032+1.38*lighting*eclipse),scene.probeSky.xyz*(.08+.94*lighting),limb*.62);
  }else if(scene.probeGround.w==1.) {
   let streak=.87+.13*cos(planetN.y*31.+sin(planetN.x*11.)*1.7);
   ground=mix(ground*streak,scene.probeGround.xyz*(.12+.42*eclipse),scene.probeSky.w);
  }else if(scene.probeGround.w==3.) {
   ground=scene.probeGround.xyz*(3.+2.*max(0.,-dot(ray,planetN)));
  }
  if(jovian.x>0.) {
   let heat=max(0.,jovian.x-1.);
   let tinting=mix(vec3f(1.,.128,.036),vec3f(1.,.616,.287),heat);
   ground=mix(ground,vec3f(.014,.009,.009),min(1.,jovian.x));
   ground=mix(ground,tinting*(3.+max(0.,-dot(ray,planetN))*2.),heat*heat);
  }else if(jovian.y>0.) {
   let fill=max(0.,dot(planetN,scene.probeBinary.xyz))*scene.probeBinary.w;
   ground+=scene.probeGround.xyz*vec3f(1.,.616,.287)*(.52*fill);
  }
  radiance=mix(radiance,ground,coverage);
 }
 // Convolve compact sources with the reflection lobe at the current roughness.
 let width=angle+.045+blur*.79;
 let separation=length(ray-sun);
 let disk=1.-smoothstep(.45*width,1.4*width,separation);
 let intensity=3.5*(angle+.022)/(width+.035);
 let key=scene.directional[0].color.rgb;
 let peak=max(key.r,max(key.g,key.b));
 let sunTint=mix(vec3f(1.,.91,.79),key/max(.001,peak),.7*smoothstep(.015,.2,peak));
 radiance+=sunTint*eclipse*(intensity*disk+.075*exp(-separation*5.));
 if(scene.probeBinary.w>0.&&jovian.x==0.) {
  let spread=.041+blur*.47;
  let separation2=max(0.,length(ray-scene.probeBinary.xyz)-jovian.y)/spread;
  let visible=select(1.,1.-coverage,jovian.y>0.);
  radiance+=vec3f(.87,.64,.44)*exp(-separation2*separation2)*scene.probeBinary.w*(.11+.045/spread)*visible;
 }
 if(scene.vaultAxis.w>0.){
  radiance=mix(radiance,vaultLight(ray,roughness),scene.vaultAxis.w);
 }
 return radiance;
}
fn environmentBRDF(f0: vec3f,roughness: f32,ndv: f32) -> vec3f {
 // Split-sum fit for the integrated GGX distribution and visibility.
 let r=roughness*vec4f(-1.,-.0275,-.572,.022)+vec4f(1.,.0425,1.04,-.04);
 let a004=min(r.x*r.x,exp2(-9.28*ndv))*r.x+r.y;
 let ab=vec2f(-1.04,1.04)*a004+r.zw;
 return max(vec3f(0.),f0*ab.x+ab.y);
}
fn imageBased(s: Surface,v: vec3f) -> vec3f {
 let strength=scene.camera.w*draw.surface.z;
 if(strength<=0.) { return vec3f(0.); }
 let r=unit(mix(reflect(-v,s.normal),s.normal,s.roughness*s.roughness*.7));
 let ndv=clamp(dot(s.normal,v),0.,1.);
 let f0=mix(vec3f(.04),s.base,s.metalness)*s.reflection;
 let indirect=probe(r,s.roughness)*environmentBRDF(f0,s.roughness,ndv);
 let diffuse=probe(s.normal,1.)*(s.base*(1.-s.metalness))*.46;
 let aoSpec=clamp(pow(ndv+s.ao,exp2(-16.*s.roughness-1.))-1.+s.ao,0.,1.);
 return (diffuse*s.ao+indirect*aoSpec)*strength;
}
fn cloudBounce(world: vec3f,normal: vec3f) -> vec3f {
 // The same angular response and foreground extinction used by the GLSL
 // shell finish, expressed here in world space with the planetary zenith.
 let toEye=scene.camera.xyz-world;
 let grazing=1.-clamp(abs(dot(normal,unit(toEye))),0.,1.);
 let hemi=clamp(.53+.47*dot(normal,scene.probePlanet.xyz),0.,1.);
 let fresnel=.026+.51*grazing*grazing*grazing;
 let mist=min(.014,.00017*length(toEye));
 return scene.cloud.rgb*((.16+.84*hemi)*fresnel+mist)+vec3f(.21,.036,.004)*scene.cloud.w;
}
@fragment fn meshFragment(input: Varyings,@builtin(front_facing) front: bool) -> @location(0) vec4f {
 let base=baseColor(input);
 if(!mode(1u)) { return outputColor(base.rgb,base.a,input.world,false); }
 var surface=Surface(base.rgb,surfaceNormal(input,front),draw.emissive.xyz*draw.emissive.w,
  draw.properties.x,draw.properties.y,1.,vec3f(1.),vec3f(0.),0.);
 if(mapped(2u)) { surface.roughness*=textureSample(roughnessMap,roughnessSampler,mapUV(2u,input.uv)).g; }
 if(mapped(3u)) { surface.metalness*=textureSample(metalnessMap,metalnessSampler,mapUV(3u,input.uv)).b; }
 if(mapped(4u)) { surface.ao=clamp(mix(1.,textureSample(aoMap,aoSampler,mapUV(4u,input.uv)).r,draw.properties.w),0.,1.); }
 if(mapped(5u)) { surface.emissive*=textureSample(emissiveMap,emissiveSampler,mapUV(5u,input.uv)).rgb; }
 if(draw.modes.z>0.) { surface=details(input,surface); }
 let variation=max(abs(dpdx(input.normal)),abs(dpdy(input.normal)));
 surface.roughness=clamp(max(surface.roughness,.0525)+max(variation.x,max(variation.y,variation.z)),.0525,1.);
 surface.metalness=clamp(surface.metalness,0.,1.);
 let view=select(cameraBack(),unit(scene.camera.xyz-input.world),scene.cameraUp.w>0.);
 var light=surface.emissive+imageBased(surface,view);
 var ambient=scene.ambient.xyz;
 for(var i=0u;i<u32(scene.counts.y);i+=1u) {
  let hemi=scene.hemisphere[i];
  let amount=dot(surface.normal,hemi.direction.xyz)*.5+.5;
  ambient+=mix(hemi.ground.rgb,hemi.sky.rgb,amount);
 }
 light+=ambient*surface.base*(surface.ao*(1.-surface.metalness)/pi);
 for(var i=0u;i<u32(scene.counts.x);i+=1u) {
  let source=scene.directional[i];
  var exposure=1.;
  if(source.direction.w>.5) { exposure=shadowAt(input.world,surface.normal); }
  light+=brdf(surface,view,source.direction.xyz,exposure*source.color.rgb);
 }
 for(var i=0u;i<u32(scene.counts.z);i+=1u) {
  let source=scene.local[i];
  let offset=source.position.xyz-input.world;
  let distance=max(1e-5,length(offset));
  let direction=offset/distance;
  var exposure=attenuation(distance,source.position.w,source.color.w);
  if(source.direction.w>=-1.) {
   let theta=dot(direction,source.direction.xyz);
   let cone=clamp((theta-source.direction.w)/max(.00001,source.cone.x-source.direction.w),0.,1.);
   exposure*=cone*cone*(3.-2.*cone);
  }
  light+=brdf(surface,view,direction,exposure*source.color.rgb);
 }
 if(draw.modes.z==5.) { light=cabinFinish(input.local,light); }
 if(mode(512u)&&scene.cloud.r>.00001) { light+=cloudBounce(input.world,surface.normal); }
 return outputColor(light,base.a,input.world,false);
}
`,K=`rgba16float`,C=`depth24plus`,tc=(e,t)=>(e?GPUShaderStage.VERTEX:0)|(t?GPUShaderStage.FRAGMENT:0)||3,J=(e,t=!1)=>({binding:0,visibility:3,buffer:{type:`uniform`,minBindingSize:e,hasDynamicOffset:t}}),nc=e=>{let t=e.uniformByteLength?[J(e.uniformByteLength,!0)]:[];for(let n of e.textures)t.push({binding:n.textureBinding,visibility:tc(n.vertex,n.fragment),texture:{sampleType:n.name===`terrainShadowMap`?`depth`:n.name===`nativePaths`?`unfilterable-float`:`float`,viewDimension:n.type===`sampler3D`?`3d`:`2d`}}),n.samplerBinding!==null&&t.push({binding:n.samplerBinding,visibility:tc(n.samplerVertex,n.samplerFragment),sampler:{}});return t},rc=class{device;failed;programs=new Map;imports=new Map;surfaces=new Map;module;layout;casterLayout;pending=new Set;closed=!1;scene;caster;draw;maps;get busy(){return this.pending.size>0}get count(){return this.surfaces.size}async wait(){await Promise.all([...this.pending])}constructor(e,t){this.device=e,this.failed=t,this.module=e.createShaderModule({label:`Vehicle and terrain lighting`,code:ec}),this.scene=e.createBindGroupLayout({label:`Flight light sources`,entries:[J(L),{binding:1,visibility:2,texture:{sampleType:`depth`}},{binding:2,visibility:2,sampler:{type:`comparison`}}]}),this.caster=e.createBindGroupLayout({label:`Illumination camera`,entries:[J(L)]}),this.draw=e.createBindGroupLayout({label:`Mesh transform`,entries:[J(R,!0)]});let n=[];for(let e=0;e<ro.length;e++)n.push({binding:2*e,visibility:2,texture:{}},{binding:2*e+1,visibility:2,sampler:{}});this.maps=e.createBindGroupLayout({label:`Physical surface properties`,entries:n}),this.layout=e.createPipelineLayout({bindGroupLayouts:[this.scene,this.draw,this.maps]}),this.casterLayout=e.createPipelineLayout({bindGroupLayouts:[this.caster,this.draw,this.maps]})}track(e){let t=e.catch(e=>{this.closed||this.failed(e)}).finally(()=>this.pending.delete(t));this.pending.add(t)}program(e,t){let n=e.material,r=this.device,i=function(e,t,n,r){let i=Object.keys(n).sort().map(e=>e+`=`+n[e]).join(`,`);return[cs(e),cs(t),i,+!!r].join(`:`)}(n.vertexShader,n.fragmentShader,t??n.defines??{},e.object instanceof un),a=this.programs.get(i);if(a)return a;let o=os[i],s=i+` `+(e.object.name||n.name||``);if(!o)throw new G(`Scene shader `+s);let c=this.imports.get(i);c||(c=new ds(s,o),this.imports.set(i,c));let l=c.read(e=>this.track(e));if(!l)return null;let u=l.default,d=u.label,f=r.createBindGroupLayout({label:d,entries:nc(u)}),p={code:u,group:f,layout:r.createPipelineLayout({label:d,bindGroupLayouts:[f]}),vertex:r.createShaderModule({label:d+` vertex`,code:u.vertex}),fragment:r.createShaderModule({label:d+` fragment`,code:u.fragment})};return this.programs.set(i,p),this.imports.delete(i),p}pipeline(e,t,n,r,i=!1,a=K){let{object:o,material:s}=e,c=o instanceof ln,l=o instanceof ut?`line-list`:c?`line-strip`:`triangle-list`,u=l===`line-strip`&&t.index?t.format:void 0,d=o.matrixWorld.determinant()<0,f=i?s.shadowSide??(s.side===2?2:+(s.side===0)):e.side,p=c||t.points||f===2?`none`:f===0?`back`:`front`,m=o instanceof ue,j=s instanceof ie||s instanceof tr||c,g=a===`rgba8unorm`||a===`bgra8unorm`,_=r?`main`:i?m?`shadowInstanceVertex`:`shadowVertex`:o instanceof O?`spriteVertex`:m?`instanceVertex`:`meshVertex`,v=r?`main`:i?`shadowFragment`:j?g?`basicDisplayFragment`:`basicFragment`:`meshFragment`,y=i?`less-equal`:function(e){if(!e.depthTest)return`always`;switch(e.depthFunc){case 0:return`never`;case 2:return`less`;case 1:return`always`;case 4:return`equal`;case 7:return`not-equal`;case 5:return`greater-equal`;case 6:return`greater`;default:return`less-equal`}}(s),b=i||s.depthWrite&&s.depthTest,x=s.polygonOffset&&!i,S=x?Math.round(s.polygonOffsetUnits):0,q=x?s.polygonOffsetFactor:0,w=[r?.code.label??`surface`,_,v,t.key,n,a,l,u,d,p,y,b,S,q,s.transparent,s.premultipliedAlpha,s.blending,s.colorWrite].join(`/`),T=this.surfaces.get(w);if(T!==void 0)return T;this.surfaces.set(w,null);let E={label:r?.code.label??_+` · `+v,layout:r?.layout??(i?this.casterLayout:this.layout),vertex:{module:r?.vertex??this.module,entryPoint:_,buffers:t.layout},fragment:{module:r?.fragment??this.module,entryPoint:v,targets:i?[]:[{format:a,blend:function(e){if(e.blending===0||!e.transparent&&e.blending===1)return;let t=e.premultipliedAlpha?`one`:`src-alpha`;return e.blending===2?{color:{srcFactor:t,dstFactor:`one`},alpha:{srcFactor:t,dstFactor:`one`}}:e.blending===4?{color:{srcFactor:`zero`,dstFactor:`src`},alpha:{srcFactor:`zero`,dstFactor:`one`}}:e.blending===3?{color:{srcFactor:`zero`,dstFactor:`one-minus-src`},alpha:{srcFactor:`zero`,dstFactor:`one`}}:{color:{srcFactor:t,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}}}(s),writeMask:s.colorWrite?GPUColorWrite.ALL:0}]},primitive:{topology:l,stripIndexFormat:u,frontFace:d?`cw`:`ccw`,cullMode:p},depthStencil:{format:C,depthCompare:y,depthWriteEnabled:b,depthBias:S,depthBiasSlopeScale:q},multisample:{count:n}};return this.track(this.device.createRenderPipelineAsync(E).then(e=>{this.closed||this.surfaces.set(w,e)})),null}dispose(){this.closed=!0,this.surfaces.clear(),this.programs.clear(),this.imports.clear()}},ic={pitch:10,high:96,low:56},Y={pitch:54,high:160,low:96},ac=[ic,Y],oc=ic.high+Y.high,sc=ic.high**2+Y.high**2;function cc(e){return e=Math.imul(e^e>>>16,0x7feb352d),((e=Math.imul(e^e>>>15,0x846ca68b))^e>>>16)>>>0}var lc=class{device;particleBinding;particles;buffer;stride;frame;words;original;groups=new WeakMap;constructor(e,t,n,r){this.device=e,this.particleBinding=n,this.particles=r;let i=e.limits.minUniformBufferOffsetAlignment;this.stride=Math.ceil(t.byteLength/i)*i,this.buffer=e.createBuffer({label:`Particle photo projections`,size:this.stride*M.length,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.frame=new Float32Array(t.length),this.words=new Uint32Array(this.frame.buffer),this.original=new Uint32Array(t.buffer,t.byteOffset,t.length)}bind(e,{offset:t,width:n,height:r}){let i=M.findIndex(([e,n])=>e===t[0]&&n===t[1]);if(i<0)throw RangeError(`Unknown particle photo exposure`);let a=i*this.stride;this.words.set(this.original),cr(this.frame,0,t,n,r),this.device.queue.writeBuffer(this.buffer,a,this.frame);let o=this.groups.get(e);o||(o=new Map,this.groups.set(e,o));let s=o.get(i);return s||(s=this.device.createBindGroup({layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.buffer,offset:a,size:this.frame.byteLength}},{binding:this.particleBinding,resource:{buffer:this.particles}}]}),o.set(i,s)),s}dispose(){this.buffer.destroy()}},uc=`struct RingCamera {
    projection: mat4x4f,
    view: mat4x4f,
    sun: vec4f,
    orbit: vec4f,
    pixels: vec4f,
    dispatch: vec4u,
}

struct OrbitRow {
    distances: vec4f,
    phase: vec4f,
    address: vec4u,
}

struct Ice {
    center: vec4f,
    shape: vec4f,
}

struct DrawArguments {
    vertices: u32,
    instances: atomic<u32>,
    firstVertex: u32,
    firstInstance: u32,
}

@group(0) @binding(0) var<uniform> camera: RingCamera;
@group(0) @binding(1) var<storage, read> orbits: array<OrbitRow>;
@group(0) @binding(2) var<storage, read_write> output: array<Ice>;
@group(0) @binding(3) var<storage, read_write> draw: DrawArguments;
@group(0) @binding(4) var<storage, read> particles: array<Ice>;

fn mixBits(value: u32) -> u32 {
    var hash = value;
    hash = (hash ^ (hash >> 16u)) * 0x7feb352du;
    hash = (hash ^ (hash >> 15u)) * 0x846ca68bu;
    return hash ^ (hash >> 16u);
}

fn rand(value: u32) -> f32 {
    return f32(value & 0x00ffffffu) * (1. / 16777216.);
}

// Every cell keeps its orbit and phase as the ship recasts the nearby
// window. The long wakes represent many icy grains in a single draw.
@compute @workgroup_size(8, 8)
fn compact(@builtin(global_invocation_id) id: vec3u) {
    if id.y >= camera.dispatch.x { return; }
    let row = orbits[id.y];
    if id.x >= row.address.w { return; }
    let shift = i32(id.x) - i32(row.address.w / 2u);
    let absolute = i32(row.address.y) + shift;
    let count = i32(row.address.z);
    let cell = u32((absolute % count + count) % count);
    let key = mixBits(row.address.x ^ (cell * 0x8bef5cedu));
    let large = row.phase.w > .5;
    let density = row.phase.z * select(.79, .84, large);
    if rand(key) > density { return; }

    let kind = mixBits(key + 0x9e3779b9u);
    let detail = mixBits(kind + 0x56b19d55u);
    let along = (f32(shift) - row.distances.z + .08 + .84 * rand(kind)) * row.distances.y;
    let radial = row.distances.x - .5 * along * along / camera.orbit.y;
    let vertical = 4.35 * (row.phase.x * (2. * rand(detail) - 1.) +
        row.phase.y * (2. * rand(mixBits(detail + 0x38b337bbu)) - 1.)) - camera.orbit.x;
    let anchor = vec3f(radial, vertical, along);
    let distance = length(anchor);
    let extent = row.distances.w;
    let abundance = (1. - smoothstep(.66 * extent, extent, distance)) *
        smoothstep(select(62., 185., large), select(126., 510., large), distance) * camera.orbit.z;
    if abundance < .004 { return; }

    let view = (camera.view * vec4f(anchor, 0.)).xyz;
    if view.z >= -20. { return; }
    let clip = camera.projection * vec4f(view, 1.);
    let margin = vec2f(1.) + camera.pixels.xy * 26.;
    if any(abs(clip.xy) > margin * clip.w) || clip.z < 0. || clip.z >= clip.w { return; }

    let form = rand(mixBits(detail + 0x833e1849u));
    let wake = large && row.phase.z > .48 && form < .16 + .34 * row.phase.z;
    let size = rand(mixBits(kind + 0x99a6aebdu));
    var radius = select(.31 + 1.51 * size * size, .92 + 5.2 * size * size, large);
    if wake { radius = 15. + 25. * size; }
    let tint = rand(mixBits(key + 0x6eed0e9du));
    let index = atomicAdd(&draw.instances, 1u);
    output[index] = Ice(vec4f(view, radius), vec4f(tint, abundance, select(0., 1., wake), row.phase.z));
}

struct IceVertex {
    @builtin(position) clip: vec4f,
    @location(0) point: vec2f,
    @location(1) @interpolate(flat) phase: vec4f,
    @location(2) @interpolate(flat) light: vec3f,
}

@vertex
fn billboard(@builtin(vertex_index) vertex: u32, @builtin(instance_index) index: u32) -> IceVertex {
    let ice = particles[index];
    let center = ice.center.xyz;
    let radius = ice.center.w;
    let corners = array<vec2f, 6>(vec2f(-1., -1.), vec2f(1., -1.), vec2f(-1., 1.),
        vec2f(-1., 1.), vec2f(1., -1.), vec2f(1., 1.));
    let p = corners[vertex];
    let wake = ice.shape.z > .5;
    var clip = camera.projection * vec4f(center, 1.);
    let pixel = radius * camera.pixels.z / -center.z;
    var stretch = vec2f(max(.58, pixel));
    var coverage = min(1., pixel * pixel / (stretch.x * stretch.y));
    var axis = vec2f(1., 0.);
    if wake {
        // Cassini occultations show elongated clumps canted roughly 20°
        // to the azimuth. Preserve the projected direction at any camera roll.
        // https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2005GL025163
        let projected = (camera.view * vec4f(.342, 0., .940, 0.)).xy;
        axis = normalize(projected + vec2f(.00001, 0.));
        stretch = clamp(vec2f(pixel * max(.18, length(projected)), pixel * (.16 + .18 * abs(camera.orbit.x) / 850.)),
            vec2f(.62), vec2f(25., 8.));
        coverage = min(1., .30 * pixel * pixel / (stretch.x * stretch.y));
    }
    let out = axis * p.x * stretch.x + vec2f(-axis.y, axis.x) * p.y * stretch.y;
    clip.x += out.x * camera.pixels.x * clip.w;
    clip.y += out.y * camera.pixels.y * clip.w;
    let facing = normalize(-center);
    return IceVertex(clip, p, vec4f(ice.shape.x, ice.shape.y * coverage, ice.shape.zw), facing);
}

@fragment
fn sparkle(vertex: IceVertex) -> @location(0) vec4f {
    let p = vertex.point;
    let seed = vertex.phase.x;
    let waking = vertex.phase.z > .5;
    let wet = vertex.phase.w;
    let stellar = camera.sun.w;
    let face = vertex.light;
    let tint = mix(vec3f(.68, .80, .96), vec3f(1., .96, .82), seed);
    let forward = max(0., dot(-face, camera.sun.xyz));
    var opacity = vertex.phase.y;
    var light = vec3f(0.);
    if waking {
        let q = vec2f(p.x, p.y + .16 * sin(7.7 * p.x + 23. * seed));
        let r = dot(q, q);
        let streaks = .69 + .19 * sin(19. * p.y + 5.2 * p.x + 72. * seed) +
            .13 * sin(31. * p.x - 11. * p.y + 47. * seed);
        opacity *= (1. - smoothstep(.20, 1., r)) * streaks * (.13 + .22 * wet);
        let filament = 1. - .43 * smoothstep(-.45, .38, q.y);
        light = tint * (.17 + stellar * (.46 * filament + .29 * pow(forward, 8.)));
    } else {
        let r = dot(p, p);
        let jag = .062 * sin(18. * seed + 9. * p.x) + .075 * cos(13. * p.y + 71. * seed);
        opacity *= (1. - smoothstep(.40, .97, r + jag)) * (.34 + .35 * seed);
        let normal = normalize(vec3f(p, sqrt(max(.045, 1. - r))));
        let lambert = max(0., dot(normal, camera.sun.xyz));
        let glint = pow(max(0., dot(reflect(-camera.sun.xyz, normal), face)), 28.);
        light = tint * (.17 + stellar * (.20 + .61 * lambert + .48 * glint + .31 * pow(forward, 10.)));
    }
    return vec4f(light * opacity, opacity);
}
`,dc=8,el=new Uint32Array([6,0,0,0]),tl=new Z().set(1,0,0,0,0,1,0,0,0,0,.5,.5,0,0,0,1),nl=class{device;buffers;photo;renderers=new Map;active=!1;origin=new k;sun=new k;view=new Z;basis=new Z;projection=new Z;rows=new Float32Array(oc*12);ids=new Uint32Array(this.rows.buffer);camera=new Float32Array(48);integers=new Uint32Array(this.camera.buffer);constructor(e){this.device=e}allocate(){let{device:e}=this,t=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),n=t(`Saturn ring orbit rows`,this.rows.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),r=t(`Saturn ring eye and lighting`,this.camera.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),i=t(`Visible Saturn ring grains`,sc*32,GPUBufferUsage.STORAGE),a=t(`Saturn ring indirect draw`,el.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST),o=e.createShaderModule({label:`Saturn ring wakes and ice detail`,code:uc}),s=e.createComputePipeline({label:`Find visible ring grains`,layout:`auto`,compute:{module:o,entryPoint:`compact`}});return{rows:n,frame:r,particles:i,indirect:a,module:o,compute:s,compact:e.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}},{binding:1,resource:{buffer:n}},{binding:2,resource:{buffer:i}},{binding:3,resource:{buffer:a}}]})}}update(e,t,n,r){this.active=!1;let{flight:i,camera:a}=t,{s:o}=i;if(!t.scene||o.primary!==`saturn`||i.jump||o.onGround||o.destroyed)return!1;let s=t.quality===`low`||n<640,{radius:u,altitude:d,radial:f,east:m,angle:j}=ee(this.origin.copy(o.p).add(a.position)),g=s?860:1320;if(Math.abs(d)>=g||u<74483800||u>0x8270df0)return!1;let _=function(e,t,n,r,i,a){let o=0;for(let[s,{pitch:l,high:u,low:d}]of ac.entries()){let f=r?d:u,m=f/2,j=(m-3)*l,g=Math.floor(e/l);for(let r=-m;r<m;r++){let u=g+r,d=cc(u^Math.imul(s+1,0x68e31da4)),m=(u+.15+.7*d/4294967296)*l,_=lr(m);if(!_)continue;let v=c(m)*n%p,y=Math.round(p*m/l),b=((t-v)/p%1+1)%1*y,x=Math.floor(b),S=o*12;i[S]=m-e,i[S+1]=p*m/y,i[S+2]=b-x,i[S+3]=j,i[S+4]=Math.sin(v),i[S+5]=Math.cos(v),i[S+6]=_,i[S+7]=s,a[S+8]=d,a[S+9]=x,a[S+10]=y,a[S+11]=f,o++}}return o}(u,j,i.time,s,this.rows,this.ids);if(!_)return!1;let v=this.buffers??=this.allocate();this.view.copy(a.matrixWorldInverse).setPosition(0,0,0),this.sun.copy(t.sky.sun).transformDirection(this.view),this.basis.makeBasis(f,l,m).premultiply(this.view),this.projection.copy(a.projectionMatrix),a.coordinateSystem!==2001&&this.projection.premultiply(tl),this.camera.set(this.projection.elements,0),this.camera.set(this.basis.elements,16),this.camera.set([this.sun.x,this.sun.y,this.sun.z,t.sky.visibility,d,u,1-S(Math.abs(d),.42*g,g),0,2/n,2/r,.5*r*a.projectionMatrix.elements[5],0],32),this.integers[44]=_;let y=this.device.queue;y.writeBuffer(v.rows,0,this.rows.subarray(0,_*12)),y.writeBuffer(v.frame,0,this.camera),y.writeBuffer(v.indirect,0,el);let b=e.beginComputePass({label:`Resolve orbiting ring particles and wakes`});return b.setPipeline(v.compute),b.setBindGroup(0,v.compact),b.dispatchWorkgroups(Math.ceil((s?Y.low:Y.high)/dc),Math.ceil(_/dc)),b.end(),this.active=!0,!0}draw(e,t,n){let r=this.buffers;if(!r||!this.active)return;let i=this.renderers.get(t);if(!i){let{device:e}=this,{module:n,frame:a,particles:o}=r,s=e.createRenderPipeline({label:`Draw Saturn ring particles behind the hull`,layout:`auto`,vertex:{module:n,entryPoint:`billboard`},fragment:{module:n,entryPoint:`sparkle`,targets:[{format:`rgba16float`,blend:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}}}]},primitive:{topology:`triangle-list`},depthStencil:{format:`depth24plus`,depthWriteEnabled:!1,depthCompare:`less-equal`},multisample:{count:t}});i={pipeline:s,group:e.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:a}},{binding:4,resource:{buffer:o}}]})},this.renderers.set(t,i)}let a=n?(this.photo??=new lc(this.device,this.camera,4,r.particles)).bind(i.pipeline,n):i.group;e.setPipeline(i.pipeline),e.setBindGroup(0,a),e.drawIndirect(r.indirect,0)}dispose(){let e=this.buffers;e?.rows.destroy(),e?.frame.destroy(),e?.particles.destroy(),e?.indirect.destroy(),this.photo?.dispose(),this.photo=void 0,this.renderers.clear()}};function rl(e){return!!e.flight.s.deep&&!e.studio&&!e.gallery&&!e.cloudy&&!e.aperture&&!e.flight.jump}var il=class{target;inputs=[];size;next=0;held=0;status=`live`;get pending(){return this.status===`settling`||this.status===`refining`}same(e,t){if(this.inputs.length!==e.length)return!1;for(let n=0;n<e.length;n++){let r=this.inputs[n],i=e[n];if(r.pipeline!==i.pipeline||r.resources!==i.resources||r.words.byteLength!==i.bytes)return!1;let a=new Uint32Array(t,i.offset,i.bytes/4);for(let e=0;e<a.length;e++)if(r.words[e]!==a[e])return!1}return!0}reset(){this.target=void 0,this.inputs=[],this.size=void 0,this.next=0,this.held=0,this.status=`live`}step(e,t,n,r,i){if(!rl(e)||n[0]?.program?.code.label!==`deep-field`||n.slice(1).some(e=>e.program?.code.label!==`deep-galaxy`))return this.target&&this.reset(),{draw:!0};if(this.target!==t.colour||this.size?.width!==i?.width||this.size?.height!==i?.height||!this.same(n,r))return this.target=t.colour,this.size=i,this.next=this.held=0,this.inputs=n.map(e=>({pipeline:e.pipeline,resources:e.resources,words:new Uint32Array(r,e.offset,e.bytes/4).slice()})),this.status=i?`settling`:`fixed`,{draw:!0};if(!i||this.next===i.height||++this.held<2)return{draw:!1};let a=this.next,o=Math.max(48e3,Math.floor(t.width*t.height*.33)),s=Math.max(2,2*Math.floor(o/(2*i.width)));return this.next=Math.min(i.height,a+s),this.status=this.next===i.height?`sharp`:`refining`,{draw:!1,strip:{row:a,height:this.next-a}}}},al=1.08,ol=class{flight;ship;primary;serial=-1;time=0;clock=0;focal=0;eye=new k;direction=new an;position=new k;clear(){this.flight=void 0}step(e,t,n){let{s:r,clock:i,time:a,startCount:o}=e,s=i-this.clock,c=a-this.time,l=t.projectionMatrix.elements[5],u=this.eye.distanceToSquared(t.position)>(15+r.spec.length*.8)**2||Math.abs(this.direction.dot(t.quaternion))<.952||Math.abs(l-this.focal)>Math.abs(l)*.29,d=Math.max(50,r.u.length()*Math.max(0,c)+75),f=this.flight!==e||this.ship!==r||this.serial!==o||this.primary!==r.primary||u||s<0||s>.43||c<-1e-5||c>Math.max(1.25,s*16)||this.position.distanceToSquared(r.p)>d*d;return this.flight=e,this.ship=r,this.serial=o,this.primary=r.primary,this.clock=i,this.time=a,this.focal=l,this.position.copy(r.p),this.eye.copy(t.position),this.direction.copy(t.quaternion),{seconds:f||e.paused?0:Math.min(Math.max(0,n),s,.075),reset:f}}},sl=`struct Flight {
 viewProjection: mat4x4f,
 eye: vec4f,
 across: vec4f,
 downstream: vec4f,
 side: vec4f,
 source: vec4f,
 optics: vec4f,
 emission: vec4u,
}
struct Parcel {
 point: vec4f,
 motion: vec4f,
 light: vec4f,
}
@group(0) @binding(0) var<uniform> flight: Flight;
@group(0) @binding(1) var<storage,read_write> parcels: array<Parcel>;
@group(0) @binding(2) var<storage,read> visible: array<Parcel>;

const tau=6.28318530718;
fn random(seed: u32) -> f32 {
 var bits=seed*747796405u+2891336453u;
 bits=((bits>>((bits>>28u)+4u))^bits)*277803737u;
 return f32((bits>>22u)^bits)*2.3283064365386963e-10;
}
fn normalized(v: vec3f) -> vec3f {
 return v*inverseSqrt(max(1e-10,dot(v,v)));
}
fn fresh(seed: u32) -> Parcel {
 let angle=tau*random(seed+41u);
 let radius=.66+.44*random(seed+71u);
 let density=flight.optics.y;
 let axis=flight.downstream.xyz;
 let plane=cos(angle)*flight.across.xyz+sin(angle)*flight.side.xyz;
 var origin=axis*flight.source.x;
 var spread=vec3f(0.);
 var brisk=1.;
 if(flight.optics.z>=1.) {
  let aligned=angle+.13*sin(angle*5.);
  let major=cos(aligned)*flight.across.xyz;
  let minor=sin(aligned)*flight.side.xyz;
  origin+=radius*(major*flight.source.y+minor*flight.source.z);
  origin+=axis*(random(seed+11u)-.5)*flight.source.z*.47;
  spread=plane*(8.+15.*density);
 }else if(flight.optics.w>.5) {
  // Match the low-pressure outer bank and dense-air inner engine grouping.
  let outer=random(seed+93u)>.47+.5*density;
  let placed=tau*f32((seed+11u)%3u)/3.+select(-tau*.25,tau*.25,outer);
  let arm=select(.97,2.761,outer);
  origin+=arm*(cos(placed)*flight.across.xyz+sin(placed)*flight.side.xyz);
  origin+=plane*radius*flight.source.y;
  spread=plane*(6.+29.*(1.-density));
 }else{
  let nozzle=seed%4u;
  let middle=nozzle<2u;
  let x=select(-1.,1.,nozzle%2u==0u)*select(3.23,.784,middle);
  origin+=x*flight.across.xyz-select(0.,.178,middle)*flight.side.xyz;
  origin+=plane*radius*flight.source.y;
  spread=plane*(5.+13.*(1.-density));
  brisk=select(1.,.79,middle);
 }
 let speed=flight.downstream.w*(.69+.38*random(seed+25u))*brisk;
 let life=.51+.55*random(seed+137u);
 let width=flight.source.w*(.57+.82*random(seed+194u));
 let radiance=flight.optics.x*(.52+.6*random(seed+207u));
 let phase=random(seed+313u)*tau;
 return Parcel(vec4f(origin,0.),vec4f(axis*speed+spread,life),vec4f(radiance,width,flight.optics.z,phase));
}
@compute @workgroup_size(64)
fn advance(@builtin(global_invocation_id) index: vec3u) {
 let slot=index.x;
 let capacity=flight.emission.w;
 if(slot>=capacity) { return; }
 let dt=flight.eye.w;
 let offset=(slot+capacity-flight.emission.x)%capacity;
 var p=parcels[slot];
 var step=dt;
 if(offset<flight.emission.y) {
  p=fresh(flight.emission.z+offset);
  // Spread parcels through their arrival interval to avoid rows at low FPS.
  step=dt*(1.-(f32(offset)+.5)/f32(flight.emission.y));
 }
 if(p.motion.w<=0.) { return; }
 let age=p.point.w+step;
 if(age>=p.motion.w) {
  parcels[slot].motion.w=0.;
  return;
 }
 let flow=normalized(p.motion.xyz);
 let turn=flow*0.68+vec3f(.43,.18,.77);
 let drift=cross(flow,turn);
 let roll=sin(p.light.w+age*7.7);
 let shake=p.light.y*(8.+11.*age);
 let velocity=p.motion.xyz*exp(-step*(.29+age*.38))+drift*(roll*shake*step);
 p.point=vec4f(p.point.xyz+.5*(p.motion.xyz+velocity)*step,age);
 p.motion=vec4f(velocity,p.motion.w);
 parcels[slot]=p;
}

struct Fragment {
 @builtin(position) clip: vec4f,
 @location(0) uv: vec2f,
 @location(1) cooled: vec3f,
}
@vertex fn ribbon(@builtin(vertex_index) n: u32,@builtin(instance_index) index: u32) -> Fragment {
 let p=visible[index];
 if(p.motion.w<=0.) { return Fragment(vec4f(2.,2.,2.,1.),vec2f(0.),vec3f(0.)); }
 let corners=array<vec2f,6>(vec2f(-1.,-1.),vec2f(1.,-1.),vec2f(-1.,1.),vec2f(-1.,1.),vec2f(1.,-1.),vec2f(1.,1.));
 let corner=corners[n];
 let position=p.point.xyz;
 let age=p.point.w;
 let cooling=age/p.motion.w;
 let flow=normalized(p.motion.xyz);
 let view=normalized(flight.eye.xyz-position);
 let normal=cross(flow,view);
 let side=normalized(select(flight.across.xyz,normal,dot(normal,normal)>.001));
 let width=p.light.y*(.69+cooling*1.38);
 let axial=flow*(width*1.25+length(p.motion.xyz)*(.013+.019*cooling));
 let vertex=position+side*(corner.y*width)+axial*corner.x;
 let luminosity=p.light.x*smoothstep(.002,.047,age)*(1.-smoothstep(.2,1.,cooling));
 return Fragment(flight.viewProjection*vec4f(vertex,1.),corner,vec3f(luminosity,p.light.z,cooling));
}
@fragment fn scattering(input: Fragment) -> @location(0) vec4f {
 let xy=input.uv;
 let fade=(1.-smoothstep(.35,1.,abs(xy.x)))*(1.-smoothstep(.37,1.,abs(xy.y)));
 let shaft=exp(-xy.y*xy.y*6.4);
 let direction=input.cooled.y;
 let age=input.cooled.z;
 let energy=input.cooled.x*fade*shaft;
 let warm=mix(vec3f(1.,.47,.115),vec3f(.72,.107,.027),age);
 let ion=mix(vec3f(.17,.43,1.),vec3f(.83,.37,.11),direction);
 let entry=mix(warm,vec3f(.48,.40,.91),clamp(direction-1.,0.,1.));
 let tint=select(ion,entry,direction>=1.);
 return vec4f(tint*energy*.115,0.);
}
`,cl=64,ll=48,ul=new Z().set(1,0,0,0,0,1,0,0,0,0,.5,.5,0,0,0,1),dl=class{device;clock=new ol;data=new Float32Array(44);counts=new Uint32Array(this.data.buffer);projection=new Z;eye=new k;downstream=new k;across=new k;side=new k;buffers;photo;renderers=new Map;cursor=0;serial=0;carry=0;remaining=0;active=!1;constructor(e){this.device=e}allocate(){let{device:e}=this,t=e.createBuffer({label:`Vehicle wake frame`,size:this.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),n=e.createBuffer({label:`Advected vehicle wake parcels`,size:768*ll,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),r=e.createShaderModule({label:`Cooling vehicle wake`,code:sl}),i=e.createComputePipeline({label:`Advect and cool vehicle wake parcels`,layout:`auto`,compute:{module:r,entryPoint:`advance`}});return{frame:t,parcels:n,module:r,compute:i,simulation:e.createBindGroup({layout:i.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:t}},{binding:1,resource:{buffer:n}}]})}}update(e,t,n,r){if(this.active=!1,n<2||r<2||!function(e){let{flight:t,camera:n}=e,{s:r}=t;return!!e.scene&&!e.studio&&!e.aperture&&!e.gallery&&!e.foreground&&!t.jump&&!t.falling&&!r.destroyed&&!r.onGround&&!r.chuteStage&&(r.vehicle===`pl01`||r.vehicle===`starship`)&&t.actualRate<=12&&n.position.lengthSq()<(28*r.spec.length)**2}(t))return this.clock.clear(),!1;let{flight:i,camera:a}=t,{s:o}=i,{seconds:s,reset:c}=this.clock.step(i,a,t.dt);if(c)return this.cursor=this.serial=this.carry=this.remaining=0,this.buffers&&e.clearBuffer(this.buffers.parcels),!1;let l=function(e){let{s:t,d:n}=e,r=Math.log10(Math.max(1,n.air.pressure)),i=S(r,.8,4.7),a=S(Math.log10(Math.max(1,t.heat)),4.78,6.19)*S(n.airspeed,1150,4800),o=S(Math.log10(Math.max(1e-10,n.air.density)),-6.8,-3.15),s=S(t.burn,.029,.66);return a>.026?{entry:!0,strength:a*(.56+.44*o),confinement:i,tint:q(n.id)?1.72:1,rate:645,speed:94+124*S(n.airspeed,1700,7950)}:{entry:!1,strength:s*.72,confinement:i,tint:i*.73,rate:552,speed:(t.vehicle===`starship`?119:83)*(1-.26*i)}}(i);this.carry+=s*l.rate*l.strength;let u=Math.floor(this.carry);if(this.carry-=u,this.remaining=u?al:Math.max(0,this.remaining-s),!this.remaining)return!1;let d=this.buffers??=this.allocate();this.projection.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),a.coordinateSystem!==2001&&this.projection.premultiply(ul),this.data.set(this.projection.elements,0),this.eye.setFromMatrixPosition(a.matrixWorld),this.data.set([this.eye.x,this.eye.y,this.eye.z,s],16);let f=o.vehicle===`starship`,p=o.spec.length,m=o.spec.beam,j=o.forward;this.downstream.copy(j).negate(),this.across.set(1,0,0).applyQuaternion(o.q);let g=f?38:14,_=(f?1.45:.66)*(1.23-.43*l.confinement),v=_,y=f?2.16:1.04;if(l.entry){this.downstream.copy(i.d.flow).normalize().negate();let e=j.dot(this.downstream),t=Math.sqrt(Math.max(0,1-e*e));t>.075?this.across.copy(j).addScaledVector(this.downstream,-e):this.across.addScaledVector(this.downstream,-this.across.dot(this.downstream)),g=4.2+p*(.19+.45*Math.abs(e)),v=m*(f?.64:.52),_=v+(Math.max(v,p*.53)-v)*t,y=p*.058}this.across.normalize(),this.side.crossVectors(this.downstream,this.across);let b=l.speed*(l.entry&&f?1.26:1);if(this.data.set([this.across.x,this.across.y,this.across.z,0,this.downstream.x,this.downstream.y,this.downstream.z,b,this.side.x,this.side.y,this.side.z,0,g,_,v,y,l.strength,l.confinement,l.tint,+f],20),this.counts.set([this.cursor,u,this.serial,768],40),this.cursor=(this.cursor+u)%768,this.serial=this.serial+u>>>0,this.device.queue.writeBuffer(d.frame,0,this.data),s>0){let t=e.beginComputePass({label:`Follow and cool the local wake`});t.setPipeline(d.compute),t.setBindGroup(0,d.simulation),t.dispatchWorkgroups(Math.ceil(768/cl)),t.end()}return this.active=!0,!0}draw(e,t,n){let r=this.buffers;if(!r||!this.active)return;let i=this.renderers.get(t);if(!i){let{device:e}=this,n=e.createRenderPipeline({label:`Wake ribbons through foreground depth`,layout:`auto`,vertex:{module:r.module,entryPoint:`ribbon`},fragment:{module:r.module,entryPoint:`scattering`,targets:[{format:`rgba16float`,blend:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},primitive:{topology:`triangle-list`},depthStencil:{format:`depth24plus`,depthWriteEnabled:!1,depthCompare:`less-equal`},multisample:{count:t}});i={pipeline:n,resources:e.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r.frame}},{binding:2,resource:{buffer:r.parcels}}]})},this.renderers.set(t,i)}let a=n?(this.photo??=new lc(this.device,this.data,2,r.parcels)).bind(i.pipeline,n):i.resources;e.setPipeline(i.pipeline),e.setBindGroup(0,a),e.draw(6,768)}dispose(){this.buffers?.frame.destroy(),this.buffers?.parcels.destroy(),this.buffers=void 0,this.photo?.dispose(),this.photo=void 0,this.renderers.clear()}},eu=e=>Array.from({length:e},()=>new D),X={terrainShadowMatrix:{value:new Z},terrainShadowParams:{value:new D},terrainShadowMap:{value:null},terrainAmbient:{value:new D},terrainDirections:{value:eu(I.directionalCount*2)},terrainHemisphere:{value:eu(I.hemisphereCount*3)},terrainLamps:{value:eu(I.localCount*4)},terrainLightCounts:{value:new D}},tu=new Map,nu=new WeakMap;function ru(e,t){if(!(t instanceof rt))return;let n=x.get(t);if(!n)return;let r=+e.receiveShadow,i=nu.get(t);i||(i=[],nu.set(t,i));let a=i[r];if(!a){let e=tu.get(n.kind);e||(e=w(n.kind,ar,or,rr,ir,re),tu.set(n.kind,e)),a=new st({...e,uniforms:{...n.uniforms,...X,terrainColor:{value:new D},terrainProperties:{value:new D}}}),i[r]=a,t.addEventListener(`dispose`,()=>a?.dispose())}return a.name=t.name||n.kind,a.side=t.side,a.depthFunc=t.depthFunc,a.depthTest=t.depthTest,a.depthWrite=t.depthWrite,a.transparent=t.transparent,a.forceSinglePass=t.forceSinglePass,a.blending=t.blending,a.colorWrite=t.colorWrite,a.polygonOffset=t.polygonOffset,a.polygonOffsetFactor=t.polygonOffsetFactor,a.polygonOffsetUnits=t.polygonOffsetUnits,a.uniforms.terrainColor.value.set(t.color.r,t.color.g,t.color.b,t.opacity),a.uniforms.terrainProperties.value.set(t.roughness,t.metalness,t.alphaTest,r),a}var iu=`// Radial null equation for Schwarzschild r measured in Schwarzschild
// radii, u=1/r and b=L/E. One GPU invocation follows one impact parameter.
// Tabulate u(phi) across three half turns, then continue to the first
// escape or four complete half turns for the far stellar background.
//
// Squaring the coordinate on each side of the critical value concentrates
// independent rays near the unstable photon orbit. Keep the two branches
// disjoint during interpolation so the shadow never leaks into the sky.
struct Observer {inverseRadius:f32, _padding0:f32, _padding1:f32, _padding2:f32}
@group(0) @binding(0) var<uniform> observer:Observer;
@group(0) @binding(1) var paths:texture_storage_2d<r32float,write>;
const pi=3.141592653589793;
const critical=2.598076211353316;
const boundary=critical/(critical+4.);

fn curvature(u:f32)->f32{
 return u*(1.5*u-1.);
}

@compute @workgroup_size(64)
fn geodesics(@builtin(global_invocation_id) id:vec3u){
 let shape=textureDimensions(paths);
 if(id.x>=shape.x){return;}
 let s=2.*(f32(id.x)+.5)/f32(shape.x)-1.;
 let x=boundary+select(-boundary,1.-boundary,s>0.)*s*s;
 let reciprocal=(1.-x)/(4.*x);
 let steps=shape.y-2u;
 let h=3.*pi/f32(steps);
 var u=observer.inverseRadius;
 var du=sqrt(max(0.,reciprocal*reciprocal-u*u*(1.-u)));
 var angle=-1.;
 var complete=false;
 textureStore(paths,vec2u(id.x,0u),vec4f(u));
 let end=(steps*4u)/3u;
 for(var j=1u;j<=end;j++){
  var output=u;
  if(!complete){
   // Fourth order in swept angle. du is signed and naturally crosses a
   // periapsis, unlike a square-root-only form of the radial equation.
   let a=curvature(u);
   let k=du+.5*h*a;
   let b=curvature(u+.5*h*du);
   let l=du+.5*h*b;
   let c=curvature(u+.5*h*k);
   let m=du+h*c;
   let d=curvature(u+h*l);
   let next=u+(h/6.)*(du+2.*(k+l)+m);
   du+=(h/6.)*(a+2.*(b+c)+d);
   output=min(1.,next);
   if(next<=0.){
    angle=h*(f32(j-1u)+u/max(1.e-20,u-next));
    u=-.02;
    complete=true;
   }else if(next>=1.){
    u=1.;
    complete=true;
   }else{
    u=next;
   }
  }
  if(j<=steps){textureStore(paths,vec2u(id.x,j),vec4f(output));}
  if(j>=steps && complete){break;}
 }
 textureStore(paths,vec2u(id.x,steps+1u),vec4f(angle));
}
`,au=class{device;field;observer;compute;sampler;empty;unused;updates=0;constructor(e){this.device=e,this.sampler=e.createSampler({label:`Ray table (explicit interpolation)`}),this.empty=e.createTexture({label:`Unused geodesics`,size:[1,1],format:`r32float`,usage:GPUTextureUsage.TEXTURE_BINDING}),this.unused={view:this.empty.createView(),sampler:this.sampler}}allocate(e,t){let n=this.device;this.observer??=n.createBuffer({label:`Observer radius`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.compute??=n.createComputePipeline({label:`Curved null paths`,layout:`auto`,compute:{module:n.createShaderModule({code:iu,label:`Schwarzschild lens`}),entryPoint:`geodesics`}});let r=n.createTexture({label:`Geodesic radii and deflection`,size:[e,t+2],format:`r32float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC}),i=r.createView(),a=n.createBindGroup({layout:this.compute.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.observer}},{binding:1,resource:i}]});return this.field?.texture.destroy(),this.field={texture:r,input:{view:i,sampler:this.sampler},width:e,group:a,observer:1/0}}update(e,t){let n=t.sky.stellar.lensRadius;if(!n){this.field?.texture.destroy(),this.field=void 0;return}let r=t.quality===`low`,i=t.quality===`high`,a=i?8192:r?3072:4096,o=i?768:r?384:576,s=this.field?.width===a?this.field:this.allocate(a,o);if(Math.abs(n-s.observer)<(i?18e-5:45e-5)*Math.max(5e-4,n))return;this.device.queue.writeBuffer(this.observer,0,new Float32Array([n]));let c=e.beginComputePass({label:`Integrate sky geodesics`});c.setPipeline(this.compute),c.setBindGroup(0,s.group),c.dispatchWorkgroups(a/64),c.end(),s.observer=n,this.updates++}resolve(e){if(e.name===`nativePaths`)return this.field?.input??this.unused}dispose(){this.observer?.destroy(),this.field?.texture.destroy(),this.empty.destroy()}},ou=`@group(0) @binding(0) var filtered: sampler;
@group(0) @binding(1) var source: texture_3d<f32>;
@group(0) @binding(2) var field: texture_storage_3d<rgba8unorm, write>;

fn tile(p: vec3i, period: i32) -> vec3u {
    let n = vec3i(period);
    return vec3u((p % n + n) % n);
}

fn hash(p: vec3u) -> vec3f {
    var v = p * vec3u(1597334677u, 3812015801u, 2798796415u) +
        vec3u(115792089u, 2791646701u, 411295861u);
    v ^= v.yzx >> vec3u(11u, 14u, 17u);
    v += v.zxy * 1540483477u;
    v ^= v >> vec3u(16u);
    return vec3f(v & vec3u(0xffffffu)) * (1. / 16777216.);
}

fn turbulence(uv: vec3f, period: i32) -> f32 {
    let p = uv * f32(period);
    let i = vec3i(floor(p));
    let f = fract(p);
    let u = f * f * (3. - 2. * f);
    let a = mix(hash(tile(i, period)).x, hash(tile(i + vec3i(1, 0, 0), period)).x, u.x);
    let b = mix(hash(tile(i + vec3i(0, 1, 0), period)).x, hash(tile(i + vec3i(1, 1, 0), period)).x, u.x);
    let c = mix(hash(tile(i + vec3i(0, 0, 1), period)).x, hash(tile(i + vec3i(1, 0, 1), period)).x, u.x);
    let d = mix(hash(tile(i + vec3i(0, 1, 1), period)).x, hash(tile(i + vec3i(1, 1, 1), period)).x, u.x);
    return mix(mix(a, b, u.y), mix(c, d, u.y), u.z);
}

fn cells(uv: vec3f, period: i32) -> vec2f {
    let p = uv * f32(period);
    let origin = vec3i(floor(p));
    let f = fract(p);
    var first = 8.;
    var second = 8.;
    for (var z = -1; z <= 1; z++) {
        for (var y = -1; y <= 1; y++) {
            for (var x = -1; x <= 1; x++) {
                let offset = vec3i(x, y, z);
                let random = hash(tile(origin + offset, period));
                let d = vec3f(offset) + .09 + .82 * random - f;
                let distance = dot(d, d);
                second = min(second, max(first, distance));
                first = min(first, distance);
            }
        }
    }
    return sqrt(vec2f(first, second));
}

// The first Worley distance forms round billows, and the gap to the second
// outlines the eroded channels between adjacent cells. Smaller turbulence
// breaks their surfaces while a low-frequency term keeps interiors coherent.
@compute @workgroup_size(4, 4, 4)
fn generate(@builtin(global_invocation_id) id: vec3u) {
    let size = textureDimensions(field);
    if any(id >= size) { return; }
    let uv = (vec3f(id) + .5) / vec3f(size);
    let warp = vec3f(
        turbulence(uv + vec3f(.13, .43, .71), 7),
        turbulence(uv.yzx + vec3f(.29, .41, .47), 7),
        turbulence(uv.zxy + vec3f(.61, .22, .37), 7)
    ) - .5;
    let position = uv + .054 * warp;
    let broad = cells(position, 5);
    let medium = cells(position.yzx + vec3f(.41, .27, .16), 13);
    let fine = turbulence(position + warp * .036, 29);
    let thread = turbulence(position.zxy + warp.yzx * .027, 21);
    let billow = clamp(.5 + 1.12 * (.54 - broad.x) + .29 * (.54 - medium.x) + .21 * (thread - .5), 0., 1.);
    let edges = 1. - smoothstep(.015, .27, medium.y - medium.x);
    let erosion = clamp(.22 + .48 * edges + .36 * fine - .21 * thread, 0., 1.);
    let fibers = clamp(.5 + .55 * (fine - .5) + .42 * (thread - .5) + .32 * (.53 - medium.x), 0., 1.);
    let ambient = clamp(.5 + .67 * (.54 - broad.x) + .17 * (thread - .5), 0., 1.);
    textureStore(field, vec3i(id), vec4f(billow, erosion, fibers, ambient));
}

@compute @workgroup_size(4, 4, 4)
fn downsample(@builtin(global_invocation_id) id: vec3u) {
    let size = textureDimensions(field);
    if any(id >= size) { return; }
    let uv = (vec3f(id) + .5) / vec3f(size);
    textureStore(field, vec3i(id), textureSampleLevel(source, filtered, uv, 0.));
}
`,su=4,cu=class{input;texture;constructor(e,t,n){let r=e.createSampler({label:`Cloud volume detail`,minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`}),i=1+Math.floor(Math.log2(n)),a=this.texture=e.createTexture({label:`Periodic cloud billows and erosion`,dimension:`3d`,size:[n,n,n],format:`rgba8unorm`,mipLevelCount:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING});this.input={view:a.createView(),sampler:r};let o=e.createShaderModule({label:`Periodic cloud structure`,code:ou}),s=t=>e.createComputePipeline({label:`Cloud `+t,layout:`auto`,compute:{module:o,entryPoint:t}}),c=s(`generate`),l=s(`downsample`),u=e=>a.createView({baseMipLevel:e,mipLevelCount:1}),d=t.beginComputePass({label:`Generate and filter the cloud structure`});d.setPipeline(c),d.setBindGroup(0,e.createBindGroup({layout:c.getBindGroupLayout(0),entries:[{binding:2,resource:u(0)}]}));let f=Math.ceil(n/su);d.dispatchWorkgroups(f,f,f),d.setPipeline(l);let p=l.getBindGroupLayout(0);for(let t=1;t<i;t++){let i=Math.max(1,Math.ceil((n>>t)/su));d.setBindGroup(0,e.createBindGroup({layout:p,entries:[{binding:0,resource:r},{binding:1,resource:u(t-1)},{binding:2,resource:u(t)}]})),d.dispatchWorkgroups(i,i,i)}d.end()}dispose(){this.texture.destroy()}},lu=`struct Weather {
    time: f32,
    step: f32,
    radius: f32,
    profile: f32,
    seed: f32,
    reset: f32,
    visibility: f32,
    _pad: f32,
    storm: vec4f,
}

@group(0) @binding(0) var<uniform> weather: Weather;
@group(0) @binding(1) var airSampler: sampler;
@group(0) @binding(2) var previous: texture_2d<f32>;
@group(0) @binding(3) var next: texture_storage_2d<rgba16float, write>;

const pi = 3.14159265359;
const tau = 6.28318530718;
const day = 86400.;

fn square(x: f32) -> f32 {
    return x * x;
}

fn gaussian(x: f32) -> f32 {
    return exp(-square(x));
}

fn parallel(u: f32) -> vec2f {
    return vec2f(cos(tau * u), sin(tau * u));
}

// At a pole the meridian continues on the opposite side of the globe.
fn globe(uv: vec2f) -> vec2f {
    let v = 2. * fract(uv.y * .5);
    return vec2f(fract(uv.x + select(0., .5, v > 1.)), min(v, 2. - v));
}

// Jet speeds in m/s match the profiles used by the orbital weather shader.
// Jupiter's belts and zones contain oppositely directed cloud-top jets.
// https://science.nasa.gov/photojournal/jets-at-jupiter/
fn jet(lat: f32, profile: i32) -> f32 {
    let a = abs(lat);
    switch profile {
        case -1: {
            return -9. - 5. * cos(lat * 13.) + 43. * gaussian((a - .72) * 4.3) -
                12. * gaussian((a - 1.34) * 6.);
        }
        case 0: {
            return 98. * gaussian(a / .164) + 48. * gaussian((a - .13) / .048) -
                66. * gaussian((a - .31) / .048) +
                (58. * sin(a * 35. - 1.4) + 27. * sin(lat * 63. + .5)) * smoothstep(.25, .55, a);
        }
        case 1: { return 408. * gaussian(a / .31) + 73. * cos(lat * 26.) + 34. * sin(lat * 55.); }
        case 2: { return -79. + 305. * smoothstep(.27, .97, a) + 21. * sin(18. * a); }
        case 3: { return -386. + 691. * smoothstep(.14, 1.11, a) + 81. * sin(14. * a); }
        case 4: { return 2850. * gaussian(a / .61) + 361. * cos(11. * lat); }
        case 9: { return 92. * cos(lat * 24. + .57) + 57. * sin(lat * 53.) + 37. * cos(11. * lat); }
        case 10: { return 2070. * gaussian(a / .68) + 344. * cos(17. * lat); }
        case 11: { return 253. * gaussian(a / .31) + 83. * sin(lat * 26.) + 51. * cos(lat * 43.); }
        default: {
            let k = f32(profile) - 4.;
            return 248. * cos(lat * (9. + k) + k * .35) +
                87. * sin(lat * (24. + k * 3.)) + 147. * gaussian(a / .26);
        }
    }
}

fn stormCoords(uv: vec2f, center: vec2f, axes: vec2f) -> vec2f {
    return vec2f(fract(uv.x - center.x + .5) - .5, uv.y - center.y) / axes;
}

fn vortex(uv: vec2f, center: vec2f, axes: vec2f, rate: f32) -> vec2f {
    let p = stormCoords(uv, center, axes);
    let r2 = dot(p, p);
    let decay = (1. - smoothstep(.85, 3.6, r2)) / (1. + 1.45 * r2);
    return vec2f(-p.y, p.x) * axes * (rate * decay);
}

fn cycloneCenter(center: vec2f, time: f32) -> vec2f {
    return center + vec2f(-.0052 * sin(.78 * time), .0032 * sin(1.58 * time));
}

fn velocity(uv: vec2f, time: f32, profile: i32) -> vec2f {
    let lat = pi * (uv.y - .5);
    let c = max(.26, cos(lat));
    let polarFalloff = 1. - smoothstep(1.24, 1.57, abs(lat));
    let circle = parallel(uv.x);
    let wave = dot(circle, vec2f(2.7, 4.8));
    let turn = day / (tau * weather.radius);
    var flow = vec2f(jet(lat, profile) * turn / c, .0017 * sin(lat * 22. + wave - time * .24));
    if profile == -1 {
        flow.y *= 1.7;
        flow += vortex(uv, cycloneCenter(vec2f(.6727778, .581667), time), vec2f(.014, .022), -5.4);
        flow += vortex(uv, cycloneCenter(vec2f(.348333, .6125), time), vec2f(.016, .023), -5.4);
        flow += vortex(uv, cycloneCenter(vec2f(.89111, .584), time), vec2f(.016, .022), -5.4);
        flow += vortex(uv, cycloneCenter(vec2f(.735833, .4125), time), vec2f(.014, .02), 5.4);
    } else if profile == 0 && weather.storm.z == 0. {
        let red = vec2f(.3697, .3848);
        let spot = stormCoords(uv, red, vec2f(.033, .043));
        flow *= smoothstep(.85, 2.2, length(spot));
        flow += vortex(uv, red, vec2f(.033, .043), 2.16);
        flow += vortex(uv, vec2f(.4545, .388), vec2f(.018, .021), -2.35);
        flow += vortex(uv, vec2f(.686, .307), vec2f(.013, .020), 1.85);
    } else if weather.storm.z > 0. {
        let axes = weather.storm.z * vec2f(1., 1.36);
        let side = select(-1., 1., weather.storm.y > .5);
        flow += vortex(uv, weather.storm.xy, axes, 1.91 * side);
        flow += vortex(uv, weather.storm.xy + axes * vec2f(1.37, .79 * side), axes * .54, -2.76 * side);
    } else {
        let latA = select(.34, .68, profile == 1);
        let latB = select(.65, .38, profile == 3);
        let u = .08 + fract(weather.seed * .017) * .44;
        let a = vec2f(u + time * turn * jet(pi * (latA - .5), profile), latA);
        let b = vec2f(u + .31 + time * turn * jet(pi * (latB - .5), profile), latB);
        flow += vortex(uv, a, vec2f(.028, .028), 1.45);
        flow += vortex(uv, b, vec2f(.019, .025), -2.);
    }
    return flow * polarFalloff;
}

fn hash(p: vec3f) -> f32 {
    var q = fract(p * vec3f(.1031, .11369, .13787));
    q += dot(q, q.yzx + vec3f(19.19));
    return fract((q.x + q.y) * q.z);
}

fn noise(p: vec3f) -> f32 {
    let i = floor(p);
    let d = fract(p);
    let f = d * d * (3. - 2. * d);
    let a = mix(hash(i), hash(i + vec3f(1., 0., 0.)), f.x);
    let b = mix(hash(i + vec3f(0., 1., 0.)), hash(i + vec3f(1., 1., 0.)), f.x);
    let c = mix(hash(i + vec3f(0., 0., 1.)), hash(i + vec3f(1., 0., 1.)), f.x);
    let e = mix(hash(i + vec3f(0., 1., 1.)), hash(i + vec3f(1., 1., 1.)), f.x);
    return mix(mix(a, b, f.y), mix(c, e, f.y), f.z);
}

// A sinking eye, raised eyewall, and outward trailing rainbands. The cloud
// photograph and the existing tropical storm shader still supply the base.
// https://www.noaa.gov/jetstream/tropical/tropical-cyclone-introduction/tropical-cyclone-structure
fn rainbands(uv: vec2f, center: vec2f, time: f32) -> f32 {
    let signHemisphere = select(1., -1., center.y < .5);
    let p = stormCoords(uv, cycloneCenter(center, time), vec2f(.015, .023));
    let r = length(p);
    if r >= 1.4 { return 0.; }
    let azimuth = atan2(p.y * signHemisphere, p.x + 1.e-7);
    let spiral = sin(3. * azimuth + 6.2 * log(r + .17) - time * 10.1);
    let eye = gaussian(r * 15.);
    let wall = gaussian((r - .15) * 14.);
    return (.27 * wall - .42 * eye + .16 * spiral * smoothstep(.08, .31, r)) *
        (1. - smoothstep(.57, 1.4, r));
}

fn forcing(uv: vec2f, profile: i32) -> vec3f {
    let time = weather.time;
    let lat = pi * (uv.y - .5);
    let ring = parallel(uv.x) * cos(lat);
    let sphere = vec3f(ring.x, sin(lat), ring.y);
    let bands = select(vec3f(1., 2.96, 1.), vec3f(1.), profile == -1);
    let offset = vec3f(.47, 1.33, .71) * weather.seed;
    let base = noise(sphere * bands * 11. + offset + .34 * vec3f(sin(.53 * time), cos(.47 * time), sin(.31 * time))) - .5;
    let parcels = noise(sphere * bands * 27. + offset.zxy + 1.27 * base) - .5;
    let wisps = noise(sphere * bands * 62. + offset.yzx + vec3f(1.84 * parcels, 2.91 * base, 1.27 * parcels)) - .5;
    var cloud = .59 * base + .37 * parcels + .24 * wisps;
    if profile == -1 {
        cloud += rainbands(uv, vec2f(.6727778, .581667), time);
        cloud += rainbands(uv, vec2f(.348333, .6125), time);
        cloud += rainbands(uv, vec2f(.89111, .584), time);
        cloud += rainbands(uv, vec2f(.735833, .4125), time);
    } else {
        let shear = min(1., abs(jet(lat + .013, profile) - jet(lat - .013, profile)) * .016);
        let billow = sin(lat * 83. + 6.5 * parcels + 3.2 * base);
        cloud += .17 * shear * billow;
    }
    let filament = .53 * parcels + .64 * wisps + .13 * base;
    let loft = .39 * base + .55 * wisps - .28 * parcels;
    return clamp(vec3f(cloud, filament, loft), vec3f(-.49), vec3f(.49)) + .5;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
    let size = textureDimensions(next);
    if any(id.xy >= size) { return; }
    let uv = (vec2f(id.xy) + .5) / vec2f(size);
    let profile = i32(weather.profile);
    var cloud = forcing(uv, profile);
    if weather.reset < .5 {
        // Trace the midpoint first to keep streamlines curved on fast steps.
        let midpoint = globe(uv - velocity(uv, weather.time, profile) * (.5 * weather.step));
        let flow = velocity(midpoint, weather.time - .5 * weather.step, profile);
        let depthUV = globe(uv - flow * weather.step);
        let highUV = globe(uv - vec2f(flow.x * 1.36, flow.y - .0015 * sin(tau * uv.x)) * weather.step);
        let deck = textureSampleLevel(previous, airSampler, depthUV, 0.).rg;
        let cirrus = textureSampleLevel(previous, airSampler, highUV, 0.).b;
        let renewal = 1. - exp(-weather.step * vec3f(1.35, 2.6, 3.22));
        cloud = mix(vec3f(deck, cirrus), cloud, renewal);
    }
    textureStore(next, vec2i(id.xy), vec4f(cloud, weather.visibility));
}
`,uu=512,A=256,du=8,ed=86400,td=ed/6,nd=class{device;sampler;empty;fallback;atlas;volume;data=new Float32Array(12);selected;lastTime=0;lastClock=0;flight=-1;elapsed=0;constructor(e){this.device=e,this.sampler=e.createSampler({label:`Planet weather sampling`,addressModeU:`repeat`,addressModeV:`clamp-to-edge`,minFilter:`linear`,magFilter:`linear`}),this.empty=e.createTexture({label:`Empty planet weather`,size:[1,1],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING}),this.fallback={view:this.empty.createView(),sampler:this.sampler}}createAtlas(){let{device:e,sampler:t}=this,n=e.createComputePipeline({label:`Planet cloud advection`,layout:`auto`,compute:{module:e.createShaderModule({label:`Planet cloud advection`,code:lu}),entryPoint:`main`}}),r=e.createBuffer({label:`Planet weather parameters`,size:this.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=t=>e.createTexture({label:`Planet weather history `+t,size:[uu,A],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC}),a=[i(0),i(1)],o=e.createTexture({label:`Current planet weather`,size:[uu,A],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),s=a.map(e=>e.createView()),c=i=>e.createBindGroup({label:`Planet weather update `+i,layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}},{binding:1,resource:t},{binding:2,resource:s[i]},{binding:3,resource:s[1-i]}]});return{draw:o,input:{view:o.createView(),sampler:t},params:r,pipeline:n,fields:a,groups:[c(0),c(1)],front:0}}update(e,t){let n=function(e,t){let n;for(let[r,i]of e.sky.planets){if(!i.visible||r!==`earth`&&!q(r))continue;let e=i.material,a=e.uniforms,o=Math.sqrt(Math.max(1,1+Number(a.c.value))),s=a.uSize.value.y,c=1/(o*Math.max(1e-4,s));if(c<.035)continue;let l=e===t?1.18:1;(!n||c*l>n.apparent)&&(n={id:r,material:e,apparent:c*l})}return n}(t,this.selected);if(this.selected=n?.material,!n)return;!this.volume&&n.material.defines.VOLUME===1&&(this.volume=new cu(this.device,e,t.quality===`low`?64:96));let r=t.sky.weather.value,i=t.flight.clock,a=t.flight.startCount;if(!Number.isFinite(r)||!Number.isFinite(i)){this.selected=void 0;return}let o=this.atlas??=this.createAtlas(),s=r-this.lastTime,c=n.id!==o.owner||a!==this.flight||i<this.lastClock||s<0||s>td;this.elapsed+=Math.max(0,t.dt);let l=t.quality===`low`?1/6:1/12;if(!c&&(s===0||this.elapsed<l))return;let u=n.material.uniforms,d=u.mwStorm.value,f=r/ed%4096;this.data.set([f,c?0:s/ed,u.radius.value,n.id===`earth`?-1:on(n.id),function(e){let t=0;for(let n=0;n<e.length;n++)t=Math.imul(t,31)+e.charCodeAt(n)>>>0;return .5+t%32749/121}(n.id),Number(c),1,0,d.x,d.y,d.z,d.w]),this.device.queue.writeBuffer(o.params,0,this.data);let p=e.beginComputePass({label:`Advect the visible planet cloud field`});p.setPipeline(o.pipeline),p.setBindGroup(0,o.groups[o.front]),p.dispatchWorkgroups(uu/du,A/du),p.end(),o.front=+(o.front===0),e.copyTextureToTexture({texture:o.fields[o.front]},{texture:o.draw},[uu,A]),o.owner=n.id,this.lastTime=r,this.lastClock=i,this.flight=a,this.elapsed=0}resolve(e,t){if(e.name===`nativeCloudVolume`)return this.billows;if(e.name===`nativeWeather`)return this.field(t)}get billows(){return this.volume?.input}field(e){return e===this.selected&&this.atlas?this.atlas.input:this.fallback}dispose(){this.empty.destroy(),this.volume?.dispose(),this.atlas?.params.destroy(),this.atlas?.draw.destroy(),this.atlas?.fields.forEach(e=>e.destroy())}},rd=class{device;label;colour;depth;layer;constructor(e,t){this.device=e,this.label=t}resize(e,t){if(this.colour?.width===e&&this.colour?.height===t)return;this.dispose();let n=[e,t],r=GPUTextureUsage.RENDER_ATTACHMENT;this.colour=this.device.createTexture({label:this.label,size:n,format:K,usage:r|GPUTextureUsage.TEXTURE_BINDING}),this.depth=this.device.createTexture({label:this.label+` depth`,size:n,format:C,usage:r}),this.layer={colour:this.colour.createView(),depth:this.depth.createView(),width:e,height:t,samples:1}}dispose(){this.colour?.destroy(),this.depth?.destroy(),this.colour=this.depth=void 0}},id=class{device;textures;colour;multisample;depth;sampler;input;layer;reduce;constructor(e,t){this.device=e,this.textures=t,this.sampler=e.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`})}resize(e,t,n){if(this.colour?.width===e&&this.colour?.height===t&&this.layer.samples===n)return;this.dispose();let r=[e,t],i=GPUTextureUsage.RENDER_ATTACHMENT,a=Math.min(9,1+Math.floor(Math.log2(Math.max(e,t)))),o=this.colour=this.device.createTexture({label:`Gallery radiance`,size:r,mipLevelCount:a,format:K,usage:i|GPUTextureUsage.TEXTURE_BINDING}),s=o.createView({mipLevelCount:1});this.input={view:o.createView(),sampler:this.sampler},this.reduce=this.textures.mipChain(o,K,a),this.depth=this.device.createTexture({label:`Gallery depth`,size:r,sampleCount:n,format:C,usage:i}),n>1&&(this.multisample=this.device.createTexture({label:`Gallery samples`,size:r,sampleCount:n,format:K,usage:i})),this.layer={colour:this.multisample?.createView()??s,depth:this.depth.createView(),resolve:this.multisample?s:void 0,width:e,height:t,samples:n}}dispose(){this.colour?.destroy(),this.depth?.destroy(),this.multisample?.destroy(),this.colour=this.depth=this.multisample=void 0}},ad=class{from;to;sampler;arrived;lens;weather;crossed=!1;constructor(e){this.from=new rd(e,`Departure sky`),this.to=new rd(e,`Arrival sky`),this.sampler=e.createSampler({minFilter:`linear`,magFilter:`linear`}),this.lens=new au(e),this.weather=new nd(e)}preview(e,t,n){this.arrived=void 0,this.to.resize(n.width,n.height),this.lens.update(e,t),this.weather.update(e,t)}captured(e){this.arrived=e.jump}hasArrival(e){return this.arrived===e.jump&&this.to.layer.width===e.width&&this.to.layer.height===e.height}arrival(e,t){return this.lens.resolve(e)??this.weather.resolve(e,t)}ready(e){return this.crossed=e.jump.crossed,!this.crossed&&!this.hasArrival(e)?!1:(this.from.resize(e.width,e.height),!0)}resolve(e){if(e.name===`departure`||e.name===`destination`)return{view:(e.name===`departure`||this.crossed?this.from:this.to).layer.colour,sampler:this.sampler}}dispose(){this.arrived=void 0,this.from.dispose(),this.to.dispose(),this.lens.dispose(),this.weather.dispose()}};function od(e,t=!1){return{view:e,depthLoadOp:`clear`,depthClearValue:1,depthStoreOp:t?`store`:`discard`}}function Q(e,t,n,r,i=!1,a=!1){let o=t.colour,s=a?void 0:t.resolve,c=r?[r.r,r.g,r.b,1]:[0,0,0,+!!n];return e.beginRenderPass({label:n?`Astronomical scene`:`Local flight scene`,colorAttachments:[{view:o,resolveTarget:s,loadOp:i?`load`:`clear`,clearValue:c,storeOp:s?`discard`:`store`}],depthStencilAttachment:od(t.depth)})}var sd=class{device;skyDetail=new il;rings;preparedAtmospheres=new WeakSet;wake;gpu;textures;shaders;arena;lighting;cabinLights;cabin;light=new Float32Array(L/4);shadowTexture;shadows;comparison;lit;unlit;materialBuffer;materialGroup;groups=new WeakMap;codes=new WeakMap;estimated=0;loading=!1;picture;draws=0;surfaces=[];constructor(e,t){this.device=e,this.rings=new nl(e),this.wake=new dl(e),this.gpu=new si(e),this.textures=new m(e),this.arena=new na(e),this.shaders=new rc(e,t),this.lighting=e.createBuffer({label:`Sun, planet and local lights`,size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.comparison=e.createSampler({label:`Solar penumbra`,compare:`less-equal`,minFilter:`linear`,magFilter:`linear`}),this.unlit=e.createBindGroup({layout:this.shaders.caster,entries:[{binding:0,resource:{buffer:this.lighting}}]})}lightMap(e){if(this.shadowTexture&&this.shadowTexture.width===e)return;this.shadowTexture?.destroy();let t=this.shadowTexture=this.device.createTexture({label:`Sun shadow`,size:[e,e],format:C,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});this.shadows=t.createView(),this.lit=this.lightGroup(this.lighting),this.cabin=void 0}lightGroup(e,t=0){return this.device.createBindGroup({layout:this.shaders.scene,entries:[{binding:0,resource:{buffer:e,offset:t,size:L}},{binding:1,resource:this.shadows},{binding:2,resource:this.comparison}]})}resources(e,t,n,r,i,a=0){let o=e.get(t),s=r.map(e=>e.resource);if(i&&(s.push(i),r.push({binding:0,resource:{buffer:i,size:a}})),o&&o.layout===n&&o.references.length===s.length&&s.every((e,t)=>o.references[t]===e))return o.group;let c=this.device.createBindGroup({label:t.name,layout:n,entries:r});return e.set(t,{layout:n,references:s,group:c}),c}maps(e){let t=[];for(let[n,r]of is(e).entries()){let{view:e,sampler:i}=this.textures.get(r);t.push({binding:n*2,resource:e},{binding:n*2+1,resource:i})}return this.resources(this.groups,e,this.shaders.maps,t)}custom(e,t,n){let r=[];for(let i of e.code.textures){if(i.name===`terrainShadowMap`){r.push({binding:i.textureBinding,resource:this.shadows});continue}let e=n(i,t)??this.textures.get(t.uniforms[i.name]?.value,i.type===`sampler3D`?`3d`:`2d`);r.push({binding:i.textureBinding,resource:e.view}),i.samplerBinding!==null&&r.push({binding:i.samplerBinding,resource:e.sampler})}let i=e.code.uniformByteLength;return this.resources(this.codes,t,e.group,r,i?this.arena.buffer:void 0,i)}add(e,t,n,r=!1,i=K){let a=t.material instanceof st?this.shaders.program(t):void 0;if(a===null){this.loading=!0;return}let o=this.gpu.bind(t.object,a?.code,t.group);if(!o)return;let s=this.shaders.pipeline(t,o,n,a,r,i);if(!s){this.loading=!0;return}let c=a?a.code.uniformByteLength:R;this.estimated+=this.arena.stride(c),e.push({item:t,binding:o,pipeline:s,program:a,bytes:c})}warmAtmosphere(e,t){if(this.preparedAtmospheres.has(t))return;let n=e.find(e=>e.item.material===t);if(n)try{let{item:e}=n,r=this.shaders.program(e,{...t.defines,VOLUME:+!t.defines.VOLUME});if(!r)return;let i=this.gpu.bind(e.object,r.code,e.group);i&&this.shaders.pipeline(e,i,1,r)&&this.preparedAtmospheres.add(t)}catch(e){if(!(e instanceof G))throw e}}prepare(e,t){let{scene:n,sky:r,camera:i}=e,a=!e.studio&&e.gallery?.ease!==1&&!e.orbital?.occludesSky;i.updateWorldMatrix(!0,!1),a&&r.scene.updateMatrixWorld(),n?.updateMatrixWorld();let o=[],s=[],c=[],l=[],u=[],d=[],f=n?function(e){let t;return e.traverseVisible(e=>{e instanceof ot&&e.castShadow&&e.intensity>0&&!t&&(t=e)}),t&&(t.target.updateWorldMatrix(!0,!1),t.shadow.updateMatrices(t),oa.setFromProjectionMatrix(P.multiplyMatrices(t.shadow.camera.projectionMatrix,t.shadow.camera.matrixWorldInverse))),t}(n):void 0;if(this.estimated=0,this.loading=!1,a)for(let e of F(r.scene,i,!1))this.add(o,e,1);if(e.panorama){e.panorama.updateMatrixWorld();for(let t of F(e.panorama,i,!1))this.add(o,t,1)}if(e.aperture){let t=e.aperture.city;if(t){t.updateMatrixWorld();for(let e of F(t,i,!1))this.add(o,e,1)}e.aperture.scene.updateMatrixWorld();for(let t of F(e.aperture.scene,i,!1))this.add(s,t,1)}if(e.gallery){let n=e.gallery,r=n.light?1:t;n.ease>0&&(this.picture??=new id(this.device,this.textures)).resize(n.width,n.height,r),n.camera.updateWorldMatrix(!0,!1),n.scene.updateMatrixWorld(),n.film.updateMatrixWorld();let i=this.loading;for(let e of F(n.scene,n.camera,!1))this.add(u,e,r);for(let e of F(n.film,n.camera,!1))this.add(d,e,1);n.ease<=0&&(u.length=d.length=0,this.loading=i)}else this.picture&&=(this.picture.dispose(),void 0);if(n){for(let e of F(n,i,!!f))if(e.shadow&&this.add(l,e,1,!0),e.visible){let n=ru(e.object,e.material);this.add(c,n?{...e,material:n}:e,t)}}let p=[],m=[];if(e.orbital){let{scene:n,camera:r}=e.orbital;r.updateWorldMatrix(!0,!1),n.updateMatrixWorld();for(let e of F(n,r,!1))this.add(p,e,t);this.estimated+=this.arena.stride(L)}if(e.foreground){let{scene:n,camera:r}=e.foreground;r.updateWorldMatrix(!0,!1),n.updateMatrixWorld();for(let e of F(n,r,!1))this.add(m,e,t)}if(!this.loading)return a&&r.approaching&&this.warmAtmosphere(o,r.approaching),this.surfaces=[...new Set([...o,...s,...p,...c,...u,...d,...m].map(e=>e.program?.code.label??`physical`))],{far:o,portal:s,orbital:p,local:c,shadow:l,key:f,gallery:u,composite:d,foreground:m}}packet(e,t,n,r,i,a=!1){let{program:o,item:{object:s,material:c}}=e,l=this.arena.allocate(e.bytes),u;if(o){let e=c;o.code.label===`jet-dust`&&(e.uniforms.pixelScale.value=r*t.camera.projectionMatrix.elements[5]*.0048),function(e,t,n,r){let i=new Int32Array(e.buffer,e.byteOffset,e.length);e.fill(0);for(let a of t){let t=n[a.name]?.value??r[a.name];if(t==null)continue;let o=a.kind===`float`?e:i;for(let e=0;e<a.count;e++){let n=(a.offset+a.stride*e)/4,r=a.count>1||a.array?t[e]:t;if(a.columns>1){let e=r?.elements??r;for(let t=0;t<a.columns;t++)for(let r=0;r<a.rows;r++)o[n+t*4+r]=e[t*a.rows+r]}else if(a.rows===1)o[n]=ta(r);else if(r instanceof h)o[n]=r.r,o[n+1]=r.g,o[n+2]=r.b,a.rows===4&&(o[n+3]=1);else if(r instanceof se||r instanceof k||r instanceof D||r instanceof an)o[n]=r.x,o[n+1]=r.y,a.rows>2&&(o[n+2]=`z`in r?r.z:0),a.rows>3&&(o[n+3]=`w`in r?r.w:1);else if(r)for(let e=0;e<a.rows;e++)o[n+e]=r[e]??0}}}(l,o.code.uniforms,e.uniforms,function(e,t,n,r){return li.multiplyMatrices(t.matrixWorldInverse,e.matrixWorld),{modelMatrix:e.matrixWorld,modelViewMatrix:li,viewMatrix:t.matrixWorldInverse,projectionMatrix:t.projectionMatrix,normalMatrix:ui.getNormalMatrix(li),cameraPosition:di.setFromMatrixPosition(t.matrixWorld),isOrthographic:t instanceof lt,gpuViewportSize:ea.set(n,r)}}(s,t.camera,n,r)),u=this.custom(o,e,i)}else(function(e,t,n){e.fill(0,0,R/4),e.set(t.matrixWorld.elements,0),e.set(oo.copy(t.matrixWorld).invert().transpose().elements,16),n.color?H(e,32,n.color,n.opacity,n.userData.hdrGain??1):(e[32]=e[33]=e[34]=1,e[35]=n.opacity),n.emissive&&H(e,36,n.emissive,n.emissiveIntensity??1),e[40]=n.roughness??1,e[41]=n.metalness??0,e[42]=n.alphaTest,e[43]=n.aoMapIntensity??1,e[44]=n.normalScale?.x??1,e[45]=n.normalScale?.y??1,e[46]=n.envMapIntensity??1,e[47]=n.clearcoat??0,e[48]=+(n.roughness!==void 0||n instanceof et||n instanceof tt)|(n.vertexColors?2:0)|(t.receiveShadow?4:0)|(n.premultipliedAlpha?8:0)|(n.flatShading?16:0)|(n.transparent?0:32)|(n.side===2?64:0)|(n.normalMapType===1?128:0)|(n.fog===!1?0:256)|(g(n)?512:0),e[50]=n.name===`Starship • rolled stainless steel`?1:n.name===`Starship • windward ceramic tiles`?2:n.name===`Starship • regeneratively cooled bell`?3:t.name===`Pressure hull, flight pods and armor`?4:n.name===`EVA • deck panels`||n.name===`EVA • wall plates`?5:n.name===`Aurora · pressure shell`?6:n.name===`Lyra · nacre composite`?7:to.get(n.name)??0,e[51]=n.clearcoatRoughness??0,t instanceof O&&(e[52]=t.center.x,e[53]=t.center.y,e[54]=n.rotation??0,e[55]=n.sizeAttenuation===!1?0:1);for(let[t,r]of no.entries()){let i=n[r];if(!i)continue;e[49]+=1<<t,i.matrixAutoUpdate&&i.updateMatrix();let a=56+8*t,o=i.matrix.elements;e[a]=o[0],e[a+1]=o[3],e[a+2]=o[6],e[a+3]=i.channel,e[a+4]=o[1],e[a+5]=o[4],e[a+6]=o[7]}let r=ne(n);return r&&(e[eo]=r.upperStage?1:2,e[121]=r.amount.value),e[122]=n.bumpScale??1,e})(l,s,c),a&&(l[48]|=1024),u=this.maps(c);return{...e,resources:u,offset:l.byteOffset}}paint(e,t,n,r){let i;for(let a of t)r&&a.item.material.transparent&&(r(e),i=r=void 0),a.pipeline!==i&&e.setPipeline(i=a.pipeline),a.program?e.setBindGroup(0,a.resources,a.bytes?[a.offset]:[]):(e.setBindGroup(0,n),e.setBindGroup(1,this.materialGroup,[a.offset]),e.setBindGroup(2,a.resources)),ci(e,a.binding),this.draws++;r?.(e),e.end()}renderSky(e,t,n,r,i){this.arena.begin(Math.max(R,this.estimated));let a=n.far.map(e=>this.packet(e,t,r.width,r.height,i));if(t.scene&&n.local.length){this.lightMap(4),U(this.light,t.scene,t.camera,{sky:t.sky,flight:t.flight}),this.device.queue.writeBuffer(this.lighting,0,this.light),this.bindMaterials();for(let e of n.local)a.push(this.packet(e,t,r.width,r.height,i,!0))}this.arena.flush(),this.paint(Q(e,r,!0),a,this.lit)}panel(e,t,n,r,i,a,o){let s=[];t.updateWorldMatrix(!0,!1),e.updateMatrixWorld(),this.estimated=0,this.loading=!1;for(let i of F(e,t,!1))this.add(s,i,n.samples,!1,r);if(this.loading)return!1;this.arena.begin(Math.max(R,this.estimated)),s.some(e=>!e.program)&&(this.lightMap(4),U(this.light,e,t,{}),this.device.queue.writeBuffer(this.lighting,0,this.light),this.bindMaterials());let c=this.device.createCommandEncoder({label:`Astronomical instrument`}),l=s.map(e=>this.packet(e,{camera:t},n.width,n.height,i));return this.arena.flush(),this.paint(Q(c,n,!0,a),l,this.lit),o?.(c),this.device.queue.submit([c.finish()]),!0}bindMaterials(){this.materialBuffer!==this.arena.buffer&&(this.materialBuffer=this.arena.buffer,this.materialGroup=this.device.createBindGroup({layout:this.shaders.draw,entries:[{binding:0,resource:{buffer:this.materialBuffer,size:R}}]}))}photoDraws(e,t,n,r){let i;if(t){let e=this.arena.allocate(L);e.set(t),cr(e,0,n,r.width,r.height),i=this.lightGroup(this.arena.buffer,e.byteOffset)}return{packets:e.map(e=>{let t=e.program?.code.uniforms.find(e=>e.name===`projectionMatrix`&&e.columns===4&&e.rows===4);if(!t)return e;let i=this.arena.allocate(e.bytes);return new Uint8Array(i.buffer,i.byteOffset,e.bytes).set(new Uint8Array(this.arena.blocks,e.offset,e.bytes)),cr(i,t.offset/4,n,r.width,r.height),{...e,offset:i.byteOffset}}),group:i}}photoBytes(e){let t=(e.orbital.length?3:2)*this.arena.stride(L);for(let n of[e.orbital,e.local,e.foreground])for(let e of n)e.program&&(t+=this.arena.stride(e.bytes));return t*M.length}render(e,t,n,r,i,a,o,s,c){this.draws=0,this.arena.begin(Math.max(R,this.estimated+(c?this.photoBytes(n):0)));let{key:l}=n;if(t.scene){let e=l?Math.min(t.quality===`low`?1024:2048,l.shadow.mapSize.x):4;this.lightMap(e),U(this.light,t.scene,t.camera,t.studio?{shadow:l}:{sky:t.sky,flight:t.flight,shadow:l,vault:t.orbital?.probe}),function(e){X.terrainShadowMatrix.value.fromArray(e,I.shadowMatrix),X.terrainShadowParams.value.fromArray(e,I.shadow),X.terrainAmbient.value.fromArray(e,I.ambient),X.terrainLightCounts.value.fromArray(e,I.counts);for(let[t,n]of X.terrainDirections.value.entries())n.fromArray(e,I.directional+4*t);for(let[t,n]of X.terrainHemisphere.value.entries())n.fromArray(e,I.hemisphere+4*t);for(let[t,n]of X.terrainLamps.value.entries())n.fromArray(e,I.local+4*t)}(this.light),this.device.queue.writeBuffer(this.lighting,0,this.light)}this.bindMaterials();let u=(e,r)=>e.map(i=>this.packet(i,t,r.width,r.height,a,!!o&&e===n.far)),d=u(n.far,o??r),f=u(n.local,i),p=u(n.shadow,i),m=u(n.portal,r),j=c&&t.scene?this.light.slice():void 0,g;if(t.orbital&&n.orbital.length){let{scene:e,camera:r}=t.orbital;t.scene||this.lightMap(4);let o=this.arena.allocate(L);U(o,e,r,{});let s=this.lightGroup(this.arena.buffer,o.byteOffset);g={packets:n.orbital.map(e=>this.packet(e,{camera:r},i.width,i.height,a)),group:s,light:o}}let _;if(t.foreground&&n.foreground.length){let{scene:e,camera:r}=t.foreground,o={...t,camera:r};t.scene||this.lightMap(4);let s=this.cabinLights??=this.device.createBuffer({label:`Cabin lights`,size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.cabin??=this.lightGroup(s),U(this.light,e,r,{}),this.device.queue.writeBuffer(s,0,this.light),_=n.foreground.map(e=>this.packet(e,o,i.width,i.height,a))}let v=c?M.map(e=>({orbital:g?this.photoDraws(g.packets,g.light,e,i):void 0,local:this.photoDraws(f,j,e,i),cabin:_?this.photoDraws(_,this.light,e,i):void 0})):void 0,y,b,x=this.picture,S=t.gallery;if(S&&x&&S.ease>0){let e={...t,camera:S.camera};y=n.gallery.map(t=>this.packet(t,e,S.width,S.height,a)),b=n.composite.map(t=>this.packet(t,e,r.width,r.height,e=>e.name===`picture`?x.input:void 0))}let q=this.skyDetail.step(t,r,d,this.arena.blocks,s);if(q.strip&&s)for(let e of d){let t=e.program?.code.uniforms.find(e=>e.name===`gpuViewportSize`);t&&new Float32Array(this.arena.blocks,e.offset+t.offset,2).set([s.width,s.height])}if(this.arena.flush(),l){let t=e.beginRenderPass({label:`Sun visibility`,colorAttachments:[],depthStencilAttachment:od(this.shadows,!0)});this.paint(t,p,this.unlit)}let w=t.studio&&t.scene?.background instanceof h?t.scene.background.clone().convertLinearToSRGB():void 0;if(q.draw&&this.paint(Q(e,o??r,!0,w),d,this.lit),q.strip&&s){let t=s.layer(),n=Q(e,t,!0,void 0,q.strip.row!==0);n.setScissorRect(0,q.strip.row,t.width,q.strip.height),this.paint(n,d,this.lit)}o&&this.paint(Q(e,r,!0),m,this.lit),x&&y&&b&&(this.paint(Q(e,x.layer,!0),y,this.lit),x.reduce(e),this.paint(Q(e,r,!0,void 0,!0),b,this.lit));let T=!t.studio&&this.rings.update(e,t,i.width,i.height),E=this.wake.update(e,t,i.width,i.height);for(let t=0;t<(v?.length??1);t++){let n=v?.[t],r=T||E?e=>{let r=n?{offset:M[t],width:i.width,height:i.height}:void 0;T&&this.rings.draw(e,i.samples,r),E&&this.wake.draw(e,i.samples,r)}:void 0;g&&this.paint(Q(e,i,!1,void 0,!1,!0),n?.orbital?.packets??g.packets,n?.orbital?.group??g.group),this.paint(Q(e,i,!1,void 0,!!g,!!_),n?.local.packets??f,n?.local.group??this.lit,r),_&&this.paint(Q(e,i,!1,void 0,!0),n?.cabin?.packets??_,n?.cabin?.group??this.cabin),c?.(e,t===0)}}dispose(){this.skyDetail.reset(),this.rings.dispose(),this.wake.dispose(),this.picture?.dispose(),this.shaders.dispose(),this.gpu.dispose(),this.textures.dispose(),this.lighting.destroy(),this.cabinLights?.destroy(),this.shadowTexture?.destroy(),this.arena.dispose()}},cd=class{device;textures;data=new Float32Array(40);params;dispatch;sampler;periodic;scan;paint;target;previous;check;surface;flight;serial=-1;constructor(e,t,n){this.device=e,this.textures=t;let r=e.createShaderModule({label:`Earth surface continuity`,code:n}),i=t=>e.createComputePipeline({label:`Earth `+t,layout:`auto`,compute:{module:r,entryPoint:t}});this.scan=i(`inspectSurface`),this.paint=i(`restoreSurface`),this.params=e.createBuffer({label:`Earth projection`,size:this.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.dispatch=e.createBuffer({label:`Earth redraw arguments`,size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST});let a={minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`};this.sampler=e.createSampler({...a,label:`Earth reference plates`}),this.periodic=e.createSampler({...a,label:`Earth cloud detail`,addressModeV:`repeat`,addressModeW:`repeat`})}bind(e,t,n){let r=e.colour;(this.target!==r||this.flight!==n||this.serial!==n.startCount)&&(this.flight=n,this.serial=n.startCount,this.device.queue.writeBuffer(this.dispatch,0,new Uint32Array([0,Math.ceil(e.height/8),1,0]))),this.target!==r&&(this.target=r,this.previous=void 0,this.check=this.device.createBindGroup({label:`Check Earth pixels`,layout:this.scan.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.params}},{binding:1,resource:r},{binding:2,resource:{buffer:this.dispatch}}]}));let i=this.previous;i&&t.every((e,t)=>e===i[t])||(this.surface=this.device.createBindGroup({label:`Earth maps and sky`,layout:this.paint.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.params}},{binding:3,resource:r},{binding:4,resource:this.sampler},{binding:5,resource:this.periodic},...t.map((e,t)=>({binding:t+6,resource:e}))]}),this.previous=t)}release(){this.target=this.check=this.surface=this.previous=this.flight=void 0}encode(e,t,n,r){let i=t.sky.planets.get(`earth`),a=i?.material.uniforms;if(!i?.visible||!a||t.flight.s.primary!==`earth`||t.studio||t.aperture||t.gallery||t.flight.jump||!(a.c.value>0&&a.c.value<399)){this.release();return}let o=this.data,s=(e,t,n,r)=>{o[e]=t.dot(a.axisX.value)*n,o[e+1]=t.dot(a.axisY.value)*n,o[e+2]=t.dot(a.axisZ.value)*n,o[e+3]=r};a.eye.value.toArray(o,0),o[3]=a.c.value,s(4,a.uLook.value,1,a.flatten.value),s(8,a.uRight.value,a.uSize.value.x,2*a.uSize.value.x/n.width),s(12,a.uUp.value,a.uSize.value.y,2*a.uSize.value.y/n.height),a.light.value.toArray(o,16),o[19]=a.exposure.value,a.tileOrigin.value.toArray(o,20),o[22]=a.tileBody.value===0?a.tileWeight.value:0,o[23]=a.weatherTime.value/86400,a.shadowCount.value>0?a.casters.value[0].toArray(o,24):o.fill(0,24,28),a.shadowSource.value.toArray(o,28),o[32]=a.altitude.value*.001,o[33]=a.radius.value*.001,o[34]=+a.detail.value,o[35]=a.simTime.value,a.launchSite.value.toArray(o,36),o[39]=a.launchWeather.value;let c=[a.albedo,a.weather,a.ocean,a.localTile,a.randomMap].map(e=>this.textures.get(e.value).view),l=i.material.defines.VOLUME,u=this.textures.get(l?a.droplets.value:null,`3d`).view;c.push(r.field(i.material).view,u,this.textures.get(l?a.solarDepth.value:null).view,l&&r.billows?r.billows.view:u,this.textures.get(l?a.rayOffsets.value:null).view),this.bind(n,c,t.flight),this.device.queue.writeBuffer(this.params,0,o);let d=e.beginComputePass({label:`Earth surface continuity`});d.setPipeline(this.scan),d.setBindGroup(0,this.check),d.dispatchWorkgroups(Math.ceil(n.width/64),Math.ceil(n.height/64)),d.setPipeline(this.paint),d.setBindGroup(0,this.surface),d.dispatchWorkgroupsIndirect(this.dispatch,0),d.end()}dispose(){this.release(),this.params.destroy(),this.dispatch.destroy()}},ld=`// The sky has not been composited with the spacecraft yet. Inspect a sparse
// grid of footprint interiors, then dispatch a single replacement over the
// whole visible Earth only when the original pass has a damaged region.
// Sky and output are the same texture in separate dispatches.
struct Earth {
 eye:vec4f, look:vec4f, right:vec4f, up:vec4f,
 sun:vec4f, tile:vec4f, moon:vec4f, source:vec4f,
 // Altitude and equatorial radius (km), detail switch and flight seconds.
 air:vec4f,
 // Launch camera's east, south, elapsed seconds and coastal weather switch.
 coast:vec4f,
}
@group(0) @binding(0) var<uniform> earth:Earth;
@group(0) @binding(1) var sky:texture_2d<f32>;
@group(0) @binding(2) var<storage,read_write> groupsX:atomic<u32>;
@group(0) @binding(3) var outputSky:texture_storage_2d<rgba16float,write>;
@group(0) @binding(4) var plateSampler:sampler;
@group(0) @binding(5) var periodic:sampler;
@group(0) @binding(6) var landMap:texture_2d<f32>;
@group(0) @binding(7) var weatherMap:texture_2d<f32>;
@group(0) @binding(8) var oceanMap:texture_2d<f32>;
@group(0) @binding(9) var regionMap:texture_2d<f32>;
@group(0) @binding(10) var noiseMap:texture_2d<f32>;
@group(0) @binding(11) var flowMap:texture_2d<f32>;
@group(0) @binding(12) var cells:texture_3d<f32>;
@group(0) @binding(13) var solarDepth:texture_2d<f32>;
@group(0) @binding(14) var billows:texture_3d<f32>;
@group(0) @binding(15) var offsets:texture_2d<f32>;

fn viewRay(id:vec2u,size:vec2u)->vec3f {
 let pixel=(vec2f(id)+.5)/vec2f(size);
 return normalize(earth.look.xyz+(2.*pixel.x-1.)*earth.right.xyz+(1.-2.*pixel.y)*earth.up.xyz);
}
fn flatten()->vec3f {return vec3f(1.,earth.look.w,1.);}
fn intersection(ray:vec3f,height:f32)->f32 {
 let along=-dot(earth.eye.xyz,ray);
 let c=earth.eye.w-height*(2.+height);
 let disc=along*along-dot(ray,ray)*c;
 if(along<=0.||disc<=0.||c<=0.){return -1.;}
 return c/(along+sqrt(disc));
}
fn damaged(id:vec2u)->bool {
 let rgb=textureLoad(sky,id,0).rgb;
 let exponent=bitcast<vec3u>(rgb)&vec3u(0x7f800000u);
 // Even night-side oceans receive ambient light and airglow. Account for
 // exposure reduction during entry. Hot plasma is a separate foreground.
 return any(exponent==vec3u(0x7f800000u))||all(rgb<=vec3f(earth.sun.w*(3./255.)));
}
@compute @workgroup_size(8,8)
fn inspectSurface(@builtin(global_invocation_id) id:vec3u) {
 let size=textureDimensions(sky);
 if(earth.eye.w<=0.||any(id.xy*8u>=size)){return;}
 let pixel=min(id.xy*8u+vec2u(3),size-vec2u(2));
 if(!damaged(pixel)){return;}
 let ray=viewRay(pixel,size)*flatten();
 if(intersection(ray,0.)<=0.){return;}
 // Isolated outliers and the black sky immediately next to the limb
 // must not change the renderer for a whole flight.
 let next=pixel+vec2u(1);
 if(!damaged(next)||!damaged(vec2u(pixel.x,next.y))||!damaged(vec2u(next.x,pixel.y))){return;}
 if(intersection(viewRay(next,size)*flatten(),0.)<=0.){return;}
 atomicStore(&groupsX,(size.x+7u)/8u);
}

// Independent, explicit-level shading. No quad derivatives or samples from
// the damaged image are used to reconstruct Earth.
fn globe(p:vec3f)->vec2f {
 let n=normalize(p);
 let x=select(n.x,1.e-7,abs(n.x)<1.e-7);
 return vec2f(.5+atan2(n.z,x)*.15915494,.5+asin(clamp(n.y,-1.,1.))*.31830989);
}
fn plate(map:texture_2d<f32>,uv:vec2f,span:vec2f)->vec4f {
 let texels=span*vec2f(textureDimensions(map));
 let level=min(f32(textureNumLevels(map)-1u),log2(max(1.,max(texels.x,texels.y))));
 return textureSampleLevel(map,plateSampler,vec2f(fract(uv.x),clamp(uv.y,.001,.999)),level);
}
fn regional(uv:vec2f,span:vec2f)->vec4f {
 let local=vec2f(fract(uv.x-earth.tile.x),uv.y-earth.tile.y)*vec2f(6.,3.);
 let edge=abs(local-.5);
 let weight=earth.tile.z*(1.-smoothstep(.41,.498,max(edge.x,edge.y)));
 if(weight<=0.){return vec4f(0.);}
 let tex=plate(regionMap,local,span*vec2f(6.,3.));
 return vec4f(tex.rgb,weight);
}
fn atlas(uv:vec2f,span:vec2f)->f32 {
 let base=plate(weatherMap,uv,span).r;
 if(earth.tile.z<=0.){return base;}
 let local=vec2f(fract(uv.x-earth.tile.x),uv.y-earth.tile.y)*vec2f(6.,3.);
 let edge=abs(local-.5);
 let weight=earth.tile.z*(1.-smoothstep(.41,.498,max(edge.x,edge.y)));
 if(weight<=0.){return base;}
 let cloud=plate(regionMap,local,span*vec2f(6.,3.)).a;
 return mix(base,saturate((cloud-.156863)*1.187),weight);
}
fn noise(point:vec2f,span:f32)->f32 {
 return textureSampleLevel(noiseMap,periodic,fract(point/256.),clamp(log2(max(1.,span)),0.,8.)).x;
}
fn volumeNoise(point:vec3f)->f32 {
 let i=floor(point);
 let f=smoothstep(vec3f(0.),vec3f(1.),fract(point));
 let p=i.xy+f.xy+vec2f(37.,17.)*i.z;
 return mix(noise(p+.5,1.),noise(p+vec2f(37.5,17.5),1.),f.z);
}
fn turbulence(uv:vec2f,span:vec2f,scale:f32,offset:f32)->f32 {
 let p=uv*scale+offset;
 let size=scale*max(span.x,.52*span.y);
 let warp=textureSampleLevel(noiseMap,periodic,fract(p*vec2f(.0006,.0003)),max(0.,log2(max(1.,size*.154)))).gb;
 let a=p*vec2f(1.,.52)+4.*warp;
 let rotate=mat2x2f(1.63,-1.31,1.31,1.63);
 let b=rotate*a;
 let c=rotate*b;
 let d=rotate*c;
 return .5*noise(a,size)+.25*noise(b,size*2.09)+.14*noise(c,size*4.37)+.075*noise(d,size*9.13)+.035*noise(rotate*d,size*19.08);
}
fn cloudDetail(uv:vec2f,span:vec2f)->f32 {
 let cover=atlas(uv,span);
 if(earth.air.z<.5){
  let q=uv*vec2f(7823.,3947.);
  let size=max(7823.*span.x,3947.*span.y);
  let cell=noise(q,size);
  let tuft=noise(q*4.3+cell*.71,size*4.3);
  let ripple=noise(q*13.9+tuft*1.6,size*13.9);
  return saturate(cover+(.49*cell+.35*tuft+.25*ripple-.53)*(1.-smoothstep(270.,1750.,earth.air.x))*smoothstep(0.,.28,cover));
 }
 let f=turbulence(uv,span,26400.,0.);
 let tuft=turbulence(uv,span,78200.,f*1.6);
 let cell=turbulence(uv,span,8700.,f*1.4);
 let detail=.81*(f-.5)+.69*(tuft-.52)+.63*(cell-.44);
 return saturate(cover+detail*min(1.,.51+2.*cover)*smoothstep(.004,.19,cover)+.17*smoothstep(.64,.81,tuft)*smoothstep(.4,.69,cell));
}
fn jet(phi:f32)->f32 {
 let a=(abs(phi)-.72)*4.3;
 let b=(abs(phi)-1.34)*6.;
 return -9.-5.*cos(phi*13.)+43.*exp(-a*a)-12.*exp(-b*b);
}
fn swirl(uv:vec2f,center:vec2f,axes:vec2f,phase:f32)->vec2f {
 let p=(fract(uv-center+.5)-.5)/axes;
 let r=length(p);
 if(r>=1.08){return uv;}
 let angle=mix(phase,.31*sin(phase)+.076*sin(phase*2.+7.*r),smoothstep(.46,1.03,r));
 let q=mat2x2f(cos(angle),sin(angle),-sin(angle),cos(angle))*p;
 return uv+(q-p)*axes*(1.-smoothstep(.24,1.15,r*r));
}
fn drift(uv:vec2f,age:f32)->vec2f {
 let t=earth.tile.w;
 let phi=3.14159265*(uv.y-.5);
 let u=vec2f(cos(6.2831853*uv.x),sin(6.2831853*uv.x));
 let eddy=textureSampleLevel(noiseMap,periodic,u*.024+vec2f(phi*.093,t*.002),0.).gb-.5;
 let wave=sin(phi*16.+u.y*4.+t*.81);
 let wind=vec2f((jet(phi)+eddy.x*12.)*.002156/max(.22,cos(phi)),(.57*wave+eddy.y)*.019);
 let a=uv-wind*age+vec2f(.00067*cos(t*5.2+phi*14.),.0012*sin(t*4.6+u.x*13.));
 let b=swirl(a,vec2f(.713,.676),vec2f(.046,.068),-t*1.94);
 let c=swirl(b,vec2f(.294,.634),vec2f(.031,.061),-t*2.83);
 return swirl(c,vec2f(.842,.331),vec2f(.041,.065),t*2.22);
}
fn clouds(pc:vec2f,shadow:vec2f,offset:vec2f,span:vec2f,age:f32)->vec3f {
 let uv=drift(pc,age);
 let ahead=.64*atlas(uv+.4*offset,span)+.3*atlas(uv+1.34*offset,span);
 return vec3f(cloudDetail(uv,span),atlas(drift(shadow,age),span),ahead);
}
// Match the secondary jet and its displaced shadow in weather.frag.
fn cirrusPair(top:vec2f,offset:vec2f,span:vec2f,age:f32)->vec2f {
 let phi=3.14159265*(top.y-.5);
 let theta=6.2831853*top.x;
 let wave=sin(21.*phi+3.3*sin(theta)+7.7*cos(theta)+earth.tile.w*3.024);
 let speed=jet(phi);
 let jump=clamp(speed*.16,-1.,1.)*7.+.55*speed;
 let high=top-vec2f((speed+jump)*.002156/max(.24,cos(phi)),.009*wave)*age+vec2f(.0038*wave,.0015);
 return vec2f(atlas(high,span),atlas(high+1.87*offset,span));
}
fn advected(uv:vec2f)->vec3f {
 let f=textureSampleLevel(flowMap,plateSampler,vec2f(fract(uv.x),saturate(uv.y)),0.);
 return (2.*f.xyz-1.)*f.a;
}
fn adjustCloud(cover:f32,tracer:f32)->f32 {
 let edge=smoothstep(.018,.19,cover)*(1.-smoothstep(.76,1.,cover));
 return saturate(cover+.24*tracer*edge);
}
fn sunVisibility(hit:vec3f)->f32 {
 if(earth.moon.w<=0.){return 1.;}
 let point=hit/flatten();
 let axis=normalize(earth.sun.xyz-earth.source.y*point);
 let offset=earth.moon.xyz-point;
 let depth=dot(offset,axis);
 if(depth<=0.){return 1.;}
 let spread=max(.00001,depth*earth.source.x);
 return smoothstep(earth.moon.w-spread,earth.moon.w+spread,length(offset-depth*axis));
}
// Integrate the sunward transmission table along the actual ray. A
// surface seen through hundreds of kilometres of air should converge
// toward the same sky colour as a ray just above the horizon.
fn airLight(ground:vec3f,view:vec3f,path:f32,visibility:f32)->vec3f {
 let h=max(0.,earth.air.x);
 let n=normalize(earth.eye.xyz/flatten());
 let elev=dot(view,n);
 let sunH=dot(n,earth.sun.xyz);
 let day=visibility*smoothstep(-.125,.13,sunH);
 let ca=clamp(dot(view,earth.sun.xyz),-1.,1.);
 let phaseR=.0596831*(1.+ca*ca);
 let phaseM=.0286479/pow(max(.04,1.64-1.6*ca),1.5);
 let rv=6371.+h;
 let bias=clamp(elev*8.,-1.,1.)*.92;
 var through=vec3f(1.);
 var skyLight=vec3f(0.);
 var start=0.;
 for(var i=1;i<=10;i++){
  let u=f32(i)*.1;
  let stop=path*u*(1.-bias*(1.-u));
  let t=.5*(start+stop);
  let ds=stop-start;
  start=stop;
  let r=sqrt(max(1.,rv*rv+t*(2.*rv*elev+t)));
  let alt=max(0.,r-6371.);
  let solar=clamp((rv*sunH+t*ca)/r,-1.,1.);
  let ray=vec3f(.005802,.013558,.0331)*exp(-alt*.125);
  let dust=exp(-min(70.,alt/1.2));
  let ozone=max(0.,1.-abs(alt-25.)/15.);
  let ext=ray+.008396*dust+ozone*vec3f(.000650,.001881,.000085);
  let attenuation=exp(-.5*ds*ext);
  let uv=vec2f(.5+.5*sign(solar)*sqrt(abs(solar)),sqrt(saturate(alt/106.)));
  let trans=textureSampleLevel(solarDepth,plateSampler,(uv*vec2f(383.,95.)+.5)/vec2f(384.,96.),0.).rgb;
  let light=trans*trans*visibility*(phaseR*ray+.003996*phaseM*dust)+vec3f(.009,.013,.024)*day*(ray+.003996*dust);
  through*=attenuation;
  skyLight+=ds*through*light;
  through*=attenuation;
 }
 let glow=vec3f(.00046,.00174,.0023)*exp(-6.*abs(elev))*(1.-day);
 let haze=1.-exp(-skyLight*vec3f(12.6,13.8,15.2))+vec3f(.00021,.00058,.0013)*(1.-through)+glow;
 return sqrt(max(vec3f(0.),haze+ground*ground*through));
}
// Match the launch window's shallow cumulus, aerosol band and clear pad.
fn coastalClouds(under:vec3f,view:vec3f,path:f32,n:vec3f,visibility:f32,jitter:vec4f)->vec3f {
 let h=earth.air.x;
 if(h>=23.){return under;}
 let east=normalize(vec3f(-n.z,1.e-7,n.x));
 let south=cross(east,n);
 let ray=vec3f(dot(view,east),dot(view,south),dot(view,n));
 let light=earth.sun.xyz;
 let sun=vec3f(dot(light,east),dot(light,south),dot(light,n));
 let day=visibility*smoothstep(-.088,.14,sun.z);
 let dusk=1.-smoothstep(.045,.41,sun.z);
 let mist=(vec3f(.83,.88,.938)*day+vec3f(.018,.026,.049))*mix(vec3f(1.),vec3f(1.35,.86,.625),dusk);
 let skyColour=mix(under,mist,.54*exp(-19.*abs(ray.z)-.235*h));
 if(h<1.01){return skyColour;}
 let a=max(0.,(h-4.8)/max(.01,-ray.z));
 let b=min(path,(h-.96)/max(.001,-ray.z));
 if(b<=a){return skyColour;}
 let time=earth.coast.z;
 let wind=vec2f(4.87,-1.23)*time*.001;
 let lengthKm=b-a;
 let steps=select(16,24,earth.air.z>.5)+select(0,6,lengthKm>16.);
 let stride=lengthKm/f32(steps);
 let bias=.54*smoothstep(7.,32.,lengthKm);
 let side=smoothstep(-.2,.7,dot(sun,ray));
 var through=1.;
 var rgb=vec3f(0.);
 for(var i=0;i<steps;i++){
  let q=(f32(i)+.5+.49*jitter[i&3])/f32(steps);
  let t=a+lengthKm*q*(1.+bias*(q-1.));
  let z=h+t*ray.z+t*t*(1.-ray.z*ray.z)*.00007848;
  if(z<1.01||z>4.8){continue;}
  let ground=earth.coast.xy+ray.xy*t;
  let xy=ground-wind-vec2f(.24*z,.084*sin(z*1.6));
  let p=vec3f(xy,z)+vec3f(3.21,6.51,-1.47);
  let coastalArea=volumeNoise(vec3f(p.xy*.108,.17));
  let base=p*.383+vec3f(.23*coastalArea,.46*coastalArea,-time*.001);
  let mass=volumeNoise(base);
  let uv=p*.116+mass*.039;
  let loft=textureSampleLevel(cells,periodic,uv,clamp(stride*.39-.27,0.,1.5)).rg;
  let cushion=.44*coastalArea+.32*mass+.24*loft.x;
  let bottom=1.36+.32*(mass-.5)+.19*(loft.g-.5);
  let lid=bottom+.23+3.01*smoothstep(.42,.78,cushion);
  let rise=smoothstep(bottom-.23,bottom+.24,z);
  let weight=rise*(1.-smoothstep(lid-.46,lid+.19,z))*smoothstep(1.75,4.7,length(ground));
  if(weight<.003||cushion<.354){continue;}
  let wisps=textureSampleLevel(cells,periodic,p.yzx*.46+loft.x*.056+time*.00023,clamp(t*.042-.48,0.,2.8)).rg;
  let body=cushion+.129*(loft.y-.5)+dot(vec2f(.119,.078),wisps-.5);
  let density=weight*smoothstep(.496,.649,body);
  if(density<.001){continue;}
  let high=smoothstep(bottom,lid+.01,z);
  let cover=textureSampleLevel(cells,periodic,uv+sun*.048,.5).rg;
  let nearby=saturate(body*1.4+dot(cover-loft,vec2f(.88,.16))-.34);
  let shadow=saturate(.46+nearby*.81+(volumeNoise(base+sun*.51)-mass)*1.31-.53*high-.18*rise);
  let lit=mix(vec3f(1.055,1.036,.993),vec3f(.394,.488,.614),shadow)*(.86+.25*high+.085*wisps.y);
  let scatter=vec3f(.32,.259,.166)*pow(max(.0001,dot(sun,ray)),8.)*(1.-shadow)*(1.-shadow)+.047*side;
  let tint=(lit+scatter)*mix(vec3f(1.),vec3f(1.28,.764,.567),dusk)*day+vec3f(.018,.025,.048)*(1.-day);
  let cloud=mix(tint,mix(mist,skyColour,.42),1.-exp(-.021*t));
  let opacity=through*(1.-exp(-density*stride*(1.+bias*(2.*q-1.))*2.15));
  rgb+=opacity*cloud;
  through-=opacity;
  if(through<.012){break;}
 }
 return mix(skyColour,skyColour*through+rgb,1.-smoothstep(8.,23.,h));
}
// In the last kilometres keep the same body-fixed cloud coordinates,
// moving wind and sampling offsets as the terrestrial flight view.
fn lowClouds(under:vec3f,view:vec3f,path:f32,visibility:f32,id:vec2u)->vec3f {
 let h=max(0.,earth.air.x);
 if(h>=29.){return under;}
 let n=normalize(earth.eye.xyz/flatten());
 let jitter=textureLoad(offsets,id%textureDimensions(offsets),0)-.5;
 if(earth.coast.w>.5){return coastalClouds(under,view,path,n,visibility,jitter);}
 if(h<.49){return under;}
 let slope=-dot(n,view);
 let first=max(0.,(h-10.)/max(slope,.02));
 var last=min(path,first+min(130.,10./max(slope,.075)));
 if(slope>.035){last=min(last,(h-.4)/slope+1.);}
 if(last<=first){return under;}
 let steps=select(15,25,earth.air.z>.5)+select(0,5,last-first>47.);
 let stepKm=(last-first)/f32(steps);
 let bias=.72*smoothstep(14.,106.,last-first)*(1.-smoothstep(2.,11.,h));
 let here=globe(n);
 let age=earth.tile.w/1.14;
 let a=fract(age+.5)-.5;
 let coverA=plate(weatherMap,drift(here,1.14*a),vec2f(0.)).r;
 let coverB=plate(weatherMap,drift(here,1.14*(fract(age)-.5)),vec2f(0.)).r;
 let flow=advected(here);
 let coverage=adjustCloud(mix(coverA,coverB,smoothstep(.15,.35,abs(a))),flow.x+.24*flow.y);
 let sun=earth.sun.xyz;
 let day=visibility*smoothstep(-.12,.2,dot(n,sun));
 let east=normalize(vec3f(-n.z,.000001,n.x));
 let driftKm=east*jet(asin(clamp(n.y,-1.,1.)))*earth.air.w*.001;
 let center=n*(earth.air.y+h)-driftKm;
 var rgb=vec3f(0.);
 var through=1.;
 for(var i=0;i<steps;i++){
  let shift=fract(jitter[i&3]+f32(i)*.618034)-.5;
  let phase=(f32(i)+.5+mix(.28,.52,smoothstep(.64,3.8,stepKm))*shift)/f32(steps);
  let t=first+(last-first)*phase*(1.+bias*(phase-1.));
  let ds=stepKm*(1.+bias*(2.*phase-1.));
  let z=h+t*(-slope+.5*t*(1.-slope*slope)/6371.);
  if(z<.49||z>10.){continue;}
  var p=(center+t*view)*.16;
  p.y+=.19*sin(earth.air.w*.0014+p.x*.42);
  let cell=volumeNoise(p*.44);
  let mass=volumeNoise(p*1.12+cell*.61);
  let bubble=volumeNoise(p*3.48+mass*1.9+vec3f(.0005,.0015,0.)*earth.air.w);
  let coord=p*.251+vec3f(.047*mass,.024*bubble,.02*cell);
  let plume=textureSampleLevel(cells,periodic,coord,clamp((ds-.92)*.27,0.,1.75)).rg;
  let wisps=textureSampleLevel(cells,periodic,4.*coord.zxy+.061*bubble,clamp(t*.022,0.,3.)).g;
  let nativeWeight=1.-smoothstep(27.,116.,t);
  let level=clamp(log2(max(1.,ds*2.7)),0.,4.);
  let local=1.48*coord+vec3f(.37,.13,.61);
  let tufts=textureSampleLevel(billows,periodic,local,level)-.5;
  let massMix=.398*cell+.21*mass+.098*bubble+dot(plume,vec2f(.169,.085))+.04*wisps;
  let chaos=massMix+nativeWeight*dot(tufts.rgb,vec3f(.148,-.123,.067));
  let lid=2.1+6.*smoothstep(.29,.82,cell)+2.4*(mass-.48)+dot(plume-.5,vec2f(1.17,.83))+nativeWeight*dot(tufts.rb,vec2f(1.12,.39));
  let bottom=.96+(bubble-.45)*.38;
  let layer=smoothstep(bottom,bottom+.72,z)*(1.-smoothstep(lid-1.31,lid+.58,z));
  let density=layer*saturate((chaos-.558+.15*coverage)*7.1);
  if(density<.001){continue;}
  let shadow=textureSampleLevel(cells,periodic,coord+.063*sun,0.).rg;
  let occlusion=1.24*(cell-volumeNoise(p*.44+sun*.174))+1.05*(mass-volumeNoise(p*1.12+cell*.61+sun*.37));
  let shadeBase=saturate(.50+occlusion+.22*(bubble-.5)+.49*(z/max(.49,lid)-.61)+dot(plume-shadow,vec2f(.79,.23))+.14*(wisps-.5));
  let relief=textureSampleLevel(billows,periodic,local+.088*sun,level+.21)-.5;
  let shade=saturate(shadeBase+nativeWeight*(dot(tufts.rg-relief.rg,vec2f(.81,-.39))-.17*relief.a+.09*tufts.b));
  let lit=mix(vec3f(.257,.326,.403),vec3f(1.,.983,.95),shade)*(.86+.262*wisps);
  let cloud=mix(lit,vec3f(.761,.839,.94),1.-exp(-t*.016))*(.052+.99*day);
  let opacity=through*(1.-exp(-density*ds*1.47));
  rgb+=opacity*cloud;
  through-=opacity;
  if(through<.01){break;}
 }
 return mix(under,under*through+rgb,1.-smoothstep(9.,29.,h));
}

fn earthColour(view:vec3f,ray:vec3f,distance:f32,id:vec2u)->vec3f {
 let point=earth.eye.xyz+distance*ray;
 let normal=normalize(point*flatten());
 let glancing=clamp(-dot(normal,view),.045,1.);
 let uv=globe(point);
 let width=distance*max(earth.right.w,earth.up.w)/sqrt(glancing);
 let span=width*vec2f(.15915494/max(.07,length(point.xz)),.31830989);
 let mask=plate(oceanMap,uv,span).rg;
 let detail=regional(uv,span);
 let albedo=mix(plate(landMap,uv,span).rgb,detail.rgb,detail.a);
 let water=smoothstep(.26,.8,mask.r);
 let land=mix(albedo,vec3f(.014,.028,.095),water*(1.-smoothstep(.05,.13,albedo.g))*.83);
 let sea=vec3f(.011,.064,.148)+land*vec3f(.47,.67,.73);
 let terrain=mix(land*vec3f(1.04,1.1,1.14),sea,water);
 let sun=earth.sun.xyz;
 let mu=dot(normal,sun);
 let visibility=sunVisibility(point);
 let day=visibility*smoothstep(-.105,.27,mu);
 let sunlight=mix(vec3f(1.,.48,.21),vec3f(1.,.99,1.),smoothstep(-.10,.26,mu));
 let lights=vec3f(1.,.56,.205)*2.1*pow(max(.0000001,mask.g),.85)*(1.-smoothstep(-.17,.08,mu));
 let path=distance*earth.air.y;
 let h=earth.air.x;
 let above=smoothstep(8.5,27.,h);
 let deck=intersection(ray,.00097);
 var weather=vec3f(0.);
 var cloudSun=mu;
 if(deck>0.){
  let cloudN=normalize(earth.eye.xyz+deck*ray);
  cloudSun=dot(cloudN,sun);
  let pc=globe(cloudN);
  let shadow=globe(point+sun*.00106/max(mu,.14));
  let offset=fract(globe(cloudN+sun*.0035)-pc+.5)-.5;
  let age=earth.tile.w/1.14;
  let a=fract(age+.5)-.5;
  let b=fract(age)-.5;
  let blend=smoothstep(.15,.35,abs(a));
  let cloudSpan=span*deck/distance;
  let ageA=1.14*select(a,b,blend>.5);
  let ageB=1.14*select(b,a,blend>.5);
  weather=clouds(pc,shadow,offset,cloudSpan,ageA);
  let other=min(blend,1.-blend);
  if(other>.001){weather=mix(weather,clouds(pc,shadow,offset,cloudSpan,ageB),other);}
  var thin=vec2f(0.);
  let high=intersection(ray,.00187);
  if(high>0.){
   let top=globe(earth.eye.xyz+high*ray);
   let displacement=fract(shadow-pc+.5)-.5;
   thin=cirrusPair(top,displacement,cloudSpan,ageA);
   if(other>.001){thin=mix(thin,cirrusPair(top,displacement,cloudSpan,ageB),other);}
   weather.x+=.234*smoothstep(.16,.76,thin.x)*(1.-weather.x);
  }
  let relief=1.-smoothstep(27.,152.,width*earth.air.y);
  let air=advected(pc)*relief;
  let shade=advected(shadow)*relief;
  weather.x=adjustCloud(weather.x,air.x+.21*air.y);
  weather.x+=.14*smoothstep(.14,.66,air.z)*smoothstep(.03,.38,thin.x)*(1.-weather.x);
  weather.y=adjustCloud(weather.y,shade.x+.17*shade.y)+.114*adjustCloud(thin.y,shade.z);
 }
 let shade=smoothstep(.03,.67,weather.y);
 let reflection=saturate(dot(normal,(sun-view)/max(.0001,length(sun-view))));
 let glint=.55*exp(-min(70.,104.*(1.-reflection)))+.5*exp(-min(70.,920.*(1.-reflection)));
 let diffuse=terrain*(.63+.59*sqrt(saturate(mu)));
 let specular=sunlight*vec3f(1.,.89,.71)*glint*water*(1.38-glancing);
 let surface=(diffuse+specular)*sunlight*day*(1.-.68*shade)+terrain*.038+lights+vec3f(.008,.015,.029)*(1.-day);
 let bright=saturate(.71+.94*weather.x-weather.z);
 let tint=sunlight*(.52+.70*bright)*(.69+.44*sqrt(saturate(cloudSun)));
 let paint=mix(vec3f(.029,.039,.066),tint,visibility*smoothstep(-.13,.22,cloudSun))+.18*lights;
 let density=1.-exp(-3.85*pow(max(1.e-7,weather.x),1.39));
 let colour=mix(surface,paint,density*above);
 let horizon=1.-glancing;
 let haze=mix(vec3f(.156,.409,.81),vec3f(.39,.73,1.04),smoothstep(.59,.98,horizon));
 let terminator=visibility*smoothstep(-.21,.19,mu);
 let air=mix(vec3f(.011,.026,.057),haze,terminator)+vec3f(.30,.051,.003)*(1.-smoothstep(0.,.16,abs(mu+.052)))*horizon;
 let upper=smoothstep(27.,98.,h);
 var scene=mix(colour,air,(1.-exp(-.108*min(1.,path/20.)/glancing))*upper);
 scene+=vec3f(.15,.26,.34)*pow(max(.0001,horizon),14.)*terminator*upper;
 if(h<98.){
  let skyLight=airLight(scene,view,path,visibility);
  scene=mix(scene,lowClouds(skyLight,view,path,visibility,id),1.-upper);
 }
 return saturate(earth.sun.w*scene);
}
@compute @workgroup_size(8,8)
fn restoreSurface(@builtin(global_invocation_id) id:vec3u) {
 let size=textureDimensions(outputSky);
 if(earth.eye.w<=0.||any(id.xy>=size)){return;}
 let view=viewRay(id.xy,size);
 let ray=view*flatten();
 let distance=intersection(ray,0.);
 if(distance<=0.){return;}
 let rgb=earthColour(view,ray,distance,id.xy);
 textureStore(outputSky,id.xy,vec4f(rgb,1.));
}
`,ud=`// The sky is calibrated in display RGB with a little extra headroom for
// point emitters. Hull and terrain are linear, premultiplied by coverage.
// Retain both in 16-bit float until the final exposure and transfer.
struct Lens {
 interval: f32, compensation: f32, metering: f32, scatter: f32,
 levels: f32, msaa: f32, volume: f32, refine: f32,
 outputSize: vec2f,
 grade: f32, thermalTime: f32,
}
@group(0) @binding(0) var sky: texture_2d<f32>;
@group(0) @binding(1) var local: texture_2d<f32>;
@group(0) @binding(2) var linearFilter: sampler;
@group(0) @binding(3) var destination: texture_storage_2d<rgba16float, write>;
@group(0) @binding(4) var pyramid: texture_2d<f32>;
@group(0) @binding(5) var<uniform> lens: Lens;
@group(0) @binding(6) var<storage,read_write> memory: vec4f;
@group(0) @binding(7) var<uniform> pupil: vec4f;

// Only used for a large exported photograph. Composite linear light and
// coverage together before lens effects, tone mapping and display transfer.
override shutterWeight: f32 = 1.;
@fragment
fn accumulate(@builtin(position) p:vec4f)->@location(0) vec4f {
 return textureLoad(local,vec2i(p.xy),0)*shutterWeight;
}

// A failed sample outside the planet must never poison the exposure history.
fn cleanSky(raw:vec3f)->vec3f {
 let exponent=bitcast<vec3u>(raw)&vec3u(0x7f800000u);
 return select(vec3f(0.),raw,all(exponent!=vec3u(0x7f800000u)));
}

fn measure(p:vec2f) -> vec4f {
 let craft=textureSampleLevel(local,linearFilter,p,0.);
 let space=clamp(cleanSky(textureSampleLevel(sky,linearFilter,p,0.).rgb),vec3f(0.),vec3f(18.));
 let luminous=space*(.035+space*(.67+.295*min(space,vec3f(1.))));
 let radiance=min(luminous*(1.-clamp(craft.a,0.,1.))+max(vec3f(0.),craft.rgb),vec3f(30.));
 let luma=dot(radiance,vec3f(.2126,.7152,.0722));
 let peak=max(max(radiance.r,radiance.g),radiance.b);
 return vec4f(radiance*smoothstep(.70,1.72,peak),log(1.+6.*luma));
}
@compute @workgroup_size(8,8)
fn meter(@builtin(global_invocation_id) id:vec3u){
 let size=textureDimensions(destination);
 if(any(id.xy>=size)){return;}
 let p=(vec2f(id.xy)+.5)/vec2f(size);
 let d=vec2f(.96)/vec2f(textureDimensions(local));
 let f=vec2f(d.x,-d.y);
 textureStore(destination,id.xy,.25*(measure(p-d)+measure(p+d)+measure(p-f)+measure(p+f)));
}
@compute @workgroup_size(8,8)
fn reduce(@builtin(global_invocation_id) id:vec3u){
 let size=textureDimensions(destination);
 if(any(id.xy>=size)){return;}
 // A mip is either 2N or 2N+1 texels across. For an odd axis the exact
 // area weights are (1-i/N), 1 and (i+1)/N. Combine the first two with
 // linear filtering, then sample the third separately. This conserves
 // energy even in the final 3-to-1 reduction and along a 1-pixel edge.
 let source=textureDimensions(pyramid);
 let odd=vec2f(source-min(source,2u*size));
 let i=vec2f(id.xy);
 let partial=odd*i/vec2f(size);
 let t=odd*(i+1.)/vec2f(source);
 let a=(2.*i+.5+1./(2.-partial))/vec2f(source);
 let b=(2.*i+2.5)/vec2f(source);
 var sum=textureSampleLevel(pyramid,linearFilter,a,0.);
 if(odd.x>0.){sum=mix(sum,textureSampleLevel(pyramid,linearFilter,vec2f(b.x,a.y),0.),t.x);}
 if(odd.y>0.){
  var row=textureSampleLevel(pyramid,linearFilter,vec2f(a.x,b.y),0.);
  if(odd.x>0.){row=mix(row,textureSampleLevel(pyramid,linearFilter,b,0.),t.x);}
  sum=mix(sum,row,t.y);
 }
 textureStore(destination,id.xy,sum);
}
@compute @workgroup_size(1)
fn adapt(){
 let center=textureSampleLevel(pyramid,linearFilter,vec2f(.5),max(0.,lens.levels-3.)).w;
 let wide=textureSampleLevel(pyramid,linearFilter,vec2f(.5),lens.levels-1.).w;
 let brightness=(exp(mix(wide,center,.35))-1.)/6.;
 let desired=pow(clamp(.164/(.045+brightness),.249,3.8),.32);
 let previous=select(desired,memory.x,bitcast<u32>(memory.x)<0x7f800000u&&memory.x>0.);
 let rate=select(2.08,.69,desired>previous);
 let a=1.-exp(-max(0.,lens.interval)*rate);
 let corrected=select(mix(previous,desired,a),desired,lens.interval<0.);
 memory=vec4f(mix(1.,corrected,lens.metering),brightness,center,1.);
}

@vertex
fn triangle(@builtin(vertex_index) n:u32)->@builtin(position) vec4f{
 let points=array<vec2f,3>(vec2f(-1.,-1.),vec2f(3.,-1.),vec2f(-1.,3.));
 return vec4f(points[n],0.,1.);
}

fn aces(x:vec3f)->vec3f{
 let m=mat3x3f(vec3f(.59719,.07600,.02840),vec3f(.35458,.90834,.13383),vec3f(.04823,.01566,.83777));
 let v=mat3x3f(vec3f(1.60475,-.10208,-.00327),vec3f(-.53108,1.10813,-.07276),vec3f(-.07367,-.00605,1.07602));
 let s=m*(x*1.73333333);
 let a=s*(s+.0245786)-.000090537;
 let b=s*(.983729*s+.432951)+.238081;
 return saturate(v*(a/b));
}
fn linear(c:vec3f)->vec3f{
 let v=saturate(c);
 return select(pow((v+.055)/1.055,vec3f(2.4)),v/12.92,v<=vec3f(.04045));
}
fn srgb(c:vec3f)->vec3f{
 let v=max(vec3f(0.),c);
 return select(1.055*pow(v,vec3f(.41666667))-.055,12.92*v,v<=vec3f(.0031308));
}
fn foreground(p:vec2f)->vec4f{
 return textureSampleLevel(local,linearFilter,p,0.);
}
fn density(c:vec4f)->f32{
 return .6*c.a+min(1.5,dot(c.rgb,vec3f(.23,.66,.11)));
}
// Separable Catmull-Rom interpolation at the final display resolution.
// Hardware linear filtering combines the two positive lobes per axis.
fn reconstruct(p:vec2f,d:vec2f)->vec4f{
 let ij=floor(p/d-.5)+.5;
 let t=p/d-ij;
 let g=1.-t;
 let lo=-.5*t*g*g;
 let hi=-.5*t*t*g;
 let mid=1.-lo-hi;
 let w=t*(.5+t*(2.-1.5*t));
 let a=(ij-1.)*d;
 let b=(ij+w/mid)*d;
 let e=(ij+2.)*d;
 var sum=foreground(b)*(mid.x*mid.y);
 sum+=(foreground(vec2f(a.x,b.y))*lo.x+foreground(vec2f(e.x,b.y))*hi.x)*mid.y;
 sum+=(foreground(vec2f(b.x,a.y))*lo.y+foreground(vec2f(b.x,e.y))*hi.y)*mid.x;
 // The four outer corner products contribute at most 1/64.
 // Restore unit gain to keep broad surfaces at a constant exposure.
 sum/=1.-(lo.x+hi.x)*(lo.y+hi.y);
 let w1=foreground(ij*d);
 let w2=foreground((ij+vec2f(1.,0.))*d);
 let w3=foreground((ij+vec2f(0.,1.))*d);
 let w4=foreground((ij+vec2f(1.))*d);
 let lower=min(min(w1,w2),min(w3,w4));
 let upper=max(max(w1,w2),max(w3,w4));
 return clamp(sum,lower,upper);
}
fn resolveHull(p:vec2f,d:vec2f)->vec4f {
 let c=foreground(p);
 if(lens.refine>.5&&any(c>vec4f(.00001))){return reconstruct(p,d);}
 if(lens.msaa>.5){return c;}
 let a=d*.71;
 let b=vec2f(a.x,-a.y);
 let l=vec4f(density(foreground(p-a)),density(foreground(p+b)),density(foreground(p-b)),density(foreground(p+a)));
 let high=max(max(l.x,l.y),max(l.z,l.w));
 let low=min(min(l.x,l.y),min(l.z,l.w));
 if(high-low<max(.09,.16*high)){return c;}
 let edge=vec2f(l.x+l.y-l.z-l.w,l.z+l.x-l.w-l.y);
 let s=d*.88*edge/(max(abs(edge.x),abs(edge.y))+.058);
 return mix(c,.5*(foreground(p-s)+foreground(p+s)),.49);
}
fn background(p:vec2f)->vec3f{
 return textureSampleLevel(sky,linearFilter,p,0.).rgb;
}
fn resolveSky(p:vec2f)->vec3f {
 let center=background(p);
 if(lens.volume<.5){return center;}
 // A compact bilateral reconstruction keeps the horizons and bolts sharp
 // while filtering the stochastic samples in the optically thick layers.
 let a=.65/vec2f(textureDimensions(sky));
 let b=vec2f(a.x,-a.y);
 let box=.25*(background(p-a)+background(p+a)+background(p-b)+background(p+b));
 let contrast=length(center-box);
 return mix(center,box,.47*(1.-smoothstep(.028,.21,contrast)));
}
fn halo(p:vec2f,lod:f32)->vec3f{
 return textureSampleLevel(pyramid,linearFilter,p,lod).rgb;
}
@fragment fn present(@builtin(position) pos:vec4f)->@location(0) vec4f {
 let d=1./vec2f(textureDimensions(local));
 var p=d*pos.xy;
 if(lens.outputSize.x>0.){p=pos.xy/lens.outputSize;}
 // Heat refraction belongs to the distant landscape. Keep the centre
 // (airframe and glass) optically steady and limit offsets to 0.8 pixels.
 if(lens.grade==1.&&lens.thermalTime>=0.){
  let t=lens.thermalTime;
  let plume=sin(p.x*86.+sin(49.*p.y+t)+t*1.52)*.49+sin(p.x*211.+79.*p.y+t*2.7)*.278;
  let zone=smoothstep(.15,.256,p.y)*(1.-smoothstep(.54,.91,p.y))*smoothstep(.16,.42,length((p-.5)*vec2f(1.7,1.4)));
  let displacement=vec2f(plume,sin(p.x*99.+plume+p.y*91.+t*1.36)*.48);
  p+=d*displacement*zone;
 }
 let craft=resolveHull(p,d);
 let mask=saturate(craft.a);
 let ev=pupil.x*lens.compensation;
 let far=linear(cleanSky(resolveSky(p)));
 let skyEV=far*ev/(1.+(ev-1.)*max(far.x,max(far.y,far.z)));
 let body=aces(clamp(craft.rgb,vec3f(0.),vec3f(80.))*ev/max(.18,mask));
 var color=skyEV*(1.-mask)+body*max(.18,mask);
 if(lens.scatter>0.){
  let air=.032*halo(p,.1)+.041*halo(p,1.15)+.045*halo(p,2.4)+.037*halo(p,3.75)+.023*halo(p,5.);
  color+=air*(ev*lens.scatter)/(1.+air*ev);
 }
 if(lens.grade>.5){
  let y=dot(color,vec3f(.225,.689,.086));
  let corner=(p-.5)*vec2f(1.25,1.02);
  let edge=1.-.204*dot(corner,corner);
  let edgeLight=vec3f(.0024,.0028,.0032);
  if(lens.grade==2.){
   // Broad infrared highlights over a deep, silver monochrome toe.
   let ir=dot(color,vec3f(.34,.59,.07));
   color=vec3f(clamp((ir-.046)*1.147+.026,.001,1.));
  }else if(lens.grade==1.){
   color=mix(vec3f(y),color,vec3f(.87,.86,.873));
   color=color*vec3f(1.065,1.002,.948)+vec3f(.003,.004,.006);
  }else if(lens.grade==3.){
   color=mix(vec3f(y),color,.876)*vec3f(.91,.993,1.092);
  }
  color=pow(max(color*edge,vec3f(.0)),vec3f(1.046))+edgeLight;
 }
 let noise=fract(52.982*.999*fract(dot(pos.xy,vec2f(.06711056,.00583715))))-.5;
 return vec4f(saturate(srgb(color)+noise/320.),1.);
}
`;function dd(e,t,n){let r=Math.min(1,Math.sqrt(n/e/t));return[Math.max(2,Math.floor(e*r)),Math.max(2,Math.floor(t*r))]}function ef(e,t,n=!1){let{width:r,height:i,quality:a,cloudy:o}=e,s=a===`low`,c=a===`high`,l=n&&c&&!t&&!e.photograph&&!e.foreground&&!e.orbital&&r*i<=48e5;if(e.flight.s.deep&&!e.photograph&&!o&&!e.studio&&!e.gallery){let[e,n]=dd(r,i,l?48e5:s?75e4:t?109e4:23e5),[a,o]=dd(r,i,c?155e4:s?4e5:t?76e4:118e4);return{w:e,h:n,sw:a,sh:o,samples:4}}let u=o?Math.min(c?1:s?.67:.85,Math.sqrt((c?155e4:s?186e3:t?495e3:796e3)/r/i)):1;return{w:r,h:i,sw:Math.max(2,Math.round(r*u)),sh:Math.max(2,Math.round(i*u)),samples:l||r*i<=(s?75e4:t?109e4:268e4)?4:1}}var tf=class{device;transient=GPUTextureUsage.TRANSIENT_ATTACHMENT??0;multisampleUsage=0;earth;meter;reduce;adapt;present;integrator;photo;sampler;pupil;settings;textures=[];chain=[];iris;output;reduced;detail;flight=-1;params=new Float32Array(12);sky;local;constructor(e,t,n){this.device=e;let r=e.createShaderModule({label:`Flight radiometry`,code:ud}),i=t=>e.createComputePipeline({label:t,layout:`auto`,compute:{module:r,entryPoint:t}});this.meter=i(`meter`),this.reduce=i(`reduce`),this.adapt=i(`adapt`),this.present=e.createRenderPipeline({label:`Exposure, optical scatter and colour transfer`,layout:`auto`,vertex:{module:r,entryPoint:`triangle`},fragment:{module:r,entryPoint:`present`,targets:[{format:t}]},primitive:{topology:`triangle-list`}}),this.earth=new cd(e,n,ld),this.sampler=e.createSampler({label:`Radiance sampling`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`}),this.pupil=e.createBuffer({label:`Adapted exposure`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE}),this.settings=e.createBuffer({label:`Lens settings`,size:this.params.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}group(e,t){return this.device.createBindGroup({layout:e.getBindGroupLayout(0),entries:Object.entries(t).map(([e,t])=>({binding:Number(e),resource:t}))})}texture(e){let t=this.device.createTexture(e);return this.textures.push(t),t}layer(e,t,n,r,i=0,a=0){let o={width:e,height:t},s=GPUTextureUsage.RENDER_ATTACHMENT,c=this.texture({label:r+` depth`,size:o,sampleCount:n,format:C,usage:s|this.transient}).createView(),l=this.texture({label:r,size:o,format:K,usage:s|GPUTextureUsage.TEXTURE_BINDING|i}).createView();return n===1?{depth:c,colour:l,width:e,height:t,samples:n}:{depth:c,colour:this.texture({label:r+` multisample`,size:o,sampleCount:n,format:K,usage:s|a}).createView(),resolve:l,width:e,height:t,samples:n}}photoTarget(e,t){if(!this.integrator){let e=this.device.createShaderModule({label:`Still exposure`,code:ud}),t={srcFactor:`one`,dstFactor:`one`};this.integrator=this.device.createRenderPipeline({label:`Integrate subpixel exposures`,layout:`auto`,vertex:{module:e,entryPoint:`triangle`},fragment:{module:e,entryPoint:`accumulate`,constants:{shutterWeight:1/M.length},targets:[{format:K,blend:{color:t,alpha:t}}]}})}let n=this.integrator,r=this.group(n,{1:this.local.colour}),i=this.texture({label:`Still coverage`,size:[e,t],format:K,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView();return this.photo=(e,t)=>{let a=e.beginRenderPass({label:`Integrate still exposure`,colorAttachments:[{view:i,loadOp:t?`clear`:`load`,storeOp:`store`,clearValue:[0,0,0,0]}]});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3),a.end()},i}resize({w:e,h:t,sw:n,sh:r,samples:i},a=!1,o=!1){let s=!o&&i>1?this.transient:0;if(this.textures.length&&this.local.width===e&&this.local.height===t&&this.local.samples===i&&this.sky.width===n&&this.sky.height===r&&!!this.photo===a&&s===this.multisampleUsage)return;this.clear(),this.multisampleUsage=s,this.sky=this.layer(n,r,1,`Space`,GPUTextureUsage.STORAGE_BINDING),this.local=this.layer(e,t,i,`Vehicle`,0,s);let c=a?this.photoTarget(e,t):this.local.resolve??this.local.colour,l={0:this.sky.colour,1:c,2:this.sampler},u=[Math.ceil(e/4),Math.ceil(t/4)],d=1+Math.floor(Math.log2(Math.max(...u))),f=this.texture({label:`Log radiance and optical scattering`,size:u,mipLevelCount:d,format:K,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),p=e=>f.createView({baseMipLevel:e,mipLevelCount:1});for(let e=0;e<d;e++){let t=e===0?this.group(this.meter,{...l,3:p(e)}):this.group(this.reduce,{2:this.sampler,3:p(e),4:p(e-1)});this.chain.push({size:[Math.max(1,u[0]>>e),Math.max(1,u[1]>>e)],group:t})}this.reduced=f.createView();let m={4:this.reduced,5:{buffer:this.settings}};this.iris=this.group(this.adapt,{...m,2:this.sampler,6:{buffer:this.pupil}}),this.output=this.group(this.present,{...l,...m,7:{buffer:this.pupil}})}releaseDetail(){if(this.detail){for(let e of this.detail.textures)e.destroy();this.detail=void 0}}still(e,t){let n=function(e,t,n){if(e.photograph||!rl(e)||e.quality===`low`||e.width*e.height>48e5)return;let r=e.quality===`high`,i=Math.min(2,Math.sqrt((t?r?194e4:116e4:r?48e5:266e4)/(e.width*e.height))),a=i>=2?2:Math.min(1,i),o=Math.floor(a*e.width),s=Math.floor(a*e.height);if(!(o*s<=n.width*n.height*1.04))return{width:o,height:s}}(e,t,this.sky);if(this.detail&&(n?.width!==this.detail.layer.width||n?.height!==this.detail.layer.height)&&this.releaseDetail(),n)return{...n,layer:()=>{if(!this.detail){let e=this.textures.length,t=this.layer(n.width,n.height,1,`Resolved galaxies`),r=this.group(this.present,{0:t.colour,1:this.local.resolve??this.local.colour,2:this.sampler,4:this.reduced,5:{buffer:this.settings},7:{buffer:this.pupil}});this.detail={layer:t,group:r,textures:this.textures.splice(e)}}return this.detail.layer}}}finish(e,t,n,r,i,a=!1){this.earth.encode(e,t,this.sky,r);let o=t.studio?-2:t.flight.startCount,s=this.local.width!==t.width||this.local.height!==t.height;this.params.set([o===this.flight?Math.min(Math.max(t.dt,0),.2):-1,2**Math.max(-2,Math.min(2,t.ev)),+t.metering,t.glow?.71:0,this.chain.length,+(this.local.samples>1||!!this.photo),+t.cloudy,+(s&&t.quality===`high`),s?t.width:0,s?t.height:0,t.studio?0:y(t.flight),t.flight.port?E(t.flight):-1]),this.flight=o,this.device.queue.writeBuffer(this.settings,0,this.params);let c=e.beginComputePass({label:`Optical scatter and pupil response`});for(let[e,t]of this.chain.entries())e<=1&&c.setPipeline(e===0?this.meter:this.reduce),c.setBindGroup(0,t.group),c.dispatchWorkgroups(Math.ceil(t.size[0]/8),Math.ceil(t.size[1]/8));c.setPipeline(this.adapt),c.setBindGroup(0,this.iris),c.dispatchWorkgroups(1),c.end();let l=e.beginRenderPass({label:`Display transfer`,timestampWrites:i,colorAttachments:[{view:n,loadOp:`clear`,clearValue:[0,0,0,1],storeOp:`store`}]});l.setPipeline(this.present),l.setBindGroup(0,a&&this.detail?this.detail.group:this.output),l.draw(3),l.end()}releasePhoto(){this.photo&&this.clear()}reset(){this.flight=-1}clear(){this.photo=void 0,this.releaseDetail();for(let e of this.textures)e.destroy();this.textures=[],this.chain=[]}dispose(){this.clear(),this.earth.dispose(),this.settings.destroy(),this.pupil.destroy()}},nf=`struct SightLine {
    origin: vec3f,
    plateScale: f32,
    bins: u32,
}

@group(0) @binding(0) var repeating: sampler;
@group(0) @binding(1) var randomField: texture_2d<f32>;
@group(0) @binding(2) var linear: sampler;
@group(0) @binding(3) var diskPlate: texture_2d<f32>;
@group(0) @binding(4) var<uniform> sight: SightLine;
@group(0) @binding(5) var destination: texture_storage_2d<rgba8unorm, write>;

const pi = 3.14159265359;

fn sq(x: f32) -> f32 { return x * x; }

fn fog(p: vec2f) -> f32 {
    let a = floor(p);
    let b = fract(p);
    return textureSampleLevel(randomField, repeating, (a + .5 + b * b * (3. - 2. * b)) / 256., 0.).r;
}

fn turbulent(p: vec2f) -> f32 {
    var position = p;
    var weight = .51;
    var value = 0.;
    let turn = mat2x2f(vec2f(1.63, 1.31), vec2f(-1.31, 1.63));
    for (var i = 0; i < 7; i++) {
        value += weight * fog(position);
        position = turn * position + vec2f(4.2, -1.7);
        weight *= .51;
    }
    return value;
}

// Intrinsic surface light and dust from the same spiral density model as
// the navigational chart. The sight-line pass adds the vertical structure.
@compute @workgroup_size(8, 8)
fn paint(@builtin(global_invocation_id) id: vec3u) {
    let size = textureDimensions(destination);
    if any(id.xy >= size) { return; }
    let coord = (vec2f(id.xy) + .5) / vec2f(size);
    let p = (coord - .5) * 111.;
    let r = length(p);
    let angle = atan2(p.y, p.x);
    let arm = angle - (.46 + 3.68 * log(max(.45, r / 9.2)) + .09 * sin(r * .39));
    let q = vec2f(cos(arm), sin(arm)) * r;
    let a = turbulent(.32 * q + vec2f(.17, 4.0));
    let b = turbulent(.73 * p + vec2f(a * 2.7, a * .73));
    let g = turbulent(q * 1.36 + p * .42 + vec2f(a * .66, b * 1.5));
    let grain = turbulent(p * 7.9 + vec2f(2.4 * g, 2.1 * b));
    let phase = arm + .157 * (a - .5) + .26 * (b - .5) + .077 * (g - .5) + .058 * sin(angle * 3. + r * .32);
    let h = sin(phase * 2.);
    let strength = .72 + .28 * cos(phase * 2.);
    let onset = smoothstep(5.5, 12., r);
    let edge = 1. - smoothstep(42., 52.8, r + 4. * (b - .5) + 1.4 * (g - .5));
    let band = exp(-sq(3.12 * h)) * onset;
    let lane = exp(-sq(8.7 * sin(phase * 2. - .154))) * onset;
    let spur = exp(-sq((p.x - 26. - .16 * p.y + .87 * (a - .5)) / 1.3) - sq(p.y / 6.8));
    let armWeight = strength * band + .48 * spur;
    let wide = exp(-sq(1.35 * h)) * onset * strength + .15 * spur;
    let structure = max(0., 2.05 * a + 1.66 * b + .74 * g + .47 * grain - 1.6);
    let density = (.11 + .53 * wide + .79 * armWeight) * structure * exp(-r * .027);
    let old = vec3f(.98, .65, .38) * exp(-r * .094) * (.76 + .31 * a);
    let sheen = mix(vec3f(.48, .41, 1.36), vec3f(.48, .97, 1.44), smoothstep(.2, .8, g));
    let bright = pow(max(0., 1.54 * g + .73 * b + grain * .39 - .7), 3.);
    let hii = smoothstep(.57, .84, .48 * a + .35 * b + .17 * grain) * pow(g * 1.62, 3.);
    let radiance = sheen * density + .45 * vec3f(.71, .64, .85) * armWeight * exp(-r * .022) * (.5 + grain)
        + vec3f(.53, .68, 1.) * armWeight * exp(-r * .026) * bright
        + vec3f(1.38, .165, .49) * armWeight * hii * 1.14;
    let dust = clamp(.065 + .48 * lane + .33 * wide + .58 * (.75 - g) + .3 * (.5 - b), 0., 1.);
    let medium = vec3f(.14, .20, .4) + .48 * vec3f(.63, .56, .94) * wide;
    let source = (old + .32 * medium * exp(-r * .028) + radiance) * (1. + .27 * (grain - .58));
    textureStore(destination, vec2i(id.xy), vec4f(sqrt(clamp(source * .68 * edge, vec3f(0.), vec3f(1.))), dust * edge));
}

fn cloud(p: vec3f) -> vec2f {
    let i = floor(p);
    var u = fract(p);
    u = u * u * (3. - 2. * u);
    let a = i.xy + u.xy + vec2f(37., 17.) * i.z;
    let low = textureSampleLevel(randomField, repeating, (a + .5) / 256., 0.).rg;
    let high = textureSampleLevel(randomField, repeating, (a + vec2f(37.5, 17.5)) / 256., 0.).rg;
    return mix(low, high, u.z);
}

// Galactic axes are outward from the centre, north, and longitude 90°.
// Pack latitudes near the disk into more rows. stellar.frag inverts this
// exact mapping before using the density to modulate unresolved stars.
@compute @workgroup_size(8, 8)
fn integrate(@builtin(global_invocation_id) id: vec3u) {
    let size = textureDimensions(destination);
    if any(id.xy >= size) { return; }
    let coord = (vec2f(id.xy) + .5) / vec2f(size);
    let lon = (.5 - coord.x) * (2. * pi);
    let y = 2. * coord.y - 1.;
    let lat = y * (.25 + .75 * abs(y)) * (.5 * pi);
    let ray = vec3f(-cos(lon) * cos(lat), sin(lat), sin(lon) * cos(lat));
    let origin = sight.origin;
    let a = max(1.e-7, dot(ray.xz, ray.xz));
    let b = dot(origin.xz, ray.xz);
    let outside = dot(origin.xz, origin.xz) - sq(53.);
    var end = (sqrt(max(0., b * b - a * outside)) - b) / a;
    var start = 0.;
    if abs(ray.y) > .00001 {
        let slab = sign(ray.y) * 6.;
        start = max(start, (-slab - origin.y) / ray.y);
        end = min(end, (slab - origin.y) / ray.y);
    }
    if end <= start {
        textureStore(destination, vec2i(id.xy), vec4f(0.));
        return;
    }
    let wind = origin * vec3f(3.21, 6.1, 3.21) + vec3f(71.1, 2.4, 28.7);
    let sky = wind + ray * vec3f(9.2, 15.7, 9.2);
    let drift = cloud(sky);
    let wisp = cloud(sky * 2.35 + drift.xyx * 2.15);
    let knot = cloud(sky * 5.87 + vec3f(wisp, drift.y) * 2.65);
    let filaments = cloud(sky * 13.8 + vec3f(knot, drift.y) * 2.5);
    let complexity = .40 * drift + .31 * wisp + .19 * knot + .10 * filaments;
    let porosity = mix(.14, 2.93, smoothstep(.316, .694, complexity.x));
    let ripple = dot(complexity - .5, vec2f(.17, .8));
    var sum = vec3f(0.);
    var through = vec3f(1.);
    var rich = 0.;
    var distance = start;
    let reddening = vec3f(.695, 1., 1.43);
    for (var i = 1u; i <= sight.bins; i++) {
        let u = f32(i) / f32(sight.bins);
        let farther = mix(start, end, u * (.08 + .92 * u));
        let span = farther - distance;
        let p = origin + ray * (.5 * (distance + farther));
        distance = farther;
        let r = length(p.xz);
        let h = .159 + .62 * exp(-sq(r / 6.4)) + .07 * sq(r / 51.2);
        let width = sqrt(h * h + sq(.17 * ray.y * span));
        let e = exp(-abs(p.y) / width);
        let thin = .159 / width * 4. * e / sq(1. + e);
        let thick = exp(-abs(p.y) / .89);
        let lod = log2(max(1., .126 * length(ray.xz) * span * sight.plateScale));
        let sheet = textureSampleLevel(diskPlate, linear, p.xz / 111. + .5, lod);
        let wisps = cloud(p * vec3f(1.43, 4.7, 1.43) + vec3f(11.37, 8.39, 41.2));
        let grain = wisps.x + .42 * wisps.y - .71;
        let clump = clamp(.94 + 1.52 * grain, .16, 2.4);
        let lane = p.y - .14 * (wisps.y - .5) - ripple * min(1., distance * .66);
        let lift = exp(-abs(lane) / (.67 * width + .048));
        let tau = lift * span * clump * porosity * (.045 + .15 * sheet.a + .78 * sheet.a * sheet.a);
        let attenuate = exp(-.5 * tau * reddening);
        through *= attenuate;
        let young = sheet.rgb * sheet.rgb * (thin * (1.31 + 1.19 * wisps.y));
        var old = vec3f(1., .745, .553) * thick * (.084 * exp(-r * .056));
        let bar = vec2f(dot(p.xz, vec2f(.896, .444)), dot(p.xz, vec2f(-.444, .896)));
        let center = length(p * vec3f(1., 1.52, 1.));
        let body = exp(-sq(bar.x / 7.9) - sq(bar.y / 2.35) - sq(p.y / 1.46));
        let bulge = exp(-sq(center / 2.65));
        old += vec3f(1., .70, .47) * (.56 * body + .98 * bulge);
        old += vec3f(1., .85, .64) * 2.7 * exp(-center * .92);
        let light = (old + young) * through * span;
        sum += light;
        rich += dot(light, vec3f(.265, .616, .119));
        through *= attenuate;
    }
    let clusters = .59 + .84 * smoothstep(.26, .73, complexity.y);
    let radiance = .62 * (1. - exp(-sum * (.116 * clusters)));
    let stars = 1. - exp(-rich * clusters * .29);
    textureStore(destination, vec2i(id.xy), vec4f(sqrt(max(radiance, vec3f(0.))), stars));
}

@compute @workgroup_size(8, 8)
fn downsample(@builtin(global_invocation_id) id: vec3u) {
    let size = textureDimensions(destination);
    if any(id.xy >= size) { return; }
    let coord = (vec2f(id.xy) + .5) / vec2f(size);
    textureStore(destination, vec2i(id.xy), textureSampleLevel(diskPlate, linear, coord, 0.));
}
`,rf=8,$=256,af=2;function of(e){if(e instanceof st&&e.defines.CHARTED===1)return e.uniforms.chartOrigin?.value}var sf=e=>[e.x,e.y,e.z].join(`,`),cf=class{device;prepass;cache=new Map;params=new Float32Array(8);integers=new Uint32Array(this.params.buffer);constructor(e){this.device=e}target(e,t,n){return this.device.createTexture({label:e,size:[t,n],format:`rgba8unorm`,mipLevelCount:1+Math.floor(Math.log2(Math.max(t,n))),usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING})}dispatch(e,t,n){e.dispatchWorkgroups(Math.ceil(t/rf),Math.ceil(n/rf))}mips(e,t,n){let r=e.beginComputePass({label:`Filter galactic light across angular scales`}),i=n.downsample.getBindGroupLayout(0);r.setPipeline(n.downsample);for(let e=1;e<t.mipLevelCount;e++)r.setBindGroup(0,this.device.createBindGroup({layout:i,entries:[{binding:2,resource:n.linear},{binding:3,resource:t.createView({baseMipLevel:e-1,mipLevelCount:1})},{binding:5,resource:t.createView({baseMipLevel:e,mipLevelCount:1})}]})),this.dispatch(r,Math.max(1,t.width>>e),Math.max(1,t.height>>e));r.end()}initialize(e,t){let{device:n}=this,r={minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`},i=n.createSampler({...r,addressModeU:`repeat`,addressModeV:`repeat`}),a=n.createSampler(r),o=n.createSampler({...r,addressModeU:`repeat`}),s=n.createShaderModule({label:`Milky Way density and radiance`,code:nf}),c=e=>n.createComputePipeline({label:`Milky Way `+e,layout:`auto`,compute:{module:s,entryPoint:e}}),l=c(`paint`),d=c(`integrate`),f=c(`downsample`),p=n.createTexture({label:`Milky Way shared noise`,size:[$,$],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});n.queue.writeTexture({texture:p},u($),{bytesPerRow:$*4},[$,$]);let m=t?512:896,j=this.target(`Milky Way intrinsic disk plate`,m,m),g={noise:p,plate:j,repeating:i,linear:a,panorama:o,integrate:d,downsample:f,width:t?512:1024,height:t?224:384,bins:t?30:42},_=n.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:i},{binding:1,resource:p.createView()},{binding:5,resource:j.createView({baseMipLevel:0,mipLevelCount:1})}]}),v=e.beginComputePass({label:`Precompute Milky Way disk light and dust`});return v.setPipeline(l),v.setBindGroup(0,_),this.dispatch(v,m,m),v.end(),this.mips(e,j,g),g}allocate(e){let{device:t}=this,{width:n,height:r,integrate:i,plate:a,noise:o,repeating:s,linear:c,panorama:l}=e,u=this.target(`Galactic sight-line panorama`,n,r),d=t.createBuffer({label:`Galactic observer`,size:this.params.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return{texture:u,uniform:d,group:t.createBindGroup({layout:i.getBindGroupLayout(0),entries:[{binding:0,resource:s},{binding:1,resource:o.createView()},{binding:2,resource:c},{binding:3,resource:a.createView()},{binding:4,resource:{buffer:d}},{binding:5,resource:u.createView({baseMipLevel:0,mipLevelCount:1})}]}),input:{view:u.createView(),sampler:l}}}draw(e,t,n,r){let{width:i,height:a,integrate:o,bins:s,plate:c}=r;this.params.set([n.x,n.y,n.z,c.width/111]),this.integers[4]=s,this.device.queue.writeBuffer(t.uniform,0,this.params);let l=e.beginComputePass({label:`Integrate the Milky Way from this system`});l.setPipeline(o),l.setBindGroup(0,t.group),this.dispatch(l,i,a),l.end(),this.mips(e,t.texture,r)}update(e,t){let n=new Map;for(let e of t.sky.scene.children){if(!e.visible)continue;let t=of(e.material);if(t&&n.set(sf(t),t),n.size===af)break}if(!n.size)return;let r=this.prepass??=this.initialize(e,t.width<740||t.quality===`low`);for(let[t,i]of n){let a=this.cache.get(t),o;if(a)this.cache.delete(t),this.cache.set(t,a);else{if(this.cache.size===af){let e=[...this.cache].find(([e])=>!n.has(e));e&&(this.cache.delete(e[0]),o=e[1])}o??=this.allocate(r),this.draw(e,o,i,r),this.cache.set(t,o)}}}resolve(e,t){if(e.name!==`chartSky`)return;let n=of(t);if(n)return this.cache.get(sf(n))?.input}dispose(){this.prepass?.noise.destroy(),this.prepass?.plate.destroy();for(let{texture:e,uniform:t}of this.cache.values())e.destroy(),t.destroy();this.cache.clear()}},lf=class{draw;target;image;depth;mips;layer;ready=!1;input;constructor(e,t,n){this.draw=t,this.target=n;let{width:r,height:i}=n,a=[r,i],o=GPUTextureUsage.RENDER_ATTACHMENT,s=n.texture.generateMipmaps,c=s?1+Math.floor(Math.log2(Math.max(r,i))):1,l=this.image=e.createTexture({label:`Instrument plate`,size:a,mipLevelCount:c,format:K,usage:o|GPUTextureUsage.TEXTURE_BINDING});this.depth=e.createTexture({label:`Instrument plate depth`,size:a,format:C,usage:o}),this.layer={colour:l.createView({mipLevelCount:1}),depth:this.depth.createView(),width:r,height:i,samples:1},this.input={view:l.createView(),sampler:e.createSampler(s?{minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`}:{})},s&&(this.mips=t.textures.mipChain(l,K,c))}bake(e){if(this.ready&&e.once)return!0;let t=e.slot===`shadowMapTex`?new h(0xffffff):void 0;return this.ready=this.draw.panel(e.scene,e.camera,this.layer,K,()=>void 0,t,this.mips)}dispose(){this.image.destroy(),this.depth.destroy()}},uf=class{device;draw;samples;update;output=document.createElement(`canvas`);ctx;format=navigator.gpu.getPreferredCanvasFormat();colour;depth;auxiliary;waiting=!1;closed=!1;constructor(e,t,n,r,i){this.device=e,this.draw=t,this.samples=r,this.update=i;let a=this.output;a.setAttribute(`aria-hidden`,`true`),a.dataset.renderer=`webgpu`,a.className=`instrument-image`,a.style.cssText=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none`;let o=a.getContext(`webgpu`);if(!o)throw Error(`Chart canvas unavailable`);this.ctx=o,o.configure({device:e,format:this.format,alphaMode:`opaque`}),n.after(a)}resize(e,t){if(this.depth?.width===e&&this.depth?.height===t)return;this.colour?.destroy(),this.depth?.destroy(),this.output.width=e,this.output.height=t;let n={size:[e,t],sampleCount:this.samples,usage:GPUTextureUsage.RENDER_ATTACHMENT};this.samples>1&&(this.colour=this.device.createTexture({...n,format:this.format,label:`Chart samples`})),this.depth=this.device.createTexture({...n,format:C,label:`Chart depth`})}refresh(){this.waiting||(this.waiting=!0,this.draw.shaders.wait().then(()=>{this.waiting=!1,this.closed||this.update()}))}render(e,t,n,r,i){if(i&&(this.auxiliary?.target!==i.target&&(this.auxiliary?.dispose(),this.auxiliary=new lf(this.device,this.draw,i.target)),!this.auxiliary.bake(i)))return this.refresh();this.resize(n,r);let a=this.ctx.getCurrentTexture().createView(),o={colour:this.colour?.createView()??a,depth:this.depth.createView(),width:n,height:r,samples:this.samples,resolve:this.colour?a:void 0};if(!this.draw.panel(e,t,o,this.format,e=>i?.slot===e.name?this.auxiliary?.input:void 0))return this.refresh();this.output.style.display=`block`}dispose(){this.closed=!0,this.output.remove(),this.colour?.destroy(),this.depth?.destroy(),this.auxiliary?.dispose(),this.ctx.unconfigure()}},df=class{device;queries;buffer;read;last=-1/0;waiting=!1;closed=!1;milliseconds;constructor(e){this.device=e,this.queries=e.createQuerySet({label:`Flight frame time`,type:`timestamp`,count:2}),this.buffer=e.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.read=e.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}begin(e){let t=performance.now();if(!(this.closed||this.waiting||t-this.last<475))return this.last=t,e.beginComputePass({label:`Start timing`,timestampWrites:{querySet:this.queries,beginningOfPassWriteIndex:0}}).end(),{querySet:this.queries,endOfPassWriteIndex:1}}resolve(e){e.resolveQuerySet(this.queries,0,2,this.buffer,0),e.copyBufferToBuffer(this.buffer,0,this.read,0,16)}async sample(){this.waiting=!0;try{if(await this.read.mapAsync(GPUMapMode.READ),this.closed)return;let[e,t]=new BigUint64Array(this.read.getMappedRange()),n=Number(t-e)/1e6;n>0&&n<6e4&&(this.milliseconds=n)}catch{this.milliseconds=void 0}finally{this.closed||this.read.unmap(),this.waiting=!1}}dispose(){this.closed=!0,this.queries.destroy(),this.read.destroy(),this.buffer.destroy()}},ep=class{device;source;failed;output=document.createElement(`canvas`);ctx;draw;film;weather;lens;galaxy;passage;coarse=matchMedia(`(pointer:coarse)`).matches;closed=!1;recent=``;unmount;timer;measure=!1;get gpuTime(){return this.timer?.milliseconds}get supportsTiming(){return this.device.features.has(`timestamp-query`)}frames=0;constructor(e,t,n){this.device=e,this.source=t,this.failed=n;let r=this.output;r.id=`optical-image`;let i=r.getContext(`webgpu`);if(!i)throw Error(`Cannot open a WebGPU canvas`);this.ctx=i,r.hidden=!0,r.dataset.renderer=`webgpu`,r.setAttribute(`aria-hidden`,`true`);let a=e=>{this.closed||this.failed(e)};e.lost.then(a),e.addEventListener(`uncapturederror`,e=>a(e.error));let o=navigator.gpu.getPreferredCanvasFormat();i.configure({device:e,format:o,alphaMode:`opaque`}),this.draw=new sd(e,a),this.film=new tf(e,o,this.draw.textures),this.weather=new nd(e),this.lens=new au(e),this.galaxy=new cf(e),t.after(r),this.unmount=v((t,n,r)=>new uf(e,this.draw,t,n,r))}get status(){return this.recent}releasePhoto(){this.film.releasePhoto()}get photoLimit(){return b(this.coarse)}wait(){return this.draw.shaders.wait()}hasArrival(e){return!this.closed&&(this.passage?.hasArrival(e)??!1)}preview(e,t){if(this.closed)return!1;try{let n=this.draw.prepare(e,1);if(!n)return!1;let r=this.passage??=new ad(this.device),i=this.device.createCommandEncoder({label:`Arrival orbit`});return r.preview(i,e,t),this.galaxy.update(i,e),this.draw.renderSky(i,e,n,r.to.layer,(e,t)=>r.arrival(e,t)??this.galaxy.resolve(e,t)),this.device.queue.submit([i.finish()]),r.captured(t),!0}catch(e){return e instanceof G||this.failed(e),!1}}render(e){if(this.closed)return`unavailable`;let{width:t,height:n}=e;if(t<2||n<2||Math.max(t,n)>this.device.limits.maxTextureDimension2D||t*n>(e.photograph?this.photoLimit:855e4))return`unavailable`;try{let r=ef(e,this.coarse,!!this.film.transient),i=this.draw.prepare(e,r.samples);if(!e.aperture&&this.passage&&(this.passage.dispose(),this.passage=void 0),e.aperture&&!(this.passage??=new ad(this.device)).ready(e.aperture)||!i)return`waiting`;this.output.width!==t&&(this.output.width=t),this.output.height!==n&&(this.output.height=n);let a=sr(e,this.coarse,r.samples,!!(i.local.length||i.orbital.length||i.foreground.length));this.film.resize(r,a,!!(e.foreground||e.orbital));let o=this.device.createCommandEncoder({label:`Flight frame`}),s=this.measure&&this.supportsTiming?this.timer??=new df(this.device):void 0,c=s?.begin(o);return!e.studio&&e.gallery?.ease!==1&&(this.weather.update(o,e),this.lens.update(o,e),this.galaxy.update(o,e)),this.draw.render(o,e,i,this.film.sky,this.film.local,(e,t)=>this.weather.resolve(e,t)??this.lens.resolve(e)??this.galaxy.resolve(e,t)??this.passage?.resolve(e),this.passage?.from.layer,this.film.still(e,this.coarse),this.film.photo),this.film.finish(o,e,this.ctx.getCurrentTexture().createView(),this.weather,c,this.draw.skyDetail.status===`sharp`),c&&s.resolve(o),this.device.queue.submit([o.finish()]),c&&s.sample(),this.frames++,this.recent=``,this.output.hidden&&(this.output.hidden=!1),this.output.style.filter!==this.source.style.filter&&(this.output.style.filter=this.source.style.filter),`ready`}catch(e){return this.draw.skyDetail.reset(),e instanceof G?this.recent=e.message:this.failed(e),`unavailable`}}hide(){this.output.hidden||(this.output.hidden=!0,this.film.reset())}dispose(){this.closed||(this.closed=!0,this.unmount(),this.timer?.dispose(),this.output.remove(),this.ctx.unconfigure(),this.passage?.dispose(),this.draw.dispose(),this.weather.dispose(),this.lens.dispose(),this.galaxy.dispose(),this.film.dispose(),this.device.destroy())}};export{ep as NativeFlight};