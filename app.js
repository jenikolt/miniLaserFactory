(()=>{var on=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};function Sm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=qr("canvas");return i.style.display="block",i}function Yr(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function Sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Sf(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Sf(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function oi(...i){let t=i.join(" ");t in id||(id[t]=!0,Vt(...i))}function bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Em(i,t){return(i%t+t)%t}function Gc(i,t,e){return(1-e)*i+e*t}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Tm(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}function Zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function ih(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function md(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function uo(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fr.x=r*zs.x-s*zs.y,Fr.y=s*zs.x+r*zs.y):Fr.copy(zs),i.copy(t),i.x+=Fr.x,i.y+=Fr.y,i.applyMatrix4(Rf)}function Vm(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$i,o),l===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function wo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,go),i.getVertexAttribute("position",l,xo),i.getVertexAttribute("position",c,_o);let h=Vm(i,t,e,n,go,xo,_o,bd);if(h){let d=new P;Qs.getBarycoord(bd,go,xo,_o,d),s&&(i.getVertexAttribute("uv",o,vo),i.getVertexAttribute("uv",l,yo),i.getVertexAttribute("uv",c,Mo),h.uv=new rt().addScaledVector(vo,d.x).addScaledVector(yo,d.y).addScaledVector(Mo,d.z)),r&&(i.getVertexAttribute("uv1",o,vo),i.getVertexAttribute("uv1",l,yo),i.getVertexAttribute("uv1",c,Mo),h.uv1=new rt().addScaledVector(vo,d.x).addScaledVector(yo,d.y).addScaledVector(Mo,d.z)),a&&(i.getVertexAttribute("normal",o,yd),i.getVertexAttribute("normal",l,Md),i.getVertexAttribute("normal",c,Sd),h.normal=new P().addScaledVector(yd,d.x).addScaledVector(Md,d.y).addScaledVector(Sd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Qs.getNormal(go,xo,_o,u.normal),h.face=u,h.barycoord=d}return h}function Jh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function Cd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function qm(i,t){let e=1-i;return e*e*t}function Ym(i,t){return 2*(1-i)*i*t}function $m(i,t){return i*i*t}function Gr(i,t,e,n){return qm(i,t)+Ym(i,e)+$m(i,n)}function Zm(i,t){let e=1-i;return e*e*e*t}function Jm(i,t){let e=1-i;return 3*e*e*i*t}function Km(i,t){return 3*(1-i)*i*i*t}function Qm(i,t){return i*i*i*t}function Hr(i,t,e,n,s){return Zm(i,t)+Jm(i,e)+Km(i,n)+Qm(i,s)}function jm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Cf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=s0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return oa(r,a,e,o,l,c,0),a}function Cf(i,t,e,n,s){let r;if(s===m0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Id(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Id(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(ca(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||Pe(e.prev,e,e.next)===0)){if(ca(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&c0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?e0(i,n,s,r):t0(i)){t.push(l.i,i.i,c.i),ca(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=n0(us(i),t),oa(i,t,e,n,s,r,2)):a===2&&i0(i,t,e,n,s,r):oa(us(i),t,e,n,s,r,1);break}}}function t0(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&kr(s,o,r,l,a,c,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function e0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(h,d,u),S=Math.max(o,l,c),m=Math.max(h,d,u),x=_h(p,g,t,e,n),E=_h(S,m,t,e,n),T=i.prevZ,w=i.nextZ;for(;T&&T.z>=x&&w&&w.z<=E;){if(T.x>=p&&T.x<=S&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&kr(o,h,l,d,c,u,T.x,T.y)&&Pe(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=p&&w.x<=S&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&kr(o,h,l,d,c,u,w.x,w.y)&&Pe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=x;){if(T.x>=p&&T.x<=S&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&kr(o,h,l,d,c,u,T.x,T.y)&&Pe(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=E;){if(w.x>=p&&w.x<=S&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&kr(o,h,l,d,c,u,w.x,w.y)&&Pe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function n0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Pf(n,e,e.next,s)&&la(n,s)&&la(s,n)&&(t.push(n.i,e.i,s.i),ca(e),ca(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function i0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&d0(a,o)){let l=Lf(a,o);a=us(a,a.next),l=us(l,l.next),oa(a,t,e,n,s,r,0),oa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function s0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Cf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(u0(c))}s.sort(r0);for(let r=0;r<s.length;r++)e=a0(s[r],e);return e}function r0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function a0(i,t){let e=o0(i,t);if(!e)return t;let n=Lf(e,i);return us(n,n.next),us(e,e.next)}function o0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&If(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);la(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&l0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function l0(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function c0(i,t,e,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,h0(s)}function h0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function _h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function u0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function If(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function kr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&If(i,t,e,n,s,r,a,o)}function d0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!f0(i,t)&&(la(i,t)&&la(t,i)&&p0(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||rr(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Pf(i,t,e,n){let s=Ro(Pe(i,t,e)),r=Ro(Pe(i,t,n)),a=Ro(Pe(e,n,i)),o=Ro(Pe(e,n,t));return!!(s!==r&&a!==o||s===0&&Ao(i,e,t)||r===0&&Ao(i,n,t)||a===0&&Ao(e,i,n)||o===0&&Ao(e,t,n))}function Ao(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ro(i){return i>0?1:i<0?-1:0}function f0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function la(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function p0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lf(i,t){let e=vh(i.i,i.x,i.y),n=vh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Id(i,t,e,n){let s=vh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Pd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ld(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function x0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function _0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dd(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function Dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function v0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Nf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function S0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function b0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Nf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=S0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Gd(i,t){return i.distance-t.distance}function wh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)wh(r[a],t,e,!0)}}function tu(i,t,e,n){let s=L0(n);switch(e){case Vh:return i*t;case yl:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case Wh:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case bl:return i*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case Al:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Cl:case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case Ia:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $l:case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L0(i){switch(i){case Tn:case zh:return{byteLength:1,components:1};case hr:case kh:case Jn:return{byteLength:2,components:1};case _l:case vl:return{byteLength:2,components:4};case Zn:case xl:case Mn:return{byteLength:4,components:1};case Gh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Hd,Th,Vd,ds,Wd,lr,$i,en,Je,fs,cr,ps,Ah,Rh,Xd,ms,qd,Yd,$d,Zd,Jd,Kd,Qd,jd,Ch,Ih,tf,ef,nf,sf,rf,af,of,lf,cf,Uo,Fo,Oo,Xs,Bo,zo,ko,Go,ml,hf,uf,fi,Ph,Lh,Dh,Nh,Uh,Fh,ba,Oh,Ii,Zi,wa,Ea,qs,ai,Ho,Le,gl,Bh,_n,df,gs,Tn,zh,kh,hr,xl,Zn,Mn,Jn,_l,vl,xs,Gh,Hh,Vh,Wh,Kn,ci,pi,yl,Ml,Ji,Sl,bl,Ta,Aa,Ra,Ca,wl,El,Tl,Al,Rl,Cl,Il,Pl,Ll,Ia,Dl,Nl,Ul,Fl,Ol,Bl,zl,kl,Gl,Hl,Vl,Wl,Xl,ql,Yl,$l,Zl,Jl,Kl,Ql,Pa,jl,Vr,Vo,Do,ph,mh,gh,xh,ff,La,pf,Pi,Qe,Wr,Xr,xe,No,mf,gf,xf,_f,Xh,vf,yf,qh,Yh,$h,Zh,On,Ys,bm,id,$s,wf,hi,ln,kc,Wo,eu,rt,En,nu,P,Hc,sd,iu,Yt,Vc,rd,ad,oe,Ts,Xo,Am,Zs,Rm,Xc,vn,su,_e,qo,In,$r,Yo,pl,ce,As,Vn,Cm,Im,Oi,eo,Rn,od,ld,un,Js,Pm,cd,Rs,vi,no,Pr,Lm,Dm,hd,ud,dd,fd,Nm,Cs,qc,Yc,$c,je,me,Um,Ks,Af,Wn,ss,Gt,cn,cs,Xn,yi,Jc,Mi,Is,Ps,pd,Kc,Qc,jc,th,eh,nh,Qs,ui,Si,qn,io,Ls,Ds,Ns,Bi,zi,rs,Lr,so,ro,as,Fm,ke,ao,Om,Ze,js,tr,ue,Bm,Dr,sh,Gi,zm,Fn,rh,Us,Cn,Nr,si,oo,lo,Ge,Zr,xn,er,ah,km,Gm,Yn,Hm,di,nr,Fs,Ur,Os,Bs,zs,Fr,Rf,co,Or,ho,gd,oh,xd,Jr,bi,lh,fo,po,Kr,He,_d,os,mo,vd,go,xo,_o,yd,Md,Sd,vo,yo,Mo,ch,So,bd,bo,kt,Qr,Hi,ks,wd,Eo,Ed,Wm,Br,zr,hs,ls,Xm,To,Vi,Td,$o,jr,Ei,Ti,ta,ea,tn,Ai,Pn,ir,Zo,Ad,Rd,hh,uh,dh,sr,na,Jo,ia,Ko,sa,ra,aa,Qo,jo,Wi,Ri,yh,li,ha,g0,dn,ua,$n,da,fa,Df,y0,M0,yn,tl,Xe,pa,el,nl,Xi,il,sl,rl,al,Ln,qi,ol,ll,cl,ma,Yi,hl,ul,Uf,dl,ar,ga,fh,Fd,Od,xa,Io,Po,ri,_a,ki,Bd,zd,hn,Mh,Ci,va,Sh,ya,Ma,Hs,Vs,or,fl,Qh,w0,jh,E0,T0,A0,R0,C0,I0,P0,Lo,bh,Re,mM,kd,Sa,ru,Eh,au=on(()=>{Hd=0,Th=1,Vd=2,ds=1,Wd=2,lr=3,$i=0,en=1,Je=2,fs=0,cr=1,ps=2,Ah=3,Rh=4,Xd=5,ms=100,qd=101,Yd=102,$d=103,Zd=104,Jd=200,Kd=201,Qd=202,jd=203,Ch=204,Ih=205,tf=206,ef=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,Uo=0,Fo=1,Oo=2,Xs=3,Bo=4,zo=5,ko=6,Go=7,ml=0,hf=1,uf=2,fi=0,Ph=1,Lh=2,Dh=3,Nh=4,Uh=5,Fh=6,ba=7,Oh=300,Ii=301,Zi=302,wa=303,Ea=304,qs=1e3,ai=1001,Ho=1002,Le=1003,gl=1004,Bh=1005,_n=1006,df=1007,gs=1008,Tn=1009,zh=1010,kh=1011,hr=1012,xl=1013,Zn=1014,Mn=1015,Jn=1016,_l=1017,vl=1018,xs=1020,Gh=35902,Hh=35899,Vh=1021,Wh=1022,Kn=1023,ci=1026,pi=1027,yl=1028,Ml=1029,Ji=1030,Sl=1031,bl=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Il=37496,Pl=37488,Ll=37489,Ia=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Gl=37815,Hl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,$l=36492,Zl=36494,Jl=36495,Kl=36283,Ql=36284,Pa=36285,jl=36286,Vr=2300,Vo=2301,Do=2302,ph=2303,mh=2400,gh=2401,xh=2402,ff=3200,La=0,pf=1,Pi="",Qe="srgb",Wr="srgb-linear",Xr="linear",xe="srgb",No=7680,mf=519,gf=512,xf=513,_f=514,Xh=515,vf=516,yf=517,qh=518,Yh=519,$h=35044,Zh="300 es",On=2e3,Ys=2001;bm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bm.Float16Array=Float16Array);id={},$s=null;wf={[Uo]:Uo,[Oo]:ko,[Bo]:Bo,[Xs]:zo,[Fo]:Fo,[ko]:Oo,[Go]:Go,[zo]:Xs},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=Math.PI/180,Wo=180/Math.PI;eu=class eu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eu.prototype.isVector2=!0;rt=eu,En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+d*S;m<0&&(u=-u,p=-p,g=-g,S=-S,m=-m);let x=1-o;if(m<.9995){let E=Math.acos(m),T=Math.sin(E);x=Math.sin(x*E)/T,o=Math.sin(o*E)/T,l=l*x+u*o,c=c*x+p*o,h=h*x+g*o,d=d*x+S*o}else{l=l*x+u*o,c=c*x+p*o,h=h*x+g*o,d=d*x+S*o;let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nu=class nu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nu.prototype.isVector3=!0;P=nu,Hc=new P,sd=new En,iu=class iu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],S=s[0],m=s[3],x=s[6],E=s[1],T=s[4],w=s[7],v=s[2],_=s[5],f=s[8];return r[0]=a*S+o*E+l*v,r[3]=a*m+o*T+l*_,r[6]=a*x+o*w+l*f,r[1]=c*S+h*E+d*v,r[4]=c*m+h*T+d*_,r[7]=c*x+h*w+d*f,r[2]=u*S+p*E+g*v,r[5]=u*m+p*T+g*_,r[8]=u*x+p*w+g*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=d*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};iu.prototype.isMatrix3=!0;Yt=iu,Vc=new Yt,rd=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe=Tm();Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=qr("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Rm=0,Xc=new P,vn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=_n,a=gs,o=Kn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ki(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qs:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qs:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Oh;vn.DEFAULT_ANISOTROPY=1;su=class su{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],S=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(p+1)/2,v=(x+1)/2,_=(h+u)/4,f=(d+S)/4,y=(g+m)/4;return T>w&&T>v?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=_/n,r=f/n):w>v?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=_/s,r=y/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=f/r,s=y/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-S)/E,this.z=(u-h)/E,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};su.prototype.isVector4=!0;_e=su,qo=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Yo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},pl=class pl{constructor(t,e,n,s,r,a,o,l,c,h,d,u,p,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,p,g,S,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,p,g,S,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=p,x[7]=g,x[11]=S,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,S=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-S*c,e[9]=-o*l,e[2]=S-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,S=c*d;e[0]=u+S*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=S+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,S=c*d;e[0]=u-S*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=S-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,S=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+S,e[1]=l*d,e[5]=S*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,S=o*c;e[0]=l*h,e[4]=S-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-S*d}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,S=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+S,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Im)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Oi.crossVectors(n,Rn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Oi.crossVectors(n,Rn)),Oi.normalize(),eo.crossVectors(Rn,Oi),s[0]=Oi.x,s[4]=eo.x,s[8]=Rn.x,s[1]=Oi.y,s[5]=eo.y,s[9]=Rn.y,s[2]=Oi.z,s[6]=eo.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],S=n[6],m=n[10],x=n[14],E=n[3],T=n[7],w=n[11],v=n[15],_=s[0],f=s[4],y=s[8],C=s[12],R=s[1],U=s[5],k=s[9],N=s[13],O=s[2],V=s[6],X=s[10],H=s[14],Q=s[3],q=s[7],tt=s[11],dt=s[15];return r[0]=a*_+o*R+l*O+c*Q,r[4]=a*f+o*U+l*V+c*q,r[8]=a*y+o*k+l*X+c*tt,r[12]=a*C+o*N+l*H+c*dt,r[1]=h*_+d*R+u*O+p*Q,r[5]=h*f+d*U+u*V+p*q,r[9]=h*y+d*k+u*X+p*tt,r[13]=h*C+d*N+u*H+p*dt,r[2]=g*_+S*R+m*O+x*Q,r[6]=g*f+S*U+m*V+x*q,r[10]=g*y+S*k+m*X+x*tt,r[14]=g*C+S*N+m*H+x*dt,r[3]=E*_+T*R+w*O+v*Q,r[7]=E*f+T*U+w*V+v*q,r[11]=E*y+T*k+w*X+v*tt,r[15]=E*C+T*N+w*H+v*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],S=t[7],m=t[11],x=t[15],E=l*p-c*u,T=o*p-c*d,w=o*u-l*d,v=a*p-c*h,_=a*u-l*h,f=a*d-o*h;return e*(S*E-m*T+x*w)-n*(g*E-m*v+x*_)+s*(g*T-S*v+x*f)-r*(g*w-S*_+m*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],S=t[13],m=t[14],x=t[15],E=e*o-n*a,T=e*l-s*a,w=e*c-r*a,v=n*l-s*o,_=n*c-r*o,f=s*c-r*l,y=h*S-d*g,C=h*m-u*g,R=h*x-p*g,U=d*m-u*S,k=d*x-p*S,N=u*x-p*m,O=E*N-T*k+w*U+v*R-_*C+f*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*N-l*k+c*U)*V,t[1]=(s*k-n*N-r*U)*V,t[2]=(S*f-m*_+x*v)*V,t[3]=(u*_-d*f-p*v)*V,t[4]=(l*R-a*N-c*C)*V,t[5]=(e*N-s*R+r*C)*V,t[6]=(m*w-g*f-x*T)*V,t[7]=(h*f-u*w+p*T)*V,t[8]=(a*k-o*R+c*y)*V,t[9]=(n*R-e*k-r*y)*V,t[10]=(g*_-S*w+x*E)*V,t[11]=(d*w-h*_-p*E)*V,t[12]=(o*C-a*U-l*y)*V,t[13]=(e*U-n*C+s*y)*V,t[14]=(S*T-g*v-m*E)*V,t[15]=(h*v-d*T+u*E)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,S=a*h,m=a*d,x=o*d,E=l*c,T=l*h,w=l*d,v=n.x,_=n.y,f=n.z;return s[0]=(1-(S+x))*v,s[1]=(p+w)*v,s[2]=(g-T)*v,s[3]=0,s[4]=(p-w)*_,s[5]=(1-(u+x))*_,s[6]=(m+E)*_,s[7]=0,s[8]=(g+T)*f,s[9]=(m-E)*f,s[10]=(1-(u+S))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,h=1/o,d=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=On,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===On)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ys)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===On)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ys)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};pl.prototype.isMatrix4=!0;ce=pl,As=new P,Vn=new ce,Cm=new P(0,0,0),Im=new P(1,1,1),Oi=new P,eo=new P,Rn=new P,od=new ce,ld=new En,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pm=0,cd=new P,Rs=new En,vi=new ce,no=new P,Pr=new P,Lm=new P,Dm=new En,hd=new P(1,0,0),ud=new P(0,1,0),dd=new P(0,0,1),fd={type:"added"},Nm={type:"removed"},Cs={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,$c=!0,je=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new un,n=new En,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Yt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=$c,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Pr,no,this.up):vi.lookAt(no,Pr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(vi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nm),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c=t}};je.DEFAULT_UP=new P(0,1,0);me=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),x=this._getHandJoint(c,S);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ss={h:0,s:0,l:0};Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Em(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zc(a,r,t+1/3),this.g=Zc(a,r,t),this.b=Zc(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return oe.workingToColorSpace(cn.copy(this),t),Math.round(se(cn.r*255,0,255))*65536+Math.round(se(cn.g*255,0,255))*256+Math.round(se(cn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Qe){oe.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(ss),Wn.s===0&&(Wn.h=ss.h),ss.s===0&&(ss.h=Wn.h);let n=Gc(Wn.h,ss.h,e),s=Gc(Wn.s,ss.s,e),r=Gc(Wn.l,ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Gt;Gt.NAMES=Af;cs=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new P,yi=new P,Jc=new P,Mi=new P,Is=new P,Ps=new P,pd=new P,Kc=new P,Qc=new P,jc=new P,th=new _e,eh=new _e,nh=new _e,Qs=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),yi.subVectors(n,e),Jc.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(yi),l=Xn.dot(Jc),c=yi.dot(yi),h=yi.dot(Jc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(eh,r.y),a.addScaledVector(nh,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),yi.subVectors(t,e),Xn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Xn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ps.subVectors(r,n),Kc.subVectors(t,n);let l=Is.dot(Kc),c=Ps.dot(Kc);if(l<=0&&c<=0)return e.copy(n);Qc.subVectors(t,s);let h=Is.dot(Qc),d=Ps.dot(Qc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Is,a);jc.subVectors(t,r);let p=Is.dot(jc),g=Ps.dot(jc);if(g>=0&&p<=g)return e.copy(r);let S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ps,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return pd.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(pd,o);let x=1/(m+S+u);return a=S*x,o=u*x,e.copy(n).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),so.subVectors(this.max,Lr),Ls.subVectors(t.a,Lr),Ds.subVectors(t.b,Lr),Ns.subVectors(t.c,Lr),!ih(Fm,Ls,Ds,Ns,so)))return!1;Bi.subVectors(Ds,Ls),zi.subVectors(Ns,Ds),rs.subVectors(Ls,Ns);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-rs.z,rs.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,rs.z,0,-rs.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-rs.y,rs.x,0];return ih(e,Ls,Ds,Ns,so)?(ro.crossVectors(Bi,zi),e=[ro.x,ro.y,ro.z],ih(e,Ls,Ds,Ns,so)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new P,new P,new P,new P,new P,new P,new P,new P],qn=new P,io=new ui,Ls=new P,Ds=new P,Ns=new P,Bi=new P,zi=new P,rs=new P,Lr=new P,so=new P,ro=new P,as=new P,Fm=[1,0,0,0,1,0,0,0,1];ke=new P,ao=new rt,Om=0,Ze=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.array)}},js=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}},tr=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ue=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bm=new ui,Dr=new P,sh=new P,Gi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(sh)),this.expandByPoint(Dr.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zm=0,Fn=new ce,rh=new je,Us=new P,Cn=new ui,Nr=new ui,si=new P,oo=new P,lo=new P,Ge=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sm(t)?tr:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,Cn.min),lo.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(oo.addVectors(Cn.min,Nr.min),lo.addVectors(Cn.max,Nr.max),Cn.expandByPoint(oo),Cn.expandByPoint(lo)):(Cn.expandByPoint(Nr.min),Cn.expandByPoint(Nr.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)si.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(t,c),si.add(Us)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let h=new P,d=new P,u=new P,p=new rt,g=new rt,S=new rt,m=new P,x=new P;function E(C,R,U){c[C]=c[R]=c[U]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),S.fromBufferAttribute(r,U),d.sub(h),u.sub(h),g.sub(p),S.sub(p);let k=1/(g.x*S.y-S.x*g.y);isFinite(k)&&(m.copy(d).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(k),x.copy(u).multiplyScalar(g.x).addScaledVector(d,-S.x).multiplyScalar(k),o[C].add(m),o[R].add(m),o[U].add(m),l[C].add(x),l[R].add(x),l[U].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,R=T.length;C<R;++C){let U=T[C],k=U.start,N=U.count;for(let O=k,V=Math.min(t.count,k+N);O<V;O+=3)E(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new P,v=new P,_=new P,f=new P;function y(C){_.fromBufferAttribute(s,C),f.copy(_);let R=o[C];w.copy(R),w.sub(_.multiplyScalar(_.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),v.crossVectors(f,R);let k=v.dot(l[C])<0?-1:1;a.setXYZW(C,w.x,w.y,w.z,k)}for(let C=0,R=n.count;C<R;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),S=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*h;for(let x=0;x<h;x++)u[g++]=c[p++]}return new Ze(u,h,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};xn=new P,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ec(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ef(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.data.array)}},ah=new P,km=new P,Gm=new Yt,Yn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ah.subVectors(n,e).cross(km.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gm.getNormalMatrix(t),s=this.coplanarPoint(ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,di=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=cr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ih,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nr=class extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ur=new P,Os=new P,Bs=new P,zs=new rt,Fr=new rt,Rf=new ce,co=new P,Or=new P,ho=new P,gd=new rt,oh=new rt,xd=new rt,Jr=class extends je{constructor(t=new nr){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zr(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new er(n,3,0,!1)),Fs.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Rf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uo(co.set(-.5,-.5,0),Bs,a,Os,s,r),uo(Or.set(.5,-.5,0),Bs,a,Os,s,r),uo(ho.set(.5,.5,0),Bs,a,Os,s,r),gd.set(0,0),oh.set(1,0),xd.set(1,1);let o=t.ray.intersectTriangle(co,Or,ho,!1,Ur);if(o===null&&(uo(Or.set(-.5,.5,0),Bs,a,Os,s,r),oh.set(0,1),o=t.ray.intersectTriangle(co,ho,Or,!1,Ur),o===null))return;let l=t.ray.origin.distanceTo(Ur);l<t.near||l>t.far||e.push({distance:l,point:Ur.clone(),uv:Qs.getInterpolation(Ur,co,Or,ho,gd,oh,xd,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};bi=new P,lh=new P,fo=new P,po=new P,Kr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lh.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),po.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let S=1/h;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lh).addScaledVector(fo,u),p}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,S=e.y-a.y,m=e.z-a.z,x=n.x-a.x,E=n.y-a.y,T=n.z-a.z,w=Math.abs(l),v=Math.abs(c),_=Math.abs(h),f,y,C,R,U,k,N,O,V,X,H,Q;if(w>=v&&w>=_?(C=l,k=d,V=g,Q=x,l>=0?(f=c,y=h,R=u,U=p,N=S,O=m,X=E,H=T):(f=h,y=c,R=p,U=u,N=m,O=S,X=T,H=E)):v>=_?(C=c,k=u,V=S,Q=E,c>=0?(f=h,y=l,R=p,U=d,N=m,O=g,X=T,H=x):(f=l,y=h,R=d,U=p,N=g,O=m,X=x,H=T)):(C=h,k=p,V=m,Q=T,h>=0?(f=l,y=c,R=d,U=u,N=g,O=S,X=x,H=E):(f=c,y=l,R=u,U=d,N=S,O=g,X=E,H=x)),C===0)return null;let q=f/C,tt=y/C,dt=1/C,wt=R-q*k,$t=U-tt*k,$=N-q*V,_t=O-tt*V,Tt=X-q*Q,Ut=H-tt*Q,vt=Tt*_t-Ut*$,Ft=wt*Ut-$t*Tt,Te=$*$t-_t*wt;if(s){if(vt<0||Ft<0||Te<0)return null}else if((vt<0||Ft<0||Te<0)&&(vt>0||Ft>0||Te>0))return null;let Bt=vt+Ft+Te;if(Bt===0)return null;let jt=dt*(vt*k+Ft*V+Te*Q);return(Bt>0?jt<0:jt>0)?null:this.at(jt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_d=new ce,os=new Kr,mo=new Gi,vd=new P,go=new P,xo=new P,_o=new P,yd=new P,Md=new P,Sd=new P,vo=new rt,yo=new rt,Mo=new rt,ch=new _e,So=new _e,bd=new P,bo=new P,kt=class extends je{constructor(t=new Ge,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){So.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ch.fromBufferAttribute(a[c],e),o?So.addScaledVector(ch,d):So.addScaledVector(ch.sub(n),d))}n.add(So)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(mo.containsPoint(os.origin)===!1&&(os.intersectSphere(mo,vd)===null||os.origin.distanceToSquared(vd)>(t.far-t.near)**2))&&(_d.copy(r).invert(),os.copy(t.ray).applyMatrix4(_d),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let m=u[g],x=a[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=E,v=T;w<v;w+=3){let _=o.getX(w),f=o.getX(w+1),y=o.getX(w+2);s=wo(this,x,t,n,c,h,d,_,f,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,x=S;m<x;m+=3){let E=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=wo(this,a,t,n,c,h,d,E,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let m=u[g],x=a[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=E,v=T;w<v;w+=3){let _=w,f=w+1,y=w+2;s=wo(this,x,t,n,c,h,d,_,f,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,x=S;m<x;m+=3){let E=m,T=m+1,w=m+2;s=wo(this,a,t,n,c,h,d,E,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Qr=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Le,h=Le,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hi=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new ce,wd=new ce,Eo=[],Ed=new ui,Wm=new ce,Br=new kt,zr=new Gi,hs=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Ed.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),zr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),wd.multiplyMatrices(n,ks),Br.matrixWorld=wd,Br.raycast(t,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,yl,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new Gi,Xm=new rt(.5,.5),To=new P,Vi=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],S=r[9],m=r[10],x=r[11],E=r[12],T=r[13],w=r[14],v=r[15];if(s[0].setComponents(c-a,p-h,x-g,v-E).normalize(),s[1].setComponents(c+a,p+h,x+g,v+E).normalize(),s[2].setComponents(c+o,p+d,x+S,v+T).normalize(),s[3].setComponents(c-o,p-d,x-S,v-T).normalize(),n)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,p-u,x-m,v-w).normalize();else if(s[4].setComponents(c-l,p-u,x-m,v-w).normalize(),e===On)s[5].setComponents(c+l,p+u,x+m,v+w).normalize();else if(e===Ys)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Xm.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new ce,$o=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},jr=class extends vn{constructor(t=[],e=Ii,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ei=class extends vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class extends vn{constructor(t,e,n=Zn,s,r,a,o=Le,l=Le,c,h=ci,d=1){if(h!==ci&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Ti{constructor(t,e=Zn,n=Ii,s,r,a=Le,o=Le,l,c=ci){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},tn=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function g(S,m,x,E,T,w,v,_,f,y,C){let R=w/f,U=v/y,k=w/2,N=v/2,O=_/2,V=f+1,X=y+1,H=0,Q=0,q=new P;for(let tt=0;tt<X;tt++){let dt=tt*U-N;for(let wt=0;wt<V;wt++){let $t=wt*R-k;q[S]=$t*E,q[m]=dt*T,q[x]=O,c.push(q.x,q.y,q.z),q[S]=0,q[m]=0,q[x]=_>0?1:-1,h.push(q.x,q.y,q.z),d.push(wt/f),d.push(1-tt/y),H+=1}}for(let tt=0;tt<y;tt++)for(let dt=0;dt<f;dt++){let wt=u+dt+V*tt,$t=u+dt+V*(tt+1),$=u+(dt+1)+V*(tt+1),_t=u+(dt+1)+V*tt;l.push(wt,$t,_t),l.push($t,$,_t),Q+=6}o.addGroup(p,Q,C),p+=Q,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ai=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,S=[],m=n/2,x=0;E(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(p,2));function E(){let w=new P,v=new P,_=0,f=(e-t)/n;for(let y=0;y<=r;y++){let C=[],R=y/r,U=R*(e-t)+t;for(let k=0;k<=s;k++){let N=k/s,O=N*l+o,V=Math.sin(O),X=Math.cos(O);v.x=U*V,v.y=-R*n+m,v.z=U*X,d.push(v.x,v.y,v.z),w.set(V,f,X).normalize(),u.push(w.x,w.y,w.z),p.push(N,1-R),C.push(g++)}S.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let R=S[C][y],U=S[C+1][y],k=S[C+1][y+1],N=S[C][y+1];(t>0||C!==0)&&(h.push(R,U,N),_+=3),(e>0||C!==r-1)&&(h.push(U,k,N),_+=3)}c.addGroup(x,_,0),x+=_}function T(w){let v=g,_=new rt,f=new P,y=0,C=w===!0?t:e,R=w===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*R,0),u.push(0,R,0),p.push(.5,.5),g++;let U=g;for(let k=0;k<=s;k++){let O=k/s*l+o,V=Math.cos(O),X=Math.sin(O);f.x=C*X,f.y=m*R,f.z=C*V,d.push(f.x,f.y,f.z),u.push(0,R,0),_.x=V*.5+.5,_.y=X*.5*R+.5,p.push(_.x,_.y),g++}for(let k=0;k<s;k++){let N=v+k,O=U+k;w===!0?h.push(O,O+1,N):h.push(O+1,O,N),y+=3}c.addGroup(x,y,w===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new ce;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(se(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(se(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ad=new P,Rd=new P,hh=new Jh,uh=new Jh,dh=new Jh,sr=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rd.subVectors(s[0],s[1]).add(s[0]),c=Rd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ad),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),hh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,S,m),uh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,S,m),dh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),uh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),dh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(hh.calc(l),uh.calc(l),dh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};na=class extends Pn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(t,s.x,r.x,a.x,o.x),Hr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends Pn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(t,s.x,r.x,a.x,o.x),Hr(t,s.y,r.y,a.y,o.y),Hr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Pn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Pn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Cd(o,l.x,c.x,h.x,d.x),Cd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Qo=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:sr,CubicBezierCurve:na,CubicBezierCurve3:Jo,EllipseCurve:ir,LineCurve:ia,LineCurve3:Ko,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:aa}),jo=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wi=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new na(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ir(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ri=class extends Wi{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wi().fromJSON(s))}return this}};yh=class{static triangulate(t,e,n=2){return jm(t,e,n)}},li=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pd(t),Ld(n,t);let a=t.length;e.forEach(Pd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ld(n,e[l]);let o=yh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};ha=class i extends Ge{constructor(t=new Ri([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:g0,T,w=!1,v,_,f,y;if(x){T=x.getSpacedPoints(h),w=!0,u=!1;let et=x.isCatmullRomCurve3?x.closed:!1;v=x.computeFrenetFrames(h,et),_=new P,f=new P,y=new P}u||(m=0,p=0,g=0,S=0);let C=o.extractPoints(c),R=C.shape,U=C.holes;!li.isClockWise(R)&&(R=R.reverse());for(let et=0,ht=U.length;et<ht;et++){let ot=U[et];li.isClockWise(ot)&&(U[et]=ot.reverse())}function N(et){let ot=10000000000000001e-36,Et=et[0];for(let gt=1;gt<=et.length;gt++){let Zt=gt%et.length,Lt=et[Zt],ee=Lt.x-Et.x,re=Lt.y-Et.y,pe=ee*ee+re*re,D=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Et.x),Math.abs(Et.y)),Be=ot*D*D;if(pe<=Be){et.splice(Zt,1),gt--;continue}Et=Lt}}N(R),U.forEach(N);let O=U.length,V=R;for(let et=0;et<O;et++){let ht=U[et];R=R.concat(ht)}function X(et,ht,ot){return ht||Ot("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ht,ot)}let H=R.length;function Q(et,ht,ot){let Et,gt,Zt,Lt=et.x-ht.x,ee=et.y-ht.y,re=ot.x-et.x,pe=ot.y-et.y,D=Lt*Lt+ee*ee,Be=Lt*pe-ee*re;if(Math.abs(Be)>Number.EPSILON){let ne=Math.sqrt(D),Se=Math.sqrt(re*re+pe*pe),lt=ht.x-ee/ne,Ne=ht.y+Lt/ne,zt=ot.x-pe/Se,Xt=ot.y+re/Se,A=((zt-lt)*pe-(Xt-Ne)*re)/(Lt*pe-ee*re);Et=lt+Lt*A-et.x,gt=Ne+ee*A-et.y;let M=Et*Et+gt*gt;if(M<=2)return new rt(Et,gt);Zt=Math.sqrt(M/2)}else{let ne=!1;Lt>Number.EPSILON?re>Number.EPSILON&&(ne=!0):Lt<-Number.EPSILON?re<-Number.EPSILON&&(ne=!0):Math.sign(ee)===Math.sign(pe)&&(ne=!0),ne?(Et=-ee,gt=Lt,Zt=Math.sqrt(D)):(Et=Lt,gt=ee,Zt=Math.sqrt(D/2))}return new rt(Et/Zt,gt/Zt)}let q=[];for(let et=0,ht=V.length,ot=ht-1,Et=et+1;et<ht;et++,ot++,Et++)ot===ht&&(ot=0),Et===ht&&(Et=0),q[et]=Q(V[et],V[ot],V[Et]);let tt=[],dt,wt=q.concat();for(let et=0,ht=O;et<ht;et++){let ot=U[et];dt=[];for(let Et=0,gt=ot.length,Zt=gt-1,Lt=Et+1;Et<gt;Et++,Zt++,Lt++)Zt===gt&&(Zt=0),Lt===gt&&(Lt=0),dt[Et]=Q(ot[Et],ot[Zt],ot[Lt]);tt.push(dt),wt=wt.concat(dt)}let $t;if(m===0)$t=li.triangulateShape(V,U);else{let et=[],ht=[];for(let ot=0;ot<m;ot++){let Et=ot/m,gt=p*Math.cos(Et*Math.PI/2),Zt=g*Math.sin(Et*Math.PI/2)+S;for(let Lt=0,ee=V.length;Lt<ee;Lt++){let re=X(V[Lt],q[Lt],Zt);Ft(re.x,re.y,-gt),Et===0&&et.push(re)}for(let Lt=0,ee=O;Lt<ee;Lt++){let re=U[Lt];dt=tt[Lt];let pe=[];for(let D=0,Be=re.length;D<Be;D++){let ne=X(re[D],dt[D],Zt);Ft(ne.x,ne.y,-gt),Et===0&&pe.push(ne)}Et===0&&ht.push(pe)}}$t=li.triangulateShape(et,ht)}let $=$t.length,_t=g+S;for(let et=0;et<H;et++){let ht=u?X(R[et],wt[et],_t):R[et];w?(f.copy(v.normals[0]).multiplyScalar(ht.x),_.copy(v.binormals[0]).multiplyScalar(ht.y),y.copy(T[0]).add(f).add(_),Ft(y.x,y.y,y.z)):Ft(ht.x,ht.y,0)}for(let et=1;et<=h;et++)for(let ht=0;ht<H;ht++){let ot=u?X(R[ht],wt[ht],_t):R[ht];w?(f.copy(v.normals[et]).multiplyScalar(ot.x),_.copy(v.binormals[et]).multiplyScalar(ot.y),y.copy(T[et]).add(f).add(_),Ft(y.x,y.y,y.z)):Ft(ot.x,ot.y,d/h*et)}for(let et=m-1;et>=0;et--){let ht=et/m,ot=p*Math.cos(ht*Math.PI/2),Et=g*Math.sin(ht*Math.PI/2)+S;for(let gt=0,Zt=V.length;gt<Zt;gt++){let Lt=X(V[gt],q[gt],Et);Ft(Lt.x,Lt.y,d+ot)}for(let gt=0,Zt=U.length;gt<Zt;gt++){let Lt=U[gt];dt=tt[gt];for(let ee=0,re=Lt.length;ee<re;ee++){let pe=X(Lt[ee],dt[ee],Et);w?Ft(pe.x,pe.y+T[h-1].y,T[h-1].x+ot):Ft(pe.x,pe.y,d+ot)}}}Tt(),Ut();function Tt(){let et=s.length/3;if(u){let ht=0,ot=H*ht;for(let Et=0;Et<$;Et++){let gt=$t[Et];Te(gt[2]+ot,gt[1]+ot,gt[0]+ot)}ht=h+m*2,ot=H*ht;for(let Et=0;Et<$;Et++){let gt=$t[Et];Te(gt[0]+ot,gt[1]+ot,gt[2]+ot)}}else{for(let ht=0;ht<$;ht++){let ot=$t[ht];Te(ot[2],ot[1],ot[0])}for(let ht=0;ht<$;ht++){let ot=$t[ht];Te(ot[0]+H*h,ot[1]+H*h,ot[2]+H*h)}}n.addGroup(et,s.length/3-et,0)}function Ut(){let et=s.length/3,ht=0;vt(V,ht),ht+=V.length;for(let ot=0,Et=U.length;ot<Et;ot++){let gt=U[ot];vt(gt,ht),ht+=gt.length}n.addGroup(et,s.length/3-et,1)}function vt(et,ht){let ot=et.length;for(;--ot>=0;){let Et=ot,gt=ot-1;gt<0&&(gt=et.length-1);for(let Zt=0,Lt=h+m*2;Zt<Lt;Zt++){let ee=H*Zt,re=H*(Zt+1),pe=ht+Et+ee,D=ht+gt+ee,Be=ht+gt+re,ne=ht+Et+re;Bt(pe,D,Be,ne)}}}function Ft(et,ht,ot){l.push(et),l.push(ht),l.push(ot)}function Te(et,ht,ot){jt(et),jt(ht),jt(ot);let Et=s.length/3,gt=E.generateTopUV(n,s,Et-3,Et-2,Et-1);he(gt[0]),he(gt[1]),he(gt[2])}function Bt(et,ht,ot,Et){jt(et),jt(ht),jt(Et),jt(ht),jt(ot),jt(Et);let gt=s.length/3,Zt=E.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);he(Zt[0]),he(Zt[1]),he(Zt[3]),he(Zt[1]),he(Zt[2]),he(Zt[3])}function jt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function he(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return x0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qo[s.type]().fromJSON(s)),new i(n,t.options)}},g0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],S=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-g),new rt(S,1-x)]:[new rt(o,1-l),new rt(h,1-d),new rt(p,1-g),new rt(m,1-x)]}};dn=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],S=[],m=[];for(let x=0;x<h;x++){let E=x*u-a;for(let T=0;T<c;T++){let w=T*d-r;g.push(w,-E,0),S.push(0,0,1),m.push(T/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let E=0;E<o;E++){let T=E+c*x,w=E+c*(x+1),v=E+1+c*(x+1),_=E+1+c*x;p.push(T,w,_),p.push(w,v,_)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(S,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ua=class i extends Ge{constructor(t=new Ri([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;li.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,x=g.length;m<x;m++){let E=g[m];li.isClockWise(E)===!0&&(g[m]=E.reverse())}let S=li.triangulateShape(p,g);for(let m=0,x=g.length;m<x;m++){let E=g[m];p=p.concat(E)}for(let m=0,x=p.length;m<x;m++){let E=p[m];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let m=0,x=S.length;m<x;m++){let E=S[m],T=E[0]+d,w=E[1]+d,v=E[2]+d;n.push(T,w,v),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};$n=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,p=[],g=[],S=[],m=[];for(let x=0;x<=n;x++){let E=[],T=x/n,w=a+T*o,v=t*Math.cos(w),_=Math.sqrt(t*t-v*v),f=0;x===0&&a===0?f=.5/e:x===n&&l===Math.PI&&(f=-.5/e);for(let y=0;y<=e;y++){let C=y/e,R=s+C*r;d.x=-_*Math.cos(R),d.y=v,d.z=_*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),m.push(C+f,1-T),E.push(c++)}h.push(E)}for(let x=0;x<n;x++)for(let E=0;E<e;E++){let T=h[x][E+1],w=h[x][E],v=h[x+1][E],_=h[x+1][E+1];(x!==0||a>0)&&p.push(T,w,_),(x!==n-1||l<Math.PI)&&p.push(w,v,_)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(S,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},da=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new P,p=new P,g=new P;for(let S=0;S<=n;S++){let m=a+S/n*o;for(let x=0;x<=s;x++){let E=x/s*r;p.x=(t+e*Math.cos(m))*Math.cos(E),p.y=(t+e*Math.cos(m))*Math.sin(E),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(x/s),d.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let x=(s+1)*S+m-1,E=(s+1)*(S-1)+m-1,T=(s+1)*(S-1)+m,w=(s+1)*S+m;l.push(x,E,w),l.push(E,T,w)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},fa=class i extends Ge{constructor(t=new ra(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new rt,h=new P,d=[],u=[],p=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(p,2));function S(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),E(),x()}function m(T){h=t.getPointAt(T/e,h);let w=a.normals[T],v=a.binormals[T];for(let _=0;_<=s;_++){let f=_/s*Math.PI*2,y=Math.sin(f),C=-Math.cos(f);l.x=C*w.x+y*v.x,l.y=C*w.y+y*v.y,l.z=C*w.z+y*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let T=1;T<=e;T++)for(let w=1;w<=s;w++){let v=(s+1)*(T-1)+(w-1),_=(s+1)*T+(w-1),f=(s+1)*T+w,y=(s+1)*(T-1)+w;g.push(v,_,y),g.push(_,f,y)}}function E(){for(let T=0;T<=e;T++)for(let w=0;w<=s;w++)c.x=T/e,c.y=w/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Df={clone:_s,merge:fn},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=v0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pa=class extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},el=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=t,o=2*e-n;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=t,l=2*n-e;break;case xh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),S=g*g,m=S*g,x=-u*m+2*u*S-u*g,E=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*g+1,T=(-1-p)*m+(1.5+p)*S+.5*g,w=p*m-p*S;for(let v=0;v!==o;++v)r[v]=x*a[h+v]+E*a[c+v]+T*a[l+v]+w*a[d+v];return r}},sl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},rl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),S=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let S=a[c+g],m=a[l+g],x=p*u+g*2,E=d[x],T=d[x+1],w=t*u+g*2,v=h[w],_=h[w+1],f=b0(n,e,E,v,s);r[g]=Nf(f,S,T,_,m)}return r}};Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Co(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Vo:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break;case ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Co(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Co(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let S=e[d+g];if(S!==e[u+g]||S!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Vo;qi=class extends Ln{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Vr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;ol=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="color";ll=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="number";cl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;Yi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Vr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;hl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="vector";ul=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uf=new ul,dl=class{constructor(t){this.manager=t!==void 0?t:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";ar=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ga=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new ce,Fd=new P,Od=new P,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Io=new P,Po=new En,ri=new P,_a=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Io,Po,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Io,Po,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new P,Bd=new rt,zd=new rt,hn=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,zd),e.subVectors(zd,Bd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mh=class extends xa{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Ci=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},va=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sh=class extends xa{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ma=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Hs=-90,Vs=1,or=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Hs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new hn(Hs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new hn(Hs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new hn(Hs,Vs,t,e);o.layers=this.layers,this.add(o);let l=new hn(Hs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new hn(Hs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fl=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Qh="\\[\\]\\.:\\/",w0=new RegExp("["+Qh+"]","g"),jh="[^"+Qh+"]",E0="[^"+Qh.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",jh),A0=/(WCOD+)?/.source.replace("WCOD",E0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),I0=new RegExp("^"+T0+A0+R0+C0+"$"),P0=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],bh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){let e=I0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(e.objectIndex)||Lo.includes(s)||Lo.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=bh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];mM=new Float32Array(1),kd=new ce,Sa=class{constructor(t,e,n=0,s=1/0){this.ray=new Kr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(t,e=!0,n=[]){return wh(t,this,n,e),n.sort(Gd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wh(t[s],this,n,e);return n.sort(Gd),n}};ru=class ru{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ru.prototype.isMatrix2=!0;Eh=ru;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function ip(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function B0(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let S=u[p],m=u[g];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,S=u.length;g<S;g++){let m=u[g];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function rc(i,t,e){return new Ua(i,{minFilter:gs,generateMipmaps:t,type:Jn,colorSpace:Wr,depthBuffer:e})}function fr(i,t,e){return new yn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:en,blending:fs,depthTest:!1,depthWrite:!1})}function Ff(i){return fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Of(i){return fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function y_(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function S_(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,g=null;function S(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let f=_.mapping;(f===Ii||f===Zi||f===wa||f===Ea)&&v.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(v):_=t.get(_)}return _}function m(v){let _=v.background,f=p.get(v);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(v,f));let y=v.backgroundBlurriness;if(f.texture!==_||f.version!==_.pmremVersion||f.blurriness!==y){let C=_.image;if(!(C&&(_.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new cu(i)),f.renderTarget=g.fromTexture(_,y,f.renderTarget),f.texture!==_&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),_.addEventListener("dispose",f.onTextureDispose),f.texture=_),f.version=_.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function x(v){let _=!1,f=S(v);f===null?T(a,o):f&&f.isColor&&(T(f,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(v,_){let f=S(_);f&&f.isCubeTexture?(c===void 0&&(c=new kt(new tn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:_s(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(_.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sp),c.material.toneMapped=oe.getTransfer(f.colorSpace)!==xe,(h!==f||d!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new kt(new dn(2,2),new yn({name:"BackgroundMaterial",uniforms:_s(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=oe.getTransfer(f.colorSpace)!==xe,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function T(v,_){v.getRGB(nc,Kh(i)),e.buffers.color.setClear(nc.r,nc.g,nc.b,_,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,T(a,o)},render:x,addToRenderList:E,dispose:w}}function b_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,k,N,O,V){let X=!1,H=d(U,O,N,k);r!==H&&(r=H,c(r.object)),X=p(U,O,N,V),X&&g(U,O,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,w(U,k,N,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,k,N,O){let V=O.wireframe===!0,X=n[k.id];X===void 0&&(X={},n[k.id]=X);let H=U.isInstancedMesh===!0?U.id:0,Q=X[H];Q===void 0&&(Q={},X[H]=Q);let q=Q[N.id];q===void 0&&(q={},Q[N.id]=q);let tt=q[V];return tt===void 0&&(tt=u(l()),q[V]=tt),tt}function u(U){let k=[],N=[],O=[];for(let V=0;V<e;V++)k[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:O,object:U,attributes:{},index:null}}function p(U,k,N,O){let V=r.attributes,X=k.attributes,H=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let dt=V[q],wt=X[q];if(wt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),dt===void 0||dt.attribute!==wt||wt&&dt.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(U,k,N,O){let V={},X=k.attributes,H=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let dt=X[q];dt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor));let wt={};wt.attribute=dt,dt&&dt.data&&(wt.data=dt.data),V[q]=wt,H++}r.attributes=V,r.attributesNum=H,r.index=O}function S(){let U=r.newAttributes;for(let k=0,N=U.length;k<N;k++)U[k]=0}function m(U){x(U,0)}function x(U,k){let N=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;N[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),V[U]!==k&&(i.vertexAttribDivisor(U,k),V[U]=k)}function E(){let U=r.newAttributes,k=r.enabledAttributes;for(let N=0,O=k.length;N<O;N++)k[N]!==U[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function T(U,k,N,O,V,X,H){H===!0?i.vertexAttribIPointer(U,k,N,V,X):i.vertexAttribPointer(U,k,N,O,V,X)}function w(U,k,N,O){S();let V=O.attributes,X=N.getAttributes(),H=k.defaultAttributeValues;for(let Q in X){let q=X[Q];if(q.location>=0){let tt=V[Q];if(tt===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let dt=tt.normalized,wt=tt.itemSize,$t=t.get(tt);if($t===void 0)continue;let $=$t.buffer,_t=$t.type,Tt=$t.bytesPerElement,Ut=_t===i.INT||_t===i.UNSIGNED_INT||tt.gpuType===xl;if(tt.isInterleavedBufferAttribute){let vt=tt.data,Ft=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Te=tt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Bt=0;Bt<q.locationSize;Bt++)x(q.location+Bt,vt.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Bt=0;Bt<q.locationSize;Bt++)m(q.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Bt=0;Bt<q.locationSize;Bt++)T(q.location+Bt,wt/q.locationSize,_t,dt,Ft*Tt,(Te+wt/q.locationSize*Bt)*Tt,Ut)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<q.locationSize;vt++)x(q.location+vt,tt.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<q.locationSize;vt++)m(q.location+vt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let vt=0;vt<q.locationSize;vt++)T(q.location+vt,wt/q.locationSize,_t,dt,wt*Tt,wt/q.locationSize*vt*Tt,Ut)}}else if(H!==void 0){let dt=H[Q];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(q.location,dt);break;case 3:i.vertexAttrib3fv(q.location,dt);break;case 4:i.vertexAttrib4fv(q.location,dt);break;default:i.vertexAttrib1fv(q.location,dt)}}}}E()}function v(){C();for(let U in n){let k=n[U];for(let N in k){let O=k[N];for(let V in O){let X=O[V];for(let H in X)h(X[H].object),delete X[H];delete O[V]}}delete n[U]}}function _(U){if(n[U.id]===void 0)return;let k=n[U.id];for(let N in k){let O=k[N];for(let V in O){let X=O[V];for(let H in X)h(X[H].object),delete X[H];delete O[V]}}delete n[U.id]}function f(U){for(let k in n){let N=n[k];for(let O in N){let V=N[O];if(V[U.id]===void 0)continue;let X=V[U.id];for(let H in X)h(X[H].object),delete X[H];delete V[U.id]}}}function y(U){for(let k in n){let N=n[k],O=U.isInstancedMesh===!0?U.id:0,V=N[O];if(V!==void 0){for(let X in V){let H=V[X];for(let Q in H)h(H[Q].object),delete H[Q];delete V[X]}delete N[O],Object.keys(N).length===0&&delete n[k]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function w_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Kn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let y=f===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Tn&&f!==Mn&&!y&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:w,maxSamples:v,samples:_}}function T_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,T=E*4,w=x.clippingState||null;l.value=w,w=h(g,u,T,p);for(let v=0;v!==T;++v)w[v]=e[v];x.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let x=p+S*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,w=p;T!==S;++T,w+=4)a.copy(d[T]).applyMatrix4(E,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function L_(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function D_(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function N_(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function U_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===wa||p===Ea)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new Ua(g.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===wa||p===Ea,S=p===Ii||p===Zi;if(g||S){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new dr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let E=u.image;return g&&E&&E.height>0||S&&E&&l(E)?(n===null&&(n=new dr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===wa?u.mapping=Ii:p===Ea&&(u.mapping=Zi),u}function l(u){let p=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function F_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function O_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function d(g){let S=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let E=S!==null?S.count:m.count-1,T=m.count>=65535?tr:js,w=new T(Math.ceil(E/3)*6,1),v=w.array;if(S!==null){let f=S.array;x=S.version;for(let y=0,C=0;y<E;y+=3){let R=f[y+0],U=f[y+1],k=f[y+2];v[C++]=R,v[C++]=U,v[C++]=U,v[C++]=k,v[C++]=k,v[C++]=R}}else{x=m.version;for(let f=0,y=0;f<E;f+=3){let C=f+0,R=f+1,U=f+2;v[y++]=C,v[y++]=R,v[y++]=R,v[y++]=U,v[y++]=U,v[y++]=C}}w.version=x;let _=r.get(g);_&&t.remove(_),r.set(g,w)}function u(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function B_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let S=0;for(let m=0;m<p;m++)S+=u[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k_(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),S===!0&&(T=3);let w=o.attributes.position.count*T,v=1;w>t.maxTextureSize&&(v=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let _=new Float32Array(w*v*4*d),f=new $r(_,w,v,d);f.type=Mn,f.needsUpdate=!0;let y=T*4;for(let R=0;R<d;R++){let U=m[R],k=x[R],N=E[R],O=w*v*4*R;for(let V=0;V<U.count;V++){let X=V*y;p===!0&&(s.fromBufferAttribute(U,V),_[O+X+0]=s.x,_[O+X+1]=s.y,_[O+X+2]=s.z,_[O+X+3]=0),g===!0&&(s.fromBufferAttribute(k,V),_[O+X+4]=s.x,_[O+X+5]=s.y,_[O+X+6]=s.z,_[O+X+7]=0),S===!0&&(s.fromBufferAttribute(N,V),_[O+X+8]=s.x,_[O+X+9]=s.y,_[O+X+10]=s.z,_[O+X+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new rt(w,v)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function G_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function V_(i,t,e,n,s,r){let a=new In(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ge;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new kt(h,d),p=new va(-1,1,1,-1,0,1),g=null,S=null,m=!1,x,E=null,T=[],w=!1,v=performance.now();this.setSize=function(_,f){a.setSize(_,f),o!==null&&o.setSize(_,f),l!==null&&l.setSize(_,f);for(let y=0;y<T.length;y++){let C=T[y];C.setSize&&C.setSize(_,f)}},this.setEffects=function(_){T=_,w=T.length>0&&T[0].isRenderPass===!0;let f=a.width,y=a.height;T.length>0&&o===null&&(o=new In(f,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new In(f,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ti(f,y),r===!0&&(c.format=pi,c.type=xs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<T.length;R++){let U=T[R];U.setSize&&U.setSize(f,y),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(_,f){if(m||_.toneMapping===fi&&T.length===0)return!1;if(E=f,f!==null){let y=f.width,C=f.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return w===!1&&_.setRenderTarget(a),x=_.toneMapping,_.toneMapping=fi,!0},this.hasRenderPass=function(){return w},this.end=function(_){_.toneMapping=x,m=!0;let f=performance.now(),y=(f-v)/1e3;v=f;let C=a,R=o;for(let U=0;U<T.length;U++){let k=T[U];k.enabled!==!1&&(k.render(_,R,C,y),k.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==_.outputColorSpace||S!==_.toneMapping){g=_.outputColorSpace,S=_.toneMapping,d.defines={},oe.getTransfer(g)===xe&&(d.defines.SRGB_TRANSFER="");let U=H_[S];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,_.setRenderTarget(E),_.render(u,p),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oc(i,t){let e=Gf[t];e===void 0&&(e=new Int32Array(t),Gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function $_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),Ye(e,n)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Ye(e,n)}}function J_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),Ye(e,n)}}function K_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function lc(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(lp):r=op,e.setTexture2D(t||r,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||up,s)}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(cp):r=dp,e.setTextureCube(t||r,s)}function lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hp,s)}function cv(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return $_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return Q_;case 35668:case 35672:return j_;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(i,t){i.uniform1fv(this.addr,t)}function uv(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function dv(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function fv(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function pv(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mv(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gv(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xv(i,t){i.uniform1iv(this.addr,t)}function _v(i,t){i.uniform2iv(this.addr,t)}function vv(i,t){i.uniform3iv(this.addr,t)}function yv(i,t){i.uniform4iv(this.addr,t)}function Mv(i,t){i.uniform1uiv(this.addr,t)}function Sv(i,t){i.uniform2uiv(this.addr,t)}function bv(i,t){i.uniform3uiv(this.addr,t)}function wv(i,t){i.uniform4uiv(this.addr,t)}function Ev(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(lp):a=op;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Tv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||up,r[a])}function Av(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(cp):a=dp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Rv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hp,r[a])}function Cv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return Sv;case 36295:return bv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Xf(i,t){i.seq.push(t),i.map[t.id]=t}function Iv(i,t,e){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xf(e,c===void 0?new hu(o,i,t):new uu(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new du(o),Xf(e,d)),e=d}}}function qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Dv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Nv(i){oe._getMatrix(Yf,oe.workingColorSpace,i);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(t),o)}else return r}function Uv(i,t){let e=Nv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Ov(i,t){let e=Fv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Bv(){oe.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function kv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Na(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function fu(i){return i.replace(Hv,Vv)}function Vv(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(e)}function Kf(i){return i.replace(Wv,Xv)}function Xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yv(i){return qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jv[i.combine]||"ENVMAP_BLENDING_NONE"}function Qv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zv(e),d=Kv(e),u=zv(e),p=kv(r),g=s.createProgram(),S,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(S=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==fi?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),Bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),a=fu(a),a=Zf(a,e),a=Jf(a,e),o=fu(o),o=Zf(o,e),o=Jf(o,e),a=Kf(a),o=Kf(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=x+S+a,T=x+m+o,w=qf(s,s.VERTEX_SHADER,E),v=qf(s,s.FRAGMENT_SHADER,T);s.attachShader(g,w),s.attachShader(g,v),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(v)||"",O=U.trim(),V=k.trim(),X=N.trim(),H=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,v);else{let q=$f(s,w,"vertex"),tt=$f(s,v,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+q+`
`+tt)}else O!==""?Vt("WebGLProgram: Program Info Log:",O):(V===""||X==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:V,prefix:S},fragmentShader:{log:X,prefix:m}})}s.deleteShader(w),s.deleteShader(v),f=new ur(s,g),y=Gv(s,g)}let f;this.getUniforms=function(){return f===void 0&&_(this),f};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Pv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=v,this}function ty(i){return i===Ji||i===Ia||i===Pa}function ey(i,t,e,n,s,r){let a=new Js,o=new pu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,y,C,R,U,k){let N=R.fog,O=U.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,H=t.get(f.envMap||V,X),Q=u[f.type],q=n.precision;f.precision!==null&&(q=n.getMaxPrecision(f.precision),q!==f.precision&&Vt("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=tt!==void 0?tt.length:0,wt=0;O.morphAttributes.position!==void 0&&(wt=1),O.morphAttributes.normal!==void 0&&(wt=2),O.morphAttributes.color!==void 0&&(wt=3);let $t,$,_t,Tt;if(Q){let Mt=gi[Q];$t=Mt.vertexShader,$=Mt.fragmentShader}else{$t=f.vertexShader,$=f.fragmentShader;let Mt=o.getVertexShaderStage(f),Kt=o.getFragmentShaderStage(f);o.update(f,Mt,Kt),_t=Mt.id,Tt=Kt.id}let Ut=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,Te=U.isBatchedMesh===!0,Bt=!!f.map,jt=!!f.matcap,he=!!H,et=he&&H.isPMREMTexture===!0,ht=!!f.aoMap,ot=!!f.lightMap,Et=!!f.bumpMap&&f.wireframe===!1,gt=!!f.normalMap,Zt=!!f.displacementMap,Lt=!!f.emissiveMap,ee=!!f.metalnessMap,re=!!f.roughnessMap,pe=f.anisotropy>0,D=f.clearcoat>0,Be=f.diffuseRoughness>0,ne=f.dispersion>0,Se=f.retroreflectivity>0,lt=f.iridescence>0,Ne=f.sheen>0,zt=f.transmission>0,Xt=pe&&!!f.anisotropyMap,A=D&&!!f.clearcoatMap,M=D&&!!f.clearcoatNormalMap,B=D&&!!f.clearcoatRoughnessMap,nt=Be&&!!f.diffuseRoughnessMap,K=lt&&!!f.iridescenceMap,ct=lt&&!!f.iridescenceThicknessMap,ft=Ne&&!!f.sheenColorMap,Z=Ne&&!!f.sheenRoughnessMap,J=!!f.specularMap,ut=!!f.specularColorMap,At=!!f.specularIntensityMap,I=zt&&!!f.transmissionMap,Y=zt&&!!f.thicknessMap,it=!!f.gradientMap,at=!!f.alphaMap,xt=f.alphaTest>0,yt=!!f.alphaHash,Ht=!!f.extensions,st=fi;f.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(st=i.toneMapping);let Jt=et?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Pt={shaderID:Q,shaderType:f.type,shaderName:f.name,vertexShader:$t,fragmentShader:$,defines:f.defines,customVertexShaderID:_t,customFragmentShaderID:Tt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:Te,batchingColor:Te&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Bt,matcap:jt,envMap:he,envMapMode:he&&H.mapping,envMapPMREM:et,envMapMaxLod:et?Jt.length-1:null,envMapSize:et?Jt[0].width:null,aoMap:ht,lightMap:ot,bumpMap:Et,normalMap:gt,displacementMap:Zt,emissiveMap:Lt,normalMapObjectSpace:gt&&f.normalMapType===pf,normalMapTangentSpace:gt&&f.normalMapType===La,packedNormalMap:gt&&f.normalMapType===La&&ty(f.normalMap.format),metalnessMap:ee,roughnessMap:re,anisotropy:pe,anisotropyMap:Xt,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:Be,diffuseRoughnessMap:nt,dispersion:ne,retroreflection:Se,iridescence:lt,iridescenceMap:K,iridescenceThicknessMap:ct,sheen:Ne,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ut,specularIntensityMap:At,transmission:zt,transmissionMap:I,thicknessMap:Y,gradientMap:it,opaque:f.transparent===!1&&f.blending===cr&&f.alphaToCoverage===!1,alphaMap:at,alphaTest:xt,alphaHash:yt,combine:f.combine,mapUv:Bt&&p(f.map.channel),aoMapUv:ht&&p(f.aoMap.channel),lightMapUv:ot&&p(f.lightMap.channel),bumpMapUv:Et&&p(f.bumpMap.channel),normalMapUv:gt&&p(f.normalMap.channel),displacementMapUv:Zt&&p(f.displacementMap.channel),emissiveMapUv:Lt&&p(f.emissiveMap.channel),metalnessMapUv:ee&&p(f.metalnessMap.channel),roughnessMapUv:re&&p(f.roughnessMap.channel),anisotropyMapUv:Xt&&p(f.anisotropyMap.channel),clearcoatMapUv:A&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(f.sheenRoughnessMap.channel),specularMapUv:J&&p(f.specularMap.channel),specularColorMapUv:ut&&p(f.specularColorMap.channel),specularIntensityMapUv:At&&p(f.specularIntensityMap.channel),transmissionMapUv:I&&p(f.transmissionMap.channel),thicknessMapUv:Y&&p(f.thicknessMap.channel),alphaMapUv:at&&p(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(gt||pe),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Bt||at),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&gt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:wt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Bt&&f.map.isVideoTexture===!0&&oe.getTransfer(f.map.colorSpace)===xe,decodeVideoTextureEmissive:Lt&&f.emissiveMap.isVideoTexture===!0&&oe.getTransfer(f.emissiveMap.colorSpace)===xe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Je,flipSided:f.side===en,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ht&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&f.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function S(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)y.push(C),y.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(m(y,f),x(y,f)),y.push(f.customProgramCacheKey),y.join()}function m(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function x(f,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function E(f){let y=u[f.type],C;if(y){let R=gi[y];C=Df.clone(R.uniforms)}else C=f.uniforms;return C}function T(f,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Qv(i,y,f,s),c.push(C),h.set(y,C)),C}function w(f){if(--f.usedTimes===0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function v(f){o.remove(f)}function _(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:E,acquireProgram:T,releaseProgram:w,releaseShaderCache:v,programs:c,dispose:_}}function ny(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,S,m,x){let E=i[t];return E===void 0?(E={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:x},i[t]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=g,E.materialVariant=a(u),E.groupOrder=S,E.renderOrder=u.renderOrder,E.z=m,E.group=x),t++,E}function l(u,p,g,S,m,x,E){E.reversedDepth===!0&&(m=-m);let T=o(u,p,g,S,m,x);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,p,g,S,m,x){let E=o(u,p,g,S,m,x);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):e.unshift(E)}function h(u,p){e.length>1&&e.sort(u||iy),n.length>1&&n.sort(p||jf),s.length>1&&s.sort(p||jf)}function d(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function sy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new tp,i.set(n,[a])):s>=r.length?(a=new tp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Gt};break;case"SpotLight":e={position:new P,direction:new P,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function ly(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cy(i){let t=new ry,e=ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new ce,a=new ce;function o(c){let h=0,d=0,u=0,p=0,g=0,S=0,m=0,x=0,E=0,T=0,w=0,v=0,_=0,f=0,y=0,C=0;c.sort(ly);for(let U=0,k=c.length;U<k;U++){let N=c[U],O=N.color,V=N.intensity,X=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ji?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(N.isSunLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=H;let dt=q.getViewportCount();for(let wt=0;wt<dt;wt++)n.sunShadowMatrix[S+wt]=q.getMatrix(wt),n.sunShadowCascade[S+wt]=q._cascadeData[wt];S+=dt,g++}n.sun[p]=Q,p++}else if(N.isDirectionalLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,v++}n.directional[m]=Q,m++}else if(N.isSpotLight){let Q=t.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(O).multiplyScalar(V),Q.distance=X,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[E]=Q;let q=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,q.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[E]=q.matrix,N.castShadow){let tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.spotShadow[E]=tt,n.spotShadowMap[E]=H,f++}E++}else if(N.isRectAreaLight){let Q=t.get(N);Q.color.copy(O).multiplyScalar(V),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=Q,T++}else if(N.isPointLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,n.pointShadow[x]=tt,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=N.shadow.matrix,_++}n.point[x]=Q,x++}else if(N.isHemisphereLight){let Q=t.get(N);Q.skyColor.copy(N.color).multiplyScalar(V),Q.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[w]=Q,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==E||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==g||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==f||R.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=m,n.spot.length=E,n.rectArea.length=T,n.point.length=x,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=m,R.pointLength=x,R.spotLength=E,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=g,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=f,R.numSpotMaps=y,n.version=oy++)}function l(c,h){let d=0,u=0,p=0,g=0,S=0,m=0,x=h.matrixWorldInverse;for(let E=0,T=c.length;E<T;E++){let w=c[E];if(w.isSunLight){let v=n.sun[d];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(x),d++}else if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(w.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),g++}else if(w.isRectAreaLight){let v=n.rectArea[S];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(x),a.identity(),r.copy(w.matrixWorld),r.premultiply(x),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(x),p++}else if(w.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function ep(i){let t=new cy(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ep(i),t.set(s,[o])):r>=a.length?(o=new ep(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function my(i,t,e){let n=new Vi,s=new rt,r=new rt,a=new _e,o=new el,l=new nl,c={},h=e.maxTextureSize,d={[$i]:en,[en]:$i,[Je]:Je},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new kt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let x=this.type;this.render=function(_,f,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Wd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(fs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=x!==this.type;N&&f.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=_.length;O<V;O++){let X=_[O],H=X.shadow;if(H===void 0){Vt("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===lr){if(X.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new In(s.x,s.y,{format:Ji,type:Jn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new Ti(s.x,s.y,Mn),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=ci,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le}else X.isPointLight?(H.map=new Ua(s.x),H.map.depthTexture=new ta(s.x,Zn)):(H.map=new In(s.x,s.y),H.map.depthTexture=new Ti(s.x,s.y,Zn)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=ci,this.type===ds?(H.map.depthTexture.compareFunction=q?qh:Xh,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,y);let dt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let wt=0;wt<tt;wt++){let $t=H.getCamera(wt);if(X.isPointLight){let $=H.camera,_t=H.matrix,Tt=X.distance||$.far;Tt!==$.far&&($.far=Tt,$.updateProjectionMatrix()),Da.setFromMatrixPosition(X.matrixWorld),$.position.copy(Da),lu.copy($.position),lu.add(fy[wt]),$.up.copy(py[wt]),$.lookAt(lu),$.updateMatrixWorld(),_t.makeTranslation(-Da.x,-Da.y,-Da.z),np.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(np,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(H.map),i.clear());let $=H.getViewport(wt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(a)}n=H.getFrustum(wt),w(f,y,$t,X,dt,this.type)}H.isPointLightShadow!==!0&&this.type===lr&&E(H,y),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,U)};function E(_,f){let y=t.update(S);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new In(s.x,s.y,{format:Ji,type:Jn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(f,null,y,u,S,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(f,null,y,p,S,null)}function T(_,f,y,C){let R=null,U=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)R=U;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=R.uuid,N=f.uuid,O=c[k];O===void 0&&(O={},c[k]=O);let V=O[N];V===void 0&&(V=R.clone(),O[N]=V,f.addEventListener("dispose",v)),R=V}if(R.visible=f.visible,R.wireframe=f.wireframe,C===lr?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:d[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=y}return R}function w(_,f,y,C,R,U){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===lr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let O=t.update(_),V=_.material;if(Array.isArray(V)){let X=O.groups;for(let H=0,Q=X.length;H<Q;H++){let q=X[H],tt=V[q.materialIndex];if(tt&&tt.visible){let dt=T(_,tt,C,U);_.onBeforeShadow(i,_,f,y,O,dt,q),i.renderBufferDirect(y,null,O,dt,_,q),_.onAfterShadow(i,_,f,y,O,dt,q)}}}else if(V.visible){let X=T(_,V,C,U);_.onBeforeShadow(i,_,f,y,O,X,null),i.renderBufferDirect(y,null,O,X,_,null),_.onAfterShadow(i,_,f,y,O,X,null)}}let N=_.children;for(let O=0,V=N.length;O<V;O++)w(N[O],f,y,C,R,U)}function v(_){_.target.removeEventListener("dispose",v);for(let y in c){let C=c[y],R=_.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function gy(i,t){function e(){let I=!1,Y=new _e,it=null,at=new _e(0,0,0,0);return{setMask:function(xt){it!==xt&&!I&&(i.colorMask(xt,xt,xt,xt),it=xt)},setLocked:function(xt){I=xt},setClear:function(xt,yt,Ht,st,Jt){Jt===!0&&(xt*=st,yt*=st,Ht*=st),Y.set(xt,yt,Ht,st),at.equals(Y)===!1&&(i.clearColor(xt,yt,Ht,st),at.copy(Y))},reset:function(){I=!1,it=null,at.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,it=null,at=null,xt=null;return{setReversed:function(yt){if(Y!==yt){let Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Y=yt;let st=xt;xt=null,this.setClear(st)}},getReversed:function(){return Y},setTest:function(yt){yt?vt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(yt){it!==yt&&!I&&(i.depthMask(yt),it=yt)},setFunc:function(yt){if(Y&&(yt=wf[yt]),at!==yt){switch(yt){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=yt}},setLocked:function(yt){I=yt},setClear:function(yt){xt!==yt&&(xt=yt,Y&&(yt=1-yt),i.clearDepth(yt))},reset:function(){I=!1,it=null,at=null,xt=null,Y=!1}}}function s(){let I=!1,Y=null,it=null,at=null,xt=null,yt=null,Ht=null,st=null,Jt=null;return{setTest:function(Pt){I||(Pt?vt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Pt){Y!==Pt&&!I&&(i.stencilMask(Pt),Y=Pt)},setFunc:function(Pt,Mt,Kt){(it!==Pt||at!==Mt||xt!==Kt)&&(i.stencilFunc(Pt,Mt,Kt),it=Pt,at=Mt,xt=Kt)},setOp:function(Pt,Mt,Kt){(yt!==Pt||Ht!==Mt||st!==Kt)&&(i.stencilOp(Pt,Mt,Kt),yt=Pt,Ht=Mt,st=Kt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){Jt!==Pt&&(i.clearStencil(Pt),Jt=Pt)},reset:function(){I=!1,Y=null,it=null,at=null,xt=null,yt=null,Ht=null,st=null,Jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],S=null,m=!1,x=null,E=null,T=null,w=null,v=null,_=null,f=null,y=new Gt(0,0,0),C=0,R=!1,U=null,k=null,N=null,O=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Q>=2);let tt=null,dt={},wt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),$=new _e().fromArray(wt),_t=new _e().fromArray($t);function Tt(I,Y,it,at){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(I,yt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<it;Ht++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Y+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let Ut={};Ut[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Xs),gt(!1),Zt(Th),vt(i.CULL_FACE),ot(fs);function vt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ft(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Te(I,Y){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(i.bindFramebuffer(I,Y),u[I]=Y,!0)}function Bt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function jt(I,Y){let it=g,at=!1;if(I){it=p.get(Y),it===void 0&&(it=[],p.set(Y,it));let xt=I.textures;if(it.length!==xt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=xt.length;yt<Ht;yt++)it[yt]=i.COLOR_ATTACHMENT0+yt;it.length=xt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function he(I){return S!==I?(i.useProgram(I),S=I,!0):!1}let et={[ms]:i.FUNC_ADD,[qd]:i.FUNC_SUBTRACT,[Yd]:i.FUNC_REVERSE_SUBTRACT};et[$d]=i.MIN,et[Zd]=i.MAX;let ht={[Jd]:i.ZERO,[Kd]:i.ONE,[Qd]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(I,Y,it,at,xt,yt,Ht,st,Jt,Pt){if(I===fs){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),I!==Xd){if(I!==x||Pt!==R){if((E!==ms||v!==ms)&&(i.blendEquation(i.FUNC_ADD),E=ms,v=ms),Pt)switch(I){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",I);break}else switch(I){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",I);break}T=null,w=null,_=null,f=null,y.set(0,0,0),C=0,x=I,R=Pt}return}xt=xt||Y,yt=yt||it,Ht=Ht||at,(Y!==E||xt!==v)&&(i.blendEquationSeparate(et[Y],et[xt]),E=Y,v=xt),(it!==T||at!==w||yt!==_||Ht!==f)&&(i.blendFuncSeparate(ht[it],ht[at],ht[yt],ht[Ht]),T=it,w=at,_=yt,f=Ht),(st.equals(y)===!1||Jt!==C)&&(i.blendColor(st.r,st.g,st.b,Jt),y.copy(st),C=Jt),x=I,R=!1}function Et(I,Y){I.side===Je?Ft(i.CULL_FACE):vt(i.CULL_FACE);let it=I.side===en;Y&&(it=!it),gt(it),I.blending===cr&&I.transparent===!1?ot(fs):ot(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let at=I.stencilWrite;o.setTest(at),at&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function Zt(I){I!==Hd?(vt(i.CULL_FACE),I!==k&&(I===Th?i.cullFace(i.BACK):I===Vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),k=I}function Lt(I){I!==N&&(H&&i.lineWidth(I),N=I)}function ee(I,Y,it){I?(vt(i.POLYGON_OFFSET_FILL),(O!==Y||V!==it)&&(O=Y,V=it,a.getReversed()&&(Y=-Y,it=-it),i.polygonOffset(Y,it))):Ft(i.POLYGON_OFFSET_FILL)}function re(I){I?vt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function pe(I){I===void 0&&(I=i.TEXTURE0+X-1),tt!==I&&(i.activeTexture(I),tt=I)}function D(I,Y,it){it===void 0&&(tt===null?it=i.TEXTURE0+X-1:it=tt);let at=dt[it];at===void 0&&(at={type:void 0,texture:void 0},dt[it]=at),(at.type!==I||at.texture!==Y)&&(tt!==it&&(i.activeTexture(it),tt=it),i.bindTexture(I,Y||Ut[I]),at.type=I,at.texture=Y)}function Be(){let I=dt[tt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function lt(){try{i.texSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function A(){try{i.texStorage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function M(){try{i.texStorage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function B(){try{i.texImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function K(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function ct(I,Y){d[I]!==Y&&(i.pixelStorei(I,Y),d[I]=Y)}function ft(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Z(I){_t.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),_t.copy(I))}function J(I,Y){let it=c.get(Y);it===void 0&&(it=new WeakMap,c.set(Y,it));let at=it.get(I);at===void 0&&(at=i.getUniformBlockIndex(Y,I.name),i.uniformBlockBinding(Y,at,at),it.set(I,at))}function ut(I,Y,it){let xt=c.get(Y).get(I);l[xt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,it),l[xt]=it)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,dt={},u={},l={},p=new WeakMap,g=[],S=null,m=!1,x=null,E=null,T=null,w=null,v=null,_=null,f=null,y=new Gt(0,0,0),C=0,R=!1,U=null,k=null,N=null,O=null,V=null,$.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ft,bindFramebuffer:Te,getBoundFramebuffer:Bt,drawBuffers:jt,useProgram:he,setBlending:ot,setMaterial:Et,setFlipSided:gt,setCullFace:Zt,setLineWidth:Lt,setPolygonOffset:ee,setScissorTest:re,activeTexture:pe,bindTexture:D,unbindTexture:Be,compressedTexImage2D:ne,compressedTexImage3D:Se,texImage2D:B,texImage3D:nt,pixelStorei:ct,getParameter:K,updateUBOMapping:J,uniformBlockBinding:ut,texStorage2D:A,texStorage3D:M,texSubImage2D:lt,texSubImage3D:Ne,compressedTexSubImage2D:zt,compressedTexSubImage3D:Xt,scissor:ft,viewport:Z,reset:At}}function xy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,S=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,M){return m?new OffscreenCanvas(A,M):qr("canvas")}function E(A,M,B){let nt=1,K=Xt(A);if((K.width>B||K.height>B)&&(nt=B/Math.max(K.width,K.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(nt*K.width),ft=Math.floor(nt*K.height);u===void 0&&(u=x(ct,ft));let Z=M?x(ct,ft):u;return Z.width=ct,Z.height=ft,Z.getContext("2d").drawImage(A,0,0,ct,ft),Vt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ct+"x"+ft+")."),Z}else return"data"in A&&Vt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function T(A){return A.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,M,B,nt,K,ct=!1){if(A!==null){if(i[A]!==void 0)return i[A];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),B===i.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),M===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),B===i.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(B===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),B===i.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let J=ct?Xr:oe.getTransfer(K);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=J===xe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),B===i.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function f(A,M){let B;return A?M===null||M===Zn||M===xs?B=i.DEPTH24_STENCIL8:M===Mn?B=i.DEPTH32F_STENCIL8:M===hr&&(B=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zn||M===xs?B=i.DEPTH_COMPONENT24:M===Mn?B=i.DEPTH_COMPONENT32F:M===hr&&(B=i.DEPTH_COMPONENT16),B}function y(A,M){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Le&&A.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=new WeakRef(A);n.get(A).__ref=M,g.add(M),S.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(g.delete(M),S.unregister(M))}function U(A){N(A.target)}function k(A){O(A.target)}function N(A){A.removeEventListener("dispose",U),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function O(A){A.removeEventListener("dispose",k),R(A),Q(A)}function V(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):N(M))}g.clear(),d.clear()}function X(A){let M=n.get(A);if(M.__webglInit===void 0)return;let B=A.source,nt=p.get(B);if(nt){let K=nt[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(A),Object.keys(nt).length===0&&p.delete(B)}n.remove(A)}function H(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let B=A.source,nt=p.get(B);delete nt[M.__cacheKey],a.memory.textures--}function Q(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&N(B),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let ct=0;ct<M.__webglFramebuffer[K].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[K][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=A.textures;for(let K=0,ct=nt.length;K<ct;K++){let ft=n.get(nt[K]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(nt[K])}n.remove(A)}let q=0;function tt(){q=0}function dt(){return q}function wt(A){q=A}function $t(){let A=q;return A>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function $(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function _t(A,M){let B=n.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let nt=A.image;if(nt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(B,A,M);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function Tt(A,M){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){ot(B,A,M);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function Ut(A,M){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){ot(B,A,M);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function vt(A,M){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Et(B,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let Ft={[qs]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},Te={[Le]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[Bh]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[df]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},Bt={[gf]:i.NEVER,[Yh]:i.ALWAYS,[xf]:i.LESS,[Xh]:i.LEQUAL,[_f]:i.EQUAL,[qh]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function jt(A,M){let B=M.magFilter,nt=M.minFilter;if(M.type===Mn&&M.format!==ci&&M.format!==pi&&t.has("OES_texture_float_linear")===!1&&((B!==Le||nt!==Le&&nt!==gl)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Le,nt=nt!==Le&&nt!==_n&&M.mipmaps.length>0?gl:Le),i.texParameteri(A,i.TEXTURE_WRAP_S,Ft[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ft[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ft[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Te[B]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Te[nt]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Bt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Le||M.minFilter!==Bh&&M.minFilter!==gs||M.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function he(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",U),C(M));let nt=M.source,K=p.get(nt);K===void 0&&(K={},p.set(nt,K));let ct=$(M);if(ct!==A.__cacheKey){K[ct]===void 0&&(K[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[ct].usedTimes++;let ft=K[A.__cacheKey];ft!==void 0&&(K[A.__cacheKey].usedTimes--,ft.usedTimes===0&&H(M)),A.__cacheKey=ct,A.__webglTexture=K[ct].texture}return B}function et(A,M,B){return Math.floor(Math.floor(A/B)/M)}function ht(A,M,B,nt){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,B,nt,M.data);else{ct.sort((At,I)=>At.start-I.start);let ft=0;for(let At=1;At<ct.length;At++){let I=ct[ft],Y=ct[At],it=I.start+I.count,at=et(Y.start,M.width,4),xt=et(I.start,M.width,4);Y.start<=it+1&&at===xt&&et(Y.start+Y.count-1,M.width,4)===at?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ft,ct[ft]=Y)}ct.length=ft+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let At=0,I=ct.length;At<I;At++){let Y=ct[At],it=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),xt=it%M.width,yt=Math.floor(it/M.width),Ht=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,Ht,st,B,nt,M.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function ot(A,M,B){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let K=he(A,M),ct=M.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+B);let ft=n.get(ct);if(ct.version!==ft.__version||K===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let st=oe.getPrimaries(oe.workingColorSpace),Jt=M.colorSpace===Pi?null:oe.getPrimaries(M.colorSpace),Pt=M.colorSpace===Pi||st===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=E(M.image,!1,s.maxTextureSize);J=zt(M,J);let ut=r.convert(M.format,M.colorSpace),At=r.convert(M.type),I=_(M.internalFormat,ut,At,M.normalized,M.colorSpace,M.isVideoTexture);jt(nt,M);let Y,it=M.mipmaps,at=M.isVideoTexture!==!0,xt=ft.__version===void 0||K===!0,yt=ct.dataReady,Ht=y(M,J);if(M.isDepthTexture)I=f(M.format===pi,M.type),xt&&(at?e.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ut,At,null));else if(M.isDataTexture)if(it.length>0){at&&xt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,it[0].width,it[0].height);for(let st=0,Jt=it.length;st<Jt;st++)Y=it[st],at?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,At,Y.data):e.texImage2D(i.TEXTURE_2D,st,I,Y.width,Y.height,0,ut,At,Y.data);M.generateMipmaps=!1}else at?(xt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,J.width,J.height),yt&&ht(M,J,ut,At)):e.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ut,At,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,I,it[0].width,it[0].height,J.depth);for(let st=0,Jt=it.length;st<Jt;st++)if(Y=it[st],M.format!==Kn)if(ut!==null)if(at){if(yt)if(M.layerUpdates.size>0){let Pt=tu(Y.width,Y.height,M.format,M.type);for(let Mt of M.layerUpdates){let Kt=Y.data.subarray(Mt*Pt/Y.data.BYTES_PER_ELEMENT,(Mt+1)*Pt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Mt,Y.width,Y.height,1,ut,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ut,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ut,At,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,I,Y.width,Y.height,J.depth,0,ut,At,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{at&&xt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,it[0].width,it[0].height);for(let st=0,Jt=it.length;st<Jt;st++)Y=it[st],M.format!==Kn?ut!==null?at?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,st,I,Y.width,Y.height,0,Y.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,At,Y.data):e.texImage2D(i.TEXTURE_2D,st,I,Y.width,Y.height,0,ut,At,Y.data)}else if(M.isDataArrayTexture)if(at){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,I,J.width,J.height,J.depth),yt)if(M.layerUpdates.size>0){let st=tu(J.width,J.height,M.format,M.type);for(let Jt of M.layerUpdates){let Pt=J.data.subarray(Jt*st/J.data.BYTES_PER_ELEMENT,(Jt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,J.width,J.height,1,ut,At,Pt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,At,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ut,At,J.data);else if(M.isData3DTexture)at?(xt&&e.texStorage3D(i.TEXTURE_3D,Ht,I,J.width,J.height,J.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,At,J.data)):e.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ut,At,J.data);else if(M.isFramebufferTexture){if(xt)if(at)e.texStorage2D(i.TEXTURE_2D,Ht,I,J.width,J.height);else{let st=J.width,Jt=J.height;for(let Pt=0;Pt<Ht;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,I,st,Jt,0,ut,At,null),st>>=1,Jt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),d.add(M),st.onpaint=Kt=>{let ze=Kt.changedElements;for(let Gn of d)ze.includes(Gn.image)&&(Gn.needsUpdate=!0)},st.requestPaint();return}let Jt;try{Jt=st.getElementImageDefaultSize(J)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;st.requestPaint();return}let Pt=Math.ceil(Jt.width),Mt=Math.ceil(Jt.height);if(Pt===0||Mt===0)return;(xt||A.__width!==Pt||A.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Pt,A.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Pt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&xt){let st=Xt(it[0]);e.texStorage2D(i.TEXTURE_2D,Ht,I,st.width,st.height)}for(let st=0,Jt=it.length;st<Jt;st++)Y=it[st],at?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ut,At,Y):e.texImage2D(i.TEXTURE_2D,st,I,ut,At,Y);M.generateMipmaps=!1}else if(at){if(xt){let st=Xt(J);e.texStorage2D(i.TEXTURE_2D,Ht,I,st.width,st.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,At,J)}else e.texImage2D(i.TEXTURE_2D,0,I,ut,At,J);T(M)&&M.mipmapsAutoUpdate===!0&&w(nt),ft.__version=ct.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Et(A,M,B){if(M.image.length!==6)return;let nt=he(A,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let ct=n.get(K);if(K.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let ft=oe.getPrimaries(oe.workingColorSpace),Z=M.colorSpace===Pi?null:oe.getPrimaries(M.colorSpace),J=M.colorSpace===Pi||ft===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=M.isCompressedTexture||M.image[0].isCompressedTexture,At=M.image[0]&&M.image[0].isDataTexture,I=[];for(let Mt=0;Mt<6;Mt++)!ut&&!At?I[Mt]=E(M.image[Mt],!0,s.maxCubemapSize):I[Mt]=At?M.image[Mt].image:M.image[Mt],I[Mt]=zt(M,I[Mt]);let Y=I[0],it=r.convert(M.format,M.colorSpace),at=r.convert(M.type),xt=_(M.internalFormat,it,at,M.normalized,M.colorSpace),yt=M.isVideoTexture!==!0,Ht=ct.__version===void 0||nt===!0,st=K.dataReady,Jt=y(M,Y);jt(i.TEXTURE_CUBE_MAP,M);let Pt;if(M.isDepthTexture){if(xt=f(M.format===pi,M.type),Ht)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,Y.width,Y.height,0,it,at,null)}else if(ut){yt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,xt,Y.width,Y.height);for(let Mt=0;Mt<6;Mt++){Pt=I[Mt].mipmaps;for(let Kt=0;Kt<Pt.length;Kt++){let ze=Pt[Kt];M.format!==Kn?it!==null?yt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,ze.width,ze.height,it,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,xt,ze.width,ze.height,0,ze.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,ze.width,ze.height,it,at,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,xt,ze.width,ze.height,0,it,at,ze.data)}}}else{if(Pt=M.mipmaps,yt&&Ht){Pt.length>0&&Jt++;let Mt=Xt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,xt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,I[Mt].width,I[Mt].height,it,at,I[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,I[Mt].width,I[Mt].height,0,it,at,I[Mt].data);for(let Kt=0;Kt<Pt.length;Kt++){let Gn=Pt[Kt].image[Mt].image;yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,Gn.width,Gn.height,it,at,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,xt,Gn.width,Gn.height,0,it,at,Gn.data)}}else{yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,it,at,I[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,it,at,I[Mt]);for(let Kt=0;Kt<Pt.length;Kt++){let ze=Pt[Kt];yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,it,at,ze.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,xt,it,at,ze.image[Mt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ct.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function gt(A,M,B,nt,K,ct){let ft=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=_(B.internalFormat,ft,Z,B.normalized,B.colorSpace),ut=n.get(M),At=n.get(B);if(At.__renderTarget=M,!ut.__hasExternalTextures){let I=Math.max(1,M.width>>ct),Y=Math.max(1,M.height>>ct);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ct,J,I,Y,M.depth,0,ft,Z,null):e.texImage2D(K,ct,J,I,Y,0,ft,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,At.__webglTexture,0,Se(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,At.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(A,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let nt=M.depthTexture,K=nt&&nt.isDepthTexture?nt.type:null,ct=f(M.stencilBuffer,K),ft=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),ct,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,A)}else{let nt=M.textures;for(let K=0;K<nt.length;K++){let ct=nt[K],ft=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),J=_(ct.internalFormat,ft,Z,ct.normalized,ct.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),J,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(A,M,B){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(M.depthTexture);K.__renderTarget=M;let ct=nt?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),nt?vt(M.depthTexture,0):_t(M.depthTexture,0);let ft=K.__webglTexture,Z=Se(M),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ut=M.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ci)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,ft,0);else if(M.depthTexture.format===pi)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(A){let M=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",K)};nt.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=nt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let nt=0;nt<6;nt++)Lt(M.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Lt(M.__webglFramebuffer[0],A,0):Lt(M.__webglFramebuffer,A,0);else if(B){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=i.createRenderbuffer(),Zt(M.__webglDepthbuffer[nt],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Zt(M.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(A,M,B){let nt=n.get(A);M!==void 0&&gt(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ee(A)}function pe(A){let M=A.texture,B=n.get(A),nt=n.get(M);A.addEventListener("dispose",k),C(A);let K=A.textures,ct=A.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,a.memory.textures++),ct){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Z=0,J=K.length;Z<J;Z++){let ut=n.get(K[Z]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ut=r.convert(J.format,J.colorSpace),At=r.convert(J.type),I=_(J.internalFormat,ut,At,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=Se(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),jt(i.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)gt(B.__webglFramebuffer[Z][J],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else gt(B.__webglFramebuffer[Z],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Z=0,J=K.length;Z<J;Z++){let ut=K[Z],At=n.get(ut),I=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,At.__webglTexture),jt(I,ut),gt(B.__webglFramebuffer,A,ut,i.COLOR_ATTACHMENT0+Z,I,0),T(ut)&&w(I)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),jt(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)gt(B.__webglFramebuffer[J],A,M,i.COLOR_ATTACHMENT0,Z,J);else gt(B.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Z,0);T(M)?w(Z):M.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ee(A)}function D(A){let M=A.textures;for(let B=0,nt=M.length;B<nt;B++){let K=M[B];if(T(K)&&K.mipmapsAutoUpdate===!0){let ct=v(A),ft=n.get(K).__webglTexture;e.bindTexture(ct,ft),w(ct),e.unbindTexture()}}}let Be=[];function ne(A){if(A.samples>0){if(lt(A)===!1){let M=A.textures,B=A.width,nt=A.height,K=i.COLOR_BUFFER_BIT,ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(A),Z=M.length>1;if(Z)for(let ut=0;ut<M.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<M.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let At=n.get(M[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,B,nt,0,0,B,nt,K,i.NEAREST),l===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Be.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ut=0;ut<M.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let At=n.get(M[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Se(A){return Math.min(s.maxSamples,A.samples)}function lt(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function zt(A,M){let B=A.colorSpace,nt=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Wr&&B!==Pi&&(oe.getTransfer(B)===xe?(nt!==Kn||K!==Tn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",B)),M}function Xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=tt,this.getTextureUnits=dt,this.setTextureUnits=wt,this.setTexture2D=_t,this.setTexture2DArray=Tt,this.setTexture3D=Ut,this.setTextureCube=vt,this.rebindTextures=re,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=lt,this.dispose=V}function _y(i,t){function e(n,s=Pi){let r,a=oe.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===kh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Wh)return i.RGB;if(n===Kn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===El||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Ia||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Zl||n===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Ql||n===Pa||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Sy(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Kh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,E,T,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&p(m,x,w)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),S(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,E,T):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===en&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===en&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let E=t.get(x),T=E.envMap,w=E.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,E,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*E,m.scale.value=T*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,E){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===en&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function S(m,x){let E=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,t,e,n){let s={},r={};function a(E,T){let w=T.program;n.uniformBlockBinding(E,w,s[E.id])}function o(E,T){let w=s[E.id];w===void 0&&(g(E),w=l(E),s[E.id]=w,E.addEventListener("dispose",m));let v=T.program;n.updateUBOMapping(E,v);let _=t.render.frame;r[E.id]!==_&&(c(E),r[E.id]=_)}function l(E){let T=i.createBuffer(),w=E.__size,v=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,v),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(E){let T=s[E.id],w=E.uniforms,v=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,f=w.length;_<f;_++){let y=w[_];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)h(y[C],_,C,v);else h(y,_,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,T,w,v){if(u(E,T,w,v)===!0){let _=E.__offset,f=E.value;if(Array.isArray(f)){let y=0;for(let C=0;C<f.length;C++){let R=f[C],U=S(R,!0);d(R,E.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,E.__data)}}function d(E,T,w){typeof E=="number"||typeof E=="boolean"?T[w]=E:E.isMatrix3?(T[w]=E.elements[0],T[w+1]=E.elements[1],T[w+2]=E.elements[2],T[w+3]=0,T[w+4]=E.elements[3],T[w+5]=E.elements[4],T[w+6]=E.elements[5],T[w+7]=0,T[w+8]=E.elements[6],T[w+9]=E.elements[7],T[w+10]=E.elements[8],T[w+11]=0):ArrayBuffer.isView(E)?T.set(E.subarray(0,T.length-w),w):E.toArray(T,w)}function u(E,T,w,v){let _=E.value,f=T+"_"+w;if(Array.isArray(_)){v[f]===void 0&&(v[f]=[]);let y=v[f],C=!1;for(let R=0;R<_.length;R++)p(_[R],y,R)===!0&&(C=!0);return C}return p(_,v,f)}function p(E,T,w){if(T[w]===void 0)return typeof E=="number"||typeof E=="boolean"?T[w]=E:ArrayBuffer.isView(E)?T[w]=E.slice():T[w]=E.clone(),!0;{let v=T[w];if(typeof E=="number"||typeof E=="boolean"){if(v!==E)return T[w]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(v.equals(E)===!1)return v.copy(E),!0}}return!1}function g(E){let T=E.uniforms,w=0,v=16;for(let f=0,y=T.length;f<y;f++){let C=Array.isArray(T[f])?T[f]:[T[f]];for(let R=0,U=C.length;R<U;R++){let k=C[R],N=Array.isArray(k.value)?k.value:[k.value],O=Array.isArray(T[f])||Array.isArray(k.value),V=w;for(let H=0,Q=N.length;H<Q;H++){let q=N[H],tt=S(q,O),dt=w%v,wt=dt%tt.boundary,$t=dt+wt;w+=wt,$t!==0&&v-$t<tt.storage&&(w+=v-$t),H===0&&(V=w),w+=tt.storage}let X=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new X((w-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let _=w%v;return _>0&&(w+=v-_),E.__size=w,E.__cache={},this}function S(E,T){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=16,w.storage=48):E.isMatrix4?(w.boundary=16,w.storage=64):E.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(w.boundary=16,w.storage=E.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",E),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(E){let T=E.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:x}}function Ey(){return mi===null&&(mi=new Qr(wy,16,16,Ji,Jn),mi.name="DFG_LUT",mi.minFilter=_n,mi.magFilter=_n,mi.wrapS=ai,mi.wrapT=ai,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var z0,k0,G0,H0,V0,W0,X0,q0,Y0,$0,Z0,J0,K0,Q0,j0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,_g,vg,yg,Mg,Sg,bg,wg,Eg,Tg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Hg,Vg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,Qg,jg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,vx,yx,Mx,Sx,bx,wx,Ex,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Gx,Hx,Vx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,Qx,jx,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,Qt,Ua,sc,__,Bf,v_,cu,St,gi,nc,M_,sp,zf,A_,R_,rp,ap,C_,I_,P_,dr,H_,op,lp,cp,hp,up,dp,kf,Gf,Hf,Vf,Wf,hu,uu,du,ou,ur,Pv,Lv,Yf,Fv,ic,Hv,Wv,qv,$v,Jv,jv,pu,mu,oy,uy,dy,fy,py,np,Da,lu,vy,yy,gu,xu,My,fp,wy,mi,ac,Qn=on(()=>{au();au();z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,j0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Og=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$g=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Xx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,i_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,r_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,a_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,c_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,f_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:z0,alphahash_pars_fragment:k0,alphamap_fragment:G0,alphamap_pars_fragment:H0,alphatest_fragment:V0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:$0,begin_vertex:Z0,beginnormal_vertex:J0,bsdfs:K0,iridescence_fragment:Q0,bumpmap_pars_fragment:j0,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:_g,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Ig,envmap_vertex:yg,fog_vertex:Mg,fog_pars_vertex:Sg,fog_fragment:bg,fog_pars_fragment:wg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Ug,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:zg,lightprobes_pars_fragment:kg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:$g,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Kg,morphcolor_vertex:Qg,morphnormal_vertex:jg,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ax,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:Mx,shadowmap_vertex:Sx,shadowmask_pars_fragment:bx,skinbase_vertex:wx,skinning_pars_vertex:Ex,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Px,transmission_fragment:Lx,transmission_pars_fragment:Dx,uv_pars_fragment:Nx,uv_pars_vertex:Ux,uv_vertex:Fx,worldpos_vertex:Ox,background_vert:Bx,background_frag:zx,backgroundCube_vert:kx,backgroundCube_frag:Gx,cube_vert:Hx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distance_vert:qx,distance_frag:Yx,equirect_vert:$x,equirect_frag:Zx,linedashed_vert:Jx,linedashed_frag:Kx,meshbasic_vert:Qx,meshbasic_frag:jx,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:a_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:x_},Ua=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new tn(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:fs});r.uniforms.tEquirect.value=e;let a=new kt(s,r),o=e.minFilter;return e.minFilter===gs&&(e.minFilter=_n),new or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new kt(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ii||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};__=256,Bf=256,v_=512,cu=class{constructor(t){this._cubeMapGenerator=new sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tc(6/r),16),__),o=Math.min(2*a,Bf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rc(a,!1,!1),n.texture.minFilter=_n);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=y_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ii||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tc(s),Bf),v_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};St={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},gi={basic:{uniforms:fn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:fn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:fn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:fn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:fn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:fn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:fn([St.points,St.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:fn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:fn([St.common,St.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:fn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:fn([St.sprite,St.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:fn([St.common,St.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:fn([St.lights,St.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};gi.physical={uniforms:fn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};nc={r:0,b:0,g:0},M_=new ce,sp=new Yt;sp.set(-1,0,0,0,1,0,0,0,1);zf=256,A_=3,R_=20,rp=256,ap=16,C_=3,I_=new P,P_=new Gt,dr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=I_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(P_));let m=new or(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zf,tc(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===Zi?this._setSize(t.image.length===0?zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rc(t,!1,!1),n=Math.log2(t)-A_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=L_(),this._integrationMaterial=D_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ap);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=N_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};H_={[Ph]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[ba]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};op=new vn,lp=new Ti(1,1),cp=new ta(1),hp=new $r,up=new Yo,dp=new jr,kf=[],Gf=[],Hf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cv(e.type)}},uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cv(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Iv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};Pv=37297,Lv=0;Yf=new Yt;Fv={[Ph]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Nh]:"ACESFilmic",[Fh]:"AgX",[ba]:"Neutral",[Uh]:"Custom"};ic=new P;Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;qv={[ds]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};$v={[Zi]:"ENVMAP_MODE_REFRACTION"};Jv={[ml]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};jv=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mu(t),e.set(t,n)),n}},mu=class{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}};oy=0;uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fy=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],py=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],np=new ce,Da=new P,lu=new P;vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:vy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,S=typeof XRWebGLBinding<"u",m=new gu,x={},E=e.getContextAttributes(),T=null,w=null,v=[],_=[],f=new rt,y=null,C=null,R=new hn;R.viewport=new _e;let U=new hn;U.viewport=new _e;let k=[R,U],N=new fl,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _t=v[$];return _t===void 0&&(_t=new Ks,v[$]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function($){let _t=v[$];return _t===void 0&&(_t=new Ks,v[$]=_t),_t.getGripSpace()},this.getHand=function($){let _t=v[$];return _t===void 0&&(_t=new Ks,v[$]=_t),_t.getHandSpace()};function X($){let _t=_.indexOf($.inputSource);if(_t===-1)return;let Tt=v[_t];Tt!==void 0&&(Tt.update($.inputSource,$.frame,c||a),Tt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<v.length;$++){let _t=_[$];_t!==null&&(_[$]=null,v[$].disconnect(_t))}O=null,V=null,m.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(T),p=null,u=null,d=null,s=null,w=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(f.width,f.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(f),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ut=null,vt=null;E.depth&&(vt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=E.stencil?pi:ci,Ut=E.stencil?xs:Zn);let Ft={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new In(u.textureWidth,u.textureHeight,{format:Kn,type:Tn,depthTexture:new Ti(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new In(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q($){for(let _t=0;_t<$.removed.length;_t++){let Tt=$.removed[_t],Ut=_.indexOf(Tt);Ut>=0&&(_[Ut]=null,v[Ut].disconnect(Tt))}for(let _t=0;_t<$.added.length;_t++){let Tt=$.added[_t],Ut=_.indexOf(Tt);if(Ut===-1){for(let Ft=0;Ft<v.length;Ft++)if(Ft>=_.length){_.push(Tt),Ut=Ft;break}else if(_[Ft]===null){_[Ft]=Tt,Ut=Ft;break}if(Ut===-1)break}let vt=v[Ut];vt&&vt.connect(Tt)}}function q($,_t){_t===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_t.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let _t=$.near,Tt=$.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),N.near=U.near=R.near=_t,N.far=U.far=R.far=Tt,(O!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,V=N.far),N.layers.mask=$.layers.mask|6,R.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Ut=$.parent,vt=N.cameras;q(N,Ut);for(let Ft=0;Ft<vt.length;Ft++)q(vt[Ft],Ut);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),tt($,N,Ut)};function tt($,_t,Tt){Tt===null?$.matrix.copy(_t.matrixWorld):($.matrix.copy(Tt.matrixWorld),$.matrix.invert(),$.matrix.multiply(_t.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_t.projectionMatrix),$.projectionMatrixInverse.copy(_t.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return x[$]};let dt=null;function wt($,_t){if(h=_t.getViewerPose(c||a),g=_t,h!==null){let Tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Ut=!1;Tt.length!==N.cameras.length&&(N.cameras.length=0,Ut=!0);for(let Bt=0;Bt<Tt.length;Bt++){let jt=Tt[Bt],he=null;if(p!==null)he=p.getViewport(jt);else{let ht=d.getViewSubImage(u,jt);he=ht.viewport,Bt===0&&(t.setRenderTargetTextures(w,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(w))}let et=k[Bt];et===void 0&&(et=new hn,et.layers.enable(Bt),et.viewport=new _e,k[Bt]=et),et.matrix.fromArray(jt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(jt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(he.x,he.y,he.width,he.height),Bt===0&&(N.matrix.copy(et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ut===!0&&N.cameras.push(et)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Bt=d.getDepthInformation(Tt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(vt&&vt.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<Tt.length;Bt++){let jt=Tt[Bt].camera;if(jt){let he=x[jt];he||(he=new ea,x[jt]=he);let et=d.getCameraImage(jt);he.sourceTexture=et}}}}for(let Tt=0;Tt<v.length;Tt++){let Ut=_[Tt],vt=v[Tt];Ut!==null&&vt!==void 0&&vt.update(Ut,_t,c||a)}dt&&dt($,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),g=null}let $t=new ip;$t.setAnimationLoop(wt),this.setAnimationLoop=function($){dt=$},this.dispose=function(){}}},My=new ce,fp=new Yt;fp.set(-1,0,0,0,1,0,0,0,1);wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;ac=class{constructor(t={}){let{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Tn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=p,m=new Set([bl,Sl,Ml]),x=new Set([Tn,Zn,hr,xs,_l,vl]),E=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,_=null,f=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,k=null,N=null,O=null,V=null;this._outputColorSpace=Qe;let X=0,H=0,Q=null,q=-1,tt=null,dt=new _e,wt=new _e,$t=null,$=new Gt(0),_t=0,Tt=e.width,Ut=e.height,vt=1,Ft=null,Te=null,Bt=new _e(0,0,Tt,Ut),jt=new _e(0,0,Tt,Ut),he=!1,et=new Vi,ht=new $o,ot=!1,Et=!1,gt=new ce,Zt=new P,Lt=new _e,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function pe(){return Q===null?vt:1}let D=n;function Be(b,L){return e.getContext(b,L)}let ne,Se,lt,Ne,zt,Xt,A,M,B,nt,K,ct,ft,Z,J,ut,At,I,Y,it,at,xt,yt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),D===null){let L="webgl2";if(D=Be(L,b),D===null)throw Be(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(b){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ot("WebGLRenderer: "+b.message),b}function Ht(){ne=new F_(D),ne.init(),at=new _y(D,ne),Se=new E_(D,ne,t,at),lt=new gy(D,ne),Se.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),N=D.createFramebuffer(),O=D.createFramebuffer(),V=D.createFramebuffer(),Ne=new z_(D),zt=new ny,Xt=new xy(D,ne,lt,zt,Se,at,Ne),A=new U_(R),M=new B0(D),xt=new b_(D,M),B=new O_(D,M,Ne,xt),nt=new G_(D,B,M,xt,Ne),I=new k_(D,Se,Xt),J=new T_(zt),K=new ey(R,A,ne,Se,xt,J),ct=new Sy(R,zt),ft=new sy,Z=new hy(ne),At=new S_(R,A,lt,nt,g,l),ut=new my(R,nt,Se),yt=new by(D,Ne,Se,lt),Y=new w_(D,ne,Ne),it=new B_(D,ne,Ne),Ne.programs=K.programs,R.capabilities=Se,R.extensions=ne,R.properties=zt,R.renderLists=ft,R.shadowMap=ut,R.state=lt,R.info=Ne}S!==Tn&&(C=new V_(S,e.width,e.height,o,s,r));let st=new xu(R,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(b){b===void 0||b===vt||(vt=b,this.setSize(Tt,Ut,!1))},this.getSize=function(b){return b.set(Tt,Ut)},this.setSize=function(b,L,W=!0){if(st.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=b,Ut=L,e.width=Math.floor(b*vt),e.height=Math.floor(L*vt),W===!0&&(e.style.width=b+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(Tt*vt,Ut*vt).floor()},this.setDrawingBufferSize=function(b,L,W){Tt=b,Ut=L,vt=W,e.width=Math.floor(b*W),e.height=Math.floor(L*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(S===Tn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(dt)},this.getViewport=function(b){return b.copy(Bt)},this.setViewport=function(b,L,W,z){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,L,W,z),lt.viewport(dt.copy(Bt).multiplyScalar(pe()).round())},this.getScissor=function(b){return b.copy(jt)},this.setScissor=function(b,L,W,z){b.isVector4?jt.set(b.x,b.y,b.z,b.w):jt.set(b,L,W,z),lt.scissor(wt.copy(jt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){lt.setScissorTest(he=b)},this.setOpaqueSort=function(b){Ft=b},this.setTransparentSort=function(b){Te=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,W=!0){let z=0;if(b){let G=!1;if(Q!==null){let pt=Q.texture.format;G=m.has(pt)}if(G){let pt=Q.texture.type,Rt=x.has(pt),mt=At.getClearColor(),bt=At.getClearAlpha(),Nt=mt.r,Wt=mt.g,ae=mt.b;Rt?(E[0]=Nt,E[1]=Wt,E[2]=ae,E[3]=bt,D.clearBufferuiv(D.COLOR,0,E)):(T[0]=Nt,T[1]=Wt,T[2]=ae,T[3]=bt,D.clearBufferiv(D.COLOR,0,T))}else z|=D.COLOR_BUFFER_BIT}L&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),C!==null&&C.dispose(),At.dispose(),ft.dispose(),Z.dispose(),Xt.dispose(),zt.dispose(),A.dispose(),nt.dispose(),B.dispose(),xt.dispose(),yt.dispose(),K.dispose(),st.dispose(),st.removeEventListener("sessionstart",Yu),st.removeEventListener("sessionend",$u),es.stop()};function Jt(b){b.preventDefault(),Yr("WebGLRenderer: Context Lost."),U=!0}function Pt(){Yr("WebGLRenderer: Context Restored."),U=!1;let b=Ne.autoReset,L=ut.enabled,W=ut.autoUpdate,z=ut.needsUpdate,G=ut.type;Ht(),Ne.autoReset=b,ut.enabled=L,ut.autoUpdate=W,ut.needsUpdate=z,ut.type=G}function Mt(b){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Kt(b){let L=b.target;L.removeEventListener("dispose",Kt),ze(L)}function ze(b){Gn(b),zt.remove(b)}function Gn(b){let L=zt.get(b).programs;L!==void 0&&(L.forEach(function(W){K.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,W,z,G,pt){L===null&&(L=ee);let Rt=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=vm(b,L,W,z,G);lt.setMaterial(z,Rt);let bt=W.index,Nt=1;if(z.wireframe===!0){if(bt=B.getWireframeAttribute(W),bt===void 0)return;Nt=2}let Wt=W.drawRange,ae=W.attributes.position,It=Wt.start*Nt,ie=(Wt.start+Wt.count)*Nt;pt!==null&&(It=Math.max(It,pt.start*Nt),ie=Math.min(ie,(pt.start+pt.count)*Nt)),bt!==null?(It=Math.max(It,0),ie=Math.min(ie,bt.count)):ae!=null&&(It=Math.max(It,0),ie=Math.min(ie,ae.count));let Ue=ie-It;if(Ue<0||Ue===1/0)return;xt.setup(G,z,mt,W,bt);let Ee,be=Y;if(bt!==null&&(Ee=M.get(bt),be=it,be.setIndex(Ee)),G.isMesh)z.wireframe===!0?(lt.setLineWidth(z.wireframeLinewidth*pe()),be.setMode(D.LINES)):be.setMode(D.TRIANGLES);else if(G.isLine){let rn=z.linewidth;rn===void 0&&(rn=1),lt.setLineWidth(rn*pe()),G.isLineSegments?be.setMode(D.LINES):G.isLineLoop?be.setMode(D.LINE_LOOP):be.setMode(D.LINE_STRIP)}else G.isPoints?be.setMode(D.POINTS):G.isSprite&&be.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let rn=G._multiDrawStarts,Ct=G._multiDrawCounts,gn=G._multiDrawCount,ge=bt?M.get(bt).bytesPerElement:1,ns=zt.get(z).currentProgram.getUniforms();for(let an=0;an<gn;an++)ns.setValue(D,"_gl_DrawID",an),be.render(rn[an]/ge,Ct[an])}else if(G.isInstancedMesh)be.renderInstances(It,Ue,G.count);else if(W.isInstancedBufferGeometry){let rn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ct=Math.min(W.instanceCount,rn);be.renderInstances(It,Ue,Ct)}else be.render(It,Ue)};function qu(b,L,W,z){k!==null&&b.isNodeMaterial&&k.setObject(z,b),ot===!0&&J.setState(b,W,!1),b.transparent===!0&&b.side===Je&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,Ir(b,L,z),b.side=$i,b.needsUpdate=!0,Ir(b,L,z),b.side=Je):Ir(b,L,z)}this.compile=function(b,L,W=null){W===null&&(W=b),k!==null&&k.renderStart(b,L,W),_=Z.get(W),_.init(L),y.push(_),W.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),b!==W&&b.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights(),k!==null&&k.updateLights(_.state.lightsArray),Et=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Et),ot===!0&&J.setGlobalState(this.clippingPlanes,L),k!==null&&ut.render(_.state.shadowsArray,W,L);let z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pt=G.material;if(pt)if(Array.isArray(pt))for(let Rt=0;Rt<pt.length;Rt++){let mt=pt[Rt];qu(mt,W,L,G),z.add(mt)}else qu(pt,W,L,G),z.add(pt)}),_=y.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(b,L,W=null){let z=this.compile(b,L,W);return new Promise(G=>{function pt(){if(z.forEach(function(Rt){let bt=zt.get(Rt).currentProgram;(bt===void 0||bt.isReady())&&z.delete(Rt)}),z.size===0){G(b);return}setTimeout(pt,10)}ne.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Bc=null;function xm(b){Bc&&Bc(b)}function Yu(){es.stop()}function $u(){es.start()}let es=new ip;es.setAnimationLoop(xm),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(b){Bc=b,st.setAnimationLoop(b),b===null?es.stop():es.start()},st.addEventListener("sessionstart",Yu),st.addEventListener("sessionend",$u),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(b,L);let W=st.enabled===!0&&st.isPresenting===!0,z=C!==null&&(Q===null||W)&&C.begin(R,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(L),L=st.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,L,Q),_=Z.get(b,y.length),_.init(L),_.state.textureUnits=Xt.getTextureUnits(),y.push(_),gt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ht.setFromArrayCamera(L):et.setFromProjectionMatrix(gt,On,L.reversedDepth),Et=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Et),v=ft.get(b,f.length),v.init(),f.push(v),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&zc(Rt,L,-1/0,R.sortObjects)}zc(b,L,0,R.sortObjects),v.finish(),k!==null&&k.updateLights(_.state.lightsArray),R.sortObjects===!0&&v.sort(Ft,Te),re=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,re&&At.addToRenderList(v,b),this.info.autoReset===!0&&this.info.reset(),ot===!0&&J.beginShadows();let G=_.state.shadowsArray;if(ut.render(G,b,L),ot===!0&&J.endShadows(),(z&&C.hasRenderPass())===!1){let Rt=v.opaque,mt=v.transmissive;if(_.setupLights(),L.isArrayCamera){let bt=L.cameras;if(mt.length>0)for(let Nt=0,Wt=bt.length;Nt<Wt;Nt++){let ae=bt[Nt];Ju(Rt,mt,b,ae)}re&&At.render(b);for(let Nt=0,Wt=bt.length;Nt<Wt;Nt++){let ae=bt[Nt];Zu(v,b,ae,ae.viewport)}}else mt.length>0&&Ju(Rt,mt,b,L),re&&At.render(b),Zu(v,b,L)}Q!==null&&H===0&&(Xt.updateMultisampleRenderTarget(Q),Xt.updateRenderTargetMipmap(Q)),z&&C.end(R),b.isScene===!0&&b.onAfterRender(R,b,L),xt.resetDefaultState(),q=-1,tt=null,y.pop(),y.length>0?(_=y[y.length-1],Xt.setTextureUnits(_.state.textureUnits),ot===!0&&J.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,f.pop(),f.length>0?v=f[f.length-1]:v=null,k!==null&&k.renderEnd()};function zc(b,L,W,z){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)_.pushLight(b),b.castShadow&&_.pushShadow(b);else if(b.isSprite){let Rt=L.isArrayCamera?ht:et;if(!b.frustumCulled||b.intersectsFrustum(Rt)){z&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(gt);let mt=nt.update(b),bt=b.material;bt.visible&&v.push(b,mt,bt,W,Lt.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let Rt=L.isArrayCamera?ht:et;if(!b.frustumCulled||b.intersectsFrustum(Rt)){let mt=nt.update(b),bt=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Lt.copy(mt.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(gt)),Array.isArray(bt)){let Nt=mt.groups;for(let Wt=0,ae=Nt.length;Wt<ae;Wt++){let It=Nt[Wt],ie=bt[It.materialIndex];ie&&ie.visible&&v.push(b,mt,ie,W,Lt.z,It,L)}}else bt.visible&&v.push(b,mt,bt,W,Lt.z,null,L)}}}let pt=b.children;for(let Rt=0,mt=pt.length;Rt<mt;Rt++)zc(pt[Rt],L,W,z)}function Zu(b,L,W,z){let{opaque:G,transmissive:pt,transparent:Rt}=b;_.setupLightsView(W),ot===!0&&J.setGlobalState(R.clippingPlanes,W),z&&lt.viewport(dt.copy(z)),G.length>0&&ja(G,L,W),pt.length>0&&ja(pt,L,W),Rt.length>0&&ja(Rt,L,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ju(b,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[z.id]===void 0){let It=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[z.id]=new In(1,1,{generateMipmaps:!0,type:It?Jn:Tn,minFilter:gs,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let pt=_.state.transmissionRenderTarget[z.id],Rt=z.viewport||dt;pt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),bt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor($),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),re&&At.render(W);let Wt=R.toneMapping;R.toneMapping=fi;let ae=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),_.setupLightsView(z),ot===!0&&J.setGlobalState(R.clippingPlanes,z),ja(b,W,z),Xt.updateMultisampleRenderTarget(pt),Xt.updateRenderTargetMipmap(pt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ie=0,Ue=L.length;ie<Ue;ie++){let Ee=L[ie],{object:be,geometry:rn,material:Ct,group:gn}=Ee;if(Ct.side===Je&&be.layers.test(z.layers)){let ge=Ct.side;Ct.side=en,Ct.needsUpdate=!0,Ku(be,W,z,rn,Ct,gn),Ct.side=ge,Ct.needsUpdate=!0,It=!0}}It===!0&&(Xt.updateMultisampleRenderTarget(pt),Xt.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,bt,Nt),R.setClearColor($,_t),ae!==void 0&&(z.viewport=ae),R.toneMapping=Wt}function ja(b,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let G=0,pt=b.length;G<pt;G++){let Rt=b[G],{object:mt,geometry:bt,group:Nt}=Rt,Wt=Rt.material;Wt.allowOverride===!0&&z!==null&&(Wt=z),mt.layers.test(W.layers)&&Ku(mt,L,W,bt,Wt,Nt)}}function Ku(b,L,W,z,G,pt){k!==null&&G.isNodeMaterial&&k.setObject(b,G),b.onBeforeRender(R,L,W,z,G,pt),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(R,L,W,z,b,pt),G.transparent===!0&&G.side===Je&&G.forceSinglePass===!1?(G.side=en,G.needsUpdate=!0,R.renderBufferDirect(W,L,z,G,b,pt),G.side=$i,G.needsUpdate=!0,R.renderBufferDirect(W,L,z,G,b,pt),G.side=Je):R.renderBufferDirect(W,L,z,G,b,pt),b.onAfterRender(R,L,W,z,G,pt)}function Qu(b){let L=0;for(let W of b)W.texture!==null&&L++;return L}function Ir(b,L,W){L.isScene!==!0&&(L=ee);let z=zt.get(b),G=_.state.lights,pt=_.state.shadowsArray,Rt=G.state.version,mt=K.getParameters(b,G.state,pt,L,W,_.state.lightProbeGridArray),bt=K.getProgramCacheKey(mt),Nt=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Wt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=A.get(b.envMap||z.environment,Wt),z.envMapRotation=z.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Nt===void 0&&(b.addEventListener("dispose",Kt),Nt=new Map,z.programs=Nt,z.programVariants=new Map);let ae=Nt.get(bt);if(ae!==void 0){if(z.currentProgram===ae&&z.lightsStateVersion===Rt)return td(b,mt),ae}else mt.uniforms=K.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,W,mt),b.onBeforeCompile(mt,R),ae=K.acquireProgram(mt,bt),Nt.set(bt,ae),z.uniforms=mt.uniforms;let It=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=J.uniform),td(b,mt),z.needsLights=Mm(b),z.lightsStateVersion=Rt,z.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Qu(_.state.lightProbeGridArray),z.currentProgram=ae,z.uniformsList=null,ae}function _m(b,L,W,z,G){let pt=zt.get(b),Rt=pt.currentProgram.id+","+z+","+G,mt=pt.programVariants.get(Rt);return mt===void 0?(mt=Ir(b,L,W),pt.programVariants.set(Rt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=z,pt.toneMapping=G),mt}function ju(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=ur.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function td(b,L){let W=zt.get(b);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function vm(b,L,W,z,G){L.isScene!==!0&&(L=ee),Xt.resetTextureUnits();let pt=L.fog,Rt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,mt=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:oe.workingColorSpace,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Nt=A.get(z.envMap||Rt,bt),Wt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ae=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),It=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,Ue=!!W.morphAttributes.color,Ee=fi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ee=R.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,rn=be!==void 0?be.length:0,Ct=zt.get(z),gn=_.state.lights;if(ot===!0&&(Et===!0||b!==tt)){let Ae=b===tt&&z.id===q;J.setState(z,b,Ae)}let ge=!1,ns=!1;z.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==gn.state.version||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==Nt||z.fog===!0&&Ct.fog!==pt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==J.numPlanes||Ct.numIntersection!==J.numIntersection)||Ct.vertexAlphas!==Wt||Ct.vertexTangents!==ae||Ct.morphTargets!==It||Ct.morphNormals!==ie||Ct.morphColors!==Ue||Ct.morphTargetsCount!==rn||Ct.numLightProbeGrids!==Qu(_.state.lightProbeGridArray)?ge=!0:(Ct.outputColorSpace!==mt||Ct.toneMapping!==Ee)&&(ns=!0):(ge=!0,Ct.__version=z.version);let an=Ct.currentProgram;(ge===!0||ns===!0)&&(an=ns===!0?_m(z,L,G,mt,Ee):Ir(z,L,G),k&&z.isNodeMaterial&&k.onUpdateProgram(z,an,Ct));let to=!1,Fi=!1,is=!1,de=an.getUniforms(),$e=Ct.uniforms;if(lt.useProgram(an.program)&&(to=!0,Fi=!0,is=!0),z.id!==q&&(q=z.id,Fi=!0),to||tt!==b){lt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),de.setValue(D,"projectionMatrix",b.projectionMatrix),de.setValue(D,"viewMatrix",b.matrixWorldInverse);let We=de.map.cameraPosition;We!==void 0&&We.setValue(D,Zt.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&de.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&de.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,Fi=!0,is=!0)}if(Ct.needsLights&&(gn.state.sunShadowMap.length>0&&de.setValue(D,"sunShadowMap",gn.state.sunShadowMap,Xt),gn.state.directionalShadowMap.length>0&&de.setValue(D,"directionalShadowMap",gn.state.directionalShadowMap,Xt),gn.state.spotShadowMap.length>0&&de.setValue(D,"spotShadowMap",gn.state.spotShadowMap,Xt),gn.state.pointShadowMap.length>0&&de.setValue(D,"pointShadowMap",gn.state.pointShadowMap,Xt)),G.isSkinnedMesh){de.setOptional(D,G,"bindMatrix"),de.setOptional(D,G,"bindMatrixInverse");let Ae=G.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),de.setValue(D,"boneTexture",Ae.boneTexture,Xt))}G.isBatchedMesh&&(de.setOptional(D,G,"batchingTexture"),de.setValue(D,"batchingTexture",G._matricesTexture,Xt),de.setOptional(D,G,"batchingIdTexture"),de.setValue(D,"batchingIdTexture",G._indirectTexture,Xt),de.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&de.setValue(D,"batchingColorTexture",G._colorsTexture,Xt));let Hn=W.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&I.update(G,W,an),(Fi||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,de.setValue(D,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&($e.envMapIntensity.value=L.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Ey()),Fi){if(de.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&ym($e,is),pt&&z.fog===!0&&ct.refreshFogUniforms($e,pt),ct.refreshMaterialUniforms($e,z,vt,Ut,_.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ae=w,We=0;for(let ii of _.state.lightProbeGridArray)ii.texture!==null&&(Ae.textures[We]=ii.texture,Ae.min[We]=ii.boundingBox.min,Ae.max[We]=ii.boundingBox.max,Ae.resolution[We]=ii.resolution,Ae.intensity[We]=ii.intensity,We++);for(let ii in Ae)Ae[ii].length=We;$e.probesSH.value=Ae.textures,$e.probesMin.value=Ae.min,$e.probesMax.value=Ae.max,$e.probesResolution.value=Ae.resolution,$e.probesIntensity.value=Ae.intensity}ur.upload(D,ju(Ct),$e,Xt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ur.upload(D,ju(Ct),$e,Xt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&de.setValue(D,"center",G.center),de.setValue(D,"modelViewMatrix",G.modelViewMatrix),de.setValue(D,"normalMatrix",G.normalMatrix),de.setValue(D,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Ae=z.uniformsGroups;for(let We=0,ii=Ae.length;We<ii;We++){let nd=Ae[We];yt.update(nd,an),yt.bind(nd,an)}}return an}function ym(b,L){b.ambientLightColor.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Mm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,L,W){let z=zt.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),zt.get(b.texture).__webglTexture=L,zt.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let W=zt.get(b);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,W=0){Q=b,X=L,H=W;let z=null,G=!1,pt=!1;if(b){let mt=zt.get(b);if(mt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(D.FRAMEBUFFER,mt.__webglFramebuffer),dt.copy(b.viewport),wt.copy(b.scissor),$t=b.scissorTest,lt.viewport(dt),lt.scissor(wt),lt.setScissorTest($t),q=-1;return}else if(mt.__webglFramebuffer===void 0)Xt.setupRenderTarget(b);else if(mt.__hasExternalTextures)Xt.rebindTextures(b,zt.get(b.texture).__webglTexture,zt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Wt=b.depthTexture;if(mt.__boundDepthTexture!==Wt){if(Wt!==null&&zt.has(Wt)&&(b.width!==Wt.image.width||b.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(b)}}let bt=b.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(pt=!0);let Nt=zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[L])?z=Nt[L][W]:z=Nt[L],G=!0):b.samples>0&&Xt.useMultisampledRTT(b)===!1?z=zt.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[W]:z=Nt,dt.copy(b.viewport),wt.copy(b.scissor),$t=b.scissorTest}else dt.copy(Bt).multiplyScalar(vt).round(),wt.copy(jt).multiplyScalar(vt).round(),$t=he;if(W!==0&&(z=N),lt.bindFramebuffer(D.FRAMEBUFFER,z)&&lt.drawBuffers(b,z),lt.viewport(dt),lt.scissor(wt),lt.setScissorTest($t),G){let mt=zt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,mt.__webglTexture,W)}else if(pt){let mt=L;for(let bt=0;bt<b.textures.length;bt++){let Nt=zt.get(b.textures[bt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+bt,Nt.__webglTexture,W,mt)}}else if(b!==null&&W!==0){let mt=zt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,W)}q=-1};function ed(b){let L=zt.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=Se.textureFormatReadable(b.format),L.__typeReadable=Se.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,W,z,G,pt,Rt,mt=0){if(!(b&&b.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Nt=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,bt);try{let Wt=b.textures[mt],ae=Wt.format,It=Wt.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let ie=ed(Wt);if(ie.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-z&&W>=0&&W<=b.height-G&&D.readPixels(L,W,z,G,at.convert(ae),at.convert(It),pt)}finally{lt.bindFramebuffer(D.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(b,L,W,z,G,pt,Rt,mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(L>=0&&L<=b.width-z&&W>=0&&W<=b.height-G){let Nt=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,bt);let Wt=b.textures[mt],ae=Wt.format,It=Wt.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let ie=ed(Wt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ue),D.bufferData(D.PIXEL_PACK_BUFFER,pt.byteLength,D.STREAM_READ),D.readPixels(L,W,z,G,at.convert(ae),at.convert(It),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(D.READ_FRAMEBUFFER,Nt);let Ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await bf(D,Ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ue),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ue),D.deleteSync(Ee),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,W=0){let z=Math.pow(2,-W),G=Math.floor(b.image.width*z),pt=Math.floor(b.image.height*z),Rt=L!==null?L.x:0,mt=L!==null?L.y:0;Xt.setTexture2D(b,0),lt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,Rt,mt,G,pt),lt.unbindTexture()},this.copyTextureToTexture=function(b,L,W=null,z=null,G=0,pt=0){let Rt,mt,bt,Nt,Wt,ae,It,ie,Ue,Ee=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(W!==null)Rt=W.max.x-W.min.x,mt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Wt=W.min.y,ae=W.isBox3?W.min.z:0;else{let de=Math.pow(2,-G);Rt=Math.floor(b.width*de),mt=Math.floor(b.height*de),b.isDataArrayTexture?bt=Ee.depth:b.isData3DTexture?bt=Math.floor(Ee.depth*de):bt=1,Nt=0,Wt=0,ae=0}z!==null?(It=z.x,ie=z.y,Ue=z.z):(It=0,ie=0,Ue=0);let be=at.convert(L.format),rn=at.convert(L.type),Ct;L.isData3DTexture?(Xt.setTexture3D(L,0),Ct=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xt.setTexture2DArray(L,0),Ct=D.TEXTURE_2D_ARRAY):(Xt.setTexture2D(L,0),Ct=D.TEXTURE_2D),lt.activeTexture(D.TEXTURE0),lt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),lt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),lt.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let gn=lt.getParameter(D.UNPACK_ROW_LENGTH),ge=lt.getParameter(D.UNPACK_IMAGE_HEIGHT),ns=lt.getParameter(D.UNPACK_SKIP_PIXELS),an=lt.getParameter(D.UNPACK_SKIP_ROWS),to=lt.getParameter(D.UNPACK_SKIP_IMAGES);lt.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Nt),lt.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,ae);let Fi=b.isDataArrayTexture||b.isData3DTexture,is=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let de=zt.get(b),$e=zt.get(L),Hn=zt.get(de.__renderTarget),Ae=zt.get($e.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Hn.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let We=0;We<bt;We++)Fi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zt.get(b).__webglTexture,G,ae+We),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zt.get(L).__webglTexture,pt,Ue+We)),D.blitFramebuffer(Nt,Wt,Nt+Rt,Wt+mt,It,ie,It+Rt,ie+mt,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||zt.has(b)){let de=zt.get(b),$e=zt.get(L);lt.bindFramebuffer(D.READ_FRAMEBUFFER,O),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let Hn=0;Hn<bt;Hn++)Fi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,de.__webglTexture,G,ae+Hn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,G),is?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.__webglTexture,pt,Ue+Hn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$e.__webglTexture,pt),G!==0?D.blitFramebuffer(Nt,Wt,Nt+Rt,Wt+mt,It,ie,It+Rt,ie+mt,D.COLOR_BUFFER_BIT,D.NEAREST):is?D.copyTexSubImage3D(Ct,pt,It,ie,Ue+Hn,Nt,Wt,Rt,mt):D.copyTexSubImage2D(Ct,pt,It,ie,Nt,Wt,Rt,mt);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else is?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ct,pt,It,ie,Ue,Rt,mt,bt,be,rn,Ee.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,pt,It,ie,Ue,Ee.width,Ee.height,bt,be,Ee.data):D.texSubImage3D(Ct,pt,It,ie,Ue,Rt,mt,bt,be,rn,Ee):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pt,It,ie,Rt,mt,be,rn,Ee.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pt,It,ie,Ee.width,Ee.height,be,Ee.data):D.texSubImage2D(D.TEXTURE_2D,pt,It,ie,Rt,mt,be,rn,Ee);lt.pixelStorei(D.UNPACK_ROW_LENGTH,gn),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,ns),lt.pixelStorei(D.UNPACK_SKIP_ROWS,an),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,to),pt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&D.generateMipmap(Ct),lt.unbindTexture()},this.initRenderTarget=function(b){zt.get(b).__webglFramebuffer===void 0&&Xt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xt.setTextureCube(b,0):b.isData3DTexture?Xt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xt.setTexture2DArray(b,0):Xt.setTexture2D(b,0),lt.unbindTexture()},this.resetState=function(){X=0,H=0,Q=null,lt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}});function mr(i){return new pa({color:0,emissive:16777215,emissiveIntensity:i})}var cc,pp=on(()=>{Qn();cc=class extends cs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new tn;t.deleteAttribute("uv");let e=new Xe({side:en}),n=new Xe,s=new Ci(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new kt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new hs(t,n,6),o=new je;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new kt(t,mr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new kt(t,mr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new kt(t,mr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new kt(t,mr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new kt(t,mr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new kt(t,mr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Dn(i,t,e,n=28){let s=[];for(let r=0;r<n;r++){let a=r/n*ys;s.push([i+Math.cos(a)*e,t+Math.sin(a)*e])}return s}function Ms(i,t,e=5){let n=[],s=i.length;for(let r=0;r<s;r++){let a=i[r],o=i[(r+s-1)%s],l=i[(r+1)%s],c=a[2]??t,h=Math.hypot(o[0]-a[0],o[1]-a[1]),d=Math.hypot(l[0]-a[0],l[1]-a[1]),u=Math.min(c,h*.48,d*.48);if(u<1e-4){n.push([a[0],a[1]]);continue}let p=[a[0]+(o[0]-a[0])/h*u,a[1]+(o[1]-a[1])/h*u],g=[a[0]+(l[0]-a[0])/d*u,a[1]+(l[1]-a[1])/d*u];for(let S=0;S<=e;S++){let m=S/e,x=1-m;n.push([x*x*p[0]+2*x*m*a[0]+m*m*g[0],x*x*p[1]+2*x*m*a[1]+m*m*g[1]])}}return n}function dc(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[r,a]of i)t=Math.min(t,r),e=Math.min(e,a),n=Math.max(n,r),s=Math.max(s,a);return{x0:t,y0:e,x1:n,y1:s,w:n-t,h:s-e}}function Ty(i){let t=0,e=0;for(let n of i)t+=n[0],e+=n[1];return[t/i.length,e/i.length]}function Ay(){let n=[];for(let r=0;r<14;r++){let a=r/14*ys,o=ys/14;for(let[l,c]of[[0,.165],[.22,.165],[.34,.205],[.66,.205],[.78,.165]])n.push([Math.cos(a+l*o)*c,Math.sin(a+l*o)*c])}let s=[Dn(0,0,.04,24)];for(let r=0;r<5;r++){let a=r/5*ys+.3;s.push(Dn(Math.cos(a)*.1,Math.sin(a)*.1,.028,18))}return{outline:n,holes:s}}function Ry(){let i=[[.045,.012],[.078,.012],[.114,.054],[.131,.042],[.104,.012],[.146,.012],[.172,.042],[.188,.031],[.17,.012],[.21,.012]],t=[];for(let e=0;e<6;e++){let n=e/6*ys+Math.PI/6,s=Math.cos(n),r=Math.sin(n),a=(o,l)=>t.push([o*s-l*r,o*r+l*s]);for(let[o,l]of i)a(o,-l);a(.226,0);for(let o=i.length-1;o>=0;o--)a(i[o][0],i[o][1])}return{outline:t,holes:[Dn(0,0,.022,6)]}}function Cy(){return{outline:Ms([[-.2,-.2],[.2,-.2],[.2,-.1],[-.1,.2],[-.2,.2]],.028),holes:[Dn(-.155,.145,.02,18),Dn(-.155,-.155,.02,18),Dn(.145,-.155,.02,18),Dn(-.005,-.155,.02,18),Dn(-.155,-.005,.02,18),Ms([[-.105,-.105],[.055,-.105],[-.105,.055]],.02)]}}function Iy(){let i=[],n=a=>[Math.cos(a*Math.PI/180)*.2,Math.sin(a*Math.PI/180)*.165-.025];for(let a=-90;a<=28;a+=8)i.push(n(a));i.push([.182,.2],[.168,.208]);for(let a=68;a<=112;a+=8)i.push(n(a));i.push([-.168,.208],[-.182,.2]);for(let a=152;a<270;a+=8)i.push(n(a));let s=a=>{let o=[];for(let l=0;l<16;l++){let c=l/16*ys;o.push([a+Math.cos(c)*.034,.01+Math.sin(c)*.022+Math.cos(c)*.008*Math.sign(a)])}return o},r=(a,o,l,c)=>{let h=Math.cos(c),d=Math.sin(c);return[[-l,-.004],[l,-.004],[l,.004],[-l,.004]].map(([u,p])=>[a+u*h-p*d,o+u*d+p*h])};return{outline:i,holes:[s(-.082),s(.082),Ms([[-.022,-.045],[.022,-.045],[0,-.072]],.006,3),r(-.115,-.07,.036,-.08),r(-.108,-.096,.034,.16),r(.115,-.07,.036,.08),r(.108,-.096,.034,-.16)]}}function Py(){let i=[Dn(0,0,.085,36)];for(let t=0;t<8;t++){let e=(t+.5)/8*ys;i.push(Dn(Math.cos(e)*.145,Math.sin(e)*.145,.018,16))}return{outline:Dn(0,0,.195,56),holes:i}}function Ly(){let i=[];for(let e=0;e<=8;e++){let n=e/8;i.push([.078*Math.sin(n*Math.PI/2),.25-.2*(1-Math.cos(n*Math.PI/2))])}i.push([.078,-.06],[.145,-.14],[.15,-.24],[.07,-.185],[.045,-.225]);let t=i.slice(1).reverse().map(([e,n])=>[-e,n]);return{outline:[...i,...t],holes:[Dn(0,.09,.034,22),Ms([[-.03,-.02],[.03,-.02],[.03,-.12],[-.03,-.12]],.012,3)]}}function hc(i,t){if(i.length<3)return i;let[e,n]=i[0],[s,r]=i[i.length-1],a=Math.hypot(s-e,r-n)||1e-9,o=0,l=0;for(let c=1;c<i.length-1;c++){let h=Math.abs((r-n)*i[c][0]-(s-e)*i[c][1]+s*n-r*e)/a;h>o&&(o=h,l=c)}return o>t?[...hc(i.slice(0,l+1),t).slice(0,-1),...hc(i.slice(l),t)]:[i[0],i[i.length-1]]}function Dy(i){let t=i.length,e=(n,s,r)=>(s[0]-n[0])*(r[1]-n[1])-(s[1]-n[1])*(r[0]-n[0]);for(let n=0;n<t;n++)for(let s=n+2;s<t;s++){if(n===0&&s===t-1)continue;let r=i[n],a=i[(n+1)%t],o=i[s],l=i[(s+1)%t];if(e(r,a,o)*e(r,a,l)<0&&e(o,l,r)*e(o,l,a)<0)return!0}return!1}function yp(i){if(i.length<8)return{error:"\u041A\u043E\u043D\u0442\u0443\u0440 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439. \u041E\u0431\u0432\u0435\u0434\u0438\u0442\u0435 \u0444\u0438\u0433\u0443\u0440\u0443 \u043E\u0434\u043D\u043E\u0439 \u043B\u0438\u043D\u0438\u0435\u0439."};let t=dc(i),e=Math.max(t.w,t.h);if(e<1e-6||Math.min(t.w,t.h)/e<.12)return{error:"\u0424\u0438\u0433\u0443\u0440\u0430 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0443\u0437\u043A\u0430\u044F. \u041D\u0430\u0440\u0438\u0441\u0443\u0439\u0442\u0435 \u0435\u0451 \u0448\u0438\u0440\u0435."};let n=.42/e,s=(t.x0+t.x1)/2,r=(t.y0+t.y1)/2,a=i.map(([c,h])=>[(c-s)*n,(h-r)*n]),o=0,l=0;return a.forEach((c,h)=>{let d=Math.hypot(c[0]-a[0][0],c[1]-a[0][1]);d>l&&(l=d,o=h)}),a=[...hc(a.slice(0,o+1),.004).slice(0,-1),...hc([...a.slice(o),a[0]],.004).slice(0,-1)],a=a.filter((c,h)=>{let d=a[(h+1)%a.length];return Math.hypot(c[0]-d[0],c[1]-d[1])>.004}),a.length<3?{error:"\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0442\u044C \u0444\u0438\u0433\u0443\u0440\u0443. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437."}:Dy(a)?{error:"\u041B\u0438\u043D\u0438\u044F \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u0441\u0430\u043C\u0430 \u0441\u0435\u0431\u044F. \u0421\u0442\u0430\u043D\u043A\u0443 \u043D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u0441\u0442\u043E\u0439 \u043A\u043E\u043D\u0442\u0443\u0440."}:(a=Ms(a,.012,3),{shape:{outline:a,holes:[]}})}function Mp(i,t,e=uc,n=.045,s=.035){let r=dc(i.outline),a=e.w-s*2,o=e.h-s*2,l=Math.max(1,Math.floor((a+n)/(r.w+n))),c=Math.max(1,Math.floor((o+n)/(r.h+n))),h=Math.min(t,l*c),d=[];for(let u=0;u<l&&d.length<h;u++)for(let p=0;p<c&&d.length<h;p++){let g=u%2?c-1-p:p;d.push({x:-e.w/2+s+u*(r.w+n)-r.x0,y:-e.h/2+s+g*(r.h+n)-r.y0})}return{items:d,cols:l,rows:c,capacity:l*c}}function _u(i,t,{v:e=.5,rapid:n=2.2,pierce:s=.2,from:r=[1.5,0]}={}){let a=[],o=0,l=r,c=0,h=(d,u,p,g)=>{a.push({k:d,pts:u,cum:Ny(u),t0:o,t1:o+p,...g}),o+=p};return t.forEach((d,u)=>{let p=[...i.holes.map((g,S)=>[g,S]),[i.outline,-1]];for(let[g,S]of p){let m=g.map(([C,R])=>[C+d.x,R+d.y]),x=Ty(m),E=m[0],T=Math.hypot(E[0]-x[0],E[1]-x[1])||1,w=S<0?.02/T:-Math.min(.02,T*.5)/T,v=[E[0]+(E[0]-x[0])*w,E[1]+(E[1]-x[1])*w],_=[l,v];h("rapid",_,Math.max(.06,mp(_)/n),{part:u,hole:S}),h("pierce",[v,v],s,{part:u,hole:S});let f=[v,...m,E],y=mp(f);h("cut",f,y/e,{part:u,hole:S}),c+=y,l=E}}),{segs:a,total:o,cutLen:c}}function Ny(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t}function Sp(i,t,e=0){let n=i.segs,s=Math.min(e,n.length-1);for(;s>0&&t<n[s].t0;)s--;for(;s<n.length-1&&t>=n[s].t1;)s++;let r=n[s],a=Math.min(1,Math.max(0,(t-r.t0)/(r.t1-r.t0||1))),o=a*r.cum[r.cum.length-1],l=0,c=r.cum.length-1;for(;c-l>1;){let u=l+c>>1;r.cum[u]<=o?l=u:c=u}let h=r.cum[c]-r.cum[l]||1,d=Math.min(1,(o-r.cum[l])/h);return{i:s,k:r.k,part:r.part,hole:r.hole,x:r.pts[l][0]+(r.pts[c][0]-r.pts[l][0])*d,y:r.pts[l][1]+(r.pts[c][1]-r.pts[l][1])*d}}function vu(i,t,e=3){let n=nn[i].best(t),s=Math.min(30,Math.max(1,9*e/(nn[i].k*Math.pow(t,1.1)))),r=n==="o2"?Math.min(3,Math.round(t*.4)/2+.5):-Math.round(t*1.1)/2;return{p:e,v:Math.round(s*10)/10,f:r,g:n}}function bp(i,t,e){let n=nn[i],s=vu(i,t,e.p),r=9*e.p/(n.k*Math.pow(t,1.1)),a=e.v/r,o=(e.f-s.f)/(1+t*.12),l=[],c=100,h=Math.max(0,a-.8),d=Math.max(0,.8-a),p=a*(1+.05*o*o)<=1.4;p?a>1.1&&(c-=(a-1.1)*130,l.push({bad:1,text:"\u0428\u0442\u0440\u0438\u0445\u0438 \u043D\u0430 \u043A\u0440\u043E\u043C\u043A\u0435 \u0437\u0430\u0433\u043D\u0443\u0442\u044B \u043D\u0430\u0437\u0430\u0434.",fix:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0447\u0443\u0442\u044C \u0432\u044B\u0448\u0435 \u043D\u043E\u0440\u043C\u044B."})):l.push({bad:2,text:"\u041B\u0443\u0447 \u043D\u0435 \u043F\u0440\u043E\u0448\u0451\u043B \u043D\u0430\u0441\u043A\u0432\u043E\u0437\u044C.",fix:"\u0421\u043D\u0438\u0437\u044C\u0442\u0435 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C."}),a<.8&&(c-=Math.min(60,d*95),l.push({bad:a<.5?2:1,text:a<.5?"\u041A\u0440\u043E\u043C\u043A\u0430 \u043F\u0435\u0440\u0435\u0436\u0436\u0435\u043D\u0430, \u0443\u0433\u043B\u044B \u043E\u043F\u043B\u044B\u043B\u0438.":"\u041A\u0440\u043E\u043C\u043A\u0430 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0442\u0430.",fix:"\u041F\u043E\u0434\u043D\u0438\u043C\u0438\u0442\u0435 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u0443\u0431\u0430\u0432\u044C\u0442\u0435 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C."})),Math.abs(o)>.45&&(c-=Math.min(45,Math.abs(o)*13),l.push({bad:Math.abs(o)>1.6?2:1,text:"\u0421\u043D\u0438\u0437\u0443 \u0432\u0438\u0441\u044F\u0442 \u043A\u0430\u043F\u043B\u0438 \u0433\u0440\u0430\u0442\u0430.",fix:o>0?"\u041E\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0444\u043E\u043A\u0443\u0441.":"\u041F\u043E\u0434\u043D\u0438\u043C\u0438\u0442\u0435 \u0444\u043E\u043A\u0443\u0441."}));let g=0;return e.g!==s.g&&(g=e.g==="air"?.45:1,c-=e.g==="air"?10:26,l.push({bad:e.g==="air"?1:2,text:e.g==="n2"?"\u0410\u0437\u043E\u0442 \u0440\u0435\u0436\u0435\u0442 \u0442\u043E\u043B\u0441\u0442\u0443\u044E \u0441\u0442\u0430\u043B\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E, \u043A\u0440\u043E\u043C\u043A\u0430 \u0440\u0432\u0430\u043D\u0430\u044F.":"\u041A\u0440\u043E\u043C\u043A\u0430 \u043E\u043A\u0438\u0441\u043B\u0438\u043B\u0430\u0441\u044C \u0438 \u043F\u043E\u0442\u0435\u043C\u043D\u0435\u043B\u0430.",fix:`\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 ${xr[s.g].toLowerCase()}.`})),c=p?Math.round(Math.max(12,Math.min(100,c))):0,l.length||l.push({bad:0,text:"\u041A\u0440\u043E\u043C\u043A\u0430 \u0440\u043E\u0432\u043D\u0430\u044F, \u0433\u0440\u0430\u0442\u0430 \u043D\u0435\u0442.",fix:"\u041C\u043E\u0436\u043D\u043E \u0440\u0435\u0437\u0430\u0442\u044C \u043B\u0438\u0441\u0442."}),{score:c,through:p,notes:l,r:a,lag:h,heat:d,focus:o,ox:g,stars:Uy(c)}}var uc,gp,ys,mp,Fa,xp,gr,_p,vp,nn,xr,Li,Uy,wp,fc,Ss=on(()=>{uc={w:2.6,h:1.4},gp={w:.56,h:.4},ys=Math.PI*2;mp=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);return t};Fa={gear:{name:"\u0428\u0435\u0441\u0442\u0435\u0440\u043D\u044F",make:Ay},snowflake:{name:"\u0421\u043D\u0435\u0436\u0438\u043D\u043A\u0430",make:Ry},bracket:{name:"\u041A\u043E\u0441\u044B\u043D\u043A\u0430",make:Cy},cat:{name:"\u041A\u043E\u0442-\u0432\u044B\u0432\u0435\u0441\u043A\u0430",make:Iy},flange:{name:"\u0424\u043B\u0430\u043D\u0435\u0446",make:Py},rocket:{name:"\u0420\u0430\u043A\u0435\u0442\u0430",make:Ly}},xp={},gr=i=>xp[i]??=Fa[i].make(),_p=i=>{xp.sketch=i},vp=()=>({outline:Ms([[-.13,-.1],[.13,-.1],[.13,.1],[-.13,.1]],.03),holes:[Dn(.05,0,.045,22),Ms([[-.09,-.045],[-.03,-.045],[-.06,.05]],.004,2)]});nn={steel:{name:"\u0421\u0442\u0430\u043B\u044C",full:"\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u043E\u043D\u043D\u0430\u044F \u0441\u0442\u0430\u043B\u044C",k:1,color:9279132,rough:.42,best:i=>i>=3?"o2":"n2"},inox:{name:"\u041D\u0435\u0440\u0436\u0430\u0432\u0435\u0439\u043A\u0430",full:"\u041D\u0435\u0440\u0436\u0430\u0432\u0435\u044E\u0449\u0430\u044F \u0441\u0442\u0430\u043B\u044C",k:1.15,color:13226196,rough:.24,best:()=>"n2"},alu:{name:"\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439",full:"\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439",k:1.45,color:14672870,rough:.36,best:()=>"n2"},brass:{name:"\u041B\u0430\u0442\u0443\u043D\u044C",full:"\u041B\u0430\u0442\u0443\u043D\u044C",k:1.6,color:15777109,rough:.28,best:()=>"n2"}},xr={o2:"\u041A\u0438\u0441\u043B\u043E\u0440\u043E\u0434",n2:"\u0410\u0437\u043E\u0442",air:"\u0412\u043E\u0437\u0434\u0443\u0445"},Li={p:[.5,6,.1],v:[1,30,.1],f:[-6,4,.5]};Uy=i=>i>=90?3:i>=70?2:i>=40?1:0,wp=i=>.34+.42*Math.log(i)/Math.log(30),fc=[{id:"snow",who:"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u0430\u044F \u0451\u043B\u043A\u0430",what:"\u0421\u043D\u0435\u0436\u0438\u043D\u043A\u0438 \u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E \u043F\u043B\u043E\u0449\u0430\u0434\u044C",part:"snowflake",mat:"inox",t:1,n:10,pay:1800},{id:"clock",who:"\u0427\u0430\u0441\u043E\u0432\u0430\u044F \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F",what:"\u0428\u0435\u0441\u0442\u0435\u0440\u043D\u0438 \u0434\u043B\u044F \u0431\u0430\u0448\u0435\u043D\u043D\u044B\u0445 \u0447\u0430\u0441\u043E\u0432",part:"gear",mat:"brass",t:2,n:12,pay:2600},{id:"cat",who:"\u041A\u043E\u0444\u0435\u0439\u043D\u044F \xAB\u0423\u0441\u044B\xBB",what:"\u0412\u044B\u0432\u0435\u0441\u043A\u0438 \u0441 \u043A\u043E\u0442\u043E\u043C",part:"cat",mat:"alu",t:3,n:8,pay:2400},{id:"shelf",who:"\u0421\u0442\u043E\u043B\u044F\u0440\u043D\u044B\u0439 \u0446\u0435\u0445",what:"\u041A\u043E\u0441\u044B\u043D\u043A\u0438 \u0434\u043B\u044F \u0441\u0442\u0435\u043B\u043B\u0430\u0436\u0435\u0439",part:"bracket",mat:"steel",t:6,n:12,pay:2900},{id:"toy",who:"\u041A\u0440\u0443\u0436\u043E\u043A \u043A\u043E\u0441\u043C\u043E\u043D\u0430\u0432\u0442\u0438\u043A\u0438",what:"\u0420\u0430\u043A\u0435\u0442\u044B-\u043F\u0440\u0438\u0437\u044B",part:"rocket",mat:"inox",t:2,n:10,pay:2200},{id:"pipe",who:"\u041A\u043E\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u21163",what:"\u0424\u043B\u0430\u043D\u0446\u044B \u043F\u043E\u0434 \u0442\u0440\u0443\u0431\u0443",part:"flange",mat:"steel",t:10,n:8,pay:3600}]});function Ep(i){for(let t of[...pc]){t.t+=i;let e=Math.min(1,t.t/t.d);t.fn(t.e(e)),e>=1&&(pc.delete(t),t.r())}}var pc,xi,Sn,_r,yu,ve,Mu=on(()=>{pc=new Set,xi={io:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,out:i=>1-Math.pow(1-i,3),in:i=>i*i,lin:i=>i,back:i=>1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),bounce:i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375},Sn=(i,t,e=xi.io)=>new Promise(n=>pc.add({t:0,d:i,fn:t,e,r:n})),_r=i=>Sn(i,()=>{},xi.lin);yu=()=>pc.size>0,ve=(i,t,e)=>i+(t-i)*e});function Ap(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Tp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let S=0;S<a[h].length;++S)p.push(a[h][S][u]);let g=Tp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Tp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Mn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ze(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let S=h.getComponent(u,g);o.setComponent(u+d,g,S)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Oy,Sb,Rp=on(()=>{Qn();Oy=new Float64Array(1),Sb=new Int32Array(Oy.buffer)});function Bn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(t),Oa[n]=0,Oa.normalize();let c=.5*a/(a+o),h=1-Oa.angleTo(i)/l;return Math.sign(Oa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Oa,mc,Cp=on(()=>{Qn();Oa=new P;mc=class i extends tn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,S=new P,m=.5/a;for(let x=0,E=0;x<d.length;x+=3,E+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/g)){case 0:S.set(1,0,0),p[E+0]=Bn(S,c,"z","y",r,n),p[E+1]=1-Bn(S,c,"y","z",r,e);break;case 1:S.set(-1,0,0),p[E+0]=1-Bn(S,c,"z","y",r,n),p[E+1]=1-Bn(S,c,"y","z",r,e);break;case 2:S.set(0,1,0),p[E+0]=1-Bn(S,c,"x","z",r,t),p[E+1]=Bn(S,c,"z","x",r,n);break;case 3:S.set(0,-1,0),p[E+0]=1-Bn(S,c,"x","z",r,t),p[E+1]=1-Bn(S,c,"z","x",r,n);break;case 4:S.set(0,0,1),p[E+0]=1-Bn(S,c,"x","y",r,t),p[E+1]=1-Bn(S,c,"y","x",r,e);break;case 5:S.set(0,0,-1),p[E+0]=Bn(S,c,"x","y",r,t),p[E+1]=1-Bn(S,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function jn(i,t,e,{srgb:n=!0,repeat:s}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let a=r.getContext("2d");e(a,i,t);let o=new Ei(r);return o.anisotropy=4,n&&(o.colorSpace=Qe),s&&(o.wrapS=o.wrapT=qs,o.repeat.set(...s)),o}function Di(i,t,e,[n,s,r],[a,o,l]=[0,0,0],c={}){let h=c.basic?He:Xe,d=new kt(new dn(i,t),new h({map:e,transparent:!!c.alpha,polygonOffset:!0,polygonOffsetFactor:-2,...c.basic?{}:{roughness:.7}}));return d.position.set(n,s,r),d.rotation.set(a,o,l),d.receiveShadow=!c.basic,d}function Ce(i,[t,e,n],[s,r,a],o){let l=new kt(new tn(t,e,n),Gy);return l.position.set(s,r,a),l.userData.hit=i,l.visible=!1,o.add(l),l}var F,By,gc,zy,Ip,ky,Me,Gy,bn,vr=on(()=>{Qn();Rp();Cp();F={ivory:15525331,vermil:13780268,green:6259312,deep:2902592,dark:2830128,steel:11120819,zinc:8358027,yellow:15317295,blue:4024975,wood:12158290,woodD:9067832,white:16118246,wall:15262416,rubber:1908769,copper:12745290},By={paint:new Xe({vertexColors:!0,roughness:.58,metalness:.02}),metal:new Xe({vertexColors:!0,roughness:.34,metalness:.85}),matte:new Xe({vertexColors:!0,roughness:.92,metalness:0}),glow:new He({vertexColors:!0})},gc=new Gt,zy=new ce,Ip=new En,ky=new un,Me=class{constructor(){this.b={}}geo(t,e,n,[s,r,a]=[0,0,0],[o,l,c]=[0,0,0]){let h=n.index?n.toNonIndexed():n;for(let p of Object.keys(h.attributes))p!=="position"&&p!=="normal"&&h.deleteAttribute(p);Ip.setFromEuler(ky.set(o,l,c)),h.applyMatrix4(zy.makeRotationFromQuaternion(Ip).setPosition(s,r,a));let d=h.attributes.position.count,u=new Float32Array(d*3);gc.set(e);for(let p=0;p<d;p++)u[p*3]=gc.r,u[p*3+1]=gc.g,u[p*3+2]=gc.b;return h.setAttribute("color",new Ze(u,3)),(this.b[t]??=[]).push(h),this}box(t,e,[n,s,r],[a,o,l],c=0,h){let d=c>0?new mc(n,s,r,2,Math.min(c,n/2.01,s/2.01,r/2.01)):new tn(n,s,r);return this.geo(t,e,d,[a,o+s/2,l],h)}cyl(t,e,[n,s,r,a=20],[o,l,c],h){return this.geo(t,e,new Ai(n,s,r,a),[o,l+r/2,c],h)}ball(t,e,n,s,r=18){return this.geo(t,e,new $n(n,r,r*.6|0),s)}ring(t,e,[n,s,r=Math.PI*2,a=24],o,l){return this.geo(t,e,new da(n,s,8,a,r),o,l)}tube(t,e,n,s,r=24){return this.geo(t,e,new fa(new sr(n.map(a=>new P(...a)),!1,"catmullrom",.2),r,s,8))}build({cast:t=!0,receive:e=!0}={}){let n=new me;for(let s in this.b){let r=new kt(Ap(this.b[s]),By[s]);r.castShadow=t&&s!=="glow",r.receiveShadow=e&&s!=="glow",n.add(r)}return this.b={},n}};Gy=new He,bn='"Sofia Sans Condensed", "Arial Narrow", sans-serif'});function _c(i){Su??=jn(256,256,(e,n,s)=>{e.fillStyle="#d8d8d8",e.fillRect(0,0,n,s);for(let r=0;r<900;r++){let a=170+Math.random()*85|0;e.fillStyle=`rgba(${a},${a},${a},.35)`,e.fillRect(Math.random()*n-60,Math.random()*s,40+Math.random()*180,1)}},{repeat:[1.4,1.4]});let t=nn[i];return new Xe({color:t.color,roughness:t.rough+.12,metalness:.5,map:Su,roughnessMap:Su})}function wu(i,t){let e=yr(i.outline);return e.holes=i.holes.map(n=>yr(n,Wi)),xc(e,t)}var Su,za,yr,xc,bu,Ba,Eu=on(()=>{Qn();Ss();vr();za=i=>.01+i*.0042,yr=(i,t=Ri)=>{let e=new t;return i.forEach(([n,s],r)=>r?e.lineTo(n,s):e.moveTo(n,s)),e.closePath(),e},xc=(i,t)=>new ha(i,{depth:t,bevelEnabled:!1});bu=i=>(i.castShadow=i.receiveShadow=!0,i),Ba=class i{constructor({w:t,h:e,t:n,mat:s}){this.w=t,this.h=e,this.d=za(n),this.mat=_c(s),this.group=new me,this.group.rotation.x=-Math.PI/2,this.blank=bu(new kt(xc(yr([[-t/2,-e/2],[t/2,-e/2],[t/2,e/2],[-t/2,e/2]]),this.d),this.mat)),this.group.add(this.blank),this.parts=[]}prepare(t,e,n,s){let{w:r,h:a,d:o}=this,l=(d,u)=>d.map(([p,g])=>[p+u.x,g+u.y]),c=yr([[-r/2,-a/2],[r/2,-a/2],[r/2,a/2],[-r/2,a/2]]);c.holes=e.map(d=>yr(l(t.outline,d),Wi)),this.skeleton=bu(new kt(xc(c,o),this.mat));let h=this.partGeo=wu(t,o);this.parts=e.map((d,u)=>{let p=bu(new kt(h,this.mat));return p.position.set(d.x,d.y,0),p.userData.part=u,p}),this.slugs=t.holes.map(d=>{let u=new hs(xc(yr(d),o),this.mat,e.length);return u.receiveShadow=!0,u.frustumCulled=!1,e.forEach((p,g)=>u.setMatrixAt(g,new ce().makeTranslation(p.x,p.y,0))),u}),this.group.remove(this.blank),this.blank.geometry.dispose(),this.kerf=this.#t(n,s),this.group.add(this.skeleton,...this.parts,...this.slugs,this.kerf),this.items=e,this.plan=n,this.done=0,this.falling=[]}#t(t,e){let s=[],r=[],a=[],o=[],l=this.d+.0015;this.ranges=this.parts.map(()=>[]);for(let d of t.segs){if(d.k!=="cut")continue;let u=d.pts,p=u.length,g=s.length/3,S=d.cum[p-1];for(let m=0;m<p;m++){let x=u[Math.max(0,m-1)],E=u[Math.min(p-1,m+1)],T=E[0]-x[0],w=E[1]-x[1],v=Math.hypot(T,w)||1;T/=v,w/=v;let _=d.t0+(d.t1-d.t0)*(d.cum[m]/S);for(let f of[-1,1])s.push(u[m][0]-w*.034*f,u[m][1]+T*.034*f,l),r.push(f),a.push(_);if(m){let f=g+m*2;o.push(f-2,f-1,f,f,f-1,f+1)}}this.ranges[d.part].push([g*3,s.length])}let c=new Ge;c.setAttribute("position",new ue(s,3)),c.setAttribute("aS",new ue(r,1)),c.setAttribute("aT",new ue(a,1)),c.setIndex(o),this.u={uT:{value:-1},uBurn:{value:e},uCool:{value:1.6}};let h=new kt(c,new yn({uniforms:this.u,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:Je,vertexShader:"attribute float aS,aT; varying float vS,vT; void main(){ vS=aS; vT=aT; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT,uBurn,uCool; varying float vS,vT; void main(){ float age=uT-vT; if(age<0.) discard; float s=abs(vS);
        float hot=exp(-age*uCool), core=1.-smoothstep(.1,.2,s), halo=pow(1.-s,2.);
        vec3 h=mix(vec3(1.,.22,.03),vec3(1.,.85,.55),hot)*hot; float a=clamp(core*.88+halo*uBurn*.75,0.,1.);
        vec3 burn=mix(vec3(.03,.028,.03),vec3(.12,.07,.09),halo*uBurn); gl_FragColor=vec4(burn*a+h*(core*1.8+halo*.8),a); }`}));return h.frustumCulled=!1,h.renderOrder=2,h}advance(t,e,n){this.u.uT.value=t;let s=[];for(;this.done<this.plan.segs.length&&this.plan.segs[this.done].t1<=t;){let a=this.plan.segs[this.done++];if(!(a.k!=="cut"||this.stuck)){if(a.hole>=0)this.falling.push({s:a,v:0,z:0});else{let o=this.parts[a.part];o.position.z=-.006,o.rotation.x=(Math.random()-.5)*.02,o.rotation.y=(Math.random()-.5)*.02}s.push(a.hole>=0?"slug":"part")}}let r=i.m;return this.falling=this.falling.filter(a=>{a.v+=6*n,a.z-=a.v*n;let o=this.items[a.s.part],l=this.slugs[a.s.hole],c=a.z<-.5;return r.makeTranslation(o.x,o.y,c?-50:a.z),l.setMatrixAt(a.s.part,r),l.instanceMatrix.needsUpdate=!0,!c}),s}static m=new ce;release(t){let e=this.kerf.geometry.attributes.position;for(let[n,s]of this.ranges[t])e.array.fill(0,n,s);e.needsUpdate=!0}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{t.geometry&&t.geometry!==this.partGeo&&t.geometry.dispose()})}}});function Hy(){let t=Ie*2*150,e=Dt*2*150;return jn(t,e,n=>{let s=c=>(c+Ie)*150,r=c=>(c+Dt)*150;n.fillStyle="#a9b3a6",n.fillRect(0,0,t,e);for(let c=0;c<2600;c++){let h=Math.random();n.fillStyle=h>.5?"rgba(255,255,255,.05)":"rgba(20,40,30,.05)";let d=1+Math.random()*3;n.fillRect(Math.random()*t,Math.random()*e,d,d)}n.strokeStyle="rgba(40,60,50,.22)",n.lineWidth=2;for(let c=-4.4;c<Ie;c+=2.2)n.beginPath(),n.moveTo(s(c),0),n.lineTo(s(c),e),n.stroke();for(let c=-2.1;c<Dt;c+=2.1)n.beginPath(),n.moveTo(0,r(c)),n.lineTo(t,r(c)),n.stroke();for(let c=0;c<26;c++)n.save(),n.translate(Math.random()*t,r(2+Math.random()*2)),n.rotate((Math.random()-.5)*.5),n.strokeStyle="rgba(50,55,50,.10)",n.lineWidth=2+Math.random()*4,n.beginPath(),n.arc(0,0,60+Math.random()*160,0,.9),n.stroke(),n.restore();n.fillStyle="rgba(95,130,112,.55)",n.fillRect(s(-2.75),r(2.25),150*9.35,150*1.05),n.fillStyle="#e9b92f",n.fillRect(s(-2.75),r(2.2),150*9.35,9),n.fillRect(s(-2.75),r(3.3),150*9.35,9);let a=(c,h,d,u)=>{n.save(),n.beginPath(),n.rect(s(c),r(h),d*150,u*150),n.clip(),n.fillStyle="#e9b92f",n.fillRect(s(c),r(h),d*150,u*150),n.fillStyle="#2b2f30";for(let p=-u*150;p<d*150+u*150;p+=34)n.beginPath(),n.moveTo(s(c)+p,r(h)),n.lineTo(s(c)+p+17,r(h)),n.lineTo(s(c)+p+17-u*150,r(h+u)),n.lineTo(s(c)+p-u*150,r(h+u)),n.fill();n.restore()};a(-2.25,1.28,4,.1),a(-2.25,-1.62,.1,2.9),a(2.76,-3.9,.08,5.9),a(4.36,-3.9,.08,5.9);let o=(c,h,d,u,p)=>{n.strokeStyle="#f5f1e6",n.lineWidth=7,n.strokeRect(s(c),r(h),d*150,u*150),n.fillStyle="#f5f1e6",n.font=`700 34px ${bn}`,n.fillText(p,s(c)+14,r(h+u)-14)};o(-6.1,-1.25,3.2,2.3,"\u041C\u0415\u0422\u0410\u041B\u041B"),o(-6.1,1.85,3.2,1.85,"\u041B\u041E\u041C");let l=(c,h,d,u,p=34,g=.55)=>{n.save(),n.shadowColor=`rgba(18,30,26,${g})`,n.shadowBlur=p,n.shadowOffsetX=9e3,n.fillStyle="#000",n.fillRect(s(c)-9e3,r(h),d*150,u*150),n.restore()};l(-1.9,-1.25,3.8,2.1),l(-6,-.95,3,1.5),l(-6,2.1,3,1.3),l(3.05,-4.2,1.1,6.3,30,.4),l(2.05,1.2,.6,.5,22),l(4.6,-4.2,1.8,.95),l(-6.4,-4.1,1.5,1.4),l(-3.7,-4.1,1.5,.6),l(-2,-4.1,1.3,.7),l(-.4,-4.1,2.9,.9),l(-Ie-.1,-Dt-.3,13.4,.35,60),l(-Ie-.4,-Dt,.42,8.4,60),l(5,.7,1.3,1.1,26)})}function Pp(i){let t={root:new me,hits:new me,anim:[]};i.add(t.root,t.hits);let e=new Me,n=v=>(t.root.add(v),v);e.box("paint",F.woodD,[Ie*2+1.1,.42,Dt*2+1.1],[0,-.62,0],.1),e.box("paint",F.wood,[Ie*2+.9,.08,Dt*2+.9],[0,-.2,0],.03),e.box("matte",9147528,[Ie*2+.3,.119,Dt*2+.3],[0,-.12,0]);let s=(v,_,f)=>e.box("matte",f,[.22,_,Dt*2+.22],[-Ie-.11,v,-.11]),r=3.6,a=.72,o=1.75,l=(v,_,f,y)=>{if(!y)return e.box("matte",f,[Ie*2,_,.22],[0,v,-Dt-.11]);let C=r-a+Ie,R=Ie-r-a;e.box("matte",f,[C,_,.22],[-Ie+C/2,v,-Dt-.11]),e.box("matte",f,[R,_,.22],[Ie-R/2,v,-Dt-.11])};s(0,1.35,F.green),s(1.35,vc-1.35,F.wall),l(0,1.35,F.green,1),l(1.35,o-1.35,F.wall,1),l(o,vc-o,F.wall),e.box("paint",F.vermil,[.03,.06,Dt*2],[-Ie+.012,1.33,0]);{let v=r-a+Ie,_=Ie-r-a;e.box("paint",F.vermil,[v,.06,.03],[-Ie+v/2,1.33,-Dt+.012]),e.box("paint",F.vermil,[_,.06,.03],[Ie-_/2,1.33,-Dt+.012])}e.box("paint",F.deep,[.34,.12,Dt*2+.34],[-Ie-.11,vc,-.11],.02),e.box("paint",F.deep,[Ie*2+.1,.12,.34],[.05,vc,-Dt-.11],.02),e.box("paint",F.deep,[.1,.14,Dt*2],[-Ie+.05,0,0]),e.box("paint",F.dark,[.12,o,.3],[r-a-.02,0,-Dt-.08],.02),e.box("paint",F.dark,[.12,o,.3],[r+a+.02,0,-Dt-.08],.02),e.box("paint",F.yellow,[a*2+.3,.16,.32],[r,o-.04,-Dt-.07],.02),t.glass=new He({color:16777215,map:jn(8,128,(v,_,f)=>{let y=v.createLinearGradient(0,0,0,f);y.addColorStop(0,"#bcdcea"),y.addColorStop(.7,"#eef4ea"),y.addColorStop(1,"#d9e4d8"),v.fillStyle=y,v.fillRect(0,0,_,f)})});let c=(v,_,f,y,C,R)=>{let U=n(new kt(new dn(y,C),t.glass));U.position.set(v,_+C/2,f),U.rotation.y=R;let k=Math.sin(R),N=Math.cos(R),O=(X,H,Q,q,tt=.08)=>e.box("paint",F.white,R?[tt,q,Q]:[Q,q,tt],[v+N*X+k*.02,H,f-k*X+N*.02],.01),V=Math.round(y/.62);for(let X=0;X<=V;X++)O(-y/2+y*X/V,_-.03,X%V?.045:.09,C+.06);for(let X=0;X<=3;X++)O(0,_+C*X/3-(X%3?.02:.045),y+.1,X%3?.04:.09);O(0,_-.12,y+.25,.06,.26)};c(-Ie+.02,1.75,.95,2.5,1.9,Math.PI/2),c(-Ie+.02,1.75,-2.2,2.5,1.9,Math.PI/2),c(-3.6,1.95,-Dt+.02,1.9,1.05,0),c(5.45,2.95,-Dt+.02,1.7,.9,0),e.box("paint",F.yellow,[8.9,.2,.1],[-2.05,3.28,-Dt+.2],.01),e.box("paint",F.yellow,[8.9,.04,.24],[-2.05,3.28,-Dt+.2]),e.box("paint",F.yellow,[8.9,.04,.24],[-2.05,3.46,-Dt+.2]);for(let v=-6.2;v<=2.3;v+=1.7)e.box("paint",F.dark,[.12,.36,.18],[v,3.2,-Dt+.09]);t.lamps=[];for(let v of[-4.9,-1.4,1.7,5.2]){e.tube("paint",F.deep,[[v,3.78,-Dt],[v,3.98,-Dt+.35],[v,3.95,-Dt+.75],[v,3.82,-Dt+.8]],.022,14),e.cyl("paint",F.deep,[.05,.24,.16,24],[v,3.68,-Dt+.8]);let _=n(new kt(new $n(.1,14,10),new He({color:16773583})));_.position.set(v,3.67,-Dt+.8),t.lamps.push(_)}e.box("paint",F.blue,[1.15,1.5,1.05],[-5.75,.12,-3.45],.05),e.box("paint",F.dark,[1.1,.12,1],[-5.75,0,-3.45]);for(let v=0;v<6;v++)e.box("paint",3102067,[.8,.035,.02],[-5.75,.35+v*.08,-2.92]);e.cyl("metal",F.steel,[.2,.2,1.1,20],[-5.75,1.6,-3.45]),e.cyl("metal",F.zinc,[.23,.23,.05,20],[-5.75,1.95,-3.45]),e.cyl("metal",F.zinc,[.23,.23,.05,20],[-5.75,2.45,-3.45]),e.tube("metal",F.steel,[[-5.75,2.7,-3.45],[-5.7,2.95,-3.5],[-5.4,3.02,-3.6],[-1.5,3.02,-3.6],[-1.1,2.95,-3.55],[-1.05,2.6,-3.4],[-1.05,1.2,-2.6],[-1.05,.7,-1.7],[-1.05,.65,-1.2]],.13,60),e.box("paint",F.ivory,[1.15,2,.55],[-1.35-.1,.08,-3.8],.03),e.box("paint",F.dark,[1.1,.08,.5],[-1.45,0,-3.8]),e.box("paint",14275004,[.5,1.7,.02],[-1.72,.22,-3.52],.008),e.box("paint",14275004,[.5,1.7,.02],[-1.18,.22,-3.52],.008),e.box("paint",F.yellow,[.26,.34,.03],[-1.18,1.18,-3.505],.01),e.box("paint",F.vermil,[1.2,1.25,.8],[.3,.1,-3.65],.05),e.box("paint",F.dark,[1.1,.1,.7],[.3,0,-3.65]),e.box("paint",F.ivory,[1.21,.2,.81],[.3,.98,-3.65],.03),e.box("paint",F.white,[1.1,1.45,.8],[1.75,.1,-3.65],.05),e.box("paint",F.dark,[1,.1,.7],[1.75,0,-3.65]),e.cyl("paint",F.dark,[.4,.4,.03,32],[1.75,.82,-3.245],[Math.PI/2,0,0]),e.tube("paint",F.blue,[[1.4,.3,-3.25],[1.35,.06,-2.9],[1.2,.05,-2],[1.1,.3,-1.25]],.035,24),e.tube("paint",F.vermil,[[1.55,.3,-3.25],[1.5,.06,-2.9],[1.35,.05,-2],[1.3,.3,-1.25]],.035,24),e.tube("paint",F.yellow,[[.3,.4,-3.25],[.3,.06,-2.9],[.1,.05,-1.9],[.1,.4,-1.25]],.03,24),e.tube("paint",F.rubber,[[-1.4,.15,-3.5],[-1.2,.04,-3],[-.4,.04,-2.2],[-.4,.3,-1.25]],.035,24);let h=[[4158645,-3.45],[2830128,-3.02],[F.green,-2.59]];h.forEach(([v,_])=>{e.cyl("paint",v,[.16,.16,1.2,24],[_,0,-3.9]),e.ball("paint",v,.16,[_,1.2,-3.9],20),e.cyl("metal",F.copper,[.035,.04,.16,12],[_,1.33,-3.9]),e.ring("metal",F.steel,[.06,.012],[_,1.5,-3.9],[Math.PI/2,0,0]),e.cyl("paint",F.white,[.055,.055,.03,18],[_+.02,1.39,-3.8],[Math.PI/2,0,0])}),e.box("metal",F.zinc,[1.35,.05,.03],[-3.02,.85,-3.72]),e.box("paint",F.dark,[1.4,.04,.5],[-3.02,0,-3.88]),t.gasLights=h.map(([,v])=>{let _=n(new kt(new $n(.035,10,8),new He({color:3820090})));return _.position.set(v,1.62,-3.9),_});let[d,,u]=Ve.stack;for(let v of[-1.42,1.42])for(let _ of[-.76,.76])e.box("paint",F.blue,[.09,.62,.09],[d+v,0,u+_],.01);for(let v of[.1,.34,.58]){e.box("paint",F.blue,[2.92,.05,.06],[d,v,u-.76]),e.box("paint",F.blue,[2.92,.05,.06],[d,v,u+.76]);for(let _=-1;_<=1;_++)e.box("paint",F.blue,[.06,.05,1.5],[d+_*1.1,v,u])}["brass","alu"].forEach((v,_)=>{for(let f=0;f<3;f++)e.box("metal",nn[v].color,[2.6,.022,1.4],[d+f%2*.015,.15+_*.24+f*.03,u+.01*f])}),t.stack=n(new me),t.stack.position.set(d,.63,u),t.setStack=(v,_)=>{t.stack.children.forEach(C=>C.geometry.dispose()),t.stack.clear();let f=za(_),y=_c(v);t.stackTop=.63+5*(f+.006);for(let C=0;C<6;C++){let R=new kt(new tn(2.6,f,1.4),y);R.position.set(C===5?0:Math.sin(C*9)*.02,f/2+C*(f+.006),C===5?0:Math.cos(C*7)*.02),R.castShadow=R.receiveShadow=!0,t.stack.add(R)}};{let[v,,_]=Ve.scrap;e.box("paint",F.vermil,[3,.08,1.45],[v,.12,_]);for(let f of[-1,1]){e.box("paint",F.vermil,[3,.42,.06],[v,.12,_+f*.72],.01),e.box("paint",F.vermil,[.06,.42,1.45],[v+f*1.5,.12,_],.01);for(let y=-2;y<=2;y++)e.box("paint",11876900,[.06,.4,.05],[v+y*.6,.13,_+f*.76]);for(let y of[-1,1])e.cyl("paint",F.rubber,[.07,.07,.06,14],[v+f*1.3,.04,_+y*.6],[Math.PI/2,0,0])}for(let f=0;f<26;f++)e.box("metal",[F.steel,F.zinc,13226196,14263361][f%4],[.1+Math.random()*.4,.012,.05+Math.random()*.12],[v+(Math.random()-.5)*2.5,.2+Math.random()*.1,_+(Math.random()-.5)*1.1],0,[Math.random()-.5,Math.random()*3,Math.random()*.5])}{for(let _ of[-1,1]){e.box("paint",F.deep,[.07,.14,6.4],[3.6+_*.55,.46,-1],.01);for(let f of[1.9,.4,-1.1,-2.6,-3.9])e.box("paint",F.deep,[.07,.46,.07],[3.6+_*.55,0,f]),e.box("paint",F.dark,[.13,.02,.13],[3.6+_*.55,0,f])}for(let _=2.08;_>-4.2;_-=.17)e.cyl("metal",F.steel,[.05,.05,1.04,12],[3.6,.03,_],[0,0,Math.PI/2]);e.box("paint",F.vermil,[1.17,.2,.06],[3.6,.44,2.2],.01)}t.curtain=n(new me),t.curtain.position.set(3.6,1.68,-4.12);let p=new Xe({color:15255914,transparent:!0,opacity:.55,roughness:.3,side:Je});for(let v=0;v<9;v++){let _=new dn(.17,1.12);_.translate(0,-.56,0);let f=new kt(_,p);f.position.x=-.6+v*.15,t.curtain.add(f)}{let[v,,_]=Ve.bench;e.box("paint",F.wood,[1.8,.09,.8],[v,.82,_],.02),e.box("paint",F.green,[.55,.8,.7],[v+.55,.02,_],.02);for(let f=0;f<4;f++)e.box("paint",7312770,[.47,.16,.02],[v+.55,.06+f*.19,_+.355],.006),e.box("metal",F.steel,[.16,.02,.03],[v+.55,.15+f*.19,_+.375]);for(let f of[-.3,.3])e.box("paint",F.deep,[.07,.82,.07],[v-.82,0,_+f]);e.box("paint",F.blue,[.2,.09,.24],[v-.62,.91,_+.2],.02),e.box("paint",F.blue,[.2,.14,.07],[v-.62,.98,_+.12],.015),e.box("paint",F.blue,[.2,.14,.07],[v-.62,.98,_+.29],.015),e.cyl("metal",F.steel,[.014,.014,.26,8],[v-.62,.92,_+.42],[0,0,Math.PI/2]),e.box("paint",F.ivory,[.2,.03,.26],[v-.12,.91,_+.05],.01),e.box("paint",F.ivory,[.06,.34,.07],[v-.12,.92,_-.05],.015),e.cyl("paint",F.dark,[.04,.03,.2,14],[v-.12,1.06,_+.06]),e.cyl("metal",F.steel,[.028,.028,.1,12],[v-.12,1.25,_+.09],[.6,0,0]),e.cyl("paint",F.vermil,[.055,.05,.11,18],[v+.2,.91,_+.22]),e.cyl("matte",3875862,[.046,.046,.004,16],[v+.2,1.017,_+.22]),e.ring("paint",F.vermil,[.034,.009],[v+.265,.965,_+.22]),e.box("paint",F.woodD,[.42,.24,.17],[v+.62,.91,_-.15],.03),e.box("matte",14272410,[.22,.17,.01],[v+.54,.945,_-.06]),e.cyl("paint",F.ivory,[.035,.035,.02,16],[v+.74,1.02,_-.055],[Math.PI/2,0,0]),e.cyl("metal",F.steel,[.005,.005,.4,6],[v+.76,1.12,_-.18],[0,0,-.35]),e.box("matte",13215863,[1.75,.75,.03],[v,1.3,-Dt+.03]);for(let f=0;f<5;f++)e.box("metal",F.steel,[.035,.3-f*.03,.02],[v-.72+f*.11,1.5+f*.03,-Dt+.06]),e.cyl("metal",F.steel,[.035,.035,.02,6],[v-.72+f*.11,1.8,-Dt+.06],[Math.PI/2,0,0]);e.box("paint",F.woodD,[.03,.34,.03],[v-.05,1.42,-Dt+.07]),e.box("metal",F.zinc,[.18,.07,.06],[v-.05,1.76,-Dt+.07],.01);for(let f=0;f<3;f++)e.cyl("paint",[F.vermil,F.yellow,F.blue][f],[.022,.018,.13,10],[v+.15+f*.1,1.74,-Dt+.07]),e.cyl("metal",F.steel,[.007,.007,.2,6],[v+.15+f*.1,1.54,-Dt+.07]);e.ring("paint",F.yellow,[.11,.014],[v+.62,1.68,-Dt+.08]),e.box("paint",F.wood,[1.8,.05,.34],[v,2.28,-Dt+.17],.01);for(let f of[-.75,.75])e.box("paint",F.deep,[.04,.2,.24],[v+f,2.09,-Dt+.12])}e.box("paint",F.wood,[1.2,.05,1],[5.65,.1,1.25]);for(let v of[-.5,0,.5])e.box("paint",F.woodD,[.12,.1,1],[5.65+v,0,1.25]);[[-.28,0,-.22,.5],[.28,0,-.2,.52],[-.26,0,.27,.46],[.3,0,.28,.44],[-.1,.38,-.12,.5]].forEach(([v,_,f,y],C)=>{e.box("matte",[12884588,12160350,13608569][C%3],[y,.37,y*.9],[5.65+v,.15+_,1.25+f],.01,[0,(C-2)*.05,0]),e.box("matte",15127464,[y*1.005,.372,.06],[5.65+v,.15+_,1.25+f],0,[0,(C-2)*.05,0])}),e.cyl("paint",F.vermil,[.2,.15,.32,20],[6.1,0,-1.2]),e.cyl("matte",4140320,[.18,.18,.02,18],[6.1,.31,-1.2]);for(let v=0;v<9;v++){let _=v*2.4,f=.12+v%3*.07,y=.75+v%4*.16;e.tube("matte",5012044,[[6.1,.3,-1.2],[6.1+Math.cos(_)*f*.6,.3+y*.6,-1.2+Math.sin(_)*f*.6],[6.1+Math.cos(_)*f*2,.3+y,-1.2+Math.sin(_)*f*2]],.012,8);let C=new $n(.15,10,6);C.scale(1,.12,.55),e.geo("matte",v%2?6000984:4160075,C,[6.1+Math.cos(_)*f*2.3,.3+y,-1.2+Math.sin(_)*f*2.3],[0,-_,-.5])}e.cyl("paint",F.vermil,[.085,.085,.42,18],[2.55,.62,-4.06]),e.ball("paint",F.vermil,.085,[2.55,1.04,-4.06],14),e.cyl("paint",F.dark,[.02,.03,.12,10],[2.55,1.1,-4.06]),e.tube("paint",F.rubber,[[2.55,1.18,-4.04],[2.68,1.15,-4.02],[2.68,.85,-4.02]],.014,12),e.cyl("paint",F.dark,[.33,.33,.07,36],[.95,2.42,-Dt+.03],[Math.PI/2,0,0]),e.cyl("paint",F.white,[.29,.29,.08,36],[.95,2.42,-Dt+.035],[Math.PI/2,0,0]);for(let v=0;v<12;v++){let _=v/12*Math.PI*2;e.box("paint",F.dark,[v%3?.012:.022,.045,.01],[.95+Math.sin(_)*.245,2.455-.0225+Math.cos(_)*.245,-Dt+.08],0,[0,0,-_])}e.box("paint",F.white,[.2,.28,.05],[2.2,1.5,-Dt+.03],.015),t.switch=n(new kt(new tn(.06,.12,.05),new Xe({color:F.vermil}))),t.switch.position.set(2.2,1.64,-Dt+.08),t.switch.rotation.x=-.4;let g=e.build();n(g),g.traverse(v=>{v.matrixAutoUpdate=!1});let S=n(new kt(new dn(Ie*2,Dt*2),new Xe({map:Hy(),roughness:.55,metalness:.05})));S.rotation.x=-Math.PI/2,S.position.y=.001,S.receiveShadow=!0,n(Di(5.2,.3,ka(1040,60,(v,_,f)=>{v.fillStyle="#e4d3a6",v.fillRect(0,0,_,f),v.strokeStyle="#6b4427",v.lineWidth=3,v.strokeRect(6,6,_-12,f-12),v.fillStyle="#4a2f1b",v.font=`800 34px ${bn}`,v.textAlign="center",v.fillText("\u041C\u0418\u041D\u0418-\u0426\u0415\u0425 \u041B\u0410\u0417\u0415\u0420\u041D\u041E\u0419 \u0420\u0415\u0417\u041A\u0418  \xB7  \u041C\u0410\u0421\u0428\u0422\u0410\u0411 1:24",_/2,42)}),[0,-.41,Dt+.555])),n(Di(.78,1.05,ka(312,420,(v,_,f)=>{v.fillStyle="#d2452c",v.fillRect(0,0,_,f),v.fillStyle="#f5f1e6",v.beginPath(),v.ellipse(_/2,150,104,60,0,0,7),v.fill(),v.fillStyle="#2c4a40",v.beginPath(),v.arc(_/2,150,42,0,7),v.fill(),v.fillStyle="#e9b92f",v.beginPath(),v.moveTo(0,60),v.lineTo(_,226),v.lineTo(_,248),v.lineTo(0,78),v.fill(),v.fillStyle="#f5f1e6",v.textAlign="center",v.font=`800 58px ${bn}`,v.fillText("\u041D\u0415 \u0421\u041C\u041E\u0422\u0420\u0418",_/2,312),v.fillText("\u041D\u0410 \u041B\u0423\u0427",_/2,368),v.font=`600 22px ${bn}`,v.fillText("\u043D\u0430\u0434\u0435\u043D\u044C \u043E\u0447\u043A\u0438",_/2,402)}),[-.35,2.4,-Dt+.012])),n(Di(.6,.8,ka(240,320,(v,_,f)=>{v.fillStyle="#e9e0c4",v.fillRect(0,0,_,f),v.strokeStyle="#2c4a40",v.lineWidth=9,v.beginPath(),v.arc(120,120,64,0,7),v.stroke();for(let y=0;y<10;y++){let C=y/10*6.283;v.lineWidth=18,v.beginPath(),v.moveTo(120+Math.cos(C)*66,120+Math.sin(C)*66),v.lineTo(120+Math.cos(C)*84,120+Math.sin(C)*84),v.stroke()}v.fillStyle="#d2452c",v.beginPath(),v.arc(120,120,20,0,7),v.fill(),v.fillStyle="#2c4a40",v.textAlign="center",v.font=`800 34px ${bn}`,v.fillText("\u0422\u041E\u0427\u041D\u041E\u0421\u0422\u042C",120,256),v.font=`600 21px ${bn}`,v.fillText("\u0434\u043E \u0434\u0435\u0441\u044F\u0442\u043E\u0439 \u0434\u043E\u043B\u0438",120,288)}),[-2.05,2.35,-Dt+.012])),n(Di(1,.24,ka(400,96,(v,_,f)=>{v.fillStyle="#2b2f30",v.fillRect(0,0,_,f),v.fillStyle="#e9b92f",v.font=`800 60px ${bn}`,v.textAlign="center",v.fillText("\u041E\u0422\u0413\u0420\u0423\u0417\u041A\u0410",_/2,70)}),[3.6,2.05,-Dt+.012])),n(Di(.2,.2,ka(64,64,v=>{v.fillStyle="#e9b92f",v.beginPath(),v.moveTo(32,4),v.lineTo(62,58),v.lineTo(2,58),v.fill(),v.fillStyle="#222",v.beginPath(),v.moveTo(35,16),v.lineTo(22,40),v.lineTo(31,40),v.lineTo(28,54),v.lineTo(43,32),v.lineTo(34,32),v.fill()}),[-1.72,1.6,-3.505],void 0,{alpha:!0}));let m=new Me().box("paint",F.vermil,[.07,.2,.06],[0,-.03,0],.015).cyl("paint",F.dark,[.05,.05,.05,16],[0,-.025,-.02],[Math.PI/2,0,0]).build();m.position.set(-1.18,1.36,-3.46),m.rotation.z=Math.PI/2,t.breaker=n(m);let x=new Me;for(let v=0;v<5;v++)x.box("paint",F.steel,[.13,.33,.015],[Math.sin(v*1.2566)*-.19,Math.cos(v*1.2566)*.19-.165,0],0,[.35,0,v*1.2566]);x.cyl("paint",F.vermil,[.06,.06,.05,16],[0,-.025,0],[Math.PI/2,0,0]),t.fan=n(x.build({cast:!1})),t.fan.position.set(1.75,.835,-3.2);let E=new Me;for(let v=1;v<4;v++)E.ring("metal",F.steel,[.1*v+.06,.007],[0,0,0]);E.box("metal",F.steel,[.78,.014,.014],[0,-.007,0]).box("metal",F.steel,[.014,.78,.014],[0,-.39,0]),n(E.build({cast:!1})).position.set(1.75,.835,-3.15);let T=(v,_,f)=>{let y=new tn(_,v,.008);y.translate(0,v/2-.02,0);let C=n(new kt(y,new He({color:f})));return C.position.set(.95,2.455,-Dt+.095),C};t.hands=[T(.16,.022,2830128),T(.23,.014,2830128),T(.24,.007,13780268)],t.hands[1].position.z+=.008,t.hands[2].position.z+=.014,t.trophies=n(new me);let[w]=Ve.bench;return t.trophyPos=v=>new P(w-.75+v*.3,2.42,-Dt+.17),t.addTrophy=(v,_,f)=>{if(!Fa[v])return;let y=new kt(wu(gr(v),.02),_c(_));y.scale.setScalar(.6),y.position.copy(t.trophyPos(f)),y.rotation.x=-.15,y.castShadow=!0,y.userData.slot=f,t.trophies.add(y)},Ce("breaker",[1.2,2.1,.6],[-1.45,1.05,-3.8],t.hits),Ce("gas",[1.4,1.75,.5],[-3.02,.87,-3.9],t.hits),Ce("stack",[3,.9,1.6],[d,.45,u],t.hits),Ce("scrap",[3.1,.6,1.5],[Ve.scrap[0],.3,Ve.scrap[2]],t.hits),Ce("radio",[.5,.4,.3],[w+.62,1.05,-3.68],t.hits),Ce("mug",[.24,.24,.24],[w+.21,1,-3.33],t.hits),Ce("scope",[.3,.5,.4],[w-.12,1.12,-3.5],t.hits),Ce("light",[.4,.5,.2],[2.2,1.64,-4.1],t.hits),Ce("chiller",[1.1,1.5,.9],[1.75,.8,-3.65],t.hits),Ce("ext",[.3,.8,.3],[2.55,.95,-4.02],t.hits),Ce("gate",[1.5,1.7,.3],[3.6,1.2,-4.15],t.hits),Ce("plant",[.7,1.5,.7],[6.1,.75,-1.2],t.hits),Ce("poster",[.8,1.1,.1],[-.35,2.4,-4.15],t.hits),Ce("shelf",[1.8,.45,.4],[w,2.45,-4],t.hits),Ce("clock",[.7,.7,.1],[.95,2.45,-4.1],t.hits),t}var Ve,Ie,Dt,vc,ka,Tu=on(()=>{Qn();vr();Ss();Eu();Ss();Ve={machine:[0,0,-.2],stack:[-4.5,0,-.2],scrap:[-4.5,0,2.75],crate:[3.6,.62,1.5],console:[2.35,0,1.45],bench:[5.45,0,-3.55]},Ie=6.6,Dt=4.2,vc=4.2;ka=(i,t,e)=>jn(i,t,e)});function Lp(i){let t=new Ma;t.setAttribute("position",new Ze(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let e=new Float32Array(i*4);for(let n=0;n<e.length;n++)e[n]=Math.random();return t.setAttribute("seed",new Hi(e,4)),t.instanceCount=i,t}function Ru(i,t){if(!Au){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.18,"rgba(255,255,255,.65)"),r.addColorStop(.45,"rgba(255,255,255,.16)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64),Au=new Ei(n)}let e=new Jr(new nr({map:Au,color:i,blending:ps,depthWrite:!1,depthTest:!1,transparent:!0}));return e.scale.setScalar(t),e}var Dp,yc,Mr,Au,Cu=on(()=>{Qn();Dp="float h(float a,float b){return fract(sin(a*127.1+b*311.7)*43758.5453);}",yc=class{constructor(t=230){this.u={uT:{value:0},uA:{value:-10},uB:{value:-9},uP:{value:new P},uE:{value:1},uFall:{value:0}},this.mesh=new kt(Lp(t),new yn({uniforms:this.u,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:Je,vertexShader:`attribute vec4 seed; uniform float uT,uA,uB,uE,uFall; uniform vec3 uP; varying float vK; varying vec2 vQ; ${Dp}
      vec3 pos(vec3 v,float a){ vec3 p=vec3(v.x*a, v.y*a-4.4*a*a, v.z*a); if(uFall<.5) p.y=abs(p.y)*(p.y<0.?.35:1.); return uP+p; }
      void main(){ float life=.22+.5*seed.x*seed.x, f=uT/life+seed.y*7., cy=floor(f), age=fract(f)*life, b=uT-age;
        float r1=h(seed.z,cy),r2=h(seed.w,cy+3.),r3=h(seed.x,cy+9.), an=r1*6.2832, sp=(.35+1.9*r2*r2)*uE;
        vec3 v=vec3(cos(an)*sp,(.3+1.7*r3)*uE*(uFall>.5?-.6:1.),sin(an)*sp);
        vK=age/life; vQ=position.xy; float on=step(uA,b)*step(b,uB);
        vec4 a=projectionMatrix*viewMatrix*vec4(pos(v,age),1.), c=projectionMatrix*viewMatrix*vec4(pos(v,max(0.,age-.028)),1.);
        vec2 d=a.xy/a.w-c.xy/c.w; float l=length(d); d=l>1e-5?d/l:vec2(0.,1.); vec2 nn=vec2(-d.y,d.x);
        float w=(.011+.009*seed.w)*on*projectionMatrix[1][1]/a.w;
        a.xy=mix(c.xy/c.w,a.xy/a.w,position.y*.5+.5)*a.w+(nn*position.x*w+d*position.y*w)*a.w; gl_Position=on>.5?a:vec4(2.,2.,2.,1.); }`,fragmentShader:"varying float vK; varying vec2 vQ; void main(){ float e=1.-abs(vQ.x); vec3 c=mix(vec3(1.,.93,.7),vec3(1.,.36,.06),vK); float a=min(1.,e*1.6)*(1.-vK*vK); gl_FragColor=vec4(c*a*1.15,a*.7); }"})),this.mesh.frustumCulled=!1,this.on=!1}set(t){t!==this.on&&(this.on=t,t?(this.u.uA.value=this.u.uT.value,this.u.uB.value=1e9):this.u.uB.value=this.u.uT.value)}},Mr=class{constructor({n:t=12,color:e=16777215,size:n=.12,rise:s=.5,spread:r=.1,life:a=1.6,alpha:o=.3,drift:l=[0,0,0]}){this.u={uT:{value:0},uA:{value:-10},uB:{value:-9},uP:{value:new P},uC:{value:new Gt(e)},uS:{value:new _e(n,s,r,a)},uD:{value:new P(...l)},uAl:{value:o}},this.mesh=new kt(Lp(t),new yn({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed; uniform float uT,uA,uB; uniform vec3 uP,uD; uniform vec4 uS; varying float vK; varying vec2 vQ; ${Dp}
      void main(){ float life=uS.w*(.7+.6*seed.x), f=uT/life+seed.y*5., cy=floor(f), k=fract(f), age=k*life, b=uT-age, on=step(uA,b)*step(b,uB);
        vec3 p=uP+vec3(h(seed.x,cy)-.5,0.,h(seed.z,cy)-.5)*uS.z*(1.+k*2.)+vec3(0.,uS.y*age,0.)+uD*age*age;
        vK=k; vQ=position.xy; vec4 m=viewMatrix*vec4(p,1.); m.xy+=position.xy*uS.x*(.4+k)*on; gl_Position=projectionMatrix*m; }`,fragmentShader:"uniform vec3 uC; uniform float uAl; varying float vK; varying vec2 vQ; void main(){ float a=smoothstep(1.,.1,length(vQ))*uAl*smoothstep(0.,.15,vK)*(1.-vK); gl_FragColor=vec4(uC,a); }"})),this.mesh.frustumCulled=!1,this.on=!1}set(t){t!==this.on&&(this.on=t,t?(this.u.uA.value=this.u.uT.value,this.u.uB.value=1e9):this.u.uB.value=this.u.uT.value)}}});function Np(i){let t={root:new me};t.root.position.set(...Ve.machine),i.add(t.root);let e=new Me,n=1.86,s=1.02;e.box("paint",F.dark,[n*2-.1,.12,s*2-.1],[0,0,0]),e.box("paint",F.ivory,[n*2,.84,.16],[0,.1,s-.08],.035),e.box("paint",F.ivory,[n*2,.84,.16],[0,.1,-s+.08],.035),e.box("paint",F.ivory,[.24,.84,s*2-.02],[-n+.12,.1,0],.035),e.box("paint",F.ivory,[.24,.84,s*2-.02],[n-.12,.1,0],.035),e.box("paint",F.vermil,[n*2+.01,.1,.17],[0,.72,s-.08],.01),e.box("paint",F.vermil,[.25,.1,s*2],[n-.12,.72,0],.01),e.box("paint",F.vermil,[.25,.1,s*2],[-n+.12,.72,0],.01),e.box("matte",2761762,[n*2-.4,.05,s*2-.3],[0,.3,0]);for(let _ of[-1.15,-.25,.65])e.box("paint",14472383,[.82,.4,.03],[_,.2,s+.002],.012),e.box("metal",F.steel,[.3,.025,.04],[_,.5,s+.025],.008);for(let _=0;_<7;_++)e.box("paint",F.dark,[.42,.022,.02],[1.42,.24+_*.055,s+0]);for(let _ of[-1.6,1.6])for(let f of[-.8,.8])e.cyl("metal",F.zinc,[.07,.09,.05,16],[_,0,f]);for(let _=-1.52;_<=1.5;_+=.13)e.box("metal",7171948,[.014,.3,s*2-.34],[_,.575,0]);for(let _ of[-1,1])e.box("metal",F.steel,[n*2-.2,.035,.05],[0,.94,_*(s-.08)]),e.box("paint",F.dark,[.06,.09,.12],[-n+.13,.94,_*(s-.08)],.01),e.box("paint",F.dark,[.06,.09,.12],[n-.13,.94,_*(s-.08)],.01);for(let _=0;_<26;_++)e.box("paint",F.rubber,[.1,.05,.09],[-1.55+_*.12,.945,-s+.24],.012);e.cyl("metal",F.zinc,[.03,.03,.75,12],[n+.1,.55,-s+.15]),e.box("paint",F.dark,[.14,.05,.1],[n+.04,.6,-s+.15]),t.root.add(e.build());let r=jn(512,128,(_,f,y)=>{_.fillStyle="#ece5d3",_.fillRect(0,0,f,y),_.fillStyle="#d2452c",_.font=`800 108px ${bn}`,_.fillText("\u041B\u0423\u0427-7",14,100),_.fillRect(284,24,6,80),_.fillStyle="#2c4a40",_.font=`600 38px ${bn}`,_.fillText("\u0432\u043E\u043B\u043E\u043A\u043E\u043D\u043D\u044B\u0439",308,58),_.fillText("6 \u043A\u0412\u0442",308,98)});t.root.add(Di(.86,.215,r,[n+.006,.42,.25],[0,Math.PI/2,0])),t.tower=[13780268,15317295,5747562].map((_,f)=>{let y=new kt(new Ai(.052,.052,.1,18),new He({color:_}));return y.position.set(n+.1,1.56-f*.105,-s+.15),y.userData.c=new Gt(_),t.root.add(y),y}),t.setTower=_=>t.tower.forEach((f,y)=>f.material.color.copy(f.userData.c).multiplyScalar(_===y?1.25:.22));let a=new Me;a.box("paint",F.vermil,[.2,.2,s*2-.2],[.13,1.14,0],.03),a.box("paint",F.ivory,[.205,.06,1.2],[.13,1.21,0]);for(let _ of[-1,1])a.box("paint",F.dark,[.32,.17,.12],[.1,.985,_*(s-.08)],.025),a.cyl("metal",F.zinc,[.05,.05,.14,14],[.16,1.32,_*(s-.12)]);a.box("metal",F.steel,[.02,.025,s*2-.3],[.025,1.28,0]),a.box("metal",F.steel,[.02,.025,s*2-.3],[.025,1.17,0]),t.gantry=a.build(),t.gantry.rotation.y=Math.PI,t.root.add(t.gantry),t.head=new me,t.gantry.add(t.head),t.head.add(new Me().box("paint",F.ivory,[.08,.2,.2],[0,1.13,0],.02).build());let o=new Me;o.box("paint",F.deep,[.13,.2,.14],[-.055,.16,0],.025),o.cyl("metal",F.steel,[.045,.045,.1,18],[-.055,.07,0]),o.cyl("metal",F.copper,[.04,.012,.055,18],[-.055,.018,0]),o.cyl("paint",F.yellow,[.02,.02,.05,10],[-.055,.35,0]),o.box("paint",F.vermil,[.012,.05,.08],[-.124,.24,0]),t.tool=o.build(),t.head.add(t.tool);let l=new Me;l.tube("paint",F.yellow,[[-.055,1.33,0],[-.04,1.47,.02],[.05,1.49,.1],[.1,1.36,.16]],.014,16),t.head.add(l.build()),t.beam=new kt(new Ai(.0045,.0045,1,6),new He({color:16773328,blending:ps,transparent:!0,depthWrite:!1})),t.head.add(t.beam),t.flare=Ru(16756832,.5),t.core=Ru(16777215,.14),t.head.add(t.flare,t.core),t.light=new Ci(16752720,0,5,1.6),t.head.add(t.light),t.moveTo=(_,f)=>{t.gantry.position.x=ti.x+_-.055,t.head.position.z=f,t.hx=_,t.hy=f},t.lift=_=>{t.tool.position.y=ti.y+_},t.laser=(_,f=.02,y=1)=>{if(t.beam.visible=t.flare.visible=t.core.visible=_,t.light.intensity=_?3.2*y:0,!_)return;let C=ti.y+f,R=t.tool.position.y+.02;t.beam.scale.y=Math.max(.01,R-C),t.beam.position.set(-.055,(C+R)/2,0),t.flare.position.set(-.055,C+.012,0),t.core.position.copy(t.flare.position),t.flare.scale.setScalar(.4+.22*y),t.core.scale.setScalar(.1+.06*y),t.light.position.set(-.14,C+.1,.06)},t.moveTo(...Sr),t.lift(.12),t.laser(!1),t.hood=new me,t.hood.position.set(0,.95,-s+.02);let c=new Me,h=.66,d=.3,u=s*2-.02,p=(_,f,y)=>c.box("paint",F.deep,_,f,.015,y);for(let _ of[-1,1]){let f=_*(n-.03);p([.06,h,.06],[f,0,.03]),p([.06,.05,u],[f,0,u/2]),p([.06,.06,1.4],[f,h-.03,.7]),p([.06,d,.06],[f,0,u-.03]);let y=Math.hypot(u-1.4,h-d);p([.06,.06,y],[f,(h+d)/2-.03,(u+1.4)/2],[Math.atan2(h-d,u-1.4),0,0])}p([n*2,.07,.06],[0,h-.035,.03]),p([n*2,.06,.06],[0,h-.03,1.4]),p([n*2,.06,.06],[0,d-.03,u-.03]),p([n*2,.06,.06],[0,0,u-.03]),p([.04,.045,1.4],[0,h-.02,.7]),c.box("metal",F.steel,[.9,.035,.05],[0,.1,u+.05],.015);for(let _ of[-.42,.42])c.box("metal",F.steel,[.035,.035,.08],[_,.1,u+.02]);t.hood.add(c.build({receive:!1}));let g=new Xe({color:15238188,transparent:!0,opacity:.17,roughness:.08,metalness:0,side:Je,depthWrite:!1}),S=(_,f,y,C)=>{let R=new kt(new dn(_,f),g);R.position.set(...y),R.rotation.set(...C),R.renderOrder=5,t.hood.add(R)};S(n*2-.1,1.36,[0,h,.7],[-Math.PI/2,0,0]);{let _=Math.hypot(u-1.4,h-d);S(n*2-.1,_,[0,(h+d)/2,(u+1.4)/2],[-Math.atan2(u-1.4,h-d),0,0])}S(n*2-.1,d,[0,d/2,u-.03],[0,0,0]);{let _=new Ri([[0,0],[u,0],[u,d],[1.4,h],[0,h]].map(y=>new rt(...y))),f=new ua(_);for(let y of[-1,1]){let C=new kt(f,g);C.rotation.y=-Math.PI/2,C.position.x=y*(n-.03),C.renderOrder=5,t.hood.add(C)}}t.root.add(t.hood),t.setHood=_=>{t.hood.rotation.x=-1.3*_,t.hoodOpen=_},t.setHood(0);let m=t.panel=new me;m.position.set(...Ve.console),m.rotation.y=.12,i.add(m);let x=new Me;x.box("paint",F.dark,[.5,.05,.42],[0,0,0],.02),x.box("paint",F.ivory,[.2,.9,.16],[0,.04,-.04],.04),x.box("paint",F.ivory,[.86,.12,.4],[0,.92,.04],.03,[.3,0,0]),x.box("paint",F.deep,[.86,.6,.09],[0,1.1,-.2],.03,[-.22,0,0]);for(let _=0;_<9;_++)for(let f=0;f<3;f++)x.box("paint",14077366,[.042,.02,.042],[-.32+_*.05,1.045-f*.0165,.02+f*.052],0,[.3,0,0]);x.box("paint",F.yellow,[.13,.03,.13],[.3,1.027,.07],.01,[.3,0,0]),m.add(x.build()),t.estop=new Me().cyl("paint",F.vermil,[.048,.04,.05,20],[0,0,0]).build(),t.estop.position.set(.3,1.05,.08),t.estop.rotation.x=.3,m.add(t.estop),t.cv=document.createElement("canvas"),t.cv.width=384,t.cv.height=256,t.cx=t.cv.getContext("2d"),t.tex=new Ei(t.cv),t.tex.colorSpace=Qe;let E=new kt(new dn(.76,.5),new He({map:t.tex}));E.position.set(0,1.4,-.152),E.rotation.x=-.22,m.add(E),t.newCrate=()=>{let _=new Me,f=.52;_.box("paint",F.woodD,[f*2,.04,f*2],[0,0,0]);for(let C=0;C<3;C++)for(let R of[-1,1])_.box("paint",C%2?12619100:F.wood,[f*2,.115,.03],[0,.03+C*.13,R*f],.006),_.box("paint",C%2?12619100:F.wood,[.03,.115,f*2],[R*f,.03+C*.13,0],.006);for(let C of[-1,1])for(let R of[-1,1])_.box("paint",F.woodD,[.07,.42,.07],[C*(f-.03),0,R*(f-.03)],.008);let y=_.build();return y.position.set(...Ve.crate),y.userData.n=0,y.userData.top=.045,Ce("crate",[1.1,.5,1.1],[0,.25,0],y),y.add(Di(.5,.2,jn(200,80,C=>{C.fillStyle="#c08d5c",C.fillRect(0,0,200,80),C.fillStyle="#4a2f1b",C.font=`800 44px ${bn}`,C.textAlign="center",C.fillText("\u0413\u041E\u0422\u041E\u0412\u041E",100,56)}),[0,.215,f+.017])),i.add(y),y};let T=t.crane={x:-2.6,z:.6,y:2.5};T.g=new me,i.add(T.g);let w=new Me;w.box("paint",F.yellow,[.16,.2,7.3],[0,3.3,-.35],.02),w.box("paint",F.dark,[.6,.34,.16],[0,3.22,-3.86],.03),w.tube("metal",F.zinc,[[0,4.02,-3.95],[0,3.52,1.2]],.02,4),w.box("paint",F.yellow,[.1,.8,.1],[0,3.3,-3.95]);for(let _=0;_<6;_++)w.box("paint",F.dark,[.163,.2,.09],[0,3.301,3.2-_*.2]);T.g.add(w.build({receive:!1})),T.t=new me,T.g.add(T.t),T.t.add(new Me().box("paint",F.vermil,[.32,.2,.36],[0,3.12,0],.03).cyl("metal",F.zinc,[.07,.07,.4,16],[0,3.02,0],[Math.PI/2,0,0]).build()),T.l=new me,T.t.add(T.l);let v=new Me;v.box("paint",F.yellow,[2,.07,.08],[0,.12,0],.01);for(let _ of[-.85,0,.85]){v.box("paint",F.yellow,[.07,.06,.95],[_,.11,0],.01);for(let f of[-.42,.42])v.cyl("metal",F.steel,[.014,.014,.08,8],[_,.04,f]),v.cyl("paint",F.rubber,[.035,.075,.045,18],[_,0,f])}return v.box("paint",F.blue,[.3,.13,.2],[.35,.17,0],.03),v.ring("metal",F.steel,[.05,.014],[0,.3,0]),v.box("metal",F.steel,[.03,.12,.03],[0,.17,0]),T.l.add(v.build({receive:!1})),T.c=new kt(new Ai(.012,.012,1,6),new He({color:2830128})),T.t.add(T.c),T.set=(_,f,y)=>{T.x=_,T.y=f,T.z=y,T.g.position.x=_,T.t.position.z=y,T.l.position.y=f;let C=f+.34,R=3.12;T.c.scale.y=R-C,T.c.position.y=(C+R)/2},T.set(T.x,T.y,T.z),Ce("machine",[3.7,1,2],[0,.5,0],t.root),Ce("hood",[3.7,.6,1.9],[0,.33,1],t.hood),Ce("estop",[.18,.16,.18],[.3,1.08,.08],m),Ce("console",[.9,1.7,.5],[0,.85,-.05],m),t.root.updateMatrixWorld(!0),t}function Mc(i,t){let e=i.cx,n=384,s=256;if(e.fillStyle=t.on?"#12302a":"#0b1211",e.fillRect(0,0,n,s),!t.on){i.tex.needsUpdate=!0;return}if(e.fillStyle="#e9b92f",e.font=`700 26px ${bn}`,e.fillText(t.title,14,30),e.fillStyle="#9fc4b2",e.font=`600 20px ${bn}`,e.textAlign="right",e.fillText(t.right||"",n-14,30),e.textAlign="left",t.part){let a=n/2,o=134,l=t.sheet;e.strokeStyle="#3f6e5f",e.lineWidth=2,e.strokeRect(a-l.w*134/2,o-l.h*134/2,l.w*134,l.h*134),t.items.forEach((c,h)=>{e.beginPath();for(let d of[t.part.outline,...t.part.holes])d.forEach(([u,p],g)=>e[g?"lineTo":"moveTo"](a+(u+c.x)*134,o-(p+c.y)*134)),e.closePath();h<t.done?(e.fillStyle="#57b36a",e.fill("evenodd")):(e.strokeStyle=h===t.done&&t.k!=null?"#e9b92f":"#7fae9c",e.lineWidth=1.5,e.stroke())}),t.head&&(e.fillStyle="#ff6a45",e.beginPath(),e.arc(a+t.head[0]*134,o-t.head[1]*134,5,0,7),e.fill())}else t.lines&&(e.font=`600 27px ${bn}`,t.lines.forEach((r,a)=>{e.fillStyle=a?"#cfe3d8":"#fff",e.fillText(r,14,84+a*36)}));t.k!=null&&(e.fillStyle="#1f4a40",e.fillRect(14,s-20,n-28,9),e.fillStyle="#e9b92f",e.fillRect(14,s-20,(n-28)*t.k,9)),i.tex.needsUpdate=!0}var ti,Sr,Up=on(()=>{Qn();vr();Cu();Tu();Ss();ti={x:-.12,y:.88},Sr=[1.55,0]});var Vy,Wy,Fp,Ga,Sc,bc,Op=on(()=>{Qn();vr();Mu();Vy=()=>jn(64,64,i=>{let t=i.createRadialGradient(32,32,4,32,32,31);t.addColorStop(0,"rgba(15,28,24,.55)"),t.addColorStop(1,"rgba(15,28,24,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Fp=i=>{let t=new kt(new dn(i,i),new He({map:Wy??=Vy(),transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.012,t},Ga={cast:!1},Sc=class{constructor(t){this.g=new me,this.b=new me,this.g.add(Fp(1),this.b),t.add(this.g);let e=new Me,n=3495802;for(let r of[-1,1])e.cyl("paint",F.dark,[.085,.1,.09,16],[r*.1,0,.02]),e.cyl("paint",n,[.095,.085,.36,16],[r*.1,.08,0]);e.cyl("paint",n,[.2,.22,.3,24],[0,.4,0]),e.cyl("paint",F.yellow,[.17,.205,.38,24],[0,.69,0]),e.box("paint",n,[.24,.24,.03],[0,.72,.175],.012,[-.09,0,0]);for(let r of[-.09,.09])e.box("paint",n,[.04,.38,.4],[r,.7,0],.01);e.cyl("paint",F.white,[.196,.202,.035,24],[0,.735,0]),this.b.add(e.build(Ga)),this.h=new me,this.h.position.y=1.07;let s=new Me;s.ball("paint",15317388,.17,[0,.13,0],24);{let r=new $n(.195,24,10,0,7,0,1.45);s.geo("paint",F.vermil,r,[0,.16,-.005],[-.12,0,0])}s.cyl("paint",F.vermil,[.21,.215,.02,24],[0,.17,.02],[-.12,0,0]),s.box("paint",F.vermil,[.05,.03,.3],[0,.335,-.02],.012),s.box("paint",F.dark,[.27,.075,.06],[0,.1,.135],.025);for(let r of[-.062,.062])s.box("metal",9429184,[.09,.048,.02],[r,.113,.162],.008);s.ball("paint",14523508,.025,[0,.085,.175],10),s.box("paint",7029799,[.11,.028,.02],[0,.045,.15],.009),this.h.add(s.build(Ga)),this.b.add(this.h),this.arms=[-1,1].map(r=>{let a=new me;return a.position.set(r*.2,1,0),a.add(new Me().cyl("paint",F.yellow,[.055,.05,.3,14],[0,-.3,0]).ball("paint",15327428,.062,[0,-.33,0],14).build(Ga)),a.rotation.z=r*.16,this.b.add(a),a}),Ce("operator",[.55,1.5,.55],[0,.75,0],this.g),this.p=[2.35,2.35],this.path=[],this.face=Math.PI,this.t=0,this.wave=0,this.work=0,this.g.position.set(this.p[0],0,this.p[1]),this.g.rotation.y=this.face}go(t,e,n=Math.PI){if(this.path.length===0&&Math.hypot(this.p[0]-t,this.p[1]-e)<.05){this.goal=n;return}this.path=Math.abs(this.p[0]-t)<.4?[[t,e]]:[[this.p[0],2.75],[t,2.75],[t,e]],this.goal=n}get walking(){return this.path.length>0}update(t){this.t+=t;let e=0;if(this.path.length){let[l,c]=this.path[0],h=l-this.p[0],d=c-this.p[1],u=Math.hypot(h,d),p=1.9*t;u<=p?(this.p=[l,c],this.path.shift()):(this.p[0]+=h/u*p,this.p[1]+=d/u*p,this.face=Math.atan2(h,d)),e=1}else this.goal!=null&&(this.face=this.goal);let n=this.face-this.g.rotation.y;n=Math.atan2(Math.sin(n),Math.cos(n)),this.g.rotation.y+=n*Math.min(1,t*9),this.g.position.set(this.p[0],0,this.p[1]);let s=Math.sin(this.t*11);this.b.position.y=e?Math.abs(s)*.07:Math.sin(this.t*1.8)*.004,this.b.rotation.z=ve(this.b.rotation.z,e?s*.09:0,.3),this.wave=Math.max(0,this.wave-t);let[r,a]=this.arms,o=this.work&&!e?1:0;r.rotation.x=ve(r.rotation.x,e?s*.8:o?-1.15+Math.sin(this.t*7)*.1:0,.3),a.rotation.x=ve(a.rotation.x,this.wave?-2.7:e?-s*.8:o?-1.15+Math.cos(this.t*8)*.1:0,.3),a.rotation.z=.16+(this.wave?Math.sin(this.t*14)*.35:0),this.h.rotation.y=e?0:Math.sin(this.t*.6)*.25,this.h.rotation.x=o?.14:0}},bc=class{constructor(t){this.g=new me,t.add(this.g),this.g.add(Fp(.8)),this.b=new me,this.g.add(this.b);let e=new Me;e.cyl("paint",F.ivory,[.24,.26,.12,30],[0,.03,0]),e.cyl("paint",F.dark,[.262,.262,.03,30],[0,.045,0]),e.cyl("paint",F.green,[.11,.13,.04,22],[0,.15,0]);for(let n of[-.07,.07])e.ball("glow",10483151,.022,[n,.115,.232],10);this.b.add(e.build(Ga)),this.br=new Me;for(let n=0;n<6;n++)this.br.box("paint",F.vermil,[.012,.01,.13],[Math.sin(n*1.05)*.06,0,Math.cos(n*1.05)*.06],0,[0,n*1.05,0]);this.br=this.br.build(Ga),this.br.position.set(.17,.015,.17),this.b.add(this.br),this.pts=[[-2.2,3.7],[5.6,3.7],[4.72,2.9],[4.72,-2.4],[5.3,-2.4],[4.72,-2.1],[4.72,3],[0,3.75]],this.i=0,this.g.position.set(0,0,3.7),this.spin=0,this.rest=0,Ce("sweeper",[.65,.35,.65],[0,.16,0],this.g)}poke(){this.spin=1.4}update(t){if(this.br.rotation.y+=t*12,this.spin>0){this.spin-=t,this.g.rotation.y+=t*10,this.b.position.y=Math.abs(Math.sin(this.spin*9))*.06;return}if(this.b.position.y=0,this.rest>0){this.rest-=t;return}let[e,n]=this.pts[this.i],s=this.g.position,r=e-s.x,a=n-s.z,o=Math.hypot(r,a),l=Math.atan2(r,a)-this.g.rotation.y;if(l=Math.atan2(Math.sin(l),Math.cos(l)),this.g.rotation.y+=Math.sign(l)*Math.min(Math.abs(l),t*2.4),Math.abs(l)<.25){let c=Math.min(o,.55*t);s.x+=r/o*c,s.z+=a/o*c}o<.05&&(this.i=(this.i+1)%this.pts.length,this.rest=Math.random()*3)}}});function Bp(i,t=""){let e=dc(i.outline),n=.015,s=[i.outline,...i.holes].map(r=>"M"+r.map(([a,o])=>`${(a*100).toFixed(1)} ${(-o*100).toFixed(1)}`).join("L")+"Z").join("");return`<svg class="${t}" viewBox="${(e.x0-n)*100} ${(-e.y1-n)*100} ${(e.w+2*n)*100} ${(e.h+2*n)*100}" aria-hidden="true"><path fill-rule="evenodd" d="${s}"/></svg>`}var wn,Iu,Pu,Xy,qy,Yy,$y,wc,zp=on(()=>{Ss();wn=(i,t=document)=>t.querySelector(i),Iu=i=>i.toLocaleString("ru-RU"),Pu=i=>`<span class="stars" role="img" aria-label="${i} \u0438\u0437 3 \u0437\u0432\u0451\u0437\u0434">${[0,1,2].map(t=>`<svg viewBox="0 0 20 20" class="${t<i?"on":""}"><path d="M10 1.8l2.5 5.3 5.7.7-4.2 4 1.1 5.8L10 14.8l-5.1 2.8L6 11.8l-4.2-4 5.7-.7z"/></svg>`).join("")}</span>`;Xy=[["order","\u0417\u0430\u043A\u0430\u0437"],["trial","\u041F\u0440\u043E\u0431\u0430"],["load","\u041B\u0438\u0441\u0442"],["cut","\u0420\u0435\u0437"],["unload","\u0420\u0430\u0437\u0433\u0440\u0443\u0437\u043A\u0430"]],qy={off:-1,order:0,trial:1,load:2,ready:3,cut:3,unload:4,scrap:4,ship:4,done:5},Yy=i=>Math.round(1e3*Math.log(i/Li.v[0])/Math.log(Li.v[1]/Li.v[0])),$y=i=>Math.round(Li.v[0]*Math.pow(Li.v[1]/Li.v[0],i/1e3)*10)/10,wc=class{constructor(t,e){this.S=t,this.act=e,this.el=wn("#panel"),this.body=wn("#body"),this.foot=wn("#foot"),document.addEventListener("click",n=>{let s=n.target.closest("[data-act]");s&&!s.disabled&&e(s.dataset.act,s.dataset.v)}),this.body.addEventListener("input",n=>{let s=n.target.dataset.set;if(!s)return;let r=+n.target.value;t.set[s]=s==="v"?$y(r):r,this.#t()}),wn("#grip").addEventListener("click",()=>{this.el.classList.toggle("min"),e("layout")})}toast(t){let e=wn("#toast");e.textContent=t,e.classList.add("show"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("show"),3400)}#t(){let t=this.S.set,e=(n,s)=>{let r=wn("#"+n);r&&(r.textContent=s)};e("vp",t.p.toFixed(1)),e("vv",t.v.toFixed(1)),e("vf",(t.f>0?"+":"")+t.f.toFixed(1))}render(){let{S:t}=this,e=t.order,n=qy[t.phase];this.el.classList.remove("min"),wn("#steps").innerHTML=Xy.map(([,o],l)=>`<li class="${l<n?"past":l===n?"now":""}" ${l===n?'aria-current="step"':""}>${o}</li>`).join(""),wn("#cash").textContent=Iu(t.save.cash)+" \u20BD";let s=wn("#ticket");s.hidden=!e||t.phase==="order",e&&(s.innerHTML=`${Bp(t.shape,"ico")}<span><b>${e.who}</b>${nn[e.mat].name}, ${e.t} \u043C\u043C \xB7 ${e.n} \u0448\u0442.</span>`);let[r,a]=this[t.phase](e);this.body.innerHTML=r,this.foot.innerHTML=a,this.body.scrollTop=0,this.#t(),this.busy(t.busy),t.phase==="trial"&&t.trial&&this.edge(wn("#edge"),t.trial),t.phase==="order"&&t.own&&this.#e()}busy(t){this.foot.querySelectorAll("button:not([data-live])").forEach(e=>e.disabled=t||e.hasAttribute("data-off")),this.body.querySelectorAll("[data-lock]").forEach(e=>e.disabled=t)}btn(t,e,n="main",s=""){return`<button class="${n}" data-act="${t}" ${s}>${e}</button>`}off(){return['<h2>\u0421\u043C\u0435\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F</h2><p>\u0421\u0442\u0430\u043D\u043E\u043A \xAB\u041B\u0423\u0427-7\xBB \u0440\u0435\u0436\u0435\u0442 \u043C\u0435\u0442\u0430\u043B\u043B \u043B\u0430\u0437\u0435\u0440\u043E\u043C. \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u0440\u0435\u0436\u0438\u043C \u043D\u0430 \u043F\u0440\u043E\u0431\u043D\u043E\u043C \u043A\u0443\u0441\u043A\u0435, \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u043B\u0438\u0441\u0442, \u0432\u044B\u0440\u0435\u0436\u044C\u0442\u0435 \u0434\u0435\u0442\u0430\u043B\u0438 \u0438 \u0441\u043B\u043E\u0436\u0438\u0442\u0435 \u0438\u0445 \u0432 \u044F\u0449\u0438\u043A.</p><p class="dim">\u0421\u0446\u0435\u043D\u0443 \u043C\u043E\u0436\u043D\u043E \u0432\u0440\u0430\u0449\u0430\u0442\u044C \u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0442\u044C. \u041C\u043D\u043E\u0433\u0438\u0435 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u0432 \u0446\u0435\u0445\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u044E\u0442 \u043D\u0430 \u043A\u0430\u0441\u0430\u043D\u0438\u0435.</p>',this.btn("power","\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u0442\u0430\u043D\u043E\u043A")]}order(){let{S:t}=this;if(t.own){let e=t.own;return[`<h2>\u0421\u0432\u043E\u0439 \u044D\u0441\u043A\u0438\u0437</h2><p class="dim">\u041E\u0431\u0432\u0435\u0434\u0438\u0442\u0435 \u0444\u0438\u0433\u0443\u0440\u0443 \u043E\u0434\u043D\u043E\u0439 \u043B\u0438\u043D\u0438\u0435\u0439, \u043D\u0435 \u043E\u0442\u0440\u044B\u0432\u0430\u044F \u043F\u0430\u043B\u0435\u0446.</p><canvas id="pad" width="560" height="360" aria-label="\u041F\u043E\u043B\u0435 \u0434\u043B\u044F \u0440\u0438\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043A\u043E\u043D\u0442\u0443\u0440\u0430"></canvas><p id="padmsg" class="msg">${e.msg||""}</p>
        <div class="seg" role="group" aria-label="\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B">${Object.entries(nn).map(([n,s])=>`<button data-act="ownmat" data-v="${n}" aria-pressed="${e.mat===n}">${s.name}</button>`).join("")}</div>
        <div class="seg" role="group" aria-label="\u0422\u043E\u043B\u0449\u0438\u043D\u0430">${[1,2,3,6,10].map(n=>`<button data-act="ownt" data-v="${n}" aria-pressed="${e.t===n}">${n} \u043C\u043C</button>`).join("")}</div>`,this.btn("ownback","\u041D\u0430\u0437\u0430\u0434","ghost")+this.btn("ownok","\u0412\u0437\u044F\u0442\u044C \u0432 \u0440\u0430\u0431\u043E\u0442\u0443","main",e.shape?"":"data-off")]}return[`<h2>\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0437\u0430\u043A\u0430\u0437</h2><div class="orders">${fc.map(e=>`<button class="card" data-act="pick" data-v="${e.id}">${Bp(gr(e.part),"ico")}<span class="t"><b>${e.who}</b><span>${e.what}</span><small>${nn[e.mat].name}, ${e.t} \u043C\u043C \xB7 ${e.n} \u0448\u0442.</small></span><span class="r"><b>${Iu(e.pay)} \u20BD</b>${t.save.stars[e.id]!=null?Pu(t.save.stars[e.id]):""}</span></button>`).join("")}
      <button class="card own" data-act="own"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg><span class="t"><b>\u0421\u0432\u043E\u0439 \u044D\u0441\u043A\u0438\u0437</b><span>\u041D\u0430\u0440\u0438\u0441\u0443\u0439\u0442\u0435 \u043A\u043E\u043D\u0442\u0443\u0440, \u0441\u0442\u0430\u043D\u043E\u043A \u0435\u0433\u043E \u0432\u044B\u0440\u0435\u0436\u0435\u0442</span></span></button></div>`,""]}trial(t){let{S:e}=this,n=e.trial,s=e.set,r=(a,o,l,c,h,d,u,p)=>`<label class="sl"><span>${o}</span><output><b id="${c}"></b> ${l}</output><input type="range" data-set="${a}" data-lock min="${h}" max="${d}" step="${u}" value="${p}"></label>`;return[`<h2>${nn[t.mat].full}, ${t.t} \u043C\u043C</h2>
      ${n?`<div class="res"><canvas id="edge" width="520" height="190" role="img" aria-label="\u041A\u0440\u043E\u043C\u043A\u0430 \u0440\u0435\u0437\u0430 \u043F\u043E\u0434 \u043C\u0438\u043A\u0440\u043E\u0441\u043A\u043E\u043F\u043E\u043C"></canvas><div class="score"><b>${n.score}</b><span>\u0438\u0437 100</span>${Pu(n.stars)}</div></div><ul class="notes">${n.notes.map(a=>`<li class="b${a.bad}"><b>${a.text}</b> ${a.fix}</li>`).join("")}</ul>`:"<p>\u041F\u043E\u0434\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0435\u0436\u0438\u043C \u0438 \u0441\u0434\u0435\u043B\u0430\u0439\u0442\u0435 \u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u0440\u0435\u0437. \u041A\u0440\u043E\u043C\u043A\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0434 \u043C\u0438\u043A\u0440\u043E\u0441\u043A\u043E\u043F\u043E\u043C.</p>"}
      ${r("p","\u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C","\u043A\u0412\u0442","vp",...Li.p,s.p)}${r("v","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C","\u043C/\u043C\u0438\u043D","vv",0,1e3,1,Yy(s.v))}${r("f","\u0424\u043E\u043A\u0443\u0441","\u043C\u043C","vf",...Li.f,s.f)}
      <div class="seg" role="group" aria-label="\u0413\u0430\u0437">${Object.entries(xr).map(([a,o])=>`<button data-act="gas" data-v="${a}" data-lock aria-pressed="${s.g===a}">${o}</button>`).join("")}</div>
      <button class="link" data-act="master" data-lock>${e.save.recipes[t.mat+t.t]?"\u0412\u0437\u044F\u0442\u044C \u0440\u0435\u0436\u0438\u043C \u0438\u0437 \u0436\u0443\u0440\u043D\u0430\u043B\u0430":"\u0421\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0430"}</button>`,this.btn("trial",n?"\u0415\u0449\u0451 \u043F\u0440\u043E\u0431\u0430":"\u041F\u0440\u043E\u0431\u043D\u044B\u0439 \u0440\u0435\u0437",n?.score>=40?"ghost":"main")+(n?.score>=40?this.btn("accept","\u0420\u0435\u0436\u0438\u043C \u0433\u043E\u0442\u043E\u0432"):"")]}load(t){return[`<h2>\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043B\u0438\u0441\u0442\u0430</h2><p>\u041A\u0440\u0430\u043D \u0432\u043E\u0437\u044C\u043C\u0451\u0442 \u043B\u0438\u0441\u0442 \u043F\u0440\u0438\u0441\u043E\u0441\u043A\u0430\u043C\u0438 \u0441\u043E \u0441\u0442\u043E\u043F\u043A\u0438 \xAB\u041C\u0435\u0442\u0430\u043B\u043B\xBB \u0438 \u043F\u043E\u043B\u043E\u0436\u0438\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B \u0441\u0442\u0430\u043D\u043A\u0430.</p><dl><div><dt>\u041B\u0438\u0441\u0442</dt><dd>2600 \xD7 1400 \xD7 ${t.t} \u043C\u043C</dd></div><div><dt>\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B</dt><dd>${nn[t.mat].full}</dd></div></dl>`,this.btn("load","\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043B\u0438\u0441\u0442")]}ready(){let{S:t}=this;return[`<h2>\u041F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 \u0433\u043E\u0442\u043E\u0432\u0430</h2>${this.nestSVG()}<dl><div><dt>\u0414\u0435\u0442\u0430\u043B\u0435\u0439</dt><dd>${t.items.length}</dd></div><div><dt>\u0414\u043B\u0438\u043D\u0430 \u0440\u0435\u0437\u0430</dt><dd>${t.plan.cutLen.toFixed(1)} \u043C</dd></div><div><dt>\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u043F\u0440\u043E\u0431\u044B</dt><dd>${t.trial.score} \u0438\u0437 100</dd></div></dl>`,this.btn("cut","\u041D\u0430\u0447\u0430\u0442\u044C \u0440\u0435\u0437\u043A\u0443")]}nestSVG(){let{S:t}=this,e=n=>[t.shape.outline,...t.shape.holes].map(s=>"M"+s.map(([r,a])=>`${((r+n.x)*100).toFixed(1)} ${(-(a+n.y)*100).toFixed(1)}`).join("L")+"Z").join("");return`<svg class="nest" viewBox="-131 -71 262 142" role="img" aria-label="\u0420\u0430\u0441\u043A\u0440\u043E\u0439 \u043B\u0438\u0441\u0442\u0430"><rect x="-130" y="-70" width="260" height="140"/>${t.items.map(n=>`<path data-n fill-rule="evenodd" d="${e(n)}"/>`).join("")}</svg>`}cut(){let{S:t}=this;return[`<h2>\u0418\u0434\u0451\u0442 \u0440\u0435\u0437\u043A\u0430</h2>${this.nestSVG()}<div class="bar" role="progressbar" aria-label="\u0413\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u044C"><i id="bar"></i></div><p class="row"><span id="cnt"></span><span id="eta"></span></p>`,`<div class="seg spd" role="group" aria-label="\u0422\u0435\u043C\u043F">${[1,3,8].map(e=>`<button data-live data-act="speed" data-v="${e}" aria-pressed="${t.speed===e}">\xD7${e}</button>`).join("")}</div>`+this.btn("pause",t.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",t.paused?"main":"stop","data-live")]}progress(t,e,n){let s=wn("#bar");s&&(s.style.transform=`scaleX(${t})`,wn("#cnt").textContent=`\u0413\u043E\u0442\u043E\u0432\u043E ${e} \u0438\u0437 ${this.S.items.length}`,wn("#eta").textContent=`\u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${Math.floor(n/60)}:${String(Math.ceil(n%60)%60).padStart(2,"0")}`,this.el.querySelectorAll("[data-n]").forEach((r,a)=>r.classList.toggle("ok",a<e)))}unload(){let{S:t}=this;return[`<h2>\u0421\u043E\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0435\u0442\u0430\u043B\u0438</h2><p>\u041A\u0430\u0441\u0430\u0439\u0442\u0435\u0441\u044C \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435, \u0438 \u043E\u043D\u0438 \u0443\u043B\u0435\u0442\u044F\u0442 \u0432 \u044F\u0449\u0438\u043A.</p><p class="big"><b id="left">${t.left}</b> \u043D\u0430 \u0441\u0442\u043E\u043B\u0435</p>`,this.btn("collect","\u0421\u043E\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435")]}scrap(){return["<h2>\u041E\u0441\u0442\u0430\u043B\u0441\u044F \u043A\u0430\u0440\u043A\u0430\u0441</h2><p>\u041A\u0440\u0430\u043D \u0441\u043D\u0438\u043C\u0435\u0442 \u0435\u0433\u043E \u0441\u043E \u0441\u0442\u043E\u043B\u0430 \u0438 \u0441\u0431\u0440\u043E\u0441\u0438\u0442 \u0432 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440 \xAB\u041B\u043E\u043C\xBB.</p>",this.btn("scrap","\u041A\u0430\u0440\u043A\u0430\u0441 \u0432 \u043B\u043E\u043C")]}ship(t){return[`<h2>\u042F\u0449\u0438\u043A \u043F\u043E\u043B\u043E\u043D</h2><p>${t.n} \u0448\u0442. \u0434\u043B\u044F \u0437\u0430\u043A\u0430\u0437\u0447\u0438\u043A\u0430 \xAB${t.who}\xBB. \u0420\u043E\u043B\u044C\u0433\u0430\u043D\u0433 \u0443\u0432\u0435\u0437\u0451\u0442 \u044F\u0449\u0438\u043A \u043D\u0430 \u043E\u0442\u0433\u0440\u0443\u0437\u043A\u0443.</p>`,this.btn("ship","\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u044F\u0449\u0438\u043A")]}done(t){let e=this.S.result;return[`<h2>\u0417\u0430\u043A\u0430\u0437 \u0441\u0434\u0430\u043D</h2><div class="sum">${Pu(e.stars)}<b>+${Iu(e.pay)} \u20BD</b></div><dl><div><dt>\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u043A\u0440\u043E\u043C\u043A\u0438</dt><dd>${e.score} \u0438\u0437 100</dd></div><div><dt>\u041F\u0440\u043E\u0431\u043D\u044B\u0445 \u0440\u0435\u0437\u043E\u0432</dt><dd>${e.trials}</dd></div><div><dt>\u0421\u0434\u0430\u043D\u043E \u0437\u0430\u043A\u0430\u0437\u043E\u0432</dt><dd>${this.S.save.done}</dd></div></dl><p class="dim">${e.stars<3?"\u0414\u043B\u044F \u0442\u0440\u0451\u0445 \u0437\u0432\u0451\u0437\u0434 \u043D\u0443\u0436\u043D\u0430 \u043F\u0440\u043E\u0431\u0430 \u043E\u0442 90 \u0431\u0430\u043B\u043B\u043E\u0432.":"\u041E\u0431\u0440\u0430\u0437\u0435\u0446 \u0441\u0442\u043E\u0438\u0442 \u043D\u0430 \u043F\u043E\u043B\u043A\u0435 \u0443 \u0432\u0435\u0440\u0441\u0442\u0430\u043A\u0430."}</p>`,this.btn("next","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043A\u0430\u0437")]}edge(t,e){if(!t)return;let n=t.getContext("2d"),s=t.width,r=t.height,a=nn[this.S.order.mat],o=w=>[w>>16,w>>8&255,w&255],[l,c,h]=o(a.color),d=7,u=()=>(d=d*16807%2147483647)/2147483647;n.fillStyle="#16211e",n.fillRect(0,0,s,r);let p=26,g=146,S=g-p,m=n.createLinearGradient(0,p,0,g);m.addColorStop(0,`rgb(${l},${c},${h})`),m.addColorStop(1,`rgb(${l*.66|0},${c*.66|0},${h*.66|0})`),n.fillStyle=m,n.fillRect(0,p,s,S);let x=e.through?1:.55,E=Math.min(1,e.lag*1.5)*60,T=.12+Math.min(.5,e.heat+e.lag*.4+Math.abs(e.focus)*.06);for(let w=-10;w<s/5+4;w++){let v=w*5+u()*3;n.strokeStyle=u()>.5?`rgba(255,255,255,${T*.6})`:`rgba(20,24,24,${T})`,n.lineWidth=1+u()*2,n.beginPath(),n.moveTo(v+E,p),n.quadraticCurveTo(v+E*.9,p+S*x*.6,v,p+S*x),n.stroke()}if(!e.through){n.fillStyle=`rgb(${l*.42|0},${c*.42|0},${h*.42|0})`,n.beginPath(),n.moveTo(0,g);for(let w=0;w<=s;w+=8)n.lineTo(w,p+S*x+u()*14-7);n.lineTo(s,g),n.fill()}if(e.ox){n.fillStyle=`rgba(50,34,60,${e.ox*.42})`,n.fillRect(0,p,s,S);let w=n.createLinearGradient(0,p,0,p+40);w.addColorStop(0,`rgba(190,120,30,${e.ox*.7})`),w.addColorStop(1,"rgba(60,70,160,0)"),n.fillStyle=w,n.fillRect(0,p,s,40)}if(e.heat>0){let w=n.createLinearGradient(0,p,0,g);w.addColorStop(0,`rgba(90,40,14,${Math.min(.85,e.heat*1.6)})`),w.addColorStop(1,"rgba(40,24,18,.15)"),n.fillStyle=w,n.fillRect(0,p,s,S),n.fillStyle="#16211e";for(let v=0;v<s;v+=26)n.beginPath(),n.arc(v+u()*20,p-2,6+e.heat*26*u(),0,7),n.fill()}if(e.through&&Math.abs(e.focus)>.45){let w=Math.min(34,6+Math.abs(e.focus)*9);for(let v=0;v<w;v++){let _=u()*s,f=5+u()*8*Math.min(3,Math.abs(e.focus));n.fillStyle=`rgb(${l*.5|0},${c*.48|0},${h*.46|0})`,n.beginPath(),n.ellipse(_,g+f*.4,4+u()*4,f,0,0,7),n.fill(),n.fillStyle="rgba(255,255,255,.35)",n.fillRect(_-2,g+2,2,f*.5)}}n.fillStyle="rgba(255,255,255,.75)",n.fillRect(s-96,r-14,80,3),n.font='600 17px "Sofia Sans Condensed", sans-serif',n.textAlign="right",n.fillText("1 \u043C\u043C",s-102,r-8)}#e(){let t=wn("#pad"),e=t.getContext("2d"),n=this.S.own,s=n.raw||[],r=!1,a=()=>{e.clearRect(0,0,560,360),e.strokeStyle="rgba(44,74,64,.16)",e.lineWidth=1;for(let l=40;l<560;l+=40)e.beginPath(),e.moveTo(l,0),e.lineTo(l,360),e.stroke(),l<360&&(e.beginPath(),e.moveTo(0,l),e.lineTo(560,l),e.stroke());s.length<2||(e.beginPath(),s.forEach(([l,c],h)=>e[h?"lineTo":"moveTo"](l,c)),r||e.closePath(),e.strokeStyle="#d2452c",e.lineWidth=5,e.lineJoin="round",e.stroke(),!r&&n.shape&&(e.fillStyle="rgba(210,69,44,.16)",e.fill()))},o=l=>{let c=t.getBoundingClientRect();return[(l.clientX-c.left)/c.width*560,(l.clientY-c.top)/c.height*360]};t.onpointerdown=l=>{t.setPointerCapture(l.pointerId),r=!0,s=[o(l)],n.shape=null,a()},t.onpointermove=l=>{if(!r)return;let c=o(l),h=s[s.length-1];Math.hypot(c[0]-h[0],c[1]-h[1])>5&&(s.push(c),a())},t.onpointerup=t.onpointercancel=()=>{if(!r)return;r=!1,n.raw=s;let l=yp(s.map(([h,d])=>[h,-d]));n.shape=l.shape||null,n.msg=l.error||"\u041A\u043E\u043D\u0442\u0443\u0440 \u043F\u0440\u0438\u043D\u044F\u0442.",wn("#padmsg").textContent=n.msg;let c=this.foot.querySelector("[data-act=ownok]");c.toggleAttribute("data-off",!n.shape),c.disabled=!n.shape,a()},a()}}});function Ac(){if(!fe){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;fe=new i,bs=fe.createGain(),bs.gain.value=Va?.5:0;let t=fe.createDynamicsCompressor();bs.connect(t).connect(fe.destination),Tc=fe.createBuffer(1,fe.sampleRate,fe.sampleRate);let e=Tc.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}fe.state!=="running"&&fe.resume()}function Nu(i){Va=!i,fe&&bs.gain.setTargetAtTime(Va?.5:0,fe.currentTime,.05)}function Zy(i,t,e,n){let s=fe.currentTime;i.gain.setValueAtTime(1e-4,s),i.gain.exponentialRampToValueAtTime(n,s+t),i.gain.exponentialRampToValueAtTime(1e-4,s+t+e)}function zn(i,t=.12,e=.15,n="sine",s,r=0){if(!fe||!Va)return;let a=fe.createOscillator(),o=fe.createGain(),l=fe.currentTime+r;a.type=n,a.frequency.setValueAtTime(i,l),s&&a.frequency.exponentialRampToValueAtTime(s,l+t),o.gain.setValueAtTime(1e-4,l),o.gain.exponentialRampToValueAtTime(e,l+.006),o.gain.exponentialRampToValueAtTime(1e-4,l+t),a.connect(o).connect(bs),a.start(l),a.stop(l+t+.02)}function Ha(i=.2,t=.15,e=2e3,n=.7){if(!fe||!Va)return;let s=fe.createBufferSource(),r=fe.createBiquadFilter(),a=fe.createGain();s.buffer=Tc,s.loop=!0,r.type="bandpass",r.frequency.value=e,r.Q.value=n,Zy(a,.01,i,t),s.connect(r).connect(a).connect(bs),s.start(),s.stop(fe.currentTime+i+.05)}function Ni(i,t){if(!fe)return;let e=kp[i];if(!e){if(t<=0)return;let n=fe.createGain();n.gain.value=0,n.connect(bs),e=kp[i]={g:n};let s=(a,o,l)=>{let c=fe.createOscillator(),h=fe.createGain();c.type=o,c.frequency.value=a,h.gain.value=l,c.connect(h).connect(n),c.start()},r=(a,o,l,c="bandpass")=>{let h=fe.createBufferSource(),d=fe.createBiquadFilter(),u=fe.createGain();h.buffer=Tc,h.loop=!0,d.type=c,d.frequency.value=a,d.Q.value=o,u.gain.value=l,h.connect(d).connect(u).connect(n),h.start()};i==="hum"&&(s(50,"sine",.5),s(100.4,"triangle",.16),r(320,.6,.22,"lowpass")),i==="laser"&&(r(5200,.8,.7),r(1500,2,.35),s(118,"sawtooth",.1)),i==="motor"&&(s(86,"sawtooth",.25),s(173,"triangle",.3),r(700,1.5,.15))}e.v!==t&&(e.v=t,e.g.gain.setTargetAtTime(t,fe.currentTime,.06))}function Gp(i){clearInterval(Ec),Ec=0,i&&(Ac(),Ec=setInterval(()=>{if(document.hidden)return;let t=Lu%3,e=Jy[(Lu/6|0)%4];t?e.forEach(n=>zn(n,.16,.026,"triangle")):zn(e[0]/2,.5,.1,"triangle"),Math.random()<.55&&zn(Ky[Math.random()*7|0],.45,.045,"sine"),Lu++},330))}var fe,bs,Tc,Va,kp,Du,qt,Ec,Lu,Jy,Ky,Uu,Hp=on(()=>{Va=!0,kp={};Du=i=>{fe&&(i?fe.suspend():fe.resume())};qt={click:()=>zn(900,.04,.08,"square"),beep:()=>zn(1320,.09,.09,"square"),bad:()=>{zn(220,.18,.12,"sawtooth"),zn(165,.3,.12,"sawtooth",0,.16)},clank:(i=1)=>{for(let[t,e]of[[523,.1],[1187,.07],[1903,.05],[2870,.03]])zn(t*i*(.97+Math.random()*.06),.18+Math.random()*.25,e,"sine");Ha(.05,.12,3500)},thud:()=>{zn(110,.22,.3,"sine",45),Ha(.08,.1,500)},whoosh:()=>Ha(.35,.1,900,.5),puff:()=>Ha(.9,.22,2600,.4),win:()=>[523,659,784,1047].forEach((i,t)=>zn(i,.35,.11,"triangle",0,t*.11)),breaker:()=>{zn(70,.25,.35,"square",40),Ha(.05,.25,1500)},robot:()=>[880,1320,990,1560].forEach((i,t)=>zn(i,.08,.07,"square",0,t*.09))};Lu=0,Jy=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,207.7,246.9]],Ky=[440,493.9,523.3,587.3,659.3,784,880];Uu=()=>!!Ec});var dM={};function Cr(){let i=innerWidth,t=innerHeight,e=`${i}x${t}@${pn.getPixelRatio()}`;e!==Vp&&(Vp=e,pn.setSize(i,t,!1)),ji.aspect=i/t;let n=document.getElementById("panel").getBoundingClientRect();An=n.width<i*.7?{x:0,y:0,w:n.left,h:t}:{x:0,y:56,w:i,h:Math.max(140,n.top-56)},ji.setViewOffset(i,t,i/2-(An.x+An.w/2),t/2-(An.y+An.h/2),i,t),Rr||_i(em),ts()}function _i(i){em=i,Rr=!1;let t=tm[i],e=An.w/An.h<1&&t.pw?t.pw:t.w;we.t.set(...t.t),we.az=t.az,we.el=t.el,we.d=Math.max(e*innerHeight/(Fc*An.w),t.h*innerHeight/(Fc*An.h))}function nm(i){let t=1-Math.exp(-i*(Rr?14:3.2));ye.t.lerp(we.t,t),ye.az=ve(ye.az,we.az,t),ye.el=ve(ye.el,we.el,t),ye.d=ve(ye.d,we.d,t);let e=Math.cos(ye.el);return ji.position.set(ye.t.x+Math.sin(ye.az)*e*ye.d,ye.t.y+Math.sin(ye.el)*ye.d,ye.t.z+Math.cos(ye.az)*e*ye.d),ji.lookAt(ye.t),Math.abs(we.d-ye.d)+Math.abs(we.az-ye.az)+Math.abs(we.el-ye.el)+ye.t.distanceTo(we.t)>.01}function Fe(i,t=3.6){Ya.textContent=i,Ya.classList.add("show"),Oc=t}function Vu(i,t,e,n=.75,s=.9){let r=i.position.clone(),a=i.quaternion.clone(),o=new En().setFromEuler(e);return Sn(n,l=>{i.position.lerpVectors(r,t,l),i.position.y+=Math.sin(l*Math.PI)*s,i.quaternion.slerpQuaternions(a,o,l)},xi.lin)}async function Wp(i,t,e,n,s){te.setTower(1),Tr.set(!0),await new Promise(r=>{De={j:i,plan:t,t:0,hint:0,ox:e,oy:n,speed:s,resolve:r,n:0,uiT:0}}),Tr.set(!1),await zu(...Sr)}function iM(i){let t=De;if(!t)return;if(j.paused){Qi.set(!1),te.laser(!1),Ni("laser",0);return}t.t+=i*(t.speed||j.speed);let e=Sp(t.plan,t.t,t.hint),n=t.j.d,s=e.k!=="rapid";t.hint=e.i,te.moveTo(t.ox+e.x,t.oy+e.y),te.lift(ve(te.tool.position.y-ti.y,s?n+.014:n+.075,Math.min(1,i*22)));let[r,a]=Lc(t.ox+e.x,t.oy+e.y);Qi.u.uP.value.set(r,ti.y+n,a),Tr.u.uP.value.copy(Qi.u.uP.value),Qi.u.uE.value=e.k==="pierce"?1.35:.9,Qi.set(s),te.laser(s,n,.75+Math.random()*.5),Ni("laser",s?.13:.015);for(let o of t.j.advance(t.t,t.hint,i))o==="part"?(t.n++,qt.clank(.8)):Math.random()<.4&&qt.clank(1.6);(t.uiT-=i)<=0&&(t.uiT=.17,t.main&&ei.progress(Math.min(1,t.t/t.plan.total),t.n,Math.max(0,(t.plan.total-t.t)/j.speed)),Ja()),t.t>=t.plan.total&&(Qi.set(!1),te.laser(!1),Ni("laser",0),De=null,Ja(),t.resolve())}async function qp(i){let t=i.group;le===i&&(le=null),qt.whoosh(),await Vu(t,new P(Ve.scrap[0],.4,Ve.scrap[2]),new un(-1.2,.4,2),.7,1.4),qt.clank(1.3),i.dispose()}function im(i){if(i.userData.gone)return;i.userData.gone=!0,le.release(i.userData.part),mn.attach(i),i.position.y+=.02;let t=wr,e=t.userData,n=e.n++,s=e.top;e.top=Math.min(.36,s+le.d*.55+.004);let r=new P(Ve.crate[0]+(n%2?.2:-.2)+(Math.random()-.5)*.12,Ve.crate[1]+s,Ve.crate[2]+(n%4<2?.2:-.2)+(Math.random()-.5)*.12);qt.whoosh();let a=Vu(i,r,new un(-Math.PI/2+(Math.random()-.5)*.1,(Math.random()-.5)*.1,Math.random()*6),.7,.9).then(()=>{t.attach(i),qt.clank(1+Math.random()*.3),Pc.delete(a)});Pc.add(a),j.left--;let o=document.getElementById("left");o&&(o.textContent=j.left),j.left||Promise.all(Pc).then(()=>{j.phase==="unload"&&Un("scrap","unload")})}function rM(i){j.save.night=i,Uc();let t=rm.k;return document.documentElement.classList.toggle("night",i),qt.click(),Oe.switch.rotation.x=i?.4:-.4,Sn(.8,e=>am(ve(t,i?1:0,e)))}function am(i){rm.k=i,mn.background.lerpColors(Qp,tM,i),jp.intensity=ve(.8,.22,i),ni.intensity=ve(2.7,.35,i),ni.color.setHex(16773336).lerp(new Gt(9417983),i),mn.environmentIntensity=ve(.5,.16,i),eM.forEach(t=>t.intensity=26*i),Oe.lamps.forEach(t=>t.material.color.setHex(i>.5?16769704:12170661)),Oe.glass.color.setRGB(ve(1,.06,i),ve(1,.11,i),ve(1,.2,i))}async function sn(i,t){if(Ac(),ts(),Xp[i]){if(j.busy)return;qt.click(),Bu(!0);try{await Xp[i]()}finally{Bu(!1),ts()}return}let e=j.order;switch(i){case"pick":return qt.click(),Yp({...fc.find(n=>n.id===t)});case"own":return j.own={mat:"steel",t:3},Un("order");case"ownback":return j.own=null,Un("order");case"ownmat":return j.own.mat=t,ei.render();case"ownt":return j.own.t=+t,ei.render();case"ownok":{let n=j.own;return _p(n.shape),j.own=null,Yp({id:"own",who:"\u0421\u0432\u043E\u0439 \u044D\u0441\u043A\u0438\u0437",what:"",part:"sketch",mat:n.mat,t:n.t,n:8,pay:1500})}case"gas":return j.set.g=t,qt.puff(),ei.render();case"master":{let n=j.save.recipes[e.mat+e.t];return j.set=n?{...n}:vu(e.mat,e.t,3),qt.beep(),Fe(n?"\u0411\u0435\u0440\u0443 \u0440\u0435\u0436\u0438\u043C \u0438\u0437 \u0436\u0443\u0440\u043D\u0430\u043B\u0430.":"\u041C\u0430\u0441\u0442\u0435\u0440 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u0430\u043B \u0440\u0435\u0436\u0438\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043D\u0430 \u043F\u0440\u043E\u0431\u0435."),ei.render()}case"accept":return j.busy?void 0:j.set0!==JSON.stringify(j.set)?(qt.bad(),ei.toast("\u0420\u0435\u0436\u0438\u043C \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u043E\u0431\u044B. \u0421\u0434\u0435\u043B\u0430\u0439\u0442\u0435 \u0435\u0449\u0451 \u043E\u0434\u0438\u043D \u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u0440\u0435\u0437.")):(qt.click(),Un("load","load"));case"speed":j.speed=+t,qt.click(),document.querySelectorAll(".spd button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.v===t));return;case"pause":return De?.main?(j.paused=!j.paused,qt.click(),te.setTower(j.paused?0:1),Tr.set(!j.paused),Sn(.15,n=>{te.estop.position.y=1.05-Math.sin(n*3.14)*.02}),ei.render()):void 0;case"next":return j.order=null,j.trial=null,Un("order","home");case"home":return _i("home");case"layout":return Cr();case"night":return rM(!j.save.night);case"mute":return j.save.mute=!j.save.mute,Nu(j.save.mute),Uc(),om();case"help":return document.getElementById("help").showModal()}}function Yp(i){j.order=i,j.shape=gr(i.part),j.own=null,j.trial=null,j.trials=0,j.set={p:2,v:6,f:0,g:"air"},Oe.setStack(i.mat,i.t),Es=3,Un("trial","trial"),Ke.go(2.35,2.05),Fe(`${nn[i.mat].name}, ${i.t} \u043C\u043C. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0431\u0430.`)}function om(){let i=document.querySelector("[data-act=mute]");i.classList.toggle("offed",j.save.mute),i.setAttribute("aria-pressed",j.save.mute)}function lm(i){let t=j.phase;switch(i){case"breaker":return t==="off"?sn("power"):(qt.click(),Fe("\u0420\u0443\u0431\u0438\u043B\u044C\u043D\u0438\u043A \u043F\u043B\u043E\u043C\u0431\u0438\u0440\u043E\u0432\u0430\u043D \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0441\u043C\u0435\u043D\u044B."));case"stack":return t==="load"?sn("load"):(qt.clank(.5),Fe(t==="trial"?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0434\u0431\u0435\u0440\u0451\u043C \u0440\u0435\u0436\u0438\u043C \u043D\u0430 \u043F\u0440\u043E\u0431\u0435.":"\u0417\u0434\u0435\u0441\u044C \u043B\u0435\u0436\u0438\u0442 \u043C\u0435\u0442\u0430\u043B\u043B."));case"scrap":return t==="scrap"?sn("scrap"):(qt.clank(1.2),Fe("\u041B\u043E\u043C \u0443\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u043F\u0435\u0440\u0435\u043F\u043B\u0430\u0432\u043A\u0443."));case"machine":case"hood":case"console":return t==="off"?sn("power"):t==="ready"?sn("cut"):t==="trial"&&!j.trial?sn("trial"):_i(t==="cut"?"cut":"trial");case"estop":return De?.main?sn("pause"):(qt.click(),Fe("\u0421\u0442\u043E\u043F-\u043A\u043D\u043E\u043F\u043A\u0430 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u0430."));case"crate":return t==="ship"?sn("ship"):t==="unload"?sn("collect"):(qt.thud(),Fe("\u042F\u0449\u0438\u043A \u0436\u0434\u0451\u0442 \u0434\u0435\u0442\u0430\u043B\u0438."));case"gas":if(t==="trial"&&!j.busy)return sn("gas",ku[(ku.indexOf(j.set.g)+1)%3]),Fe(xr[j.set.g]+" \u043F\u043E\u0434\u0430\u043D.");qt.puff();return;case"radio":return Gp(!Uu()),Fe(Uu()?"\u041E, \u043C\u043E\u044F \u043B\u044E\u0431\u0438\u043C\u0430\u044F!":"\u0422\u0438\u0448\u0438\u043D\u0430 \u0442\u043E\u0436\u0435 \u0445\u043E\u0440\u043E\u0448\u043E.");case"mug":return Ar.u.uAl.value=1,Sn(2.5,e=>{Ar.u.uAl.value=ve(1,.4,e)}),qt.whoosh(),Fe("\u041A\u043E\u0444\u0435 \u0433\u043E\u0440\u044F\u0447\u0438\u0439. \u041F\u043E\u0442\u043E\u043C.");case"light":return sn("night");case"chiller":return Dc=2.5,qt.whoosh(),Fe("\u0412\u043E\u0434\u0430 22 \xB0C, \u043D\u043E\u0440\u043C\u0430.");case"ext":return qa.set(!0),qt.puff(),_r(.7).then(()=>qa.set(!1)),Fe("\u042D\u0439, \u044D\u0442\u043E \u043D\u0435 \u0438\u0433\u0440\u0443\u0448\u043A\u0430!");case"gate":return sm(),qt.whoosh();case"plant":return Fe("\u0424\u0438\u043A\u0443\u0441 \u043F\u043E\u043C\u043D\u0438\u0442 \u0435\u0449\u0451 \u041B\u0423\u0427-1.");case"poster":return Fe("\u0411\u0435\u0437 \u043E\u0447\u043A\u043E\u0432 \u043A \u0441\u0442\u0430\u043D\u043A\u0443 \u043D\u0435\u043B\u044C\u0437\u044F.");case"shelf":case"scope":return _i("shelf"),Fe(j.save.trophies.length?"\u041E\u0431\u0440\u0430\u0437\u0446\u044B \u0441\u0434\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u043A\u0430\u0437\u043E\u0432.":"\u041F\u043E\u043B\u043A\u0430 \u043F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u0430\u044F.");case"clock":return Fe(new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})+". \u0414\u043E \u043E\u0431\u0435\u0434\u0430 \u0434\u0430\u043B\u0435\u043A\u043E.");case"operator":return Ke.wave=1.6,Fe({off:"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0440\u0443\u0431\u0438\u043B\u044C\u043D\u0438\u043A \u0432 \u0448\u043A\u0430\u0444\u0443.",order:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0437\u0430\u043A\u0430\u0437 \u043D\u0430 \u043F\u0430\u043D\u0435\u043B\u0438.",trial:"\u0428\u0442\u0440\u0438\u0445\u0438 \u0437\u0430\u0433\u043D\u0443\u0442\u044B: \u0441\u0431\u0430\u0432\u044C\u0442\u0435 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C. \u041A\u0430\u043F\u043B\u0438 \u0441\u043D\u0438\u0437\u0443: \u043F\u043E\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0444\u043E\u043A\u0443\u0441.",load:"\u041D\u0443\u0436\u0435\u043D \u043B\u0438\u0441\u0442 \u0441\u043E \u0441\u0442\u043E\u043F\u043A\u0438.",ready:"\u0417\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u043A\u043E\u0436\u0443\u0445 \u0438 \u0440\u0435\u0436\u0435\u043C.",cut:"\u0421\u043C\u043E\u0442\u0440\u0438\u043C \u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0435\u0440\u0435\u0437 \u043A\u043E\u0436\u0443\u0445.",unload:"\u0414\u0435\u0442\u0430\u043B\u0438 \u0432 \u044F\u0449\u0438\u043A!",scrap:"\u041A\u0430\u0440\u043A\u0430\u0441 \u0443\u0431\u0435\u0440\u0451\u0442 \u043A\u0440\u0430\u043D.",ship:"\u042F\u0449\u0438\u043A \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C.",done:"\u0425\u043E\u0440\u043E\u0448\u043E \u043F\u043E\u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0438."}[t],4.5);case"sweeper":return Hu.poke(),qt.robot()}}function cm(i){if($p.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Fu.setFromCamera($p,ji),j.phase==="unload"&&le){let n=Fu.intersectObjects(le.parts.filter(s=>!s.userData.gone),!1)[0];if(n)return{part:n.object}}let t=[...Oe.hits.children,...te.root.children,...te.hood.children,...te.panel.children,...Ke.g.children,...Hu.g.children,...wr.children].filter(n=>n.userData.hit),e=Fu.intersectObjects(t,!1)[0];return e&&{id:e.object.userData.hit}}function cM(){let i=Za;Za=null;let t=cm(i),e=t?.part?"\u0412 \u044F\u0449\u0438\u043A":t&&aM[t.id];kn.style.cursor=e?"pointer":"grab",Nc.classList.toggle("show",!!e),e&&(Nc.textContent=e,Nc.style.transform=`translate(${i.clientX+14}px,${i.clientY+16}px)`)}function Ja(i){let t=j.order;if(!j.on)return Mc(te,{on:!1});!i&&!De||(De?.main||j.phase==="ready"||j.phase==="unload"?Mc(te,{on:!0,title:j.paused?"\u041F\u0410\u0423\u0417\u0410":De?"\u0420\u0415\u0417\u041A\u0410":j.phase==="ready"?"\u0413\u041E\u0422\u041E\u0412":"\u0413\u041E\u0422\u041E\u0412\u041E",right:`${j.set.p.toFixed(1)} \u043A\u0412\u0442  ${j.set.v.toFixed(1)} \u043C/\u043C\u0438\u043D`,part:j.shape,items:j.items,sheet:uc,done:De?De.n:j.phase==="unload"?99:0,head:De&&[te.hx,te.hy],k:De?Math.min(1,De.t/De.plan.total):null}):Mc(te,{on:!0,title:"\u041B\u0423\u0427-7",right:De?"\u043F\u0440\u043E\u0431\u0430":"\u0433\u043E\u0442\u043E\u0432",lines:t?[t.who,`${nn[t.mat].name}, ${t.t} \u043C\u043C`,`${j.set.p.toFixed(1)} \u043A\u0412\u0442, ${xr[j.set.g].toLowerCase()}`,j.trial?`\u041F\u0440\u043E\u0431\u0430: ${j.trial.score}`:"\u041D\u0443\u0436\u043D\u0430 \u043F\u0440\u043E\u0431\u0430"]:["\u0414\u043E\u0431\u0440\u0430\u044F \u0441\u043C\u0435\u043D\u0430!","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0437\u0430\u043A\u0430\u0437"],k:De?Math.min(1,De.t/De.plan.total):null}))}function Wu(i){br+=i,Ep(i),iM(i),le?.u&&De?.j!==le&&le.u.uT.value<le.plan.total+6&&(le.u.uT.value+=i),Ke.update(i),Hu.update(i);for(let r of nM)r.u.uT.value=br;Dc=Math.max(0,Dc-i),j.on&&(Oe.fan.rotation.z-=i*(Dc?26:9));let t=new Date,e=t.getSeconds(),n=t.getMinutes()+e/60;Oe.hands[0].rotation.z=-(t.getHours()%12+n/60)*Math.PI/6,Oe.hands[1].rotation.z=-n*Math.PI/30,Oe.hands[2].rotation.z=-e*Math.PI/30,Oe.curtain.children.forEach((r,a)=>{r.rotation.x=Math.sin(br*.8+a)*.02-(Wa>0?Math.sin(Math.min(1,Wa/1.6)*3.14)*(.9+.1*Math.sin(a*2+br*9)):0)*-1}),Wa>0&&(Wa-=i),Oe.gasLights.forEach((r,a)=>r.material.color.setHex(j.on&&ku[a]===j.set.g?8257434:3820090));let s=!j.busy&&hM[j.phase];Ic.visible=!!s,s&&(Ic.position.set(s[0],s[1]+Math.abs(Math.sin(br*2.6))*.14,s[2]),Ic.rotation.y=br*1.4),Oc>0&&(Oc-=i)<=0&&Ya.classList.remove("show"),dm=nm(i)}function Ka(){if(Za&&cM(),(yu()||De)&&Es<1&&(Es=1),Es>0&&(pn.shadowMap.needsUpdate=!0,Es--),pn.render(mn,ji),Oc>0){Ou.set(Ke.g.position.x,1.75,Ke.g.position.z).project(ji);let i=Ya.offsetWidth/2+8;Ya.style.transform=`translate(${Math.min(An.w-i,Math.max(i,(Ou.x*.5+.5)*innerWidth))}px,${Math.min(An.y+An.h-8,Math.max(An.y+74,(.5-Ou.y*.5)*innerHeight))}px) translate(-50%,-100%)`}}function uM(i){return Ui.size||dm||yu()||De?60:i-fm<45e3?24:10}function mm(i){Qa=requestAnimationFrame(mm);let t=uM(i),e=1e3/t;if(i-Rc<e-1)return;Rc=i-Rc>e*3?i:Rc+e;let n=i-Gu;Gu=i,Wu(Math.min(.1,n/1e3)),Ka(),pm++,t===60&&n<200&&(Cc=ve(Cc,n,.05),Cc>25&&Er>.8&&(Er=Math.max(.8,Er*.82),pn.setPixelRatio(Er),Cr(),Cc=14))}var Qy,Jp,Kp,jy,j,Uc,kn,pn,mn,ji,Qp,tM,jp,ni,eM,Oe,te,Ke,Hu,Qi,Tr,Ar,qa,nM,Ic,wr,le,De,Es,Pc,tm,ye,we,em,Vp,Rr,An,Fc,ei,Un,Bu,Ya,Oc,Lc,Nn,ws,zu,Xp,sM,Wa,sm,rm,ku,aM,Dc,Fu,$p,Ui,$a,Xa,Nc,oM,lM,hm,Zp,um,Za,hM,Ou,br,dm,Gu,Rc,fm,Qa,Er,Cc,pm,ts,Xu,gm=on(()=>{Qn();pp();Ss();Mu();vr();Tu();Up();Eu();Cu();Op();zp();Hp();Qy=new URLSearchParams(location.search),Jp=Qy.has("test"),Kp="mini-laser-factory",jy=()=>{try{return JSON.parse(localStorage.getItem(Kp))||{}}catch{return{}}},j={phase:"off",busy:!1,order:null,shape:null,set:{p:2,v:6,f:0,g:"air"},trial:null,trials:0,speed:1,paused:!1,left:0,own:null,items:[],plan:null,save:{cash:0,done:0,stars:{},trophies:[],recipes:{},night:!1,mute:!1,...jy()}},Uc=()=>{try{localStorage.setItem(Kp,JSON.stringify(j.save))}catch{}},kn=document.getElementById("scene");try{pn=new ac({canvas:kn,antialias:!0,powerPreference:"default"})}catch(i){throw document.body.classList.add("nogl","ready"),i}pn.toneMapping=ba;pn.toneMappingExposure=.88;pn.shadowMap.enabled=!0;pn.shadowMap.type=ds;pn.shadowMap.autoUpdate=!1;mn=new cs,ji=new hn(26,1,.5,120);{let i=new dr(pn);mn.environment=i.fromScene(new cc,.04).texture,i.dispose()}Qp=new Gt(12898502),tM=new Gt(1319199);mn.background=Qp.clone();jp=new ga(16054514,8157800,.8),ni=new ya(16773336,2.7);mn.add(jp,ni,ni.target);ni.position.set(6,11,8);ni.castShadow=!0;ni.shadow.mapSize.set(2048,2048);Object.assign(ni.shadow.camera,{left:-9.5,right:9.5,top:8,bottom:-8,near:1,far:30});ni.shadow.bias=-6e-4;ni.shadow.normalBias=.02;ni.shadow.radius=3;eM=[-3.2,3.4].map(i=>{let t=new Ci(16766362,0,11,1.5);return t.position.set(i,3.3,-2.4),mn.add(t),t}),Oe=Pp(mn),te=Np(mn),Ke=new Sc(mn),Hu=new bc(mn),Qi=new yc,Tr=new Mr({n:14,color:13620432,size:.16,rise:.25,alpha:.16,life:1.3,drift:[0,.1,-.7]}),Ar=new Mr({n:7,size:.07,rise:.16,spread:.03,alpha:.4,life:2.2}),qa=new Mr({n:26,size:.42,rise:.4,spread:.3,life:1.1,alpha:.6,drift:[0,0,1.6]});mn.add(Qi.mesh,Tr.mesh,Ar.mesh,qa.mesh);Ar.u.uP.value.set(5.65,1.05,-3.33);Ar.set(!0);qa.u.uP.value.set(2.6,.95,-3.9);nM=[Qi,Tr,Ar,qa],Ic=new Me().cyl("glow",F.vermil,[.13,0,.24,4],[0,0,0]).build({cast:!1});mn.add(Ic);wr=te.newCrate(),le=null,De=null,Es=3,Pc=new Set;Oe.setStack("steel",3);j.save.trophies.forEach((i,t)=>Oe.addTrophy(i[0],i[1],t));tm={home:{t:[0,1.35,-.3],az:.42,el:.54,w:17.4,h:9.6,pw:11.5},trial:{t:[.65,.95,0],az:.34,el:.72,w:3.7,h:2.2},load:{t:[-2.1,1.35,0],az:.3,el:.5,w:8.4,h:4.6,pw:7},cut:{t:[-.05,1,-.15],az:.34,el:.62,w:4.3,h:2.5},unload:{t:[1.35,.8,.3],az:.2,el:.78,w:6,h:3.4},scrap:{t:[-2,1.1,.8],az:.3,el:.55,w:8.4,h:5,pw:7},ship:{t:[3.1,1.1,-1],az:.16,el:.52,w:6,h:5.4},shelf:{t:[5.1,1.75,-3.7],az:.25,el:.25,w:3,h:2.2}},ye={t:new P(...tm.home.t),az:.95,el:.8,d:34},we={t:ye.t.clone(),az:.42,el:.54,d:24},em="home",Vp="",Rr=!1,An={x:0,y:0,w:1,h:1};Fc=2*Math.tan(26*Math.PI/360);ei=new wc(j,(i,t)=>sn(i,t)),Un=(i,t)=>{j.phase=i,ei.render(),Cr(),t&&_i(t),ts(),Ja(!0)},Bu=i=>{j.busy=i,ei.busy(i)},Ya=document.getElementById("bubble"),Oc=0;Lc=(i,t)=>[ti.x+i,Ve.machine[2]-t],Nn=(i,t,e,n)=>{let s=te.crane,r=[s.x,s.y,s.z];return Ni("motor",.09),Sn(n,a=>{s.set(ve(r[0],i,a),ve(r[1],t,a),ve(r[2],e,a)),s.load&&s.load.position.set(s.x,s.y-s.loadD,s.z)}).then(()=>Ni("motor",0))},ws=async(i,t=1.1)=>{if(Math.abs(te.hoodOpen-i)<.01)return;let e=te.hoodOpen;qt.whoosh(),await Sn(t,n=>te.setHood(ve(e,i,n)),i?xi.io:xi.in),i||qt.thud()},zu=(i,t,e=.7)=>{let n=[te.hx,te.hy],s=te.tool.position.y-ti.y;return Sn(e,r=>{te.moveTo(ve(n[0],i,r),ve(n[1],t,r)),te.lift(ve(s,.12,r))})};Xp={async power(){qt.breaker(),await Sn(.5,i=>{Oe.breaker.rotation.z=ve(Math.PI/2,0,i)},xi.back),j.on=!0,Ni("hum",.05),te.setTower(2),qt.beep(),Un("order","home"),await ws(1),await zu(.6,.5,.6),await zu(...Sr,.7),Fe("\u0421\u0442\u0430\u043D\u043E\u043A \u0433\u043E\u0442\u043E\u0432. \u041A\u0430\u043A\u043E\u0439 \u0431\u0435\u0440\u0451\u043C \u0437\u0430\u043A\u0430\u0437?")},async trial(){j.trials++,Ke.go(1.35,1.5),_i("trial"),le&&await qp(le),await ws(1,.7);let i=j.order,t=vp(),e=_u(t,[{x:0,y:0}],{v:.42,from:[Sr[0]-.8,.4]}),n=bp(i.mat,i.t,j.set);le=new Ba({...gp,t:i.t,mat:i.mat}),le.coupon=!0,le.group.position.set(1.35,1.1,1.5),mn.add(le.group);let[s,r]=Lc(.8,-.38);await Vu(le.group,new P(s,ti.y,r),new un(-Math.PI/2,0,0),.7,.5),qt.clank(),Ke.go(2.35,2.05),Ke.work=1,await ws(0,.8),le.prepare(t,[{x:0,y:0}],e,.15+(100-n.score)/130),le.stuck=!n.through,await Wp(le,e,.8,-.38,1.5),Ke.work=0,await ws(1,.8),j.trial=n,j.set0=JSON.stringify(j.set),n.stars===3?qt.win():n.through?qt.beep():qt.bad(),n.score>=90&&(j.save.recipes[i.mat+i.t]={...j.set},Uc()),ei.render(),Cr(),Fe(n.stars===3?"\u041E\u0442\u043B\u0438\u0447\u043D\u0430\u044F \u043A\u0440\u043E\u043C\u043A\u0430!":n.notes[0].text+" "+n.notes[0].fix,5),Ja(!0),te.setTower(2)},async load(){_i("load"),le&&await qp(le),await ws(1),Ke.go(-2.35,1.6,-2.2);let i=j.order,t=za(i.t),[e,,n]=Ve.stack,s=Oe.stackTop,[r,a]=Lc(0,0);await Nn(e,2.3,n,1.5),await Nn(e,s,n,1.1),qt.puff(),await _r(.25),le=new Ba({...uc,t:i.t,mat:i.mat}),le.group.position.set(e,s-t,n),mn.add(le.group),Oe.stack.children[5].visible=!1,te.crane.load=le.group,te.crane.loadD=t,await Nn(e,2.3,n,1.1),await Nn(r,2.3,a,1.9),await Nn(r,ti.y+t,a,1.2),qt.thud(),qt.clank(.5),await _r(.2),te.crane.load=null,qt.puff(),await Nn(r,2.4,a,.9),Nn(-2.6,2.5,.6,1.5),Oe.stack.children[5].visible=!0,j.items=Mp(j.shape,i.n).items,j.plan=_u(j.shape,j.items,{v:wp(j.set.v),from:Sr}),Fe("\u041B\u0438\u0441\u0442 \u043B\u0451\u0433 \u0440\u043E\u0432\u043D\u043E."),Un("ready","cut")},async cut(){Ke.go(2.35,2.05),Ke.work=1,await ws(0),le.prepare(j.shape,j.items,j.plan,.12+(100-j.trial.score)/130),j.speed=1,j.paused=!1,Un("cut","cut"),Bu(!1);let i=Wp(le,j.plan,0,0,0);De.main=!0,ei.progress(0,0,j.plan.total),await i,Ke.work=0,qt.win(),te.setTower(2),await ws(1),j.left=j.items.length,Un("unload","unload"),Ke.go(2.35,2.35,-2.4),Fe("\u0413\u043E\u0442\u043E\u0432\u043E. \u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E, \u0434\u0435\u0442\u0430\u043B\u0438 \u0435\u0449\u0451 \u0442\u0451\u043F\u043B\u044B\u0435!")},async collect(){for(let i of le.parts)i.userData.gone||(im(i),await _r(.13));await Promise.all(Pc)},async scrap(){_i("scrap"),Ke.go(-2.35,1.6,-2.2);let[i,t]=Lc(0,0),e=ti.y+le.d,[n,,s]=Ve.scrap;await Nn(i,2.3,t,1.3),await Nn(i,e,t,.9),qt.puff(),await _r(.2),te.crane.load=le.group,te.crane.loadD=le.d,await Nn(i,2.2,t,.9),await Nn(n,2.2,s,1.8),await Nn(n,1.1,s,.7),te.crane.load=null,qt.puff();let r=le;le=null;let a=r.group.position.y;await Sn(.5,o=>{r.group.position.y=ve(a,.42,o),r.group.rotation.y=.07*o},xi.bounce),qt.clank(.4),qt.thud(),Nn(-2.6,2.5,.6,1.6),await Sn(.9,o=>{r.group.position.y=.42-.3*o,r.group.scale.set(1-.1*o,1-.12*o,1)}),r.dispose(),Un("ship","ship"),Ke.go(2.6,2.4,1.5)},async ship(){_i("ship"),qt.beep(),Ni("motor",.06);let i=wr,t=i.position.z;Sn(1.4,()=>{}).then(()=>sm()),await Sn(3.4,a=>{i.position.z=ve(t,-5.2,a)},xi.in),Ni("motor",0),i.removeFromParent();let e=j.order,n=j.trial,s=Math.round(e.pay*(.4+.6*n.score/100)/10)*10;j.result={pay:s,stars:n.stars,score:n.score,trials:j.trials},j.save.cash+=s,j.save.done++,e.id!=="own"&&(j.save.stars[e.id]=Math.max(j.save.stars[e.id]||0,n.stars)),sM(e.part)&&(j.save.trophies.push([e.part,e.mat]),j.save.trophies.length>6&&j.save.trophies.shift(),Oe.trophies.clear(),j.save.trophies.forEach((a,o)=>Oe.addTrophy(a[0],a[1],o))),Uc(),qt.win(),Un("done","home"),Ke.wave=2,wr=te.newCrate();let r=Ve.crate[1];wr.position.y=3,await Sn(.8,a=>{wr.position.y=ve(3,r,a)},xi.bounce),qt.thud()}},sM=i=>i in Fa;Wa=0,sm=()=>{Wa=1.6};rm={k:0};ku=["o2","n2","air"];aM={stack:"\u0421\u0442\u043E\u043F\u043A\u0430 \u043C\u0435\u0442\u0430\u043B\u043B\u0430",scrap:"\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440 \u0434\u043B\u044F \u043B\u043E\u043C\u0430",machine:"\u0421\u0442\u0430\u043D\u043E\u043A \xAB\u041B\u0423\u0427-7\xBB",console:"\u041F\u0443\u043B\u044C\u0442",breaker:"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0440\u0443\u0431\u0438\u043B\u044C\u043D\u0438\u043A",gas:"\u0411\u0430\u043B\u043B\u043E\u043D\u044B: \u043A\u0438\u0441\u043B\u043E\u0440\u043E\u0434, \u0430\u0437\u043E\u0442, \u0432\u043E\u0437\u0434\u0443\u0445",radio:"\u0420\u0430\u0434\u0438\u043E",mug:"\u041A\u043E\u0444\u0435",scope:"\u041C\u0438\u043A\u0440\u043E\u0441\u043A\u043E\u043F",light:"\u0421\u0432\u0435\u0442 \u0432 \u0446\u0435\u0445\u0435",chiller:"\u0427\u0438\u043B\u043B\u0435\u0440",ext:"\u041E\u0433\u043D\u0435\u0442\u0443\u0448\u0438\u0442\u0435\u043B\u044C",gate:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u0433\u0440\u0443\u0437\u043A\u0438",plant:"\u0424\u0438\u043A\u0443\u0441",poster:"\u041F\u043B\u0430\u043A\u0430\u0442",shelf:"\u041F\u043E\u043B\u043A\u0430 \u043E\u0431\u0440\u0430\u0437\u0446\u043E\u0432",clock:"\u0427\u0430\u0441\u044B",crate:"\u042F\u0449\u0438\u043A \u0434\u043B\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439",operator:"\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440",sweeper:"\u0420\u043E\u0431\u043E\u0442-\u0443\u0431\u043E\u0440\u0449\u0438\u043A",estop:"\u0410\u0432\u0430\u0440\u0438\u0439\u043D\u044B\u0439 \u0441\u0442\u043E\u043F",hood:"\u041A\u043E\u0436\u0443\u0445"},Dc=0;Fu=new Sa,$p=new rt;Ui=new Map,$a=0,Xa=0,Nc=document.getElementById("tip"),oM=()=>Math.max(26,15*innerHeight/(Fc*An.w)),lM=(i,t)=>{Rr=!0,we.az=Math.min(1.35,Math.max(-.2,we.az-i*.005)),we.el=Math.min(1.35,Math.max(.12,we.el+t*.004))},hm=i=>{Rr=!0,we.d=Math.min(oM(),Math.max(3.2,we.d*i))},Zp=(i,t)=>{Rr=!0;let e=ye.d*Fc/innerHeight,n=Math.cos(ye.az),s=Math.sin(ye.az);we.t.x=Math.min(6,Math.max(-6,we.t.x-i*e*n-t*e*s)),we.t.z=Math.min(4,Math.max(-4,we.t.z+i*e*s-t*e*n))};kn.addEventListener("pointerdown",i=>{kn.setPointerCapture(i.pointerId),Ui.set(i.pointerId,[i.clientX,i.clientY]),Ui.size===1?$a=0:$a=99,Xa=0,Ac(),ts()});kn.addEventListener("pointermove",i=>{let t=Ui.get(i.pointerId);if(!t){i.pointerType==="mouse"&&(Za=i);return}let e=i.clientX-t[0],n=i.clientY-t[1];if(Ui.set(i.pointerId,[i.clientX,i.clientY]),$a+=Math.abs(e)+Math.abs(n),ts(),!($a<7))if(Ui.size===1)(i.buttons&6||i.shiftKey?Zp:lM)(e,n);else{let[s,r]=[...Ui.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Xa&&hm(Xa/a),Xa=a,Zp(e/2,n/2)}});um=i=>{if(Ui.delete(i.pointerId)&&(Xa=0,i.type==="pointerup"&&!Ui.size&&$a<7)){let t=cm(i);t?.part?im(t.part):t&&lm(t.id)}};kn.addEventListener("pointerup",um);kn.addEventListener("pointercancel",um);kn.addEventListener("contextmenu",i=>i.preventDefault());kn.addEventListener("pointerleave",()=>{Za=null,Nc.classList.remove("show")});kn.addEventListener("wheel",i=>{i.preventDefault(),hm(Math.exp(Math.sign(i.deltaY)*Math.min(.2,Math.abs(i.deltaY)*.0014))),ts()},{passive:!1});Za=null;addEventListener("keydown",i=>{if(i.target.closest("input,dialog")||i.ctrlKey||i.metaKey)return;let t=i.code;t==="KeyN"?sn("night"):t==="KeyM"?sn("mute"):t==="KeyH"?sn("home"):t==="KeyP"&&sn("pause")});hM={off:[-1.45,2.35,-3.5],load:[-4.5,1.05,-.2],ready:[2.35,2,1.4],scrap:[-4.5,.95,2.75],ship:[3.6,1.35,1.5]},Ou=new P,br=0,dm=!0;Gu=0,Rc=0,fm=0,Qa=0,Er=Math.min(devicePixelRatio||1,2),Cc=0,pm=0,ts=()=>{fm=performance.now()};Xu=()=>{cancelAnimationFrame(Qa),Gu=performance.now(),Jp||(Qa=requestAnimationFrame(mm))};document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(Qa),Du(!0)):(Du(!1),Xu())});kn.addEventListener("webglcontextlost",i=>{i.preventDefault(),cancelAnimationFrame(Qa)});kn.addEventListener("webglcontextrestored",()=>{Es=3,Xu()});pn.setPixelRatio(Jp?1:Er);te.setTower(0);te.setHood(0);Ja(!0);am(j.save.night?1:0);document.documentElement.classList.toggle("night",j.save.night);Oe.switch.rotation.x=j.save.night?.4:-.4;Nu(j.save.mute);om();Oe.breaker.rotation.z=Math.PI/2;addEventListener("resize",()=>{Cr(),Ka()});Un("off","home");Cr();Wu(.016);Ka();document.body.classList.add("ready");ts();Xu();"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js").catch(()=>{});window.__mlf={S:j,cam:ji,act:sn,touch:lm,look:_i,R:pn,cur:ye,goal:we,info:()=>({calls:pn.info.render.calls,tris:pn.info.render.triangles,frames:pm,dpr:Er}),job:()=>le,cut:()=>De,async step(i,t=1/30){for(let e=0;e<i;e+=t){Wu(t);for(let n=0;n<6;n++)await null}},snap(){Object.assign(ye,{az:we.az,el:we.el,d:we.d}),ye.t.copy(we.t),nm(0),Es=2,Ka(),Ka()}}});var fM=["800 40px","700 40px","600 40px"].map(i=>document.fonts.load(`${i} "Sofia Sans Condensed"`,"\u0426\u0435\u0445 7"));Promise.race([Promise.all(fM),new Promise(i=>setTimeout(i,1500))]).catch(()=>{}).then(()=>Promise.resolve().then(()=>(gm(),dM))).catch(i=>{console.error(i);let t=document.querySelector("#boot p");t&&(t.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0446\u0435\u0445. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
