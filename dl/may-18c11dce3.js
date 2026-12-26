var zh=0,Wl=1,kh=2;var fr=1,Gh=2,Is=3,Wn=0,We=1,Ye=2,Ji=0,Ls=1,Xl=2,ql=3,Yl=4,$i=5;var mn=100,Vh=101,Hh=102,Wh=103,Xh=104,dr=200,Xn=201,qh=202,Yh=203,Kl=204,Ds=205,Kh=206,Zh=207,Ha=208,Jh=209,$h=210,Qh=211,jh=212,tu=213,eu=214,fa=0,da=1,pa=2,Ms=3,Ss=4,ma=5,ga=6,_a=7,Zl=0,nu=1,iu=2,gn=0,Jl=1,$l=2,Ql=3,jl=4,tc=5,ec=6,nc=7;var ic=300,ai=301,Ci=302,pr=303,mr=304,xa=1e3,On=1001,va=1002,fe=1003,Wa=1004;var sc=1005;var He=1006,su=1007;var Qi=1008;var rn=1009,rc=1010,ac=1011,Ns=1012,Xa=1013,Rn=1014,_n=1015,Cn=1016,qa=1017,Ya=1018,ji=1020,oc=35902,lc=35899,cc=1021,hc=1022,Pn=1023,zn=1026,qn=1027,uc=1028,Ka=1029,Pi=1030,Za=1031;var Ja=1033,gr=33776,_r=33777,xr=33778,vr=33779,$a=35840,Qa=35841,ja=35842,to=35843,eo=36196,no=37492,io=37496,so=37488,ro=37489,yr=37490,ao=37491,oo=37808,lo=37809,co=37810,ho=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,_o=37817,xo=37818,vo=37819,yo=37820,Mo=37821,So=36492,bo=36494,To=36495,Eo=36283,wo=36284,Mr=36285,Ao=36286;var $s=2300,ya=2301,ha=2302,Bl=2303,zl=2400,kl=2401,Gl=2402;var ru=3200;var fc=0,au=1,oi="",en="srgb",Xi="srgb-linear",Qs="linear",jt="srgb";var ua=7680;var ou=519,lu=512,cu=513,hu=514,dc=515,uu=516,fu=517,pc=518,mc=519,gc=35044;var Yn="300 es",dn=2e3,js=2001;function rd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ad.Float16Array=Float16Array);function od(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function du(){let s=tr("canvas");return s.style.display="block",s}var ph={},bs=null;function er(...s){let t="THREE."+s.shift();bs?bs("log",t,...s):console.log(t,...s)}function pu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=pu(s);let t="THREE."+s.shift();if(bs)bs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Dt(...s){s=pu(s);let t="THREE."+s.shift();if(bs)bs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Bn(...s){let t=s.join(" ");t in ph||(ph[t]=!0,Ft(...s))}function mu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gu={[fa]:fa,[pa]:ga,[Ss]:Ss,[Ms]:ma,[da]:da,[ga]:pa,[_a]:_a,[ma]:Ms},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,Ma=180/Math.PI;function ts(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[s&255]+Ne[s>>8&255]+Ne[s>>16&255]+Ne[s>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function ld(s,t){return(s%t+t)%t}function gl(s,t,e){return(1-e)*s+e*t}function Ro(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Co(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Co(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function xu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Co(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(f!==x||o!==u||c!==p||h!==g){let d=o*u+c*p+h*g+f*x;d<0&&(u=-u,p=-p,g=-g,x=-x,d=-d);let m=1-l;if(d<.9995){let v=Math.acos(d),E=Math.sin(v);m=Math.sin(m*v)/E,l=Math.sin(l*v)/E,o=o*m+u*l,c=c*m+p*l,h=h*m+g*l,f=f*m+x*l}else{o=o*m+u*l,c=c*m+p*l,h=h*m+g*l,f=f*m+x*l;let v=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=v,c*=v,h*=v,f*=v}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=l*g+h*f+o*p-c*u,t[e+1]=o*g+h*u+c*f-l*p,t[e+2]=c*g+h*p+l*u-o*f,t[e+3]=h*g-l*f-o*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),f=l(r/2),u=o(n/2),p=o(i/2),g=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-o)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*i-l*n),h=2*(l*e-r*i),f=2*(r*n-a*e);return this.x=e+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=i+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new H,mh=new Gn,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c)}set(t,e,n,i,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],x=i[0],d=i[3],m=i[6],v=i[1],E=i[4],M=i[7],w=i[2],b=i[5],_=i[8];return r[0]=a*x+l*v+o*w,r[3]=a*d+l*E+o*b,r[6]=a*m+l*M+o*_,r[1]=c*x+h*v+f*w,r[4]=c*d+h*E+f*b,r[7]=c*m+h*M+f*_,r[2]=u*x+p*v+g*w,r[5]=u*d+p*E+g*b,r[8]=u*m+p*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,p=c*r-a*o,g=e*f+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(l*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*o)*x,t[5]=(i*r-l*e)*x,t[6]=p*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-i*c,i*o,-i*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(t,e)),this}rotate(t){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xl=new Ot,gh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let s={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?Qs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xi]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:gh,fromXYZ:_h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:gh,fromXYZ:_h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),s}var Yt=cd();function ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var os,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=tr("canvas")),os.width=t.width,os.height=t.height;let i=os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hd=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(vl(i[a].image)):r.push(vl(i[a]))}else r=vl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function vl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var ud=0,yl=new H,xe=class s extends kn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=On,i=On,r=He,a=Qi,l=Pn,o=rn,c=s.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ts(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xa:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xa:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xe.DEFAULT_IMAGE=null;xe.DEFAULT_MAPPING=ic;xe.DEFAULT_ANISOTROPY=1;var ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],p=o[5],g=o[9],x=o[2],d=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(p+1)/2,w=(m+1)/2,b=(h+u)/4,_=(f+x)/4,T=(g+d)/4;return E>M&&E>w?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=b/n,r=_/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=T/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=_/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qi=class extends xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fe,this.minFilter=fe,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var si=class extends xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fe,this.minFilter=fe,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,l,o,c,h,f,u,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c,h,f,u,p,g,x,d)}set(t,e,n,i,r,a,l,o,c,h,f,u,p,g,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,g=l*h,x=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=g+p*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,p=o*f,g=c*h,x=c*f;e[0]=u+x*l,e[4]=g*l-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=p*l-g,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,p=o*f,g=c*h,x=c*f;e[0]=u-x*l,e[4]=-a*f,e[8]=g+p*l,e[1]=p+g*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,p=a*f,g=l*h,x=l*f;e[0]=o*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=o*f,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,p=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=x-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*o,p=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,dd)}lookAt(t,e,n){let i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),xi.crossVectors(n,je),xi.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),xi.crossVectors(n,je)),xi.normalize(),zr.crossVectors(je,xi),i[0]=xi.x,i[4]=zr.x,i[8]=je.x,i[1]=xi.y,i[5]=zr.y,i[9]=je.y,i[2]=xi.z,i[6]=zr.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],v=n[3],E=n[7],M=n[11],w=n[15],b=i[0],_=i[4],T=i[8],I=i[12],C=i[1],N=i[5],P=i[9],R=i[13],L=i[2],z=i[6],X=i[10],k=i[14],J=i[3],B=i[7],q=i[11],tt=i[15];return r[0]=a*b+l*C+o*L+c*J,r[4]=a*_+l*N+o*z+c*B,r[8]=a*T+l*P+o*X+c*q,r[12]=a*I+l*R+o*k+c*tt,r[1]=h*b+f*C+u*L+p*J,r[5]=h*_+f*N+u*z+p*B,r[9]=h*T+f*P+u*X+p*q,r[13]=h*I+f*R+u*k+p*tt,r[2]=g*b+x*C+d*L+m*J,r[6]=g*_+x*N+d*z+m*B,r[10]=g*T+x*P+d*X+m*q,r[14]=g*I+x*R+d*k+m*tt,r[3]=v*b+E*C+M*L+w*J,r[7]=v*_+E*N+M*z+w*B,r[11]=v*T+E*P+M*X+w*q,r[15]=v*I+E*R+M*k+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15],v=o*p-c*u,E=l*p-c*f,M=l*u-o*f,w=a*p-c*h,b=a*u-o*h,_=a*f-l*h;return e*(x*v-d*E+m*M)-n*(g*v-d*w+m*b)+i*(g*E-x*w+m*_)-r*(g*M-x*b+d*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],v=e*l-n*a,E=e*o-i*a,M=e*c-r*a,w=n*o-i*l,b=n*c-r*l,_=i*c-r*o,T=h*x-f*g,I=h*d-u*g,C=h*m-p*g,N=f*d-u*x,P=f*m-p*x,R=u*m-p*d,L=v*R-E*P+M*N+w*C-b*I+_*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(l*R-o*P+c*N)*z,t[1]=(i*P-n*R-r*N)*z,t[2]=(x*_-d*b+m*w)*z,t[3]=(u*b-f*_-p*w)*z,t[4]=(o*C-a*R-c*I)*z,t[5]=(e*R-i*C+r*I)*z,t[6]=(d*M-g*_-m*E)*z,t[7]=(h*_-u*M+p*E)*z,t[8]=(a*P-l*C+c*T)*z,t[9]=(n*C-e*P-r*T)*z,t[10]=(g*b-x*M+m*v)*z,t[11]=(f*M-h*b-p*v)*z,t[12]=(l*I-a*N-o*T)*z,t[13]=(e*N-n*I+i*T)*z,t[14]=(x*E-g*w-d*v)*z,t[15]=(h*w-f*E+u*v)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,p=r*h,g=r*f,x=a*h,d=a*f,m=l*f,v=o*c,E=o*h,M=o*f,w=n.x,b=n.y,_=n.z;return i[0]=(1-(x+m))*w,i[1]=(p+M)*w,i[2]=(g-E)*w,i[3]=0,i[4]=(p-M)*b,i[5]=(1-(u+m))*b,i[6]=(d+v)*b,i[7]=0,i[8]=(g+E)*_,i[9]=(d-v)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ls.set(i[0],i[1],i[2]).length(),l=ls.set(i[4],i[5],i[6]).length(),o=ls.set(i[8],i[9],i[10]).length();r<0&&(a=-a),bn.copy(this);let c=1/a,h=1/l,f=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,e.setFromRotationMatrix(bn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,i,r,a,l=dn,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),g,x;if(o)g=r/(a-r),x=a*r/(a-r);else if(l===dn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===js)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,l=dn,o=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),p=-(n+i)/(n-i),g,x;if(o)g=1/(a-r),x=a/(a-r);else if(l===dn)g=-2/(a-r),x=-(a+r)/(a-r);else if(l===js)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new H,bn=new oe,fd=new H(0,0,0),dd=new H(1,1,1),xi=new H,zr=new H,je=new H,xh=new oe,vh=new Gn,Si=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],f=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pd=0,yh=new H,cs=new Gn,Qn=new oe,kr=new H,Ys=new H,md=new H,gd=new Gn,Mh=new H(1,0,0),Sh=new H(0,1,0),bh=new H(0,0,1),Th={type:"added"},_d={type:"removed"},hs={type:"childadded",child:null},Ml={type:"childremoved",child:null},Sl=!0,bl=!0,Vn=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new Si,n=new Gn,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ot}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return yh.copy(t).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Ys,kr,this.up):Qn.lookAt(kr,Ys,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),cs.setFromRotationMatrix(Qn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),hs.child=t,this.dispatchEvent(hs),hs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_d),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));i.material=l}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=t}};Vn.DEFAULT_UP=new H(0,1,0);var Wi=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function Tl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=ld(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Tl(a,r,t+1/3),this.g=Tl(a,r,t),this.b=Tl(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,i),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Yt.workingToColorSpace(Ue.copy(this),t),Math.round(Kt(Ue.r*255,0,255))*65536+Math.round(Kt(Ue.g*255,0,255))*256+Math.round(Kt(Ue.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ue.copy(this),e);let n=Ue.r,i=Ue.g,r=Ue.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(i-r)/f+(i<r?6:0);break;case i:o=(r-n)/f+2;break;case r:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=en){Yt.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,i=Ue.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(zi),Tn.s===0&&(Tn.h=zi.h),zi.s===0&&(zi.h=Tn.h);let n=gl(Tn.h,zi.h,e),i=gl(Tn.s,zi.s,e),r=gl(Tn.l,zi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new $t;$t.NAMES=vu;var Yi=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new H,jn=new H,El=new H,ti=new H,us=new H,fs=new H,Eh=new H,wl=new H,Al=new H,Rl=new H,Cl=new ee,Pl=new ee,Il=new ee,ir=class s{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){En.subVectors(i,e),jn.subVectors(n,e),El.subVectors(t,e);let a=En.dot(En),l=En.dot(jn),o=En.dot(El),c=jn.dot(jn),h=jn.dot(El),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*o-l*h)*u,g=(a*h-l*o)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,i,r,a,l,o){return this.getBarycoord(t,e,n,i,ti)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ti.x),o.addScaledVector(a,ti.y),o.addScaledVector(l,ti.z),o)}static getInterpolatedAttribute(t,e,n,i,r,a){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),jn.subVectors(t,e),En.cross(jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),En.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,l;us.subVectors(i,n),fs.subVectors(r,n),wl.subVectors(t,n);let o=us.dot(wl),c=fs.dot(wl);if(o<=0&&c<=0)return e.copy(n);Al.subVectors(t,i);let h=us.dot(Al),f=fs.dot(Al);if(h>=0&&f<=h)return e.copy(i);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(us,a);Rl.subVectors(t,r);let p=us.dot(Rl),g=fs.dot(Rl);if(g>=0&&p<=g)return e.copy(r);let x=p*c-o*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(fs,l);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return Eh.subVectors(r,i),l=(f-h)/(f-h+(p-g)),e.copy(i).addScaledVector(Eh,l);let m=1/(d+x+u);return a=x*m,l=u*m,e.copy(n).addScaledVector(us,a).addScaledVector(fs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ks),Vr.subVectors(this.max,Ks),ds.subVectors(t.a,Ks),ps.subVectors(t.b,Ks),ms.subVectors(t.c,Ks),!Ll(vd,ds,ps,ms,Vr)))return!1;vi.subVectors(ps,ds),yi.subVectors(ms,ps),ki.subVectors(ds,ms);let e=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-ki.z,ki.y,vi.z,0,-vi.x,yi.z,0,-yi.x,ki.z,0,-ki.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-ki.y,ki.x,0];return Ll(e,ds,ps,ms,Vr)?(Hr.crossVectors(vi,yi),e=[Hr.x,Hr.y,Hr.z],Ll(e,ds,ps,ms,Vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new H,new H,new H,new H,new H,new H,new H,new H],wn=new H,Gr=new bi,ds=new H,ps=new H,ms=new H,vi=new H,yi=new H,ki=new H,Ks=new H,Vr=new H,Hr=new H,Gi=new H,vd=[1,0,0,0,1,0,0,0,1];function Ll(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Gi.fromArray(s,r);let l=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),o=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var _e=new H,Wr=new Vt,yd=0,se=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Co(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_u(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.array)}};var sr=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pn=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=new bi,Zs=new H,Dl=new H,ws=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(Dl)),this.expandByPoint(Zs.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sd=0,fn=new oe,Nl=new Vn,gs=new H,tn=new bi,Js=new bi,Un=new H,Xr=new H,qr=new H,Oe=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,tn.min),qr.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Js.setFromBufferAttribute(l),this.morphTargetsRelative?(Xr.addVectors(tn.min,Js.min),qr.addVectors(tn.max,Js.max),tn.expandByPoint(Xr),tn.expandByPoint(qr)):(tn.expandByPoint(Js.min),tn.expandByPoint(Js.max))}tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Un.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Un));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Un.fromBufferAttribute(l,c),o&&(gs.fromBufferAttribute(t,c),Un.add(gs)),i=Math.max(i,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new se(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new H,o[I]=new H;let h=new H,f=new H,u=new H,p=new Vt,g=new Vt,x=new Vt,d=new H,m=new H;function v(I,C,N){c[I]=c[C]=c[N]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),f.sub(h),u.sub(h),g.sub(p),x.sub(p);let P=1/(g.x*x.y-x.x*g.y);isFinite(P)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(P),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(P),l[I].add(d),l[C].add(d),l[N].add(d),o[I].add(m),o[C].add(m),o[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,C=E.length;I<C;++I){let N=E[I],P=N.start,R=N.count;for(let L=P,z=Math.min(t.count,P+R);L<z;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new H,w=new H,b=new H,_=new H;function T(I){b.fromBufferAttribute(i,I),_.copy(b);let C=l[I];M.copy(C),M.sub(b.multiplyScalar(b.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,C);let P=w.dot(o[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,C=n.count;I<C;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new H,r=new H,a=new H,l=new H,o=new H,c=new H,h=new H,f=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),p=0,g=0;for(let x=0,d=o.length;x<d;x++){l.isInterleavedBufferAttribute?p=o[x]*l.data.stride+l.offset:p=o[x]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new se(u,h,f)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);o.push(p)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(i[o]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ts()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ve=new H,As=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Co(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_u(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.data.array)}},Ul=new H,bd=new H,Td=new Ot,nn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ul.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ul),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Td.getNormalMatrix(t),i=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ed=0,Ki=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Ls,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Ds,this.blendEquation=mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new H,Fl=new H,Yr=new H,Kr=new H,Ea=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fl.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),l=Kr.dot(this.direction),o=-Kr.dot(Yr),c=Kr.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*o-l,u=a*l-o,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u<=-g?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Fl).addScaledVector(Yr,u),p}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),i=ni.dot(ni)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,M=Math.abs(o),w=Math.abs(c),b=Math.abs(h),_,T,I,C,N,P,R,L,z,X,k,J;if(M>=w&&M>=b?(I=o,P=f,z=g,J=m,o>=0?(_=c,T=h,C=u,N=p,R=x,L=d,X=v,k=E):(_=h,T=c,C=p,N=u,R=d,L=x,X=E,k=v)):w>=b?(I=c,P=u,z=x,J=v,c>=0?(_=h,T=o,C=p,N=f,R=d,L=g,X=E,k=m):(_=o,T=h,C=f,N=p,R=g,L=d,X=m,k=E)):(I=h,P=p,z=d,J=E,h>=0?(_=o,T=c,C=f,N=u,R=g,L=x,X=m,k=v):(_=c,T=o,C=u,N=f,R=x,L=g,X=v,k=m)),I===0)return null;let B=_/I,q=T/I,tt=1/I,at=C-B*P,bt=N-q*P,F=R-B*z,K=L-q*z,ot=X-B*J,gt=k-q*J,rt=ot*K-gt*F,St=at*gt-bt*ot,Zt=F*bt-K*at;if(i){if(rt<0||St<0||Zt<0)return null}else if((rt<0||St<0||Zt<0)&&(rt>0||St>0||Zt>0))return null;let Ct=rt+St+Zt;if(Ct===0)return null;let Wt=tt*(rt*P+St*z+Zt*J);return(Ct>0?Wt<0:Wt>0)?null:this.at(Wt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wa=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ah=new oe,Vi=new Ea,Zr=new ws,Rh=new H,Jr=new H,$r=new H,Qr=new H,Ch=new H,Ph=new H,Ih=new H,jr=new Vt,ta=new Vt,ea=new Vt,Ol=new ee,na=new ee,Lh=new H,ia=new H,Se=class extends Vn{constructor(t=new Oe,e=new wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],l=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){na.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(Ol.fromBufferAttribute(a[c],e),l?na.addScaledVector(Ol,f):na.addScaledVector(Ol.sub(n),f))}n.add(na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Zr.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Zr,Rh)===null||Vi.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ah.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let d=u[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),E=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,w=E;M<w;M+=3){let b=l.getX(M),_=l.getX(M+1),T=l.getX(M+2);i=sa(this,m,t,n,c,h,f,b,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let v=l.getX(d),E=l.getX(d+1),M=l.getX(d+2);i=sa(this,a,t,n,c,h,f,v,E,M),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let d=u[g],m=a[d.materialIndex],v=Math.max(d.start,p.start),E=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,w=E;M<w;M+=3){let b=M,_=M+1,T=M+2;i=sa(this,m,t,n,c,h,f,b,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let v=d,E=d+1,M=d+2;i=sa(this,a,t,n,c,h,f,v,E,M),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}}};function wd(s,t,e,n,i,r,a,l){let o;if(t.side===We?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,t.side===Wn,l),o===null)return null;ia.copy(l),ia.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:s}}function sa(s,t,e,n,i,r,a,l,o,c){s.getVertexAttribute("position",l,Jr),s.getVertexAttribute("position",o,$r),s.getVertexAttribute("position",c,Qr);let h=wd(s,t,e,n,Jr,$r,Qr,Lh);if(h){let f=new H;ir.getBarycoord(Lh,Jr,$r,Qr,f),i&&(s.getVertexAttribute("uv",l,jr),s.getVertexAttribute("uv",o,ta),s.getVertexAttribute("uv",c,ea),h.uv=new Vt().addScaledVector(jr,f.x).addScaledVector(ta,f.y).addScaledVector(ea,f.z)),r&&(s.getVertexAttribute("uv1",l,jr),s.getVertexAttribute("uv1",o,ta),s.getVertexAttribute("uv1",c,ea),h.uv1=new Vt().addScaledVector(jr,f.x).addScaledVector(ta,f.y).addScaledVector(ea,f.z)),a&&(s.getVertexAttribute("normal",l,Ch),s.getVertexAttribute("normal",o,Ph),s.getVertexAttribute("normal",c,Ih),h.normal=new H().addScaledVector(Ch,f.x).addScaledVector(Ph,f.y).addScaledVector(Ih,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new H,materialIndex:0};ir.getNormal(Jr,$r,Qr,u.normal),h.face=u,h.barycoord=f}return h}var Aa=class extends xe{constructor(t=null,e=1,n=1,i,r,a,l,o,c=fe,h=fe,f,u){super(null,a,l,o,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Hi=new ws,Ad=new Vt(.5,.5),ra=new H,Zi=class{constructor(t=new nn,e=new nn,n=new nn,i=new nn,r=new nn,a=new nn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn,n=!1){let i=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],v=r[12],E=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-a,p-h,m-g,w-v).normalize(),i[1].setComponents(c+a,p+h,m+g,w+v).normalize(),i[2].setComponents(c+l,p+f,m+x,w+E).normalize(),i[3].setComponents(c-l,p-f,m-x,w-E).normalize(),n)i[4].setComponents(o,u,d,M).normalize(),i[5].setComponents(c-o,p-u,m-d,w-M).normalize();else if(i[4].setComponents(c-o,p-u,m-d,w-M).normalize(),e===dn)i[5].setComponents(c+o,p+u,m+d,w+M).normalize();else if(e===js)i[5].setComponents(o,u,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Ad.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ra.x=i.normal.x>0?t.max.x:t.min.x,ra.y=i.normal.y>0?t.max.y:t.min.y,ra.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dh=new oe,Ra=class s{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(Dh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Zi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ar=class extends xe{constructor(t=[],e=ai,n,i,r,a,l,o,c,h){super(t,e,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ri=class extends xe{constructor(t,e,n=Rn,i,r,a,l=fe,o=fe,c,h=zn,f=1){if(h!==zn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},or=class extends ri{constructor(t,e=Rn,n=ai,i,r,a=fe,l=fe,o,c=zn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lr=class extends xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rs=class s extends Oe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new pn(c,3)),this.setAttribute("normal",new pn(h,3)),this.setAttribute("uv",new pn(f,2));function g(x,d,m,v,E,M,w,b,_,T,I){let C=M/_,N=w/T,P=M/2,R=w/2,L=b/2,z=_+1,X=T+1,k=0,J=0,B=new H;for(let q=0;q<X;q++){let tt=q*N-R;for(let at=0;at<z;at++){let bt=at*C-P;B[x]=bt*v,B[d]=tt*E,B[m]=L,c.push(B.x,B.y,B.z),B[x]=0,B[d]=0,B[m]=b>0?1:-1,h.push(B.x,B.y,B.z),f.push(at/_),f.push(1-q/T),k+=1}}for(let q=0;q<T;q++)for(let tt=0;tt<_;tt++){let at=u+tt+z*q,bt=u+tt+z*(q+1),F=u+(tt+1)+z*(q+1),K=u+(tt+1)+z*q;o.push(at,bt,K),o.push(bt,F,K),J+=6}l.addGroup(p,J,I),p+=J,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cr=class s extends Oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,f=t/l,u=e/o,p=[],g=[],x=[],d=[];for(let m=0;m<h;m++){let v=m*u-a;for(let E=0;E<c;E++){let M=E*f-r;g.push(M,-v,0),x.push(0,0,1),d.push(E/l),d.push(1-m/o)}}for(let m=0;m<o;m++)for(let v=0;v<l;v++){let E=v+c*m,M=v+c*(m+1),w=v+1+c*(m+1),b=v+1+c*m;p.push(E,M,b),p.push(M,w,b)}this.setIndex(p),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(x,3)),this.setAttribute("uv",new pn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function es(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Nh(i))i.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Nh(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Be(s){let t={};for(let e=0;e<s.length;e++){let n=es(s[e]);for(let i in n)t[i]=n[i]}return t}function Nh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Rd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _c(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var yu={clone:es,merge:Be},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(i.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},An=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ca=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _s(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function aa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ei=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends Ei{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case kl:r=t,l=2*e-n;break;case Gl:r=i.length-2,l=e+i[r]-i[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case kl:a=t,o=2*n-e;break;case Gl:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),x=g*g,d=x*g,m=-u*d+2*u*x-u*g,v=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*g+1,E=(-1-p)*d+(1.5+p)*x+.5*g,M=p*d-p*x;for(let w=0;w!==l;++w)r[w]=m*a[h+w]+v*a[c+w]+E*a[o+w]+M*a[f+w];return r}},La=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},Da=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Na=class extends Ei{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(i-e),x=1-g;for(let d=0;d!==l;++d)r[d]=a[c+d]*x+a[o+d]*g;return r}let u=l*2,p=t-1;for(let g=0;g!==l;++g){let x=a[c+g],d=a[o+g],m=p*u+g*2,v=f[m],E=f[m+1],M=t*u+g*2,w=h[M],b=h[M+1],_=Ld(n,e,v,w,i);r[g]=Mu(_,x,E,b,d)}return r}};function Mu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Id(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Ld(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let l=Mu(r,t,e,n,i)-s;if(Math.abs(l)<1e-10)break;let o=Id(r,t,e,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var sn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),aa(t.settings)&&(n.settings={inTangents:_s(t.settings.inTangents,Array),outTangents:_s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case Bl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;aa(this.settings)&&(Uh(this.settings.inTangents,t),Uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;aa(this.settings)&&(Fh(this.settings.inTangents,t),Fh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Dt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Dt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(i!==void 0&&od(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ha,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(i)o=!0;else{let f=l*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[p+g]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,aa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Uh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Fh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=ya;var wi=class extends sn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=$s;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};Ua.prototype.ValueTypeName="color";var Fa=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};Fa.prototype.ValueTypeName="number";var Oa=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(i-e),c=t*l;for(let h=c+l;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-l,a,c,o);return r}},hr=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends sn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=$s;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};Ba.prototype.ValueTypeName="vector";var za=class{constructor(t,e,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Su=new za,ka=class{constructor(t){this.manager=t!==void 0?t:Su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=new H,la=new Gn,Fn=new H,ur=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oa,la,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Fn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Mi=new H,Oh=new Vt,Bh=new Vt,Fe=class extends ur{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Bh),e.subVectors(Bh,Oh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ml*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,e-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ga=class extends ur{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,l=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ri=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Cs=class extends Ta{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var xs=-90,vs=1,Ps=class extends Vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fe(xs,vs,t,e);i.layers=this.layers,this.add(i);let r=new Fe(xs,vs,t,e);r.layers=this.layers,this.add(r);let a=new Fe(xs,vs,t,e);a.layers=this.layers,this.add(a);let l=new Fe(xs,vs,t,e);l.layers=this.layers,this.add(l);let o=new Fe(xs,vs,t,e);o.layers=this.layers,this.add(o);let c=new Fe(xs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Va=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xc="\\[\\]\\.:\\/",Dd=new RegExp("["+xc+"]","g"),vc="[^"+xc+"]",Nd="[^"+xc.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",vc),Fd=/(WCOD+)?/.source.replace("WCOD",Nd),Od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),Bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),zd=new RegExp("^"+Ud+Fd+Od+Bd+"$"),kd=["material","materials","bones","map"],ca=["__proto__","constructor","prototype"],Vl=class{constructor(t,e,n){let i=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dd,"")}static parseTrackName(t){let e=zd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(ca.includes(n)||ca.includes(e.objectIndex)||ca.includes(i)||ca.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Vl;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nx=new Float32Array(1);var Hl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function yc(s,t,e,n){let i=Gd(n);switch(e){case cc:return s*t;case uc:return s*t/i.components*i.byteLength;case Ka:return s*t/i.components*i.byteLength;case Pi:return s*t*2/i.components*i.byteLength;case Za:return s*t*2/i.components*i.byteLength;case hc:return s*t*3/i.components*i.byteLength;case Pn:return s*t*4/i.components*i.byteLength;case Ja:return s*t*4/i.components*i.byteLength;case gr:case _r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xr:case vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:case to:return Math.max(s,16)*Math.max(t,8)/4;case $a:case ja:return Math.max(s,8)*Math.max(t,8)/2;case eo:case no:case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case io:case yr:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case So:case bo:case To:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Eo:case wo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Mr:case Ao:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(s){switch(s){case rn:case rc:return{byteLength:1,components:1};case Ns:case ac:case Cn:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Rn:case Xa:case _n:return{byteLength:4,components:1};case oc:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wu(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hd(s){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,f),o.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let p=0;for(let g=1;g<u.length;g++){let x=u[p],d=u[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,u[p]=d)}u.length=p+1;for(let g=0,x=u.length;g<x;g++){let d=u[g];s.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Gp=`uniform sampler2D dfgLUT;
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
}`,Vp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform float backgroundBlurriness;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:qd,alphamap_pars_fragment:Yd,alphatest_fragment:Kd,alphatest_pars_fragment:Zd,aomap_fragment:Jd,aomap_pars_fragment:$d,batching_pars_vertex:Qd,batching_vertex:jd,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:fp,common:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:_p,emissivemap_pars_fragment:xp,colorspace_fragment:vp,colorspace_pars_fragment:yp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Up,envmap_vertex:Ep,fog_vertex:wp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:kp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Vp,lights_fragment_maps:Hp,lights_fragment_end:Wp,lightprobes_pars_fragment:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:$p,map_particle_fragment:Qp,map_particle_pars_fragment:jp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:_m,packing:xm,premultiplied_alpha_fragment:vm,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:wm,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Gm,worldpos_vertex:Vm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Km,depth_vert:Zm,depth_frag:Jm,distance_vert:$m,distance_frag:Qm,equirect_vert:jm,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:_g,points_frag:xg,shadow_vert:vg,shadow_frag:yg,sprite_vert:Mg,sprite_frag:Sg},Tr=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ar(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rs(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Ji});r.uniforms.tEquirect.value=e;let a=new Se(i,r),l=e.minFilter;return e.minFilter===Qi&&(e.minFilter=He),new Ps(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Lo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Se(new Rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ai||t.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Do(s,t,e){return new Tr(s,{minFilter:Qi,generateMipmaps:t,type:Cn,colorSpace:Xi,depthBuffer:e})}function Fs(s,t,e){return new Hn({name:s,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:We,blending:Ji,depthTest:!1,depthWrite:!1})}function bu(s){return Fs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tu(s){return Fs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bg=256,Eu=256,Tg=512,bc=class{constructor(t){this._cubeMapGenerator=new Lo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ro(6/r),16),bg),l=Math.min(2*a,Eu),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Do(a,!1,!1),n.texture.minFilter=He);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Eg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ai||t.mapping===Ci?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ro(i),Eu),Tg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Do(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Eg(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Zn={basic:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Be([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Be([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Be([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Be([vt.points,vt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Be([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Be([vt.common,vt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Be([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Be([vt.sprite,vt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Be([vt.common,vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Be([vt.lights,vt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Zn.physical={uniforms:Be([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Po={r:0,b:0,g:0},wg=new oe,Xu=new Ot;Xu.set(-1,0,0,0,1,0,0,0,1);function Ag(s,t,e,n,i,r){let a=new $t(0),l=i===!0?0:1,o,c,h=null,f=0,u=null,p=new WeakMap,g=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ai||_===Ci||_===pr||_===mr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(w):b=t.get(b)}return b}function d(w){let b=w.background,_=p.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(w,_));let T=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==T){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new bc(s)),_.renderTarget=g.fromTexture(b,T,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function m(w){let b=!1,_=x(w);_===null?E(a,l):_&&_.isColor&&(E(_,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Se(new Rs(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:es(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xu),c.material.toneMapped=Yt.getTransfer(_.colorSpace)!==jt,(h!==_||f!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new Se(new cr(2,2),new Hn({name:"BackgroundMaterial",uniforms:es(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=Yt.getTransfer(_.colorSpace)!==jt,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==s.toneMapping)&&(o.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null))}function E(w,b){w.getRGB(Po,_c(s)),e.buffers.color.setClear(Po.r,Po.g,Po.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,E(a,l)},render:m,addToRenderList:v,dispose:M}}function Rg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function l(N,P,R,L,z){let X=!1,k=f(N,L,R,P);r!==k&&(r=k,c(r.object)),X=p(N,L,R,z),X&&g(N,L,R,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(N,P,R,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function f(N,P,R,L){let z=L.wireframe===!0,X=n[P.id];X===void 0&&(X={},n[P.id]=X);let k=N.isInstancedMesh===!0?N.id:0,J=X[k];J===void 0&&(J={},X[k]=J);let B=J[R.id];B===void 0&&(B={},J[R.id]=B);let q=B[z];return q===void 0&&(q=u(o()),B[z]=q),q}function u(N){let P=[],R=[],L=[];for(let z=0;z<e;z++)P[z]=0,R[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:L,object:N,attributes:{},index:null}}function p(N,P,R,L){let z=r.attributes,X=P.attributes,k=0,J=R.getAttributes();for(let B in J)if(J[B].location>=0){let tt=z[B],at=X[B];if(at===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(at=N.instanceColor)),tt===void 0||tt.attribute!==at||at&&tt.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function g(N,P,R,L){let z={},X=P.attributes,k=0,J=R.getAttributes();for(let B in J)if(J[B].location>=0){let tt=X[B];tt===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor));let at={};at.attribute=tt,tt&&tt.data&&(at.data=tt.data),z[B]=at,k++}r.attributes=z,r.attributesNum=k,r.index=L}function x(){let N=r.newAttributes;for(let P=0,R=N.length;P<R;P++)N[P]=0}function d(N){m(N,0)}function m(N,P){let R=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;R[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),z[N]!==P&&(s.vertexAttribDivisor(N,P),z[N]=P)}function v(){let N=r.newAttributes,P=r.enabledAttributes;for(let R=0,L=P.length;R<L;R++)P[R]!==N[R]&&(s.disableVertexAttribArray(R),P[R]=0)}function E(N,P,R,L,z,X,k){k===!0?s.vertexAttribIPointer(N,P,R,z,X):s.vertexAttribPointer(N,P,R,L,z,X)}function M(N,P,R,L){x();let z=L.attributes,X=R.getAttributes(),k=P.defaultAttributeValues;for(let J in X){let B=X[J];if(B.location>=0){let q=z[J];if(q===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let tt=q.normalized,at=q.itemSize,bt=t.get(q);if(bt===void 0)continue;let F=bt.buffer,K=bt.type,ot=bt.bytesPerElement,gt=K===s.INT||K===s.UNSIGNED_INT||q.gpuType===Xa;if(q.isInterleavedBufferAttribute){let rt=q.data,St=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Zt=q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Ct=0;Ct<B.locationSize;Ct++)m(B.location+Ct,rt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<B.locationSize;Ct++)d(B.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,F);for(let Ct=0;Ct<B.locationSize;Ct++)E(B.location+Ct,at/B.locationSize,K,tt,St*ot,(Zt+at/B.locationSize*Ct)*ot,gt)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)m(B.location+rt,q.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<B.locationSize;rt++)d(B.location+rt);s.bindBuffer(s.ARRAY_BUFFER,F);for(let rt=0;rt<B.locationSize;rt++)E(B.location+rt,at/B.locationSize,K,tt,at*ot,at/B.locationSize*rt*ot,gt)}}else if(k!==void 0){let tt=k[J];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(B.location,tt);break;case 3:s.vertexAttrib3fv(B.location,tt);break;case 4:s.vertexAttrib4fv(B.location,tt);break;default:s.vertexAttrib1fv(B.location,tt)}}}}v()}function w(){I();for(let N in n){let P=n[N];for(let R in P){let L=P[R];for(let z in L){let X=L[z];for(let k in X)h(X[k].object),delete X[k];delete L[z]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let P=n[N.id];for(let R in P){let L=P[R];for(let z in L){let X=L[z];for(let k in X)h(X[k].object),delete X[k];delete L[z]}}delete n[N.id]}function _(N){for(let P in n){let R=n[P];for(let L in R){let z=R[L];if(z[N.id]===void 0)continue;let X=z[N.id];for(let k in X)h(X[k].object),delete X[k];delete z[N.id]}}}function T(N){for(let P in n){let R=n[P],L=N.isInstancedMesh===!0?N.id:0,z=R[L];if(z!==void 0){for(let X in z){let k=z[X];for(let J in k)h(k[J].object),delete k[J];delete z[X]}delete R[L],Object.keys(R).length===0&&delete n[P]}}}function I(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function Cg(s,t,e){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Pg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Pn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let T=_===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==rn&&_!==_n&&!T&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Ig(s){let t=this,e=null,n=0,i=!1,r=!1,a=new nn,l=new Ot,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||i;return i=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,m=s.get(f);if(!i||g===null||g.length===0||r&&!d)r?h(null):c();else{let v=r?0:n,E=v*4,M=m.clippingState||null;o.value=M,M=h(g,u,E,p);for(let w=0;w!==E;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=o.value,g!==!0||d===null){let m=p+x*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let E=0,M=p;E!==x;++E,M+=4)a.copy(f[E]).applyMatrix4(v,l),a.normal.toArray(d,M),d[M+3]=a.constant}o.value=d,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var wu=256,Lg=3,Dg=20,qu=256,Yu=16,Ng=3,Ug=new H,Fg=new $t,No=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:l=Ug}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,g=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(Fg));let d=new Ps(n,i,h);return d.position.copy(l),d.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wu,Ro(t))}_fromTexture(t,e){t.mapping===ai||t.mapping===Ci?this._setSize(t.image.length===0?wu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Do(t,!1,!1),n=Math.log2(t)-Lg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Do(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Og(),this._integrationMaterial=Bg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yu);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-Ng)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(qu*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Og(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function Bg(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function zg(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function kg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===pr||p===mr)if(t.has(u)){let g=t.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Tr(g.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===pr||p===mr,x=p===ai||p===Ci;if(g||x){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new No(s)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&o(v)?(n===null&&(n=new No(s)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,p){return p===pr?u.mapping=ai:p===mr&&(u.mapping=Ci),u}function o(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Gg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Bn("WebGLRenderer: "+n+" extension not supported."),i}}}function Vg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function l(g){o(g.target)}function o(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",l),delete i[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],s.ARRAY_BUFFER)}function f(g){let x=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let v=x!==null?x.count:d.count-1,E=d.count>=65535?rr:sr,M=new E(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,I=0;T<v;T+=3){let C=_[T+0],N=_[T+1],P=_[T+2];w[I++]=C,w[I++]=N,w[I++]=N,w[I++]=P,w[I++]=P,w[I++]=C}}else{m=d.version;for(let _=0,T=0;_<v;_+=3){let I=_+0,C=_+1,N=_+2;w[T++]=I,w[T++]=C,w[T++]=C,w[T++]=N,w[T++]=N,w[T++]=I}}M.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function u(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in i){let x=i[g].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Hg(s,t,e){let n;function i(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let x=0;for(let d=0;d<p;d++)x+=u[d];e.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Wg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xg(s,t,e){let n=new WeakMap,i=new ee;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let I=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let M=l.attributes.position.count*E,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*f),_=new qi(b,M,w,f);_.type=_n,_.needsUpdate=!0;let T=E*4;for(let C=0;C<f;C++){let N=d[C],P=m[C],R=v[C],L=M*w*4*C;for(let z=0;z<N.count;z++){let X=z*T;p===!0&&(i.fromBufferAttribute(N,z),b[L+X+0]=i.x,b[L+X+1]=i.y,b[L+X+2]=i.z,b[L+X+3]=0),g===!0&&(i.fromBufferAttribute(P,z),b[L+X+4]=i.x,b[L+X+5]=i.y,b[L+X+6]=i.z,b[L+X+7]=0),x===!0&&(i.fromBufferAttribute(R,z),b[L+X+8]=i.x,b[L+X+9]=i.y,b[L+X+10]=i.z,b[L+X+11]=R.itemSize===4?i.w:1)}}u={count:f,texture:_,size:new Vt(M,w)},n.set(l,u),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(s,"morphTargetBaseInfluence",g),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function qg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Yg={[Jl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[jl]:"ACES_FILMIC_TONE_MAPPING",[ec]:"AGX_TONE_MAPPING",[nc]:"NEUTRAL_TONE_MAPPING",[tc]:"CUSTOM_TONE_MAPPING"};function Kg(s,t,e,n,i,r){let a=new Pe(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Oe;h.setAttribute("position",new pn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pn([0,2,0,0,2,0],2));let f=new An({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Se(h,f),p=new Ga(-1,1,1,-1,0,1),g=null,x=null,d=!1,m,v=null,E=[],M=!1,w=performance.now();this.setSize=function(b,_){a.setSize(b,_),l!==null&&l.setSize(b,_),o!==null&&o.setSize(b,_);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;let _=a.width,T=a.height;E.length>0&&l===null&&(l=new Pe(_,T,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),o=new Pe(_,T,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&E.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ri(_,T),r===!0&&(c.format=qn,c.type=ji)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<E.length;C++){let N=E[C];N.setSize&&N.setSize(_,T),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,_){if(d||b.toneMapping===gn&&E.length===0)return!1;if(v=_,_!==null){let T=_.width,I=_.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=gn,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,d=!0;let _=performance.now(),T=(_-w)/1e3;w=_;let I=a,C=l;for(let N=0;N<E.length;N++){let P=E[N];P.enabled!==!1&&(P.render(b,C,I,T),P.needsSwap!==!1&&(I=C,C=C===l?o:l))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,f.defines={},Yt.getTransfer(g)===jt&&(f.defines.SRGB_TRANSFER="");let N=Yg[x];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(u,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ku=new xe,Zu=new ri(1,1),Ju=new or(1),$u=new qi,Qu=new si,ju=new ar,Au=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function Os(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Au[i];if(r===void 0&&(r=new Float32Array(i),Au[i]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,s[a].toArray(r,l)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Fo(s,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Zg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function jg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;Iu.set(n),s.uniformMatrix2fv(this.addr,!1,Iu),Te(e,n)}}function t0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;Pu.set(n),s.uniformMatrix3fv(this.addr,!1,Pu),Te(e,n)}}function e0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;Cu.set(n),s.uniformMatrix4fv(this.addr,!1,Cu),Te(e,n)}}function n0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function i0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function s0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function r0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function a0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function o0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function l0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function c0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function Oo(s){return s.version===0&&(s.compareFunction=mc,s.needsUpdate=!0),s}function h0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Oo(Zu):r=Ku,e.setTexture2D(t||r,i)}function u0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Qu,i)}function f0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Oo(Ju):r=ju,e.setTextureCube(t||r,i)}function d0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||$u,i)}function p0(s){switch(s){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Qg;case 35674:return jg;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return d0}}function m0(s,t){s.uniform1fv(this.addr,t)}function g0(s,t){let e=Os(t,this.size,2);s.uniform2fv(this.addr,e)}function _0(s,t){let e=Os(t,this.size,3);s.uniform3fv(this.addr,e)}function x0(s,t){let e=Os(t,this.size,4);s.uniform4fv(this.addr,e)}function v0(s,t){let e=Os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function y0(s,t){let e=Os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function M0(s,t){let e=Os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function S0(s,t){s.uniform1iv(this.addr,t)}function b0(s,t){s.uniform2iv(this.addr,t)}function T0(s,t){s.uniform3iv(this.addr,t)}function E0(s,t){s.uniform4iv(this.addr,t)}function w0(s,t){s.uniform1uiv(this.addr,t)}function A0(s,t){s.uniform2uiv(this.addr,t)}function R0(s,t){s.uniform3uiv(this.addr,t)}function C0(s,t){s.uniform4uiv(this.addr,t)}function P0(s,t,e){let n=this.cache,i=t.length,r=Fo(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Oo(Zu):a=Ku;for(let l=0;l!==i;++l)e.setTexture2D(t[l]||a,r[l])}function I0(s,t,e){let n=this.cache,i=t.length,r=Fo(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Qu,r[a])}function L0(s,t,e){let n=this.cache,i=t.length,r=Fo(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Oo(Ju):a=ju;for(let l=0;l!==i;++l)e.setTextureCube(t[l]||a,r[l])}function D0(s,t,e){let n=this.cache,i=t.length,r=Fo(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||$u,r[a])}function N0(s){switch(s){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return x0;case 35674:return v0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return T0;case 35669:case 35673:return E0;case 5125:return w0;case 36294:return A0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p0(e.type)}},Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(t,e[l.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Lu(s,t){s.seq.push(t),s.map[t.id]=t}function U0(s,t,e){let n=s.name,i=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),a=Mc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){Lu(e,c===void 0?new Tc(l,s,t):new Ec(l,s,t));break}else{let f=e.map[l];f===void 0&&(f=new wc(l),Lu(e,f)),e=f}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);U0(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Du(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var F0=37297,O0=0;function B0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Nu=new Ot;function z0(s){Yt._getMatrix(Nu,Yt.workingColorSpace,s);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Qs:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Uu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+B0(s.getShaderSource(t),l)}else return r}function k0(s,t){let e=z0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G0={[Jl]:"Linear",[$l]:"Reinhard",[Ql]:"Cineon",[jl]:"ACESFilmic",[ec]:"AgX",[nc]:"Neutral",[tc]:"Custom"};function V0(s,t){let e=G0[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new H;function H0(){Yt.getLuminanceCoefficients(Io);let s=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function X0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:l}}return e}function br(s){return s!==""}function Fu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ou(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(s){return s.replace(Y0,K0)}function K0(s,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ac(e)}var Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(s){return s.replace(Z0,J0)}function J0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $0={[fr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Q0(s){return $0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j0={[Ci]:"ENVMAP_MODE_REFRACTION"};function t_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":j0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e_={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[nu]:"ENVMAP_BLENDING_MIX",[iu]:"ENVMAP_BLENDING_ADD"};function n_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":e_[s.combine]||"ENVMAP_BLENDING_NONE"}function i_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Q0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t_(e),f=n_(e),u=W0(e),p=X0(r),g=i.createProgram(),x,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),d.length>0&&(d+=`
`)):(x=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),d=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==gn?V0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,k0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),a=Ac(a),a=Fu(a,e),a=Ou(a,e),l=Ac(l),l=Fu(l,e),l=Ou(l,e),a=Bu(a),l=Bu(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Yn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+x+a,E=m+d+l,M=Du(i,i.VERTEX_SHADER,v),w=Du(i,i.FRAGMENT_SHADER,E);i.attachShader(g,M),i.attachShader(g,w),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(C){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(g)||"",P=i.getShaderInfoLog(M)||"",R=i.getShaderInfoLog(w)||"",L=N.trim(),z=P.trim(),X=R.trim(),k=!0,J=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,w);else{let B=Uu(i,M,"vertex"),q=Uu(i,w,"fragment");Dt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+B+`
`+q)}else L!==""?Ft("WebGLProgram: Program Info Log:",L):(z===""||X==="")&&(J=!1);J&&(C.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:x},fragmentShader:{log:X,prefix:d}})}i.deleteShader(M),i.deleteShader(w),_=new Us(i,g),T=q0(i,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(g,F0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var s_=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};function r_(s){return s===Pi||s===yr||s===Mr}function a_(s,t,e,n,i,r){let a=new nr,l=new Rc,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return o.add(_),_===0?"uv":`uv${_}`}function g(_,T,I,C,N,P){let R=C.fog,L=N.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||z,X),J=u[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&Ft("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=q!==void 0?q.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let bt,F,K,ot;if(J){let xt=Zn[J];bt=xt.vertexShader,F=xt.fragmentShader}else{bt=_.vertexShader,F=_.fragmentShader;let xt=l.getVertexShaderStage(_),kt=l.getFragmentShaderStage(_);l.update(_,xt,kt),K=xt.id,ot=kt.id}let gt=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),St=N.isInstancedMesh===!0,Zt=N.isBatchedMesh===!0,Ct=!!_.map,Wt=!!_.matcap,le=!!k,Xt=le&&k.isPMREMTexture===!0,Re=!!_.aoMap,de=!!_.lightMap,ln=!!_.bumpMap&&_.wireframe===!1,ce=!!_.normalMap,yn=!!_.displacementMap,Ce=!!_.emissiveMap,Qe=!!_.metalnessMap,cn=!!_.roughnessMap,hn=_.anisotropy>0,O=_.clearcoat>0,un=_.diffuseRoughness>0,he=_.dispersion>0,ue=_.retroreflectivity>0,ut=_.iridescence>0,ye=_.sheen>0,It=_.transmission>0,Bt=hn&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,y=O&&!!_.clearcoatNormalMap,G=O&&!!_.clearcoatRoughnessMap,nt=un&&!!_.diffuseRoughnessMap,j=ut&&!!_.iridescenceMap,ct=ut&&!!_.iridescenceThicknessMap,ft=ye&&!!_.sheenColorMap,$=ye&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ht=!!_.specularColorMap,Tt=!!_.specularIntensityMap,D=It&&!!_.transmissionMap,Z=It&&!!_.thicknessMap,it=!!_.gradientMap,lt=!!_.alphaMap,mt=_.alphaTest>0,_t=!!_.alphaHash,Lt=!!_.extensions,st=gn;_.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(st=s.toneMapping);let zt=Xt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Rt={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:bt,fragmentShader:F,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:Zt,batchingColor:Zt&&N._colorsTexture!==null,instancing:St,instancingColor:St&&N.instanceColor!==null,instancingMorph:St&&N.morphTexture!==null,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:Wt,envMap:le,envMapMode:le&&k.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?zt.length-1:null,envMapSize:Xt?zt[0].width:null,aoMap:Re,lightMap:de,bumpMap:ln,normalMap:ce,displacementMap:yn,emissiveMap:Ce,normalMapObjectSpace:ce&&_.normalMapType===au,normalMapTangentSpace:ce&&_.normalMapType===fc,packedNormalMap:ce&&_.normalMapType===fc&&r_(_.normalMap.format),metalnessMap:Qe,roughnessMap:cn,anisotropy:hn,anisotropyMap:Bt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:un,diffuseRoughnessMap:nt,dispersion:he,retroreflection:ue,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:ye,sheenColorMap:ft,sheenRoughnessMap:$,specularMap:Q,specularColorMap:ht,specularIntensityMap:Tt,transmission:It,transmissionMap:D,thicknessMap:Z,gradientMap:it,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:mt,alphaHash:_t,combine:_.combine,mapUv:Ct&&p(_.map.channel),aoMapUv:Re&&p(_.aoMap.channel),lightMapUv:de&&p(_.lightMap.channel),bumpMapUv:ln&&p(_.bumpMap.channel),normalMapUv:ce&&p(_.normalMap.channel),displacementMapUv:yn&&p(_.displacementMap.channel),emissiveMapUv:Ce&&p(_.emissiveMap.channel),metalnessMapUv:Qe&&p(_.metalnessMap.channel),roughnessMapUv:cn&&p(_.roughnessMap.channel),anisotropyMapUv:Bt&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(_.sheenRoughnessMap.channel),specularMapUv:Q&&p(_.specularMap.channel),specularColorMapUv:ht&&p(_.specularColorMap.channel),specularIntensityMapUv:Tt&&p(_.specularIntensityMap.channel),transmissionMapUv:D&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:lt&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ce||hn),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ct||lt),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:at,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&Yt.getTransfer(_.map.colorSpace)===jt,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(_.emissiveMap.colorSpace)===jt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ye,flipSided:_.side===We,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Lt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&_.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=o.has(1),Rt.vertexUv2s=o.has(2),Rt.vertexUv3s=o.has(3),o.clear(),Rt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)T.push(I),T.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(d(T,_),m(T,_)),T.push(_.customProgramCacheKey),T.join()}function d(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=u[_.type],I;if(T){let C=Zn[T];I=yu.clone(C.uniforms)}else I=_.uniforms;return I}function E(_,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new i_(s,T,_,i),c.push(I),h.set(T,I)),I}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){l.remove(_)}function b(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function o_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function l_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ku(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Gu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,x,d,m){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:m},s[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=d,v.group=m),t++,v}function o(u,p,g,x,d,m,v){v.reversedDepth===!0&&(d=-d);let E=l(u,p,g,x,d,m);g.transmission>0?n.push(E):g.transparent===!0?i.push(E):e.push(E)}function c(u,p,g,x,d,m){let v=l(u,p,g,x,d,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||l_),n.length>1&&n.sort(p||ku),i.length>1&&i.sort(p||ku)}function f(){for(let u=t,p=s.length;u<p;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:f,sort:h}}function c_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Gu,s.set(n,[a])):i>=r.length?(a=new Gu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function h_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new $t};break;case"SpotLight":e={position:new H,direction:new H,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function u_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var f_=0;function d_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function p_(s){let t=new h_,e=u_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,r=new oe,a=new oe;function l(c){let h=0,f=0,u=0,p=0,g=0,x=0,d=0,m=0,v=0,E=0,M=0,w=0,b=0,_=0,T=0,I=0;c.sort(d_);for(let N=0,P=c.length;N<P;N++){let R=c[N],L=R.color,z=R.intensity,X=R.distance,k=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Pi?k=R.shadow.map.texture:k=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*z,f+=L.g*z,u+=L.b*z;else if(R.isSunLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,q=e.get(R);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=k;let tt=B.getViewportCount();for(let at=0;at<tt;at++)n.sunShadowMatrix[x+at]=B.getMatrix(at),n.sunShadowCascade[x+at]=B._cascadeData[at];x+=tt,g++}n.sun[p]=J,p++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,q=e.get(R);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=R.shadow.matrix,w++}n.directional[d]=J,d++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(L).multiplyScalar(z),J.distance=X,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[v]=J;let B=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,B.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[v]=B.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=k,_++}v++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy(L).multiplyScalar(z),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=J,E++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let B=R.shadow,q=e.get(R);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=J,m++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(z),J.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[M]=J,M++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==E||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=d,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,C.sunLength=p,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=E,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=T,n.version=f_++)}function o(c,h){let f=0,u=0,p=0,g=0,x=0,d=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),u++}else if(M.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:l,setupView:o,state:n}}function Vu(s){let t=new p_(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function l(f){n.push(f)}function o(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function m_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),l;return a===void 0?(l=new Vu(s),t.set(i,[l])):r>=a.length?(l=new Vu(s),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`,x_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],v_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Hu=new oe,Sr=new H,Sc=new H;function y_(s,t,e){let n=new Zi,i=new Vt,r=new Vt,a=new ee,l=new Ca,o=new Pa,c={},h=e.maxTextureSize,f={[Wn]:We,[We]:Wn,[Ye]:Ye},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:g_,fragmentShader:__}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let m=this.type;this.render=function(b,_,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Gh&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=m!==this.type;R&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=b.length;L<z;L++){let X=b[L],k=X.shadow;if(k===void 0){Ft("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let J=k.getFrameExtents();i.multiply(J),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,k.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Is){if(X.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Pe(i.x,i.y,{format:Pi,type:Cn,minFilter:He,magFilter:He,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new ri(i.x,i.y,_n),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=zn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=fe,k.map.depthTexture.magFilter=fe}else X.isPointLight?(k.map=new Tr(i.x),k.map.depthTexture=new or(i.x,Rn)):(k.map=new Pe(i.x,i.y),k.map.depthTexture=new ri(i.x,i.y,Rn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=zn,this.type===fr?(k.map.depthTexture.compareFunction=B?pc:dc,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=fe,k.map.depthTexture.magFilter=fe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,T);let tt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let at=0;at<q;at++){let bt=k.getCamera(at);if(X.isPointLight){let F=k.camera,K=k.matrix,ot=X.distance||F.far;ot!==F.far&&(F.far=ot,F.updateProjectionMatrix()),Sr.setFromMatrixPosition(X.matrixWorld),F.position.copy(Sr),Sc.copy(F.position),Sc.add(x_[at]),F.up.copy(v_[at]),F.lookAt(Sc),F.updateMatrixWorld(),K.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Hu.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Hu,F.coordinateSystem,F.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,at),s.clear();else{at===0&&(s.setRenderTarget(k.map),s.clear());let F=k.getViewport(at);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),P.viewport(a)}n=k.getFrustum(at),M(_,T,bt,X,tt,this.type)}k.isPointLightShadow!==!0&&this.type===Is&&v(k,T),k.needsUpdate=!1}m=this.type,d.needsUpdate=!1,s.setRenderTarget(I,C,N)};function v(b,_){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Pe(i.x,i.y,{format:Pi,type:Cn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,T,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,T,p,x,null)}function E(b,_,T,I){let C=null,N=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)C=N;else if(C=T.isPointLight===!0?o:l,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=C.uuid,R=_.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let z=L[R];z===void 0&&(z=C.clone(),L[R]=z,_.addEventListener("dispose",w)),C=z}if(C.visible=_.visible,C.wireframe=_.wireframe,I===Is?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=s.properties.get(C);P.light=T}return C}function M(b,_,T,I,C,N){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Is)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let L=t.update(b),z=b.material;if(Array.isArray(z)){let X=L.groups;for(let k=0,J=X.length;k<J;k++){let B=X[k],q=z[B.materialIndex];if(q&&q.visible){let tt=E(b,q,I,N);b.onBeforeShadow(s,b,_,T,L,tt,B),s.renderBufferDirect(T,null,L,tt,b,B),b.onAfterShadow(s,b,_,T,L,tt,B)}}}else if(z.visible){let X=E(b,z,I,N);b.onBeforeShadow(s,b,_,T,L,X,null),s.renderBufferDirect(T,null,L,X,b,null),b.onAfterShadow(s,b,_,T,L,X,null)}}let R=b.children;for(let L=0,z=R.length;L<z;L++)M(R[L],_,T,I,C,N)}function w(b){b.target.removeEventListener("dispose",w);for(let T in c){let I=c[T],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function M_(s,t){function e(){let D=!1,Z=new ee,it=null,lt=new ee(0,0,0,0);return{setMask:function(mt){it!==mt&&!D&&(s.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){D=mt},setClear:function(mt,_t,Lt,st,zt){zt===!0&&(mt*=st,_t*=st,Lt*=st),Z.set(mt,_t,Lt,st),lt.equals(Z)===!1&&(s.clearColor(mt,_t,Lt,st),lt.copy(Z))},reset:function(){D=!1,it=null,lt.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,it=null,lt=null,mt=null;return{setReversed:function(_t){if(Z!==_t){let Lt=t.get("EXT_clip_control");_t?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),Z=_t;let st=mt;mt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(_t){_t?rt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(_t){it!==_t&&!D&&(s.depthMask(_t),it=_t)},setFunc:function(_t){if(Z&&(_t=gu[_t]),lt!==_t){switch(_t){case fa:s.depthFunc(s.NEVER);break;case da:s.depthFunc(s.ALWAYS);break;case pa:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case Ss:s.depthFunc(s.EQUAL);break;case ma:s.depthFunc(s.GEQUAL);break;case ga:s.depthFunc(s.GREATER);break;case _a:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=_t}},setLocked:function(_t){D=_t},setClear:function(_t){mt!==_t&&(mt=_t,Z&&(_t=1-_t),s.clearDepth(_t))},reset:function(){D=!1,it=null,lt=null,mt=null,Z=!1}}}function i(){let D=!1,Z=null,it=null,lt=null,mt=null,_t=null,Lt=null,st=null,zt=null;return{setTest:function(Rt){D||(Rt?rt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Rt){Z!==Rt&&!D&&(s.stencilMask(Rt),Z=Rt)},setFunc:function(Rt,xt,kt){(it!==Rt||lt!==xt||mt!==kt)&&(s.stencilFunc(Rt,xt,kt),it=Rt,lt=xt,mt=kt)},setOp:function(Rt,xt,kt){(_t!==Rt||Lt!==xt||st!==kt)&&(s.stencilOp(Rt,xt,kt),_t=Rt,Lt=xt,st=kt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){zt!==Rt&&(s.clearStencil(Rt),zt=Rt)},reset:function(){D=!1,Z=null,it=null,lt=null,mt=null,_t=null,Lt=null,st=null,zt=null}}}let r=new e,a=new n,l=new i,o={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,E=null,M=null,w=null,b=null,_=null,T=new $t(0,0,0),I=0,C=!1,N=null,P=null,R=null,L=null,z=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=J>=1):B.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=J>=2);let q=null,tt={},at=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),F=new ee().fromArray(at),K=new ee().fromArray(bt);function ot(D,Z,it,lt){let mt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(D,_t),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<it;Lt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(Z+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return _t}let gt={};gt[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Ms),ce(!1),yn(Wl),rt(s.CULL_FACE),de(Ji);function rt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function St(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Zt(D,Z){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===Z&&u[s.READ_FRAMEBUFFER]===Z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Z),u[s.DRAW_FRAMEBUFFER]=Z,u[s.READ_FRAMEBUFFER]=Z,!0):u[D]===Z?!1:(s.bindFramebuffer(D,Z),u[D]=Z,!0)}function Ct(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function Wt(D,Z){let it=g,lt=!1;if(D){it=p.get(Z),it===void 0&&(it=[],p.set(Z,it));let mt=D.textures;if(it.length!==mt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Lt=mt.length;_t<Lt;_t++)it[_t]=s.COLOR_ATTACHMENT0+_t;it.length=mt.length,lt=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,lt=!0);lt&&s.drawBuffers(it)}function le(D){return x!==D?(s.useProgram(D),x=D,!0):!1}let Xt={[mn]:s.FUNC_ADD,[Vh]:s.FUNC_SUBTRACT,[Hh]:s.FUNC_REVERSE_SUBTRACT};Xt[Wh]=s.MIN,Xt[Xh]=s.MAX;let Re={[dr]:s.ZERO,[Xn]:s.ONE,[qh]:s.SRC_COLOR,[Kl]:s.SRC_ALPHA,[$h]:s.SRC_ALPHA_SATURATE,[Ha]:s.DST_COLOR,[Kh]:s.DST_ALPHA,[Yh]:s.ONE_MINUS_SRC_COLOR,[Ds]:s.ONE_MINUS_SRC_ALPHA,[Jh]:s.ONE_MINUS_DST_COLOR,[Zh]:s.ONE_MINUS_DST_ALPHA,[Qh]:s.CONSTANT_COLOR,[jh]:s.ONE_MINUS_CONSTANT_COLOR,[tu]:s.CONSTANT_ALPHA,[eu]:s.ONE_MINUS_CONSTANT_ALPHA};function de(D,Z,it,lt,mt,_t,Lt,st,zt,Rt){if(D===Ji){d===!0&&(St(s.BLEND),d=!1);return}if(d===!1&&(rt(s.BLEND),d=!0),D!==$i){if(D!==m||Rt!==C){if((v!==mn||w!==mn)&&(s.blendEquation(s.FUNC_ADD),v=mn,w=mn),Rt)switch(D){case Ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xl:s.blendFunc(s.ONE,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ql:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",D);break}E=null,M=null,b=null,_=null,T.set(0,0,0),I=0,m=D,C=Rt}return}mt=mt||Z,_t=_t||it,Lt=Lt||lt,(Z!==v||mt!==w)&&(s.blendEquationSeparate(Xt[Z],Xt[mt]),v=Z,w=mt),(it!==E||lt!==M||_t!==b||Lt!==_)&&(s.blendFuncSeparate(Re[it],Re[lt],Re[_t],Re[Lt]),E=it,M=lt,b=_t,_=Lt),(st.equals(T)===!1||zt!==I)&&(s.blendColor(st.r,st.g,st.b,zt),T.copy(st),I=zt),m=D,C=!1}function ln(D,Z){D.side===Ye?St(s.CULL_FACE):rt(s.CULL_FACE);let it=D.side===We;Z&&(it=!it),ce(it),D.blending===Ls&&D.transparent===!1?de(Ji):de(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let lt=D.stencilWrite;l.setTest(lt),lt&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Qe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(D){N!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),N=D)}function yn(D){D!==zh?(rt(s.CULL_FACE),D!==P&&(D===Wl?s.cullFace(s.BACK):D===kh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),P=D}function Ce(D){D!==R&&(k&&s.lineWidth(D),R=D)}function Qe(D,Z,it){D?(rt(s.POLYGON_OFFSET_FILL),(L!==Z||z!==it)&&(L=Z,z=it,a.getReversed()&&(Z=-Z,it=-it),s.polygonOffset(Z,it))):St(s.POLYGON_OFFSET_FILL)}function cn(D){D?rt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function hn(D){D===void 0&&(D=s.TEXTURE0+X-1),q!==D&&(s.activeTexture(D),q=D)}function O(D,Z,it){it===void 0&&(q===null?it=s.TEXTURE0+X-1:it=q);let lt=tt[it];lt===void 0&&(lt={type:void 0,texture:void 0},tt[it]=lt),(lt.type!==D||lt.texture!==Z)&&(q!==it&&(s.activeTexture(it),q=it),s.bindTexture(D,Z||gt[D]),lt.type=D,lt.texture=Z)}function un(){let D=tt[q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function he(){try{s.compressedTexImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function ut(){try{s.texSubImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function ye(){try{s.texSubImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function It(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function A(){try{s.texStorage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function y(){try{s.texStorage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function G(){try{s.texImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function nt(){try{s.texImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function j(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function ct(D,Z){f[D]!==Z&&(s.pixelStorei(D,Z),f[D]=Z)}function ft(D){F.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),F.copy(D))}function $(D){K.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function Q(D,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let lt=it.get(D);lt===void 0&&(lt=s.getUniformBlockIndex(Z,D.name),s.uniformBlockBinding(Z,lt,lt),it.set(D,lt))}function ht(D,Z,it){let mt=c.get(Z).get(D);o[mt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,it),o[mt]=it)}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,tt={},u={},o={},p=new WeakMap,g=[],x=null,d=!1,m=null,v=null,E=null,M=null,w=null,b=null,_=null,T=new $t(0,0,0),I=0,C=!1,N=null,P=null,R=null,L=null,z=null,F.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:rt,disable:St,bindFramebuffer:Zt,getBoundFramebuffer:Ct,drawBuffers:Wt,useProgram:le,setBlending:de,setMaterial:ln,setFlipSided:ce,setCullFace:yn,setLineWidth:Ce,setPolygonOffset:Qe,setScissorTest:cn,activeTexture:hn,bindTexture:O,unbindTexture:un,compressedTexImage2D:he,compressedTexImage3D:ue,texImage2D:G,texImage3D:nt,pixelStorei:ct,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:A,texStorage3D:y,texSubImage2D:ut,texSubImage3D:ye,compressedTexSubImage2D:It,compressedTexSubImage3D:Bt,scissor:ft,viewport:$,reset:Tt}}function S_(s,t,e,n,i,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return d?new OffscreenCanvas(A,y):tr("canvas")}function v(A,y,G){let nt=1,j=Bt(A);if((j.width>G||j.height>G)&&(nt=G/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(nt*j.width),ft=Math.floor(nt*j.height);u===void 0&&(u=m(ct,ft));let $=y?m(ct,ft):u;return $.width=ct,$.height=ft,$.getContext("2d").drawImage(A,0,0,ct,ft),Ft("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+ft+")."),$}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function E(A){return A.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,y,G,nt,j,ct=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8),G===s.UNSIGNED_SHORT&&ft&&($=ft.R16_EXT),G===s.SHORT&&ft&&($=ft.R16_SNORM_EXT)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),y===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8),G===s.UNSIGNED_SHORT&&ft&&($=ft.RG16_EXT),G===s.SHORT&&ft&&($=ft.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_SHORT&&ft&&($=ft.RGB16_EXT),G===s.SHORT&&ft&&($=ft.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),y===s.RGBA){let Q=ct?Qs:Yt.getTransfer(j);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=Q===jt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&ft&&($=ft.RGBA16_EXT),G===s.SHORT&&ft&&($=ft.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(A,y){let G;return A?y===null||y===Rn||y===ji?G=s.DEPTH24_STENCIL8:y===_n?G=s.DEPTH32F_STENCIL8:y===Ns&&(G=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Rn||y===ji?G=s.DEPTH_COMPONENT24:y===_n?G=s.DEPTH_COMPONENT32F:y===Ns&&(G=s.DEPTH_COMPONENT16),G}function T(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==fe&&A.minFilter!==He?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),x.register(A,y,y)}function C(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function N(A){R(A.target)}function P(A){L(A.target)}function R(A){A.removeEventListener("dispose",N),C(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function L(A){A.removeEventListener("dispose",P),C(A),J(A)}function z(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):R(y))}g.clear(),f.clear()}function X(A){let y=n.get(A);if(y.__webglInit===void 0)return;let G=A.source,nt=p.get(G);if(nt){let j=nt[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(A),Object.keys(nt).length===0&&p.delete(G)}n.remove(A)}function k(A){let y=n.get(A);s.deleteTexture(y.__webglTexture);let G=A.source,nt=p.get(G);delete nt[y.__cacheKey],a.memory.textures--}function J(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&R(G),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let ct=0;ct<y.__webglFramebuffer[j].length;ct++)s.deleteFramebuffer(y.__webglFramebuffer[j][ct]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let nt=A.textures;for(let j=0,ct=nt.length;j<ct;j++){let ft=n.get(nt[j]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(nt[j])}n.remove(A)}let B=0;function q(){B=0}function tt(){return B}function at(A){B=A}function bt(){let A=B;return A>=i.maxTextures&&Ft("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,A}function F(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function K(A,y){let G=n.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let nt=A.image;if(nt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,A,y);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function ot(A,y){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){de(G,A,y);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function gt(A,y){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){de(G,A,y);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function rt(A,y){let G=n.get(A);if(A.version>0&&G.__version!==A.version){ln(G,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}let St={[xa]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[va]:s.MIRRORED_REPEAT},Zt={[fe]:s.NEAREST,[Wa]:s.NEAREST_MIPMAP_NEAREST,[sc]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[su]:s.LINEAR_MIPMAP_NEAREST,[Qi]:s.LINEAR_MIPMAP_LINEAR},Ct={[lu]:s.NEVER,[mc]:s.ALWAYS,[cu]:s.LESS,[dc]:s.LEQUAL,[hu]:s.EQUAL,[pc]:s.GEQUAL,[uu]:s.GREATER,[fu]:s.NOTEQUAL};function Wt(A,y){let G=y.magFilter,nt=y.minFilter;if(y.type===_n&&y.format!==zn&&y.format!==qn&&t.has("OES_texture_float_linear")===!1&&((G!==fe||nt!==fe&&nt!==Wa)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=fe,nt=nt!==fe&&nt!==He&&y.mipmaps.length>0?Wa:fe),s.texParameteri(A,s.TEXTURE_WRAP_S,St[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,St[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,St[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Zt[G]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Zt[nt]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fe||y.minFilter!==sc&&y.minFilter!==Qi||y.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function le(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),I(y));let nt=y.source,j=p.get(nt);j===void 0&&(j={},p.set(nt,j));let ct=F(y);if(ct!==A.__cacheKey){j[ct]===void 0&&(j[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[ct].usedTimes++;let ft=j[A.__cacheKey];ft!==void 0&&(j[A.__cacheKey].usedTimes--,ft.usedTimes===0&&k(y)),A.__cacheKey=ct,A.__webglTexture=j[ct].texture}return G}function Xt(A,y,G){return Math.floor(Math.floor(A/G)/y)}function Re(A,y,G,nt){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,nt,y.data);else{ct.sort((Tt,D)=>Tt.start-D.start);let ft=0;for(let Tt=1;Tt<ct.length;Tt++){let D=ct[ft],Z=ct[Tt],it=D.start+D.count,lt=Xt(Z.start,y.width,4),mt=Xt(D.start,y.width,4);Z.start<=it+1&&lt===mt&&Xt(Z.start+Z.count-1,y.width,4)===lt?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++ft,ct[ft]=Z)}ct.length=ft+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let Tt=0,D=ct.length;Tt<D;Tt++){let Z=ct[Tt],it=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),mt=it%y.width,_t=Math.floor(it/y.width),Lt=lt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(s.TEXTURE_2D,0,mt,_t,Lt,st,G,nt,y.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function de(A,y,G){let nt=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=s.TEXTURE_3D);let j=le(A,y),ct=y.source;e.bindTexture(nt,A.__webglTexture,s.TEXTURE0+G);let ft=n.get(ct);if(ct.version!==ft.__version||j===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=Yt.getPrimaries(Yt.workingColorSpace),zt=y.colorSpace===oi?null:Yt.getPrimaries(y.colorSpace),Rt=y.colorSpace===oi||st===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,i.maxTextureSize);Q=It(y,Q);let ht=r.convert(y.format,y.colorSpace),Tt=r.convert(y.type),D=b(y.internalFormat,ht,Tt,y.normalized,y.colorSpace,y.isVideoTexture);Wt(nt,y);let Z,it=y.mipmaps,lt=y.isVideoTexture!==!0,mt=ft.__version===void 0||j===!0,_t=ct.dataReady,Lt=T(y,Q);if(y.isDepthTexture)D=_(y.format===qn,y.type),mt&&(lt?e.texStorage2D(s.TEXTURE_2D,1,D,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,D,Q.width,Q.height,0,ht,Tt,null));else if(y.isDataTexture)if(it.length>0){lt&&mt&&e.texStorage2D(s.TEXTURE_2D,Lt,D,it[0].width,it[0].height);for(let st=0,zt=it.length;st<zt;st++)Z=it[st],lt?_t&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Tt,Z.data):e.texImage2D(s.TEXTURE_2D,st,D,Z.width,Z.height,0,ht,Tt,Z.data);y.generateMipmaps=!1}else lt?(mt&&e.texStorage2D(s.TEXTURE_2D,Lt,D,Q.width,Q.height),_t&&Re(y,Q,ht,Tt)):e.texImage2D(s.TEXTURE_2D,0,D,Q.width,Q.height,0,ht,Tt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){lt&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,D,it[0].width,it[0].height,Q.depth);for(let st=0,zt=it.length;st<zt;st++)if(Z=it[st],y.format!==Pn)if(ht!==null)if(lt){if(_t)if(y.layerUpdates.size>0){let Rt=yc(Z.width,Z.height,y.format,y.type);for(let xt of y.layerUpdates){let kt=Z.data.subarray(xt*Rt/Z.data.BYTES_PER_ELEMENT,(xt+1)*Rt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,xt,Z.width,Z.height,1,ht,kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Q.depth,ht,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,D,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Q.depth,ht,Tt,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,D,Z.width,Z.height,Q.depth,0,ht,Tt,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{lt&&mt&&e.texStorage2D(s.TEXTURE_2D,Lt,D,it[0].width,it[0].height);for(let st=0,zt=it.length;st<zt;st++)Z=it[st],y.format!==Pn?ht!==null?lt?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,st,D,Z.width,Z.height,0,Z.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?_t&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Tt,Z.data):e.texImage2D(s.TEXTURE_2D,st,D,Z.width,Z.height,0,ht,Tt,Z.data)}else if(y.isDataArrayTexture)if(lt){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Lt,D,Q.width,Q.height,Q.depth),_t)if(y.layerUpdates.size>0){let st=yc(Q.width,Q.height,y.format,y.type);for(let zt of y.layerUpdates){let Rt=Q.data.subarray(zt*st/Q.data.BYTES_PER_ELEMENT,(zt+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,zt,Q.width,Q.height,1,ht,Tt,Rt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,Tt,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,ht,Tt,Q.data);else if(y.isData3DTexture)lt?(mt&&e.texStorage3D(s.TEXTURE_3D,Lt,D,Q.width,Q.height,Q.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,Tt,Q.data)):e.texImage3D(s.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,ht,Tt,Q.data);else if(y.isFramebufferTexture){if(mt)if(lt)e.texStorage2D(s.TEXTURE_2D,Lt,D,Q.width,Q.height);else{let st=Q.width,zt=Q.height;for(let Rt=0;Rt<Lt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,D,st,zt,0,ht,Tt,null),st>>=1,zt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),f.add(y),st.onpaint=kt=>{let ge=kt.changedElements;for(let Mn of f)ge.includes(Mn.image)&&(Mn.needsUpdate=!0)},st.requestPaint();return}let zt;try{zt=st.getElementImageDefaultSize(Q)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;st.requestPaint();return}let Rt=Math.ceil(zt.width),xt=Math.ceil(zt.height);if(Rt===0||xt===0)return;(mt||A.__width!==Rt||A.__height!==xt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,xt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=xt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:Rt,height:xt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(lt&&mt){let st=Bt(it[0]);e.texStorage2D(s.TEXTURE_2D,Lt,D,st.width,st.height)}for(let st=0,zt=it.length;st<zt;st++)Z=it[st],lt?_t&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ht,Tt,Z):e.texImage2D(s.TEXTURE_2D,st,D,ht,Tt,Z);y.generateMipmaps=!1}else if(lt){if(mt){let st=Bt(Q);e.texStorage2D(s.TEXTURE_2D,Lt,D,st.width,st.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,Tt,Q)}else e.texImage2D(s.TEXTURE_2D,0,D,ht,Tt,Q);E(y)&&y.mipmapsAutoUpdate===!0&&M(nt),ft.__version=ct.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ln(A,y,G){if(y.image.length!==6)return;let nt=le(A,y),j=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);let ct=n.get(j);if(j.version!==ct.__version||nt===!0){e.activeTexture(s.TEXTURE0+G);let ft=Yt.getPrimaries(Yt.workingColorSpace),$=y.colorSpace===oi?null:Yt.getPrimaries(y.colorSpace),Q=y.colorSpace===oi||ft===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=y.isCompressedTexture||y.image[0].isCompressedTexture,Tt=y.image[0]&&y.image[0].isDataTexture,D=[];for(let xt=0;xt<6;xt++)!ht&&!Tt?D[xt]=v(y.image[xt],!0,i.maxCubemapSize):D[xt]=Tt?y.image[xt].image:y.image[xt],D[xt]=It(y,D[xt]);let Z=D[0],it=r.convert(y.format,y.colorSpace),lt=r.convert(y.type),mt=b(y.internalFormat,it,lt,y.normalized,y.colorSpace),_t=y.isVideoTexture!==!0,Lt=ct.__version===void 0||nt===!0,st=j.dataReady,zt=T(y,Z);Wt(s.TEXTURE_CUBE_MAP,y);let Rt;if(y.isDepthTexture){if(mt=_(y.format===qn,y.type),Lt)if(_t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let xt=0;xt<6;xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,Z.width,Z.height,0,it,lt,null)}else if(ht){_t&&Lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,mt,Z.width,Z.height);for(let xt=0;xt<6;xt++){Rt=D[xt].mipmaps;for(let kt=0;kt<Rt.length;kt++){let ge=Rt[kt];y.format!==Pn?it!==null?_t?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,0,0,ge.width,ge.height,it,ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,mt,ge.width,ge.height,0,ge.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,0,0,ge.width,ge.height,it,lt,ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,mt,ge.width,ge.height,0,it,lt,ge.data)}}}else{if(Rt=y.mipmaps,_t&&Lt){Rt.length>0&&zt++;let xt=Bt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,D[xt].width,D[xt].height,it,lt,D[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,D[xt].width,D[xt].height,0,it,lt,D[xt].data);for(let kt=0;kt<Rt.length;kt++){let Mn=Rt[kt].image[xt].image;_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,0,0,Mn.width,Mn.height,it,lt,Mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,mt,Mn.width,Mn.height,0,it,lt,Mn.data)}}else{_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,it,lt,D[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,it,lt,D[xt]);for(let kt=0;kt<Rt.length;kt++){let ge=Rt[kt];_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,0,0,it,lt,ge.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,mt,it,lt,ge.image[xt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ct.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ce(A,y,G,nt,j,ct){let ft=r.convert(G.format,G.colorSpace),$=r.convert(G.type),Q=b(G.internalFormat,ft,$,G.normalized,G.colorSpace),ht=n.get(y),Tt=n.get(G);if(Tt.__renderTarget=y,!ht.__hasExternalTextures){let D=Math.max(1,y.width>>ct),Z=Math.max(1,y.height>>ct);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,Q,D,Z,y.depth,0,ft,$,null):e.texImage2D(j,ct,Q,D,Z,0,ft,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ut(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,j,Tt.__webglTexture,0,ue(y)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,j,Tt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function yn(A,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let nt=y.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ct=_(y.stencilBuffer,j),ft=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(y)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(y),ct,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(y),ct,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ct,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,A)}else{let nt=y.textures;for(let j=0;j<nt.length;j++){let ct=nt[j],ft=r.convert(ct.format,ct.colorSpace),$=r.convert(ct.type),Q=b(ct.internalFormat,ft,$,ct.normalized,ct.colorSpace);ut(y)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(y),Q,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(y),Q,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Q,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(A,y,G){let nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let ct=nt?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||ct.width!==y.width||ct.height!==y.height)&&(ct.width=y.width,ct.height=y.height,y.depthTexture.needsUpdate=!0),nt?rt(y.depthTexture,0):K(y.depthTexture,0);let ft=j.__webglTexture,$=ue(y),Q=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ht=y.depthTexture.format===qn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===zn)ut(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,Q,ft,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ht,Q,ft,0);else if(y.depthTexture.format===qn)ut(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,Q,ft,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ht,Q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(A){let y=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=nt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Ce(y.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Ce(y.__webglFramebuffer[0],A,0):Ce(y.__webglFramebuffer,A,0);else if(G){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=s.createRenderbuffer(),yn(y.__webglDepthbuffer[nt],A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),yn(y.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function cn(A,y,G){let nt=n.get(A);y!==void 0&&ce(nt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Qe(A)}function hn(A){let y=A.texture,G=n.get(A),nt=n.get(y);A.addEventListener("dispose",P),I(A);let j=A.textures,ct=A.isWebGLCubeRenderTarget===!0,ft=j.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=y.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[$][Q]=s.createFramebuffer()}else G.__webglFramebuffer[$]=s.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)G.__webglFramebuffer[$]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ft)for(let $=0,Q=j.length;$<Q;$++){let ht=n.get(j[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let Q=j[$];G.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let ht=r.convert(Q.format,Q.colorSpace),Tt=r.convert(Q.type),D=b(Q.internalFormat,ht,Tt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),Z=ue(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,D,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,G.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),yn(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)ce(G.__webglFramebuffer[$][Q],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else ce(G.__webglFramebuffer[$],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let $=0,Q=j.length;$<Q;$++){let ht=j[$],Tt=n.get(ht),D=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Tt.__webglTexture),Wt(D,ht),ce(G.__webglFramebuffer,A,ht,s.COLOR_ATTACHMENT0+$,D,0),E(ht)&&M(D)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),Wt($,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)ce(G.__webglFramebuffer[Q],A,y,s.COLOR_ATTACHMENT0,$,Q);else ce(G.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,$,0);E(y)?M($):y.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Qe(A)}function O(A){let y=A.textures;for(let G=0,nt=y.length;G<nt;G++){let j=y[G];if(E(j)&&j.mipmapsAutoUpdate===!0){let ct=w(A),ft=n.get(j).__webglTexture;e.bindTexture(ct,ft),M(ct),e.unbindTexture()}}}let un=[];function he(A){if(A.samples>0){if(ut(A)===!1){let y=A.textures,G=A.width,nt=A.height,j=s.COLOR_BUFFER_BIT,ct=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=n.get(A),$=y.length>1;if($)for(let ht=0;ht<y.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<y.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Tt=n.get(y[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Tt,0)}s.blitFramebuffer(0,0,G,nt,0,0,G,nt,j,s.NEAREST),o===!0&&(un.length=0,un.push(s.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&un.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<y.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Tt=n.get(y[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&o){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function ue(A){return Math.min(i.maxSamples,A.samples)}function ut(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ye(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function It(A,y){let G=A.colorSpace,nt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Xi&&G!==oi&&(Yt.getTransfer(G)===jt?(nt!==Pn||j!==rn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",G)),y}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=at,this.setTexture2D=K,this.setTexture2DArray=ot,this.setTexture3D=gt,this.setTextureCube=rt,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ut,this.dispose=z}function b_(s,t){function e(n,i=oi){let r,a=Yt.getTransfer(i);if(n===rn)return s.UNSIGNED_BYTE;if(n===qa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return s.UNSIGNED_SHORT_5_5_5_1;if(n===oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===rc)return s.BYTE;if(n===ac)return s.SHORT;if(n===Ns)return s.UNSIGNED_SHORT;if(n===Xa)return s.INT;if(n===Rn)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===Cn)return s.HALF_FLOAT;if(n===cc)return s.ALPHA;if(n===hc)return s.RGB;if(n===Pn)return s.RGBA;if(n===zn)return s.DEPTH_COMPONENT;if(n===qn)return s.DEPTH_STENCIL;if(n===uc)return s.RED;if(n===Ka)return s.RED_INTEGER;if(n===Pi)return s.RG;if(n===Za)return s.RG_INTEGER;if(n===Ja)return s.RGBA_INTEGER;if(n===gr||n===_r||n===xr||n===vr)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Qa||n===ja||n===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===yr||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===no)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===io)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===so)return r.COMPRESSED_R11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yr)return r.COMPRESSED_RG11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===bo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===wo||n===Mr||n===Ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:T_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends kn{constructor(t,e){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",d=new Pc,m={},v=e.getContextAttributes(),E=null,M=null,w=[],b=[],_=new Vt,T=null,I=null,C=new Fe;C.viewport=new ee;let N=new Fe;N.viewport=new ee;let P=[C,N],R=new Va,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let K=w[F];return K===void 0&&(K=new Es,w[F]=K),K.getTargetRaySpace()},this.getControllerGrip=function(F){let K=w[F];return K===void 0&&(K=new Es,w[F]=K),K.getGripSpace()},this.getHand=function(F){let K=w[F];return K===void 0&&(K=new Es,w[F]=K),K.getHandSpace()};function X(F){let K=b.indexOf(F.inputSource);if(K===-1)return;let ot=w[K];ot!==void 0&&(ot.update(F.inputSource,F.frame,c||a),ot.dispatchEvent({type:F.type,data:F.inputSource}))}function k(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",J);for(let F=0;F<w.length;F++){let K=b[F];K!==null&&(b[F]=null,w[F].disconnect(K))}L=null,z=null,d.reset();for(let F in m)delete m[F];if(t.setRenderTarget(E),p=null,u=null,f=null,i=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),I!==null){let F=I.camera;F.fov=I.fov,F.zoom=I.zoom,F.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){l=F,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",k),i.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,gt=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?qn:zn,gt=v.stencil?ji:Rn);let St={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(St),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Pe(u.textureWidth,u.textureHeight,{format:Pn,type:rn,depthTexture:new ri(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Pe(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),bt.setContext(i),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(F){for(let K=0;K<F.removed.length;K++){let ot=F.removed[K],gt=b.indexOf(ot);gt>=0&&(b[gt]=null,w[gt].disconnect(ot))}for(let K=0;K<F.added.length;K++){let ot=F.added[K],gt=b.indexOf(ot);if(gt===-1){for(let St=0;St<w.length;St++)if(St>=b.length){b.push(ot),gt=St;break}else if(b[St]===null){b[St]=ot,gt=St;break}if(gt===-1)break}let rt=w[gt];rt&&rt.connect(ot)}}function B(F,K){K===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(K.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let K=F.near,ot=F.far;d.texture!==null&&(d.depthNear>0&&(K=d.depthNear),d.depthFar>0&&(ot=d.depthFar)),R.near=N.near=C.near=K,R.far=N.far=C.far=ot,(L!==R.near||z!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,z=R.far),R.layers.mask=F.layers.mask|6,C.layers.mask=R.layers.mask&-5,N.layers.mask=R.layers.mask&-3;let gt=F.parent,rt=R.cameras;B(R,gt);for(let St=0;St<rt.length;St++)B(rt[St],gt);R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&F.isPerspectiveCamera&&(I={camera:F,fov:F.fov,zoom:F.zoom}),q(F,R,gt)};function q(F,K,ot){ot===null?F.matrix.copy(K.matrixWorld):(F.matrix.copy(ot.matrixWorld),F.matrix.invert(),F.matrix.multiply(K.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(K.projectionMatrix),F.projectionMatrixInverse.copy(K.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Ma*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(F){o=F,u!==null&&(u.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(R)},this.getCameraTexture=function(F){return m[F]};let tt=null;function at(F,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let gt=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,gt=!0);for(let Ct=0;Ct<ot.length;Ct++){let Wt=ot[Ct],le=null;if(p!==null)le=p.getViewport(Wt);else{let Re=f.getViewSubImage(u,Wt);le=Re.viewport,Ct===0&&(t.setRenderTargetTextures(M,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(M))}let Xt=P[Ct];Xt===void 0&&(Xt=new Fe,Xt.layers.enable(Ct),Xt.viewport=new ee,P[Ct]=Xt),Xt.matrix.fromArray(Wt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Wt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(le.x,le.y,le.width,le.height),Ct===0&&(R.matrix.copy(Xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),gt===!0&&R.cameras.push(Xt)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ct=f.getDepthInformation(ot[0]);Ct&&Ct.isValid&&Ct.texture&&d.init(Ct,i.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Ct=0;Ct<ot.length;Ct++){let Wt=ot[Ct].camera;if(Wt){let le=m[Wt];le||(le=new lr,m[Wt]=le);let Xt=f.getCameraImage(Wt);le.sourceTexture=Xt}}}}for(let ot=0;ot<w.length;ot++){let gt=b[ot],rt=w[ot];gt!==null&&rt!==void 0&&rt.update(gt,K,c||a)}tt&&tt(F,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let bt=new Wu;bt.setAnimationLoop(at),this.setAnimationLoop=function(F){tt=F},this.dispose=function(){}}},w_=new oe,tf=new Ot;tf.set(-1,0,0,0,1,0,0,0,1);function A_(s,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,_c(s)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function i(d,m,v,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?o(d,m,v,E):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===We&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===We&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),E=v.envMap,M=v.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(tf),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function o(d,m,v,E){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=E*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function R_(s,t,e,n){let i={},r={};function a(v,E){let M=E.program;n.uniformBlockBinding(v,M,i[v.id])}function l(v,E){let M=i[v.id];M===void 0&&(g(v),M=o(v),i[v.id]=M,v.addEventListener("dispose",d));let w=E.program;n.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function o(v){let E=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){let E=i[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let b=0,_=M.length;b<_;b++){let T=M[b];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)h(T[I],b,I,w);else h(T,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,E,M,w){if(u(v,E,M,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let I=0;I<_.length;I++){let C=_[I],N=x(C,!0);f(C,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function f(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function u(v,E,M,w){let b=v.value,_=E+"_"+M;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let T=w[_],I=!1;for(let C=0;C<b.length;C++)p(b[C],T,C)===!0&&(I=!0);return I}return p(b,w,_)}function p(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let w=E[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let E=v.uniforms,M=0,w=16;for(let _=0,T=E.length;_<T;_++){let I=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,N=I.length;C<N;C++){let P=I[C],R=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(E[_])||Array.isArray(P.value),z=M;for(let k=0,J=R.length;k<J;k++){let B=R[k],q=x(B,L),tt=M%w,at=tt%q.boundary,bt=tt+at;M+=at,bt!==0&&w-bt<q.storage&&(M+=w-bt),k===0&&(z=M),M+=q.storage}let X=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new X((M-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function x(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){let E=v.target;E.removeEventListener("dispose",d),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:l,dispose:m}}var C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function P_(){return Kn===null&&(Kn=new Aa(C_,16,16,Pi,Cn),Kn.name="DFG_LUT",Kn.minFilter=He,Kn.magFilter=He,Kn.wrapS=On,Kn.wrapT=On,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var Uo=class{constructor(t={}){let{canvas:e=du(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=rn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=p,d=new Set([Ja,Za,Ka]),m=new Set([rn,Rn,Ns,ji,qa,Ya]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,P=null,R=null,L=null,z=null;this._outputColorSpace=en;let X=0,k=0,J=null,B=-1,q=null,tt=new ee,at=new ee,bt=null,F=new $t(0),K=0,ot=e.width,gt=e.height,rt=1,St=null,Zt=null,Ct=new ee(0,0,ot,gt),Wt=new ee(0,0,ot,gt),le=!1,Xt=new Zi,Re=new Ra,de=!1,ln=!1,ce=new oe,yn=new H,Ce=new ee,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return J===null?rt:1}let O=n;function un(S,U){return e.getContext(S,U)}let he,ue,ut,ye,It,Bt,A,y,G,nt,j,ct,ft,$,Q,ht,Tt,D,Z,it,lt,mt,_t;try{let S={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){let U="webgl2";if(O=un(U,S),O===null)throw un(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(S){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Dt("WebGLRenderer: "+S.message),S}function Lt(){he=new Gg(O),he.init(),lt=new b_(O,he),ue=new Pg(O,he,t,lt),ut=new M_(O,he),ue.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),R=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),ye=new Wg(O),It=new o_,Bt=new S_(O,he,ut,It,ue,lt,ye),A=new kg(C),y=new Hd(O),mt=new Rg(O,y),G=new Vg(O,y,ye,mt),nt=new qg(O,G,y,mt,ye),D=new Xg(O,ue,Bt),Q=new Ig(It),j=new a_(C,A,he,ue,mt,Q),ct=new A_(C,It),ft=new c_,$=new m_(he),Tt=new Ag(C,A,ut,nt,g,o),ht=new y_(C,nt,ue),_t=new R_(O,ye,ue,ut),Z=new Cg(O,he,ye),it=new Hg(O,he,ye),ye.programs=j.programs,C.capabilities=ue,C.extensions=he,C.properties=It,C.renderLists=ft,C.shadowMap=ht,C.state=ut,C.info=ye}x!==rn&&(I=new Kg(x,e.width,e.height,l,i,r));let st=new Ic(C,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(S){S===void 0||S===rt||(rt=S,this.setSize(ot,gt,!1))},this.getSize=function(S){return S.set(ot,gt)},this.setSize=function(S,U,Y=!0){if(st.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=S,gt=U,e.width=Math.floor(S*rt),e.height=Math.floor(U*rt),Y===!0&&(e.style.width=S+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(ot*rt,gt*rt).floor()},this.setDrawingBufferSize=function(S,U,Y){ot=S,gt=U,rt=Y,e.width=Math.floor(S*Y),e.height=Math.floor(U*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===rn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(tt)},this.getViewport=function(S){return S.copy(Ct)},this.setViewport=function(S,U,Y,V){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,U,Y,V),ut.viewport(tt.copy(Ct).multiplyScalar(hn()).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,U,Y,V){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,U,Y,V),ut.scissor(at.copy(Wt).multiplyScalar(hn()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(S){ut.setScissorTest(le=S)},this.setOpaqueSort=function(S){St=S},this.setTransparentSort=function(S){Zt=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,Y=!0){let V=0;if(S){let W=!1;if(J!==null){let dt=J.texture.format;W=d.has(dt)}if(W){let dt=J.texture.type,Et=m.has(dt),pt=Tt.getClearColor(),yt=Tt.getClearAlpha(),Pt=pt.r,Ut=pt.g,qt=pt.b;Et?(v[0]=Pt,v[1]=Ut,v[2]=qt,v[3]=yt,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=Pt,E[1]=Ut,E[2]=qt,E[3]=yt,O.clearBufferiv(O.COLOR,0,E))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I!==null&&I.dispose(),Tt.dispose(),ft.dispose(),$.dispose(),Bt.dispose(),It.dispose(),A.dispose(),nt.dispose(),G.dispose(),mt.dispose(),_t.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",sh),st.removeEventListener("sessionend",rh),Fi.stop()};function zt(S){S.preventDefault(),er("WebGLRenderer: Context Lost."),N=!0}function Rt(){er("WebGLRenderer: Context Restored."),N=!1;let S=ye.autoReset,U=ht.enabled,Y=ht.autoUpdate,V=ht.needsUpdate,W=ht.type;Lt(),ye.autoReset=S,ht.enabled=U,ht.autoUpdate=Y,ht.needsUpdate=V,ht.type=W}function xt(S){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){let U=S.target;U.removeEventListener("dispose",kt),ge(U)}function ge(S){Mn(S),It.remove(S)}function Mn(S){let U=It.get(S).programs;U!==void 0&&(U.forEach(function(Y){j.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,Y,V,W,dt){U===null&&(U=Qe);let Et=W.isMesh&&W.matrixWorld.determinantAffine()<0,pt=nd(S,U,Y,V,W);ut.setMaterial(V,Et);let yt=Y.index,Pt=1;if(V.wireframe===!0){if(yt=G.getWireframeAttribute(Y),yt===void 0)return;Pt=2}let Ut=Y.drawRange,qt=Y.attributes.position,At=Ut.start*Pt,Ht=(Ut.start+Ut.count)*Pt;dt!==null&&(At=Math.max(At,dt.start*Pt),Ht=Math.min(Ht,(dt.start+dt.count)*Pt)),yt!==null?(At=Math.max(At,0),Ht=Math.min(Ht,yt.count)):qt!=null&&(At=Math.max(At,0),Ht=Math.min(Ht,qt.count));let pe=Ht-At;if(pe<0||pe===1/0)return;mt.setup(W,V,pt,Y,yt);let ie,ne=Z;if(yt!==null&&(ie=y.get(yt),ne=it,ne.setIndex(ie)),W.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*hn()),ne.setMode(O.LINES)):ne.setMode(O.TRIANGLES);else if(W.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),ut.setLineWidth(Le*hn()),W.isLineSegments?ne.setMode(O.LINES):W.isLineLoop?ne.setMode(O.LINE_LOOP):ne.setMode(O.LINE_STRIP)}else W.isPoints?ne.setMode(O.POINTS):W.isSprite&&ne.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(he.get("WEBGL_multi_draw"))ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Le=W._multiDrawStarts,wt=W._multiDrawCounts,Ge=W._multiDrawCount,Qt=yt?y.get(yt).bytesPerElement:1,Oi=It.get(V).currentProgram.getUniforms();for(let De=0;De<Ge;De++)Oi.setValue(O,"_gl_DrawID",De),ne.render(Le[De]/Qt,wt[De])}else if(W.isInstancedMesh)ne.renderInstances(At,pe,W.count);else if(Y.isInstancedBufferGeometry){let Le=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,wt=Math.min(Y.instanceCount,Le);ne.renderInstances(At,pe,wt)}else ne.render(At,pe)};function ih(S,U,Y,V){P!==null&&S.isNodeMaterial&&P.setObject(V,S),de===!0&&Q.setState(S,Y,!1),S.transparent===!0&&S.side===Ye&&S.forceSinglePass===!1?(S.side=We,S.needsUpdate=!0,qs(S,U,V),S.side=Wn,S.needsUpdate=!0,qs(S,U,V),S.side=Ye):qs(S,U,V)}this.compile=function(S,U,Y=null){Y===null&&(Y=S),P!==null&&P.renderStart(S,U,Y),b=$.get(Y),b.init(U),T.push(b),Y.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),S!==Y&&S.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),ln=this.localClippingEnabled,de=Q.init(this.clippingPlanes,ln),de===!0&&Q.setGlobalState(this.clippingPlanes,U),P!==null&&ht.render(b.state.shadowsArray,Y,U);let V=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let pt=dt[Et];ih(pt,Y,U,W),V.add(pt)}else ih(dt,Y,U,W),V.add(dt)}),b=T.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(S,U,Y=null){let V=this.compile(S,U,Y);return new Promise(W=>{function dt(){if(V.forEach(function(Et){let yt=It.get(Et).currentProgram;(yt===void 0||yt.isReady())&&V.delete(Et)}),V.size===0){W(S);return}setTimeout(dt,10)}he.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let dl=null;function td(S){dl&&dl(S)}function sh(){Fi.stop()}function rh(){Fi.start()}let Fi=new Wu;Fi.setAnimationLoop(td),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(S){dl=S,st.setAnimationLoop(S),S===null?Fi.stop():Fi.start()},st.addEventListener("sessionstart",sh),st.addEventListener("sessionend",rh),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;P!==null&&P.renderStart(S,U);let Y=st.enabled===!0&&st.isPresenting===!0,V=I!==null&&(J===null||Y)&&I.begin(C,J);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,U,J),b=$.get(S,T.length),b.init(U),b.state.textureUnits=Bt.getTextureUnits(),T.push(b),ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Re.setFromArrayCamera(U):Xt.setFromProjectionMatrix(ce,dn,U.reversedDepth),ln=this.localClippingEnabled,de=Q.init(this.clippingPlanes,ln),w=ft.get(S,_.length),w.init(),_.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&pl(Et,U,-1/0,C.sortObjects)}pl(S,U,0,C.sortObjects),w.finish(),P!==null&&P.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(St,Zt),cn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,cn&&Tt.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),de===!0&&Q.beginShadows();let W=b.state.shadowsArray;if(ht.render(W,S,U),de===!0&&Q.endShadows(),(V&&I.hasRenderPass())===!1){let Et=w.opaque,pt=w.transmissive;if(b.setupLights(),U.isArrayCamera){let yt=U.cameras;if(pt.length>0)for(let Pt=0,Ut=yt.length;Pt<Ut;Pt++){let qt=yt[Pt];oh(Et,pt,S,qt)}cn&&Tt.render(S);for(let Pt=0,Ut=yt.length;Pt<Ut;Pt++){let qt=yt[Pt];ah(w,S,qt,qt.viewport)}}else pt.length>0&&oh(Et,pt,S,U),cn&&Tt.render(S),ah(w,S,U)}J!==null&&k===0&&(Bt.updateMultisampleRenderTarget(J),Bt.updateRenderTargetMipmap(J)),V&&I.end(C),S.isScene===!0&&S.onAfterRender(C,S,U),mt.resetDefaultState(),B=-1,q=null,T.pop(),T.length>0?(b=T[T.length-1],Bt.setTextureUnits(b.state.textureUnits),de===!0&&Q.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,P!==null&&P.renderEnd()};function pl(S,U,Y,V){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Et=U.isArrayCamera?Re:Xt;if(!S.frustumCulled||S.intersectsFrustum(Et)){V&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ce);let pt=nt.update(S),yt=S.material;yt.visible&&w.push(S,pt,yt,Y,Ce.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Et=U.isArrayCamera?Re:Xt;if(!S.frustumCulled||S.intersectsFrustum(Et)){let pt=nt.update(S),yt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ce.copy(pt.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(ce)),Array.isArray(yt)){let Pt=pt.groups;for(let Ut=0,qt=Pt.length;Ut<qt;Ut++){let At=Pt[Ut],Ht=yt[At.materialIndex];Ht&&Ht.visible&&w.push(S,pt,Ht,Y,Ce.z,At,U)}}else yt.visible&&w.push(S,pt,yt,Y,Ce.z,null,U)}}}let dt=S.children;for(let Et=0,pt=dt.length;Et<pt;Et++)pl(dt[Et],U,Y,V)}function ah(S,U,Y,V){let{opaque:W,transmissive:dt,transparent:Et}=S;b.setupLightsView(Y),de===!0&&Q.setGlobalState(C.clippingPlanes,Y),V&&ut.viewport(tt.copy(V)),W.length>0&&Or(W,U,Y),dt.length>0&&Or(dt,U,Y),Et.length>0&&Or(Et,U,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function oh(S,U,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let At=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Pe(1,1,{generateMipmaps:!0,type:At?Cn:rn,minFilter:Qi,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let dt=b.state.transmissionRenderTarget[V.id],Et=V.viewport||tt;dt.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),yt=C.getActiveCubeFace(),Pt=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(F),K=C.getClearAlpha(),K<1&&C.setClearColor(16777215,.5),C.clear(),cn&&Tt.render(Y);let Ut=C.toneMapping;C.toneMapping=gn;let qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),de===!0&&Q.setGlobalState(C.clippingPlanes,V),Or(S,Y,V),Bt.updateMultisampleRenderTarget(dt),Bt.updateRenderTargetMipmap(dt),he.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Ht=0,pe=U.length;Ht<pe;Ht++){let ie=U[Ht],{object:ne,geometry:Le,material:wt,group:Ge}=ie;if(wt.side===Ye&&ne.layers.test(V.layers)){let Qt=wt.side;wt.side=We,wt.needsUpdate=!0,lh(ne,Y,V,Le,wt,Ge),wt.side=Qt,wt.needsUpdate=!0,At=!0}}At===!0&&(Bt.updateMultisampleRenderTarget(dt),Bt.updateRenderTargetMipmap(dt))}C.setRenderTarget(pt,yt,Pt),C.setClearColor(F,K),qt!==void 0&&(V.viewport=qt),C.toneMapping=Ut}function Or(S,U,Y){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,dt=S.length;W<dt;W++){let Et=S[W],{object:pt,geometry:yt,group:Pt}=Et,Ut=Et.material;Ut.allowOverride===!0&&V!==null&&(Ut=V),pt.layers.test(Y.layers)&&lh(pt,U,Y,yt,Ut,Pt)}}function lh(S,U,Y,V,W,dt){P!==null&&W.isNodeMaterial&&P.setObject(S,W),S.onBeforeRender(C,U,Y,V,W,dt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(C,U,Y,V,S,dt),W.transparent===!0&&W.side===Ye&&W.forceSinglePass===!1?(W.side=We,W.needsUpdate=!0,C.renderBufferDirect(Y,U,V,W,S,dt),W.side=Wn,W.needsUpdate=!0,C.renderBufferDirect(Y,U,V,W,S,dt),W.side=Ye):C.renderBufferDirect(Y,U,V,W,S,dt),S.onAfterRender(C,U,Y,V,W,dt)}function ch(S){let U=0;for(let Y of S)Y.texture!==null&&U++;return U}function qs(S,U,Y){U.isScene!==!0&&(U=Qe);let V=It.get(S),W=b.state.lights,dt=b.state.shadowsArray,Et=W.state.version,pt=j.getParameters(S,W.state,dt,U,Y,b.state.lightProbeGridArray),yt=j.getProgramCacheKey(pt),Pt=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=A.get(S.envMap||V.environment,Ut),V.envMapRotation=V.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Pt===void 0&&(S.addEventListener("dispose",kt),Pt=new Map,V.programs=Pt,V.programVariants=new Map);let qt=Pt.get(yt);if(qt!==void 0){if(V.currentProgram===qt&&V.lightsStateVersion===Et)return uh(S,pt),qt}else pt.uniforms=j.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,Y,pt),S.onBeforeCompile(pt,C),qt=j.acquireProgram(pt,yt),Pt.set(yt,qt),V.uniforms=pt.uniforms;let At=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=Q.uniform),uh(S,pt),V.needsLights=sd(S),V.lightsStateVersion=Et,V.needsLights&&(At.ambientLightColor.value=W.state.ambient,At.sunLights.value=W.state.sun,At.sunLightShadows.value=W.state.sunShadow,At.directionalLights.value=W.state.directional,At.directionalLightShadows.value=W.state.directionalShadow,At.spotLights.value=W.state.spot,At.spotLightShadows.value=W.state.spotShadow,At.rectAreaLights.value=W.state.rectArea,At.ltc_1.value=W.state.rectAreaLTC1,At.ltc_2.value=W.state.rectAreaLTC2,At.pointLights.value=W.state.point,At.pointLightShadows.value=W.state.pointShadow,At.hemisphereLights.value=W.state.hemi,At.sunShadowMatrix.value=W.state.sunShadowMatrix,At.sunShadowCascade.value=W.state.sunShadowCascade,At.directionalShadowMatrix.value=W.state.directionalShadowMatrix,At.spotLightMatrix.value=W.state.spotLightMatrix,At.spotLightMap.value=W.state.spotLightMap,At.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=ch(b.state.lightProbeGridArray),V.currentProgram=qt,V.uniformsList=null,qt}function ed(S,U,Y,V,W){let dt=It.get(S),Et=dt.currentProgram.id+","+V+","+W,pt=dt.programVariants.get(Et);return pt===void 0?(pt=qs(S,U,Y),dt.programVariants.set(Et,pt)):(dt.currentProgram=pt,dt.uniformsList=null,dt.outputColorSpace=V,dt.toneMapping=W),pt}function hh(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Us.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function uh(S,U){let Y=It.get(S);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function nd(S,U,Y,V,W){U.isScene!==!0&&(U=Qe),Bt.resetTextureUnits();let dt=U.fog,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,pt=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Yt.workingColorSpace,yt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pt=A.get(V.envMap||Et,yt),Ut=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!Y.morphAttributes.position,Ht=!!Y.morphAttributes.normal,pe=!!Y.morphAttributes.color,ie=gn;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ie=C.toneMapping);let ne=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Le=ne!==void 0?ne.length:0,wt=It.get(V),Ge=b.state.lights;if(de===!0&&(ln===!0||S!==q)){let re=S===q&&V.id===B;Q.setState(V,S,re)}let Qt=!1,Oi=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ge.state.version||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==Pt||V.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==qt||wt.morphTargets!==At||wt.morphNormals!==Ht||wt.morphColors!==pe||wt.morphTargetsCount!==Le||wt.numLightProbeGrids!==ch(b.state.lightProbeGridArray)?Qt=!0:(wt.outputColorSpace!==pt||wt.toneMapping!==ie)&&(Oi=!0):(Qt=!0,wt.__version=V.version);let De=wt.currentProgram;(Qt===!0||Oi===!0)&&(De=Oi===!0?ed(V,U,W,pt,ie):qs(V,U,W),P&&V.isNodeMaterial&&P.onUpdateProgram(V,De,wt));let Br=!1,_i=!1,Bi=!1,Jt=De.getUniforms(),Ae=wt.uniforms;if(ut.useProgram(De.program)&&(Br=!0,_i=!0,Bi=!0),V.id!==B&&(B=V.id,_i=!0),Br||q!==S){ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Jt.setValue(O,"projectionMatrix",S.projectionMatrix),Jt.setValue(O,"viewMatrix",S.matrixWorldInverse);let Me=Jt.map.cameraPosition;Me!==void 0&&Me.setValue(O,yn.setFromMatrixPosition(S.matrixWorld)),ue.logarithmicDepthBuffer&&Jt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Jt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),q!==S&&(q=S,_i=!0,Bi=!0)}if(wt.needsLights&&(Ge.state.sunShadowMap.length>0&&Jt.setValue(O,"sunShadowMap",Ge.state.sunShadowMap,Bt),Ge.state.directionalShadowMap.length>0&&Jt.setValue(O,"directionalShadowMap",Ge.state.directionalShadowMap,Bt),Ge.state.spotShadowMap.length>0&&Jt.setValue(O,"spotShadowMap",Ge.state.spotShadowMap,Bt),Ge.state.pointShadowMap.length>0&&Jt.setValue(O,"pointShadowMap",Ge.state.pointShadowMap,Bt)),W.isSkinnedMesh){Jt.setOptional(O,W,"bindMatrix"),Jt.setOptional(O,W,"bindMatrixInverse");let re=W.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),Jt.setValue(O,"boneTexture",re.boneTexture,Bt))}W.isBatchedMesh&&(Jt.setOptional(O,W,"batchingTexture"),Jt.setValue(O,"batchingTexture",W._matricesTexture,Bt),Jt.setOptional(O,W,"batchingIdTexture"),Jt.setValue(O,"batchingIdTexture",W._indirectTexture,Bt),Jt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Jt.setValue(O,"batchingColorTexture",W._colorsTexture,Bt));let Sn=Y.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&D.update(W,Y,De),(_i||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,Jt.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Ae.envMapIntensity.value=U.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=P_()),_i){if(Jt.setValue(O,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&id(Ae,Bi),dt&&V.fog===!0&&ct.refreshFogUniforms(Ae,dt),ct.refreshMaterialUniforms(Ae,V,rt,gt,b.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let re=M,Me=0;for(let Nn of b.state.lightProbeGridArray)Nn.texture!==null&&(re.textures[Me]=Nn.texture,re.min[Me]=Nn.boundingBox.min,re.max[Me]=Nn.boundingBox.max,re.resolution[Me]=Nn.resolution,re.intensity[Me]=Nn.intensity,Me++);for(let Nn in re)re[Nn].length=Me;Ae.probesSH.value=re.textures,Ae.probesMin.value=re.min,Ae.probesMax.value=re.max,Ae.probesResolution.value=re.resolution,Ae.probesIntensity.value=re.intensity}Us.upload(O,hh(wt),Ae,Bt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Us.upload(O,hh(wt),Ae,Bt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Jt.setValue(O,"center",W.center),Jt.setValue(O,"modelViewMatrix",W.modelViewMatrix),Jt.setValue(O,"normalMatrix",W.normalMatrix),Jt.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let re=V.uniformsGroups;for(let Me=0,Nn=re.length;Me<Nn;Me++){let dh=re[Me];_t.update(dh,De),_t.bind(dh,De)}}return De}function id(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function sd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(S,U,Y){let V=It.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),It.get(S.texture).__webglTexture=U,It.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let Y=It.get(S);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,Y=0){J=S,X=U,k=Y;let V=null,W=!1,dt=!1;if(S){let pt=It.get(S);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(O.FRAMEBUFFER,pt.__webglFramebuffer),tt.copy(S.viewport),at.copy(S.scissor),bt=S.scissorTest,ut.viewport(tt),ut.scissor(at),ut.setScissorTest(bt),B=-1;return}else if(pt.__webglFramebuffer===void 0)Bt.setupRenderTarget(S);else if(pt.__hasExternalTextures)Bt.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ut=S.depthTexture;if(pt.__boundDepthTexture!==Ut){if(Ut!==null&&It.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(S)}}let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Pt=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pt[U])?V=Pt[U][Y]:V=Pt[U],W=!0):S.samples>0&&Bt.useMultisampledRTT(S)===!1?V=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Pt)?V=Pt[Y]:V=Pt,tt.copy(S.viewport),at.copy(S.scissor),bt=S.scissorTest}else tt.copy(Ct).multiplyScalar(rt).round(),at.copy(Wt).multiplyScalar(rt).round(),bt=le;if(Y!==0&&(V=R),ut.bindFramebuffer(O.FRAMEBUFFER,V)&&ut.drawBuffers(S,V),ut.viewport(tt),ut.scissor(at),ut.setScissorTest(bt),W){let pt=It.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,Y)}else if(dt){let pt=U;for(let yt=0;yt<S.textures.length;yt++){let Pt=It.get(S.textures[yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+yt,Pt.__webglTexture,Y,pt)}}else if(S!==null&&Y!==0){let pt=It.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pt.__webglTexture,Y)}B=-1};function fh(S){let U=It.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=ue.textureFormatReadable(S.format),U.__typeReadable=ue.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,Y,V,W,dt,Et,pt=0){if(!(S&&S.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt){let Pt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,yt);try{let Ut=S.textures[pt],qt=Ut.format,At=Ut.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pt);let Ht=fh(Ut);if(Ht.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-V&&Y>=0&&Y<=S.height-W&&O.readPixels(U,Y,V,W,lt.convert(qt),lt.convert(At),dt)}finally{ut.bindFramebuffer(O.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,U,Y,V,W,dt,Et,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt)if(U>=0&&U<=S.width-V&&Y>=0&&Y<=S.height-W){let Pt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,yt);let Ut=S.textures[pt],qt=Ut.format,At=Ut.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pt);let Ht=fh(Ut);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,pe),O.bufferData(O.PIXEL_PACK_BUFFER,dt.byteLength,O.STREAM_READ),O.readPixels(U,Y,V,W,lt.convert(qt),lt.convert(At),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let ie=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mu(O,ie,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,pe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(pe),O.deleteSync(ie),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(S.image.width*V),dt=Math.floor(S.image.height*V),Et=U!==null?U.x:0,pt=U!==null?U.y:0;Bt.setTexture2D(S,0),ut.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Et,pt,W,dt),ut.unbindTexture()},this.copyTextureToTexture=function(S,U,Y=null,V=null,W=0,dt=0){let Et,pt,yt,Pt,Ut,qt,At,Ht,pe,ie=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(Y!==null)Et=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,Pt=Y.min.x,Ut=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{let Jt=Math.pow(2,-W);Et=Math.floor(S.width*Jt),pt=Math.floor(S.height*Jt),S.isDataArrayTexture?yt=ie.depth:S.isData3DTexture?yt=Math.floor(ie.depth*Jt):yt=1,Pt=0,Ut=0,qt=0}V!==null?(At=V.x,Ht=V.y,pe=V.z):(At=0,Ht=0,pe=0);let ne=lt.convert(U.format),Le=lt.convert(U.type),wt;U.isData3DTexture?(Bt.setTexture3D(U,0),wt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Bt.setTexture2DArray(U,0),wt=O.TEXTURE_2D_ARRAY):(Bt.setTexture2D(U,0),wt=O.TEXTURE_2D),ut.activeTexture(O.TEXTURE0),ut.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Ge=ut.getParameter(O.UNPACK_ROW_LENGTH),Qt=ut.getParameter(O.UNPACK_IMAGE_HEIGHT),Oi=ut.getParameter(O.UNPACK_SKIP_PIXELS),De=ut.getParameter(O.UNPACK_SKIP_ROWS),Br=ut.getParameter(O.UNPACK_SKIP_IMAGES);ut.pixelStorei(O.UNPACK_ROW_LENGTH,ie.width),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie.height),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),ut.pixelStorei(O.UNPACK_SKIP_ROWS,Ut),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,qt);let _i=S.isDataArrayTexture||S.isData3DTexture,Bi=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Jt=It.get(S),Ae=It.get(U),Sn=It.get(Jt.__renderTarget),re=It.get(Ae.__renderTarget);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Me=0;Me<yt;Me++)_i&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(S).__webglTexture,W,qt+Me),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(U).__webglTexture,dt,pe+Me)),O.blitFramebuffer(Pt,Ut,Pt+Et,Ut+pt,At,Ht,At+Et,Ht+pt,O.DEPTH_BUFFER_BIT,O.NEAREST);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||It.has(S)){let Jt=It.get(S),Ae=It.get(U);ut.bindFramebuffer(O.READ_FRAMEBUFFER,L),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Sn=0;Sn<yt;Sn++)_i?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,W,qt+Sn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,W),Bi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ae.__webglTexture,dt,pe+Sn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ae.__webglTexture,dt),W!==0?O.blitFramebuffer(Pt,Ut,Pt+Et,Ut+pt,At,Ht,At+Et,Ht+pt,O.COLOR_BUFFER_BIT,O.NEAREST):Bi?O.copyTexSubImage3D(wt,dt,At,Ht,pe+Sn,Pt,Ut,Et,pt):O.copyTexSubImage2D(wt,dt,At,Ht,Pt,Ut,Et,pt);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Bi?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(wt,dt,At,Ht,pe,Et,pt,yt,ne,Le,ie.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,dt,At,Ht,pe,ie.width,ie.height,yt,ne,ie.data):O.texSubImage3D(wt,dt,At,Ht,pe,Et,pt,yt,ne,Le,ie):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,dt,At,Ht,Et,pt,ne,Le,ie.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,dt,At,Ht,ie.width,ie.height,ne,ie.data):O.texSubImage2D(O.TEXTURE_2D,dt,At,Ht,Et,pt,ne,Le,ie);ut.pixelStorei(O.UNPACK_ROW_LENGTH,Ge),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Oi),ut.pixelStorei(O.UNPACK_SKIP_ROWS,De),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,Br),dt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(wt),ut.unbindTexture()},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&Bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Bt.setTextureCube(S,0):S.isData3DTexture?Bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Bt.setTexture2DArray(S,0):Bt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){X=0,k=0,J=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var ef=`precision highp float;precision highp int;precision highp sampler3D;
in vec4 aP;in vec4 aN;in vec2 aU;
#ifdef TAM
in vec2 aL;out vec2 vL;
#endif
#if defined(DINH)||defined(CM)
in vec4 aS;
#endif
#ifdef LAP
in vec4 aW0,aW1,aW2;
#ifdef MC
in vec4 aMc;
#endif
#endif
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform vec3 uG;uniform float uB,uUb,uRv;
out vec3 vP,vN;out vec2 vU;flat out int vI;out vec4 vE;
#ifdef CAT
invariant gl_Position;
#endif
vec3 s2l(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
#ifdef KHOI
uniform sampler3D tKhoi;uniform vec3 uKg,uKb,uKn;
vec3 mat_(vec3 c,float f){return textureLod(tKhoi,vec3((c.xy+.5)/uKn.xy,(clamp(c.z,0.,uKn.z-1.)+.5+f*uKn.z)/(6.*uKn.z)),0.).rgb;}
vec3 khoi(vec3 p,vec3 n){vec3 c=(p-uKg)*uKb,q=n*n;return mat_(c,n.x>0.?0.:1.)*q.x+mat_(c,n.y>0.?2.:3.)*q.y+mat_(c,n.z>0.?4.:5.)*q.z;}
#endif
void main(){int w_=int(aP.w)&65535;vec3 p=aP.xyz+vec3(w_>>10&3,w_>>12&3,w_>>14&3)*.25,n=aN.xyz;
#ifdef LAP
p=p*uB+uG;
#endif

#ifdef LAP
p=vec3(dot(aW0,vec4(p,1.)),dot(aW1,vec4(p,1.)),dot(aW2,vec4(p,1.)));n=vec3(dot(aW0.xyz,n),dot(aW1.xyz,n),dot(aW2.xyz,n));
#endif
vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*n);vU=aU*uUb;vI=w_&1023;
vE=vec4(vec3(.125,.096,.064)*(1.+.3*vN.y+.18*vN.x+.1*vN.z)*(.2+.8*aN.w),aN.w);
#ifdef TAM
vL=aL;
#endif
#ifndef TRUOC
#ifdef DINH
vE=vec4(s2l(aS.rgb)*uRv,aS.a);
#endif
#ifdef KHOI
vE.rgb=khoi(vP,vN)*(.12+.88*vE.a);
#ifdef CM
vE*=vec4(s2l(aS.rgb),aS.a);
#endif
#ifdef MC
vE.rgb*=s2l(aMc.rgb);
#endif
#endif
#endif
gl_Position=projectionMatrix*(viewMatrix*w);}`,nf=`precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler3D;
in vec3 vP,vN;in vec2 vU;flat in int vI;in vec4 vE;out vec4 o;
uniform vec3 cameraPosition;uniform sampler2DArray tS,tL,nS;uniform sampler2D tVL;
#ifdef NHE
uniform sampler2DArray tQ;
#else
uniform sampler2DArray tX,nL;
#endif
#ifdef TAM
in vec2 vL;uniform sampler2D tTam;uniform float uR;
#endif
#ifdef PC
uniform sampler2D tPc;uniform vec3 uPt,uPa,uPb;uniform vec3 uPs;uniform float uPr[7];uniform vec3 uH0,uH1;
#ifdef PC2
uniform sampler2D tPc2;uniform vec3 uPt2,uPa2,uPb2,uH2,uH3;uniform float uPr2[7],uCo2;
float vao(vec3 a,vec3 b){vec3 d=min(vP-a,b-vP);return min(min(d.x,d.y),d.z);}
#endif
#endif
uniform sampler3D tHg;uniform vec3 uHg,uHb,uHn;
uniform sampler3D tLut;uniform mat3 uWB;uniform vec3 uLs;uniform int uXem;uniform vec2 uXn;
#ifdef CAT
uniform float uMo;
#endif
vec3 tm(vec3 c){c=clamp((log2(max(uWB*max(c,0.),0.)+uLs.x)-uLs.y)*uLs.z,0.,1.);return textureLod(tLut,c*(32./33.)+.5/33.,0.).rgb;}
float mua(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
const float LB=-.35;
vec4 mauA(float c,vec2 u){if(c<511.)return texture(tS,vec3(u,c),LB);
#ifdef NHE
if(c>1535.)return texture(tQ,vec3(u,c-1536.),LB);
#else
if(c>1023.)return texture(tX,vec3(u,c-1024.),LB);
#endif
return texture(tL,vec3(u,c-512.),LB);}
// \u1EA3nh \u0111\u1EE7 n\xE9t ch\u01B0a t\u1EA3i t\u1EDBi: d\xF9ng b\u1EA3n nh\u1ECF n\u1EB1m \u1EDF c\xE1c m\u1EE9c xa
vec4 mauM(float c,vec2 u){vec2 a=dFdx(u),b=dFdy(u);float k=c<511.?512.:c<1023.?1024.:c<1535.?2048.:256.,l=max(.5*log2(max(dot(a,a),dot(b,b))*k*k+1e-9),log2(k)-7.);if(c<511.)return textureLod(tS,vec3(u,c),l);
#ifdef NHE
if(c>1535.)return textureLod(tQ,vec3(u,c-1536.),l);
#else
if(c>1023.)return textureLod(tX,vec3(u,c-1024.),l);
#endif
return textureLod(tL,vec3(u,c-512.),l);}
vec4 mauN(float c,vec2 u){
#ifndef NHE
if(c>511.)return texture(nL,vec3(u,c-512.),LB);
#endif
return texture(nS,vec3(u,c),LB);}
#ifdef PC
// \u0111i\u1EC3m n\u1EB1m l\u1ECDt ra ngo\xE0i h\u1ED9p ph\u1EA3n chi\u1EBFu (chi\u1EBFu ngh\u1EC9, b\u1EADc c\u1EEDa) th\xEC n\u1EDBi h\u1ED9p ra \xF4m l\u1EA5y n\xF3, k\u1EBBo h\u01B0\u1EDBng tra \u1EA3nh l\u1EADt \u0111\u1ED9t ng\u1ED9t theo t\u1EEBng th\u1EDB g\u1ED7, th\xE0nh \u0111\u01B0\u1EDDng r\u0103ng c\u01B0a
vec2 huong(vec3 r,vec3 a,vec3 b,vec3 c){a-=5.*max(a-vP,0.);b+=5.*max(vP-b,0.);vec3 q=(mix(a,b,step(0.,r))-vP)/(r+vec3(equal(r,vec3(0.)))*1e-5);vec3 d=normalize(vP+r*max(min(min(q.x,q.y),q.z),0.)-c);return vec2(atan(d.x,-d.z)*.15915494+.5,acos(clamp(d.y,-1.,1.))*.31830989);}
vec3 pc(vec3 r,float nh){float l=clamp(nh*6.,0.,6.),w=0.;int i=int(l);vec3 c=vec3(0.);
#ifdef PC2
w=uCo2*clamp(.5+(vao(uH2,uH3)-vao(uH0,uH1))*.4,0.,1.);if(w>0.)c=w*textureLod(tPc2,huong(r,uPa2,uPb2,uPt2),l).rgb/mix(1./uPr2[i],1./uPr2[min(i+1,6)],l-float(i));
#endif
if(w<1.)c+=(1.-w)*textureLod(tPc,huong(r,uPa,uPb,uPt),l).rgb/mix(1./uPr[i],1./uPr[min(i+1,6)],l-float(i));return c;}
#endif
float sang(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
void main(){
// th\xF4ng s\u1ED1 v\u1EADt li\u1EC7u \u0111\u1ECDc \u1EDF \u0111\xE2y ch\u1EE9 kh\xF4ng chuy\u1EC3n t\u1EEB \u0111\u1EC9nh sang: c\u1EA3 tri\u1EC7u \u0111\u1EC9nh m\xE0 mang theo th\xEC \u0111i\u1EC7n tho\u1EA1i n\u1EB7ng
vec4 m0=texelFetch(tVL,ivec2(0,vI),0),m1=texelFetch(tVL,ivec2(1,vI),0),m2=texelFetch(tVL,ivec2(2,vI),0),m3=texelFetch(tVL,ivec2(3,vI),0);int co=int(m3.w+.5);vec3 N=normalize(vN),V=normalize(cameraPosition-vP);
#ifdef CAT
if(dot(N,V)<0.)N=-N;
#else
if(!gl_FrontFacing)N=-N;
#endif
vec3 Ng=N;
#ifdef KINH
// k\xEDnh: ch\u1EC9 m\u1ED9t l\u1EDBp ph\u1EA3n chi\u1EBFu nh\u1EB9, kh\xF4ng c\u1EA7n ph\u1EA7n khu\u1EBFch t\xE1n
{
#ifdef NHUOM
// c\u1ED1c n\u1EBFn thu\u1EF7 tinh h\u1ED5 ph\xE1ch: nhu\u1ED9m m\xE0u nh\u1EEFng g\xEC n\u1EB1m sau n\xF3, r\xECa c\u1ED1c d\xE0y n\xEAn t\u1ED1i h\u01A1n
o=vec4(pow(texelFetch(tVL,ivec2(7,vI),0).rgb,vec3(.4545))*mix(.5,1.,smoothstep(0.,.7,abs(dot(N,V)))),1.);return;
#endif
float f=min(m2.z+(1.-m2.z)*pow(1.-abs(dot(N,V)),5.),.2);vec3 S=vec3(0.);
#ifdef PC
S=min(pc(reflect(-V,N),max(m2.x,.3)),.09)*f*.8;
#endif
vec3 k=texelFetch(tVL,ivec2(7,vI),0).rgb;float mk=max(max(k.r,k.g),k.b)-min(min(k.r,k.g),k.b),al=1.-(1.-f)*sang(k);
#ifdef PC
if(mk>.12){S+=k*k*pc(-V,1.)*.32;al=max(al,.35+.6*mk);} // k\xEDnh c\xF3 m\xE0u (chai r\u01B0\u1EE3u, c\u1ED1c n\u1EBFn): \xE1nh s\xE1ng xuy\xEAn qua nhu\u1ED9m theo m\xE0u k\xEDnh
#endif
o=vec4(tm(S)*min(1.,.25+al*1.6)+(mua(gl_FragCoord.xy)-.5)/255.,al);return;}
#endif
vec4 A=vec4(1.);if(m0.w>=0.)A=mauA(m0.w,vU);else if(m0.w<-1.5)A=mauM(-m0.w-2.,vU);
#ifdef CAT
else A.a=0.; // l\xE1 ch\u01B0a c\xF3 \u1EA3nh c\u1EAFt m\xE9p th\xEC khoan hi\u1EC7n, k\u1EBBo th\xE0nh nh\u1EEFng t\u1EA5m ch\u1EEF nh\u1EADt \u0111en
#endif
vec3 mau=A.rgb*m0.rgb+m1.rgb;float a=1.;
#ifdef CAT
a=clamp((A.a-.5)/max(fwidth(A.a),1e-3)+.5,0.,1.);if((co&640)!=0){a*=1.-smoothstep(2.,4.2,distance(cameraPosition,vP));if((co&128)!=0)a*=1.-smoothstep(.22,.55,dot(N,V));else mau*=.8;}
// l\xE1 c\u1EAFt m\xE9p v\u1EBD hai l\u01B0\u1EE3t: l\u01B0\u1EE3t TRUOC ch\u1EC9 kh\u1EAFc \u0111\u1ED9 s\xE2u, l\u01B0\u1EE3t sau t\xF4 m\xE0u \u0111\xFAng nh\u1EEFng \u0111i\u1EC3m c\xF2n th\u1EA5y n\xEAn m\u1ED7i \u0111i\u1EC3m ch\u1EC9 t\xF4 m\u1ED9t l\u1EA7n
#ifdef TRUOC
a*=uMo;
#ifdef ATC
if(a<.004)discard;
#else
if(A.a<.5)discard;
#endif
o=vec4(0.,0.,0.,a);return;
#endif
a=1.;
#endif
#ifdef DEN
vec3 L=m3.rgb;if((co&2)!=0&&m1.w>=0.)L*=mauN(m1.w,vU).a;if((co&256)!=0)L*=mau;if((co&4)!=0)L*=mix(texelFetch(tVL,ivec2(5,vI),0).rgb,texelFetch(tVL,ivec2(4,vI),0).rgb,max(dot(N,V),0.));o=vec4(tm(L),a);
#else
float nh=m2.x,kl=m2.y;vec3 M=vec3(1.);
#ifdef KHONGNR
float gn=0.;
#ifdef XA_
if((co&64)!=0&&m1.w>=0.)nh*=texelFetch(tVL,ivec2(8,vI),0).y; // c\u1EA3 l\xF4 \u1EDF xa: kh\u1ECFi \u0111\u1ECDc \u1EA3nh g\u1EDD n\u1ED5i, l\u1EA5y \u0111\u1ED9 nh\xE1m trung b\xECnh c\u1EE7a \u1EA3nh
#endif
#else
float gn=m1.w<0.?0.:1.-smoothstep(uXn.x,uXn.y,distance(cameraPosition,vP));if(gn>0.||m1.w>=0.&&(co&67)!=0){vec4 n=mauN(m1.w,vU);vec2 q=gn*(n.xy*2.-1.00392)*texelFetch(tVL,ivec2(8,vI),0).x;if((co&64)!=0)nh*=n.z;if((co&1)!=0)kl=n.w;if((co&2)!=0)M=vec3(n.w);
if(gn>0.){vec3 d1=dFdx(vP),d2=dFdy(vP);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 p1=cross(N,d1),p2=cross(d2,N),T=p2*u1.x+p1*u2.x,B=-(p2*u1.y+p1*u2.y);float s=max(dot(T,T),dot(B,B));if(s>0.)N=normalize((T*q.x+B*q.y)*inversesqrt(s)+N*sqrt(max(1.-dot(q,q),.04)));}}
#endif
#ifdef TAM
vec3 E=texture(tTam,vL).rgb*uR;
#else
vec3 E=vE.rgb;
#endif
if(gn>0.){vec3 hg=texture(tHg,((vP-uHg)*uHb+.5)/uHn).xyz*2.-1.;hg*=.85;E*=clamp((1.12+dot(hg,N))/(1.12+dot(hg,Ng)),.5,1.7);}
float nv=max(dot(N,V),1e-3),ngv=1.-max(dot(Ng,V),0.);
if((co&4)!=0){vec4 x=texelFetch(tVL,ivec2(4,vI),0);mau*=mix(x.rgb,texelFetch(tVL,ivec2(5,vI),0).rgb,1.-pow(nv,x.w));}
vec3 f0=mix(vec3(m2.z),mau,kl),D=E*mau*(1.-kl);
#if !defined(DINH)||defined(MONG)
if((co&32)!=0){vec4 x=texelFetch(tVL,ivec2(7,vI),0);D+=E*x.rgb*.6;}
#endif
if(m2.w>0.){vec4 x=texelFetch(tVL,ivec2(6,vI),0);float g=1.-nv;D+=E*x.rgb*m2.w*g*g*g*.55;}
vec3 S=vec3(0.);
#ifndef CATN
#ifdef PC
vec3 dn=fwidth(N);float aa=nh*nh;nh=sqrt(sqrt(clamp(aa*aa+min(dot(dn,dn)*.6,.2),0.,1.)));
#endif
vec4 r=nh*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 ab=vec2(-1.04,1.04)*a4+r.zw;
#ifndef PC
// m\u1EB7t nh\xE1m: ch\u1EC9 ph\u1EA3n chi\u1EBFu \xE1nh s\xE1ng ngay t\u1EA1i ch\u1ED7
S=E*.6*(f0*ab.x+ab.y);if((co&1028)!=0)S*=.25;
#else
vec3 R=reflect(-V,N);R=normalize(mix(R,N,nh*nh*.5));float hor=clamp(1.+1.4*dot(R,Ng),0.,1.);float oc=clamp(sang(E)/uPs.z,0.,1.);oc=mix(oc,1.,.12)*hor*hor;
// m\u1EB7t nh\xE1m ph\u1EA3n chi\u1EBFu theo \xE1nh s\xE1ng ngay t\u1EA1i ch\u1ED7 (E), m\u1EB7t b\xF3ng m\u1EDBi soi c\u1EA3 ph\xF2ng: t\u1EC9 l\u1EC7 \u0111o t\u1EEB b\u1EA3n d\u1EF1ng Cycles t\xE1ch l\u1EDBp
{float w=smoothstep(.3,.6,nh);S=E*.6;if(w<1.)S=mix(pc(R,nh)*oc,S,w);S*=f0*ab.x+ab.y;}if((co&1028)!=0)S*=.25;
if((co&8)!=0){float w=texelFetch(tVL,ivec2(5,vI),0).w,b=texelFetch(tVL,ivec2(6,vI),0).w,f=.04+.96*pow(1.-max(dot(Ng,V),0.),5.);D*=1.-w*f;S=S*(1.-w*f)+pc(reflect(-V,Ng),b)*w*f*oc;}
#endif
#endif
#ifdef CATN
S=(f0*.9+.03)*E*.6;
#ifdef KHOI
S*=.3;
#endif
#endif
vec3 L=D+S+m3.rgb*M;
#ifdef XEM
if(uXem==7)L=D+S*2.+m3.rgb*M;else if(uXem==8)L=D+S*3.+m3.rgb*M;else if(uXem==9)L=D+m3.rgb*M;else if(uXem==1)L=E*.8;else if(uXem==2)L=mau;else if(uXem==3)L=S*4.;else if(uXem==4){o=vec4(N*.5+.5,1.);return;}else if(uXem==5)L=E;
#endif
o=vec4(tm(L),a);
#ifdef MONG
o.a=texelFetch(tVL,ivec2(7,vI),0).w;o.rgb*=o.a;
#endif
#endif
o.rgb+=(mua(gl_FragCoord.xy)-.5)/255.;
}`,sf=`precision highp float;in vec2 aP;in vec4 aO;in vec3 aM;uniform mat4 viewMatrix,projectionMatrix;uniform vec4 uQ;out vec2 p;out vec3 c;out float rc;
void main(){vec4 v=viewMatrix*vec4(aO.xyz,1.);float b=abs(aO.w),z=-v.z,r=max(b*uQ.x,uQ.y*z),k=clamp(b*uQ.x/(uQ.y*z),0.,1.);rc=aO.w<0.?-1.:(b+.0008*z)/r;v.xyz*=1.-min(.1,aO.w<0.?1.4*b:.5*b)/max(z,.1); /* b\xE1n k\xEDnh \xE2m: \u0111\xE8n sao, \u0111\xE8n l\u1ED3ng, ch\u1EC9 c\xF3 qu\u1EA7ng, kh\xF4ng c\xF3 l\xF5i */v.xy+=aP*r;p=aP;c=aM*uQ.z*mix(.35,1.,k)*smoothstep(uQ.w,uQ.w*.5,z);gl_Position=z<.15?vec4(2.,2.,2.,1.):projectionMatrix*v;}`,rf="precision highp float;in vec2 p;in vec3 c;in float rc;out vec4 o;void main(){float d=dot(p,p);if(d>1.)discard;float g=exp(-5.5*d)-.0041,e=sqrt(d);if(rc<0.)g*=smoothstep(.12,.5,e);float l=rc<0.?0.:1.-smoothstep(rc-.5*fwidth(e)-.12*rc,rc+.5*fwidth(e)+.12*rc,e);o=vec4(c*g+l*mix(vec3(1.,.95,.86),vec3(1.),.3)*step(.001,c.r),0.);}",af="precision highp float;in vec4 aP;uniform mat4 modelMatrix,viewMatrix,projectionMatrix,uGm;out vec4 q;void main(){vec4 w=modelMatrix*vec4(aP.xyz,1.);q=uGm*w;gl_Position=projectionMatrix*viewMatrix*w;}",of="precision highp float;in vec4 q;uniform sampler2D tG;uniform float uCoG;out vec4 o;void main(){vec3 c=uCoG>.5?texture(tG,q.xy/q.w*.5+.5).rgb:vec3(.2,.17,.14);o=vec4(c*vec3(.93,.95,.93)+.012,1.);}",lf="precision highp float;in vec2 aP;uniform mat4 viewMatrix;uniform vec2 uK;out vec3 d;void main(){d=transpose(mat3(viewMatrix))*vec3(aP*uK,-1.);gl_Position=vec4(aP,1.,1.);}",cf=`precision highp float;precision highp sampler3D;in vec3 d;out vec4 o;uniform sampler2D tTroi;uniform float uTr,uTv;uniform sampler3D tLut;uniform mat3 uWB;uniform vec3 uLs;
void main(){vec3 n=normalize(d);vec3 c=textureLod(tTroi,vec2(.5-atan(-n.z,n.x)*.15915494,min((.5-asin(clamp(n.y,-1.,1.))*.31830989)/uTv,.998)),0.).rgb*uTr;c=clamp((log2(max(uWB*c,0.)+uLs.x)-uLs.y)*uLs.z,0.,1.);
o=vec4(textureLod(tLut,c*(32./33.)+.5/33.,0.).rgb+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}`,hf="precision highp float;in vec3 aP;in vec2 aU;uniform mat4 viewMatrix,projectionMatrix;out vec2 u;void main(){u=aU;gl_Position=projectionMatrix*viewMatrix*vec4(aP,1.);}",uf="precision highp float;in vec2 u;out vec4 o;uniform sampler2D tL;uniform float uM;void main(){vec3 c=texture(tL,u).rgb;o=vec4(c*c*uM,0.);}",ff="precision highp float;in vec2 aP;void main(){gl_Position=vec4(aP,0.,1.);}",df=`precision highp float;uniform sampler2D tA;uniform vec4 uC;uniform vec2 uS;out vec4 o;
void main(){if(uS.x>=1.){o=vec4(texelFetch(tA,ivec2(gl_FragCoord.xy),0).rgb,1.);return;}vec2 p=gl_FragCoord.xy*uS,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,m=uC.xy-.5,a=clamp((c-1.),vec2(.5),m)*uC.zw,b=clamp(c+w2/w,vec2(.5),m)*uC.zw,d=clamp(c+2.,vec2(.5),m)*uC.zw;
vec3 q=texture(tA,b).rgb,x0=texture(tA,vec2(a.x,b.y)).rgb,x1=texture(tA,vec2(d.x,b.y)).rgb,y0=texture(tA,vec2(b.x,a.y)).rgb,y1=texture(tA,vec2(b.x,d.y)).rgb;
vec3 t=q*w.x*w.y+x0*w0.x*w.y+x1*w3.x*w.y+y0*w.x*w0.y+y1*w.x*w3.y;t/=w.x*w.y+(w0.x+w3.x)*w.y+w.x*(w0.y+w3.y);
o=vec4(clamp(t,min(q,min(min(x0,x1),min(y0,y1))),max(q,max(max(x0,x1),max(y0,y1)))),1.);}`;var ns=s=>new Uint8Array(s);function I_(s,t){let e=ns(t),n=0,i=0,r=0,a=0,l,o=u=>{for(;a<u;)r|=(s[n++]|0)<<a,a+=8},c=u=>{o(u);let p=r&(1<<u)-1;return r>>>=u,a-=u,p},h=u=>{let p=Math.max(1,...u),g=new Uint16Array(1<<p);for(let x=1,d=0;x<=p;x++,d<<=1)for(let m=0;m<u.length;m++)if(u[m]==x){let v=0;for(let E=0;E<x;E++)v|=(d>>E&1)<<x-1-E;for(;v<1<<p;v+=1<<x)g[v]=m<<4|x;d++}return{m:p,T:g}},f=u=>{o(u.m);let p=u.T[r&(1<<u.m)-1];return r>>>=p&15,a-=p&15,p>>4};do{l=c(1);let u=c(2);if(!u){n-=a>>3,r=a=0;let x=s[n]|s[n+1]<<8;e.set(s.subarray(n+4,n+4+x),i),n+=4+x,i+=x;continue}let p,g;if(u==1)p=h(Array.from({length:288},(x,d)=>d<144?8:d<256?9:d<280?7:8)),g=h(Array(30).fill(5));else{let x=c(5)+257,d=c(5)+1,m=c(4)+4,v=Array(19).fill(0);for(let w=0;w<m;w++)v[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][w]]=c(3);let E=h(v),M=[];for(;M.length<x+d;){let w=f(E);if(w<16)M.push(w);else{let b=w==16?M[M.length-1]:0;for(let _=w==16?3+c(2):w==17?3+c(3):11+c(7);_--;)M.push(b)}}p=h(M.slice(0,x)),g=h(M.slice(x))}for(let x;(x=f(p))!=256;){if(x<256){e[i++]=x;continue}x-=257;let d=x<8?x+3:x==28?258:0;if(!d){let E=(x>>2)-1;d=(4+(x&3)<<E)+3+c(E)}let m=f(g),v=m+1;if(m>3){let E=(m>>1)-1;v=(2+(m&1)<<E)+1+c(E)}for(;d--;i++)e[i]=e[i-v]}}while(!l);return e}async function Dc(s,t){try{return ns(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}catch{return I_(ns(s),t)}}async function Bo(s){if(s.b)return s.b;for(let t=0;;t++)try{let e=await fetch(s.f);if(!e.ok)throw new Error(e.status);return await e.arrayBuffer()}catch(e){if(t||/^4/.test(e.message))throw e;await new Promise(n=>setTimeout(n,600))}}function Er(s,t,e,n,i,r){let a=r?65535:255;for(let l=0;l<n;l++){let o=0;if(r)for(let c=0;c<e;c++){let h=s[t+c]|s[t+e+c]<<8;o=o+(h&1?-(h+1>>1):h>>1)&a,i[c*n+l]=o}else for(let c=0;c<e;c++){let h=s[t+c];o=o+(h&1?-(h+1>>1):h>>1)&a,i[c*n+l]=o}t+=e*(r?2:1)}return t}async function L_(s){let t=await Dc(await Bo(s),s.n),e=[],n=new Map;for(let i of s.lo){let r=n.get(i.o);if(!r){let l=i.nv,o=i.o;r={P:new Int16Array(l*4),N:new Int8Array(l*4),U:new Int16Array(l*2)},o=Er(t,o,l,4,r.P,1);{let u=new Int8Array(l*3);o=Er(t,o,l,3,u);for(let p=0;p<l;p++){let g=u[p*3]/127,x=u[p*3+1]/127,d=1-Math.abs(g)-Math.abs(x);if(d<0){let v=g;g=(1-Math.abs(x))*(v>=0?1:-1),x=(1-Math.abs(v))*(x>=0?1:-1)}let m=127/Math.hypot(g,x,d);r.N[p*4]=g*m,r.N[p*4+1]=x*m,r.N[p*4+2]=d*m,r.N[p*4+3]=u[p*3+2]}}o=Er(t,o,l,2,r.U,1),i.k=="T"&&(r.L=new Uint16Array(l*2),o=Er(t,o,l,2,r.L,1)),(i.k=="V"||i.cm)&&(r.S=ns(l*4),o=Er(t,o,l,4,r.S));let c=i.ni+(i.n1||0)+(i.n2||0),h=r.I=l>65535?new Uint32Array(c):new Uint16Array(c),f=0;for(let u=0;u<c;u++){let p=t[o+u]|t[o+c+u]<<8|t[o+2*c+u]<<16;h[u]=f-p,p||f++}n.set(i.o,r)}let a={...r,o:i.o};i.ow!=null&&(a.W=new Float32Array(t.slice(i.ow,i.ow+i.lap*48).buffer),i.mc&&(a.MC=t.slice(i.ow+i.lap*48,i.ow+i.lap*52))),e.push(a)}return e}var Ii=Float32Array.from({length:256},(s,t)=>{let e=t/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),Lc=new Uint8Array(4097);for(let s=0;s<=4096;s++){let t=s/4096;Lc[s]=Math.round(255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055))}var D_=(s,t)=>self.OffscreenCanvas?new OffscreenCanvas(s,t):Object.assign(document.createElement("canvas"),{width:s,height:t});async function N_(s){let t=new Blob([await Bo(s)],{type:"image/webp"}),e;try{e=await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{try{e=await createImageBitmap(t)}catch(c){if(!self.document)throw c;e=new Image;let h=URL.createObjectURL(t);e.src=h,await e.decode(),URL.revokeObjectURL(h)}}let n=e.width,i=e.height,r=D_(n,i),a=r.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("kh\xF4ng c\xF3 khung v\u1EBD");a.drawImage(e,0,0),e.close&&e.close();let l=a.getImageData(0,0,n,i).data;return r.width=1,{w:n,h:i,d:new Uint8Array(l.buffer)}}async function U_(s){let t=await N_(s),{w:e,h:n}=t;if(s.kieu=="tam")return{w:e,h:n,muc:[t.d]};if(s.kieu=="pc"){let c=[],h=0;for(let f=0;f<s.so;f++){let u=Math.max(1,e>>f),p=Math.max(1,e>>f+1),g=ns(u*p*4);for(let x=0;x<p;x++)g.set(t.d.subarray((h+x)*e*4,(h+x)*e*4+u*4),x*u*4);h+=p,c.push(g)}return{w:e,h:e/2,muc:c}}let i=e,r=t.d;if(s.kieu==1){r=ns(i*i*4);let c=i*i,h=n/i|0,f=t.d;for(let u=0;u<c;u++)r[u*4]=f[u*4],r[u*4+1]=f[(u+c)*4],r[u*4+2]=h>2?f[(u+2*c)*4]:255,r[u*4+3]=h>3?f[(u+3*c)*4]:255}else if(s.kieu==2){r=t.d.slice(0,i*i*4);for(let c=0,h=i*i;c<h;c++)r[c*4+3]=t.d[(c+h)*4]}let a=[r],l=s.kieu!=1,o=0;if(s.kieu==2){let c=0;for(let h=3;h<r.length;h+=4)c+=r[h]>127;o=c/(i*i)}for(let c=i,h=r;c>1;){let f=c>>1,u=ns(f*f*4),p=c*4;for(let g=0;g<f;g++)for(let x=0;x<f;x++){let d=(g*2*c+x*2)*4,m=(g*f+x)*4;if(s.kieu==2){let v=h[d+3]+8,E=h[d+7]+8,M=h[d+p+3]+8,w=h[d+p+7]+8,b=v+E+M+w;for(let _=0;_<3;_++)u[m+_]=Lc[(Ii[h[d+_]]*v+Ii[h[d+4+_]]*E+Ii[h[d+p+_]]*M+Ii[h[d+p+4+_]]*w)/b*4096+.5|0]}else if(l)for(let v=0;v<3;v++)u[m+v]=Lc[(Ii[h[d+v]]+Ii[h[d+4+v]]+Ii[h[d+p+v]]+Ii[h[d+p+4+v]])*1024+.5|0];else for(let v=0;v<3;v++)u[m+v]=h[d+v]+h[d+4+v]+h[d+p+v]+h[d+p+4+v]+2>>2;u[m+3]=h[d+3]+h[d+7]+h[d+p+3]+h[d+p+7]+2>>2}a.push(u),h=u,c=f}if(s.kieu==2)for(let c=1;c<a.length;c++){let h=a[c],f=h.length/4,u=.25,p=6;for(let x=0;x<9;x++){let d=(u+p)/2,m=0;for(let v=3;v<h.length;v+=4)m+=h[v]*d>127;m/f>o?p=d:u=d}let g=Math.min(4,(u+p)/2);for(let x=3;x<h.length;x+=4)h[x]=Math.min(255,h[x]*g)}return{w:e,h:e,muc:a}}var pf=new Float32Array(1),F_=new Uint32Array(pf.buffer),O_=s=>{pf[0]=s;let t=F_[0],e=t>>>16&32768,n=(t>>>23&255)-112,i=t>>>13&1023;return n<=0?n<-10?e:e|(t&8388607|8388608)>>>14-n:n>=31?e|31743:e|n<<10|i},wr=s=>{let t=s&32768?-1:1,e=s>>10&31,n=s&1023;return t*(e?2**(e-15)*(1+n/1024):2**-14*n/1024)};async function B_({kt:s,...t}){let e=await Dc(await Bo(t),0),[n,i,r]=s,a=n*i*r,l=new Uint16Array(e.buffer,e.byteOffset,e.length>>1),o=l.length/(a*6),c=new Uint16Array(a*24),h=new Uint8Array(a*4),f=new Float32Array(6);for(let u=0;u<a*6;u++){for(let p=0;p<3;p++)c[u*4+p]=l[u*o+p];c[u*4+3]=15360}{let u=new Float32Array(a);for(let g=0;g<a;g++){let x=0;for(let d=0;d<6;d++)x+=wr(c[(d*a+g)*4+1]);u[g]=x}let p=Float32Array.from({length:31744},(g,x)=>wr(x));for(let g=0;g<2;g++){let x=u.slice(),d=c.slice();for(let m=0;m<r;m++)for(let v=0;v<i;v++)for(let E=0;E<n;E++){let M=(m*i+v)*n+E,w=[],b=0;for(let I=-1;I<=1;I++)for(let C=-1;C<=1;C++)for(let N=-1;N<=1;N++){let P=E+N,R=v+C,L=m+I;if((N||C||I)&&P>=0&&R>=0&&L>=0&&P<n&&R<i&&L<r){let z=(L*i+R)*n+P;w.push(z),b+=x[z]}}if(b/=w.length,x[M]>.4*b)continue;let _=w.filter(I=>x[I]>=.7*b);if(!_.length)continue;let T=0;for(let I=0;I<6;I++)for(let C=0;C<3;C++){let N=0;for(let P of _)N+=p[d[(I*a+P)*4+C]&32767]||0;N/=_.length,c[(I*a+M)*4+C]=O_(N),C==1&&(T+=N)}u[M]=T}}}for(let u=0;u<a;u++){for(let p=0;p<6;p++){let g=(p*a+u)*4;f[p]=wr(c[g])*.21+wr(c[g+1])*.72+wr(c[g+2])*.07}for(let p=0;p<3;p++)h[u*4+p]=128+127*(f[p*2]-f[p*2+1])/(f[p*2]+f[p*2+1]+1e-5);h[u*4+3]=255}return{o:c,h}}var Nc=async s=>s.v=="ls"?B_(s):s.v=="hinh"?L_(s):s.v=="anh"?U_(s):Dc(await Bo(s),s.n||0);var mf={mt:["quan","thang"],quan:["mt","t2","thang"],t2:["mt","quan","t3","thang"],t3:["mt","t4","t2","thang"],t4:["mt","t3"],thang:["mt","t3","t2"]},zo=["mtquan","quanmt","thangt3","t2quan","t3t4","t4t3"],z_=(s,t,e)=>s<t?t:s>e?e:s,k_=()=>new Promise(s=>{let t=setTimeout(s,90);requestAnimationFrame(()=>{clearTimeout(t),s()})}),gf=new Float32Array(1),G_=new Uint32Array(gf.buffer),ko=s=>{gf[0]=s;let t=G_[0],e=t>>>16&32768,n=(t>>>23&255)-112,i=t>>>13&1023;return n<=0?n<-10?e:e|(t&8388607|8388608)>>>14-n:n>=31?e|31743:e|n<<10|i};var Go=class{constructor(t,e,{dt:n=!1,xem:i=0}={}){Object.assign(this,{cv:t,DL:e,dt:n,muc:0,vung:{},lo:[],hang:[],tai:0,dem:{},ban:!0,mat:!1,cua:{},tamMB:0,anhMB:0,hinhMB:0});let r=this.r=new Uo({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});r.outputColorSpace=Xi,r.toneMapping=gn,r.setClearColor(329484,1),r.sortObjects=!0,r.info.autoReset=!0,r.setOpaqueSort((o,c)=>{let h=o.object,f=c.object;return(h.lop||0)-(f.lop||0)||(h.ct||0)-(f.ct||0)||o.material.id-c.material.id||h.xa-f.xa}),r.setTransparentSort((o,c)=>c.object.xa-o.object.xa);let a=this.gl=r.getContext();{let o=+(new URLSearchParams(self.location?.search||"").get("mau")||4),c=a.getInternalformatParameter(a.RENDERBUFFER,a.RGB8,a.SAMPLES)||[];this.mau4=Math.min(o,c[0]||0),this.mauCo=c}this.khungCo={},this.tl=1,this.mau=this.mau4,this.W=t.width,this.H=t.height,this.thang=0,a.getError();for(let o of[a.RGB8,a.RGBA8]){this.kieuMau=o;let c=this.khungMs(this.mau4);a.bindFramebuffer(a.READ_FRAMEBUFFER,c.f),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.blitFramebuffer(0,0,c.W,c.H,0,0,c.W,c.H,a.COLOR_BUFFER_BIT,a.NEAREST);let h=a.getError();if(a.bindFramebuffer(a.FRAMEBUFFER,null),this.boKhung(c),delete this.khungCo[this.mau4],!h){this.thang=1;break}}this.thang||(this.kieuMau=a.RGB8);let l=a.getExtension("EXT_texture_filter_anisotropic");this.an=l?Math.min(a.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT),+(new URLSearchParams(self.location?.search||"").get("an")||0)||(n?6:8)):0,this.AN=l,this.canh=new Yi,this.canh.matrixWorldAutoUpdate=!1,this.mayAnh=new Fe(60,1,.06,160),this.xem=i,this.luong(),this.khoiTaoAnh()}luong(){this.cho={},this.so=0;let t=this.dt?2:Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-2));this.tho=[],this.vong=0;try{if(!self.OffscreenCanvas)throw 0;let e=URL.createObjectURL(new Blob([`var B=t=>new Uint8Array(t);function W(t,n){let a=B(n),f=0,c=0,u=0,w=0,p,g=e=>{for(;w<e;)u|=(t[f++]|0)<<w,w+=8},r=e=>{g(e);let o=u&(1<<e)-1;return u>>>=e,w-=e,o},i=e=>{let o=Math.max(1,...e),y=new Uint16Array(1<<o);for(let s=1,l=0;s<=o;s++,l<<=1)for(let b=0;b<e.length;b++)if(e[b]==s){let h=0;for(let A=0;A<s;A++)h|=(l>>A&1)<<s-1-A;for(;h<1<<o;h+=1<<s)y[h]=b<<4|s;l++}return{m:o,T:y}},m=e=>{g(e.m);let o=e.T[u&(1<<e.m)-1];return u>>>=o&15,w-=o&15,o>>4};do{p=r(1);let e=r(2);if(!e){f-=w>>3,u=w=0;let s=t[f]|t[f+1]<<8;a.set(t.subarray(f+4,f+4+s),c),f+=4+s,c+=s;continue}let o,y;if(e==1)o=i(Array.from({length:288},(s,l)=>l<144?8:l<256?9:l<280?7:8)),y=i(Array(30).fill(5));else{let s=r(5)+257,l=r(5)+1,b=r(4)+4,h=Array(19).fill(0);for(let k=0;k<b;k++)h[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][k]]=r(3);let A=i(h),M=[];for(;M.length<s+l;){let k=m(A);if(k<16)M.push(k);else{let q=k==16?M[M.length-1]:0;for(let U=k==16?3+r(2):k==17?3+r(3):11+r(7);U--;)M.push(q)}}o=i(M.slice(0,s)),y=i(M.slice(s))}for(let s;(s=m(o))!=256;){if(s<256){a[c++]=s;continue}s-=257;let l=s<8?s+3:s==28?258:0;if(!l){let A=(s>>2)-1;l=(4+(s&3)<<A)+3+r(A)}let b=m(y),h=b+1;if(b>3){let A=(b>>1)-1;h=(2+(b&1)<<A)+1+r(A)}for(;l--;c++)a[c]=a[c-h]}}while(!p);return a}async function C(t,n){try{return B(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}catch{return W(B(t),n)}}async function N(t){if(t.b)return t.b;for(let n=0;;n++)try{let a=await fetch(t.f);if(!a.ok)throw new Error(a.status);return await a.arrayBuffer()}catch(a){if(n||/^4/.test(a.message))throw a;await new Promise(f=>setTimeout(f,600))}}function L(t,n,a,f,c,u){let w=u?65535:255;for(let p=0;p<f;p++){let g=0;if(u)for(let r=0;r<a;r++){let i=t[n+r]|t[n+a+r]<<8;g=g+(i&1?-(i+1>>1):i>>1)&w,c[r*f+p]=g}else for(let r=0;r<a;r++){let i=t[n+r];g=g+(i&1?-(i+1>>1):i>>1)&w,c[r*f+p]=g}n+=a*(u?2:1)}return n}async function _(t){let n=await C(await N(t),t.n),a=[],f=new Map;for(let c of t.lo){let u=f.get(c.o);if(!u){let p=c.nv,g=c.o;u={P:new Int16Array(p*4),N:new Int8Array(p*4),U:new Int16Array(p*2)},g=L(n,g,p,4,u.P,1);{let e=new Int8Array(p*3);g=L(n,g,p,3,e);for(let o=0;o<p;o++){let y=e[o*3]/127,s=e[o*3+1]/127,l=1-Math.abs(y)-Math.abs(s);if(l<0){let h=y;y=(1-Math.abs(s))*(h>=0?1:-1),s=(1-Math.abs(h))*(s>=0?1:-1)}let b=127/Math.hypot(y,s,l);u.N[o*4]=y*b,u.N[o*4+1]=s*b,u.N[o*4+2]=l*b,u.N[o*4+3]=e[o*3+2]}}g=L(n,g,p,2,u.U,1),c.k=="T"&&(u.L=new Uint16Array(p*2),g=L(n,g,p,2,u.L,1)),(c.k=="V"||c.cm)&&(u.S=B(p*4),g=L(n,g,p,4,u.S));let r=c.ni+(c.n1||0)+(c.n2||0),i=u.I=p>65535?new Uint32Array(r):new Uint16Array(r),m=0;for(let e=0;e<r;e++){let o=n[g+e]|n[g+r+e]<<8|n[g+2*r+e]<<16;i[e]=m-o,o||m++}f.set(c.o,u)}let w={...u,o:c.o};c.ow!=null&&(w.W=new Float32Array(n.slice(c.ow,c.ow+c.lap*48).buffer),c.mc&&(w.MC=n.slice(c.ow+c.lap*48,c.ow+c.lap*52))),a.push(w)}return a}var S=Float32Array.from({length:256},(t,n)=>{let a=n/255;return a<=.04045?a/12.92:((a+.055)/1.055)**2.4}),T=new Uint8Array(4097);for(let t=0;t<=4096;t++){let n=t/4096;T[t]=Math.round(255*(n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055))}var D=(t,n)=>self.OffscreenCanvas?new OffscreenCanvas(t,n):Object.assign(document.createElement("canvas"),{width:t,height:n});async function H(t){let n=new Blob([await N(t)],{type:"image/webp"}),a;try{a=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{try{a=await createImageBitmap(n)}catch(r){if(!self.document)throw r;a=new Image;let i=URL.createObjectURL(n);a.src=i,await a.decode(),URL.revokeObjectURL(i)}}let f=a.width,c=a.height,u=D(f,c),w=u.getContext("2d",{willReadFrequently:!0});if(!w)throw new Error("kh\\xF4ng c\\xF3 khung v\\u1EBD");w.drawImage(a,0,0),a.close&&a.close();let p=w.getImageData(0,0,f,c).data;return u.width=1,{w:f,h:c,d:new Uint8Array(p.buffer)}}async function Y(t){let n=await H(t),{w:a,h:f}=n;if(t.kieu=="tam")return{w:a,h:f,muc:[n.d]};if(t.kieu=="pc"){let r=[],i=0;for(let m=0;m<t.so;m++){let e=Math.max(1,a>>m),o=Math.max(1,a>>m+1),y=B(e*o*4);for(let s=0;s<o;s++)y.set(n.d.subarray((i+s)*a*4,(i+s)*a*4+e*4),s*e*4);i+=o,r.push(y)}return{w:a,h:a/2,muc:r}}let c=a,u=n.d;if(t.kieu==1){u=B(c*c*4);let r=c*c,i=f/c|0,m=n.d;for(let e=0;e<r;e++)u[e*4]=m[e*4],u[e*4+1]=m[(e+r)*4],u[e*4+2]=i>2?m[(e+2*r)*4]:255,u[e*4+3]=i>3?m[(e+3*r)*4]:255}else if(t.kieu==2){u=n.d.slice(0,c*c*4);for(let r=0,i=c*c;r<i;r++)u[r*4+3]=n.d[(r+i)*4]}let w=[u],p=t.kieu!=1,g=0;if(t.kieu==2){let r=0;for(let i=3;i<u.length;i+=4)r+=u[i]>127;g=r/(c*c)}for(let r=c,i=u;r>1;){let m=r>>1,e=B(m*m*4),o=r*4;for(let y=0;y<m;y++)for(let s=0;s<m;s++){let l=(y*2*r+s*2)*4,b=(y*m+s)*4;if(t.kieu==2){let h=i[l+3]+8,A=i[l+7]+8,M=i[l+o+3]+8,k=i[l+o+7]+8,q=h+A+M+k;for(let U=0;U<3;U++)e[b+U]=T[(S[i[l+U]]*h+S[i[l+4+U]]*A+S[i[l+o+U]]*M+S[i[l+o+4+U]]*k)/q*4096+.5|0]}else if(p)for(let h=0;h<3;h++)e[b+h]=T[(S[i[l+h]]+S[i[l+4+h]]+S[i[l+o+h]]+S[i[l+o+4+h]])*1024+.5|0];else for(let h=0;h<3;h++)e[b+h]=i[l+h]+i[l+4+h]+i[l+o+h]+i[l+o+4+h]+2>>2;e[b+3]=i[l+3]+i[l+7]+i[l+o+3]+i[l+o+7]+2>>2}w.push(e),i=e,r=m}if(t.kieu==2)for(let r=1;r<w.length;r++){let i=w[r],m=i.length/4,e=.25,o=6;for(let s=0;s<9;s++){let l=(e+o)/2,b=0;for(let h=3;h<i.length;h+=4)b+=i[h]*l>127;b/m>g?o=l:e=l}let y=Math.min(4,(e+o)/2);for(let s=3;s<i.length;s+=4)i[s]=Math.min(255,i[s]*y)}return{w:a,h:a,muc:w}}var K=new Float32Array(1),X=new Uint32Array(K.buffer),Z=t=>{K[0]=t;let n=X[0],a=n>>>16&32768,f=(n>>>23&255)-112,c=n>>>13&1023;return f<=0?f<-10?a:a|(n&8388607|8388608)>>>14-f:f>=31?a|31743:a|f<<10|c},j=t=>{let n=t&32768?-1:1,a=t>>10&31,f=t&1023;return n*(a?2**(a-15)*(1+f/1024):2**-14*f/1024)};async function d({kt:t,...n}){let a=await C(await N(n),0),[f,c,u]=t,w=f*c*u,p=new Uint16Array(a.buffer,a.byteOffset,a.length>>1),g=p.length/(w*6),r=new Uint16Array(w*24),i=new Uint8Array(w*4),m=new Float32Array(6);for(let e=0;e<w*6;e++){for(let o=0;o<3;o++)r[e*4+o]=p[e*g+o];r[e*4+3]=15360}{let e=new Float32Array(w);for(let y=0;y<w;y++){let s=0;for(let l=0;l<6;l++)s+=j(r[(l*w+y)*4+1]);e[y]=s}let o=Float32Array.from({length:31744},(y,s)=>j(s));for(let y=0;y<2;y++){let s=e.slice(),l=r.slice();for(let b=0;b<u;b++)for(let h=0;h<c;h++)for(let A=0;A<f;A++){let M=(b*c+h)*f+A,k=[],q=0;for(let v=-1;v<=1;v++)for(let x=-1;x<=1;x++)for(let I=-1;I<=1;I++){let F=A+I,R=h+x,O=b+v;if((I||x||v)&&F>=0&&R>=0&&O>=0&&F<f&&R<c&&O<u){let G=(O*c+R)*f+F;k.push(G),q+=s[G]}}if(q/=k.length,s[M]>.4*q)continue;let U=k.filter(v=>s[v]>=.7*q);if(!U.length)continue;let E=0;for(let v=0;v<6;v++)for(let x=0;x<3;x++){let I=0;for(let F of U)I+=o[l[(v*w+F)*4+x]&32767]||0;I/=U.length,r[(v*w+M)*4+x]=Z(I),x==1&&(E+=I)}e[M]=E}}}for(let e=0;e<w;e++){for(let o=0;o<6;o++){let y=(o*w+e)*4;m[o]=j(r[y])*.21+j(r[y+1])*.72+j(r[y+2])*.07}for(let o=0;o<3;o++)i[e*4+o]=128+127*(m[o*2]-m[o*2+1])/(m[o*2]+m[o*2+1]+1e-5);i[e*4+3]=255}return{o:r,h:i}}var P=async t=>t.v=="ls"?d(t):t.v=="hinh"?_(t):t.v=="anh"?Y(t):C(await N(t),t.n||0),V=t=>{let n=new Set,a=f=>{if(f){if(ArrayBuffer.isView(f))n.add(f.buffer);else if(typeof f=="object")for(let c in f)a(f[c])}};return a(t),[...n]};var z=new Map;onmessage=async({data:t})=>{try{if(t.v=="khuc"){let a=z.get(t.id).slice(t.a,t.b);t.het&&z.delete(t.id),postMessage({i:t.i,r:a},[a.buffer]);return}let n=await P(t);if(t.kieu=="tam"&&n.muc[0].length>8e6){z.set(t.i,n.muc[0]),postMessage({i:t.i,r:{w:n.w,h:n.h,giu:t.i}});return}postMessage({i:t.i,r:n},V(n))}catch(n){postMessage({i:t.i,e:String(n&&n.message||n)})}};
`],{type:"text/javascript"}));for(let n=0;n<t;n++){let i=new Worker(e,{type:"module"});i.onmessage=({data:{i:r,r:a,e:l}})=>{let o=this.cho[r];delete this.cho[r],o&&(l?o[1](new Error(l)):o[0](a))},i.onerror=()=>{this.tho=[];for(let r in this.cho){let a=this.cho[r];delete this.cho[r],Nc(a[2]).then(a[0],a[1])}},this.tho.push(i)}}catch{this.tho=[]}}uuCua(t){let e=t.uu||0,n=this.sapV||[],i=r=>r==this.oVung||this.oVung==null?0:n.includes(r)||this.oVung=="mt"&&r=="quan"?1:2;return t.vg?(t.dot==0?[0,.02,.3]:t.dot<3?[.01,.05,2.2]:[.5,.55,2.6])[i(t.vg)]:t.so_!=null?2+(this.anhVung[this.oVung]?.has(t.so_)?0:n.some(r=>this.anhVung[r]?.has(t.so_))?.3:1):e}xepLai(){for(let t of this.hang)t[3]>=0&&(t[2]=this.uuCua({so_:t[3]}));if(this.hang.sort((t,e)=>t[2]-e[2]),!!this.xep){for(let t of this.xep)t.uu=this.uuCua(t.d);this.xep.sort((t,e)=>t.uu-e.uu)}}viec(t){return new Promise((e,n)=>{this.xep||=[],this.hong||=new Set;let i=0,r=t.z||this.DL.co?.[t.f]||2e4;this.byXep=(this.byXep||0)+r;let a=()=>{let o=this.uuCua(t),c=this.xep.length;for(;c&&this.xep[c-1].uu>o;)c--;this.xep.splice(c,0,{d:t,uu:o,chay:()=>this.viec1({...t}).then(h=>{this.hong.delete(t),this.nghiMang=0,this.byXong=(this.byXong||0)+r,e(h)},l)}),this.chayViec()},l=o=>{i++;let c=String(o.message);if(/^4\d\d$/.test(c)&&(this.trangCu=1),this.trangCu||self.MOT||this.oVung==null&&i>3||i>2&&!/^5\d\d$|fetch|network|load|mạng/i.test(c))return this.hong.delete(t),n(o);this.hong.add(t),performance.now()>=(this.mangToi||0)&&(this.nghiMang=Math.min(8e3,(this.nghiMang||500)*2),this.mangToi=performance.now()+this.nghiMang,setTimeout(()=>this.chayViec(),this.nghiMang+5)),a()};a()})}chayViec(){if(this.dangLam||=0,performance.now()<(this.mangToi||0)||!this.xep)return;let t=0;for(let n of this.hang)n[3]>=0&&(t+=n[0]);let e=this.dt?32:48;for(;this.xep.length&&this.dangLam<(this.nghiMang?1:this.oVung==null?24:this.dt?6:this.dangDi?5:9);){let n=0,i=this.xep[0];if(t>e&&i.d.so_!=null){let l=this.xep;if(n=l.findIndex(c=>c.d.so_==null||t<e*2&&c.uu<2.3||!c.tai&&!self.MOT),n<0)return;let o=l[n];if(o.d.so_!=null&&!(t<e*2&&o.uu<2.3)){o.tai=1,this.dangLam++,fetch(new URL(o.d.f,document.baseURI).href).then(c=>c.ok?c.arrayBuffer():null).then(c=>{c&&(o.d.b=c)},()=>{}).then(()=>{this.dangLam--,this.chayViec()});continue}}let[r]=this.xep.splice(n,1);this.dangLam++;let a=()=>{this.dangLam--,this.chayViec()};r.chay().then(a,a),r.d.so_!=null&&(t+=1.3)}}viec1(t){if(self.MOT){let i=document.getElementById(t.f);t.b=i._b||(i._b=Uint8Array.fromBase64?Uint8Array.fromBase64(i.textContent).buffer:Uint8Array.from(atob(i.textContent),r=>r.charCodeAt(0)).buffer)}else t.f=new URL(t.f,document.baseURI).href;if(!this.tho.length)return Nc(t);let e=++this.so,n=this.tho[this.vong++%this.tho.length];return new Promise((i,r)=>{this.cho[e]=[a=>{a?.giu!=null&&(a.tho=n),i(a)},r,t],n.postMessage({i:e,...t})})}day(t,e,n=2,i=-1){return new Promise(r=>{let a=this.hang,l=a.length;for(;l&&a[l-1][2]>n;)l--;a.splice(l,0,[t,o=>e(o)===!1?!1:(r(),!0),n,i])})}dayBot(t,e=t>8,n=!1){if(!t)return 0;let{gl:i}=this;if(n&&this.rao){if(i.getSyncParameter(this.rao,i.SYNC_STATUS)!=i.SIGNALED&&performance.now()-this.raoLuc<300)return 0;i.deleteSync(this.rao),this.rao=null}let r=this.hang,a=performance.now(),l=0,o=0,c=0;for(this.quy=Math.min((this.quy||0)+t,Math.max(.27,t));r.length&&performance.now()-a<(e?24:2);){let h=r[0],f=h[2]>=1.5;if(!e&&(f?this.quy<=0||t<.001:o>=(this.tranMoi??1.5)||c>=(this.tranSo??8)))break;let u=h[1](e),p=u?h[0]:.262144;if(u?r.splice(r.indexOf(h),1):h[0]=Math.max(.01,h[0]-p),l+=p,e){if(l>t)break}else f?this.quy-=Math.max(p,.13):(o+=p,c++)}return l&&n&&(this.rao=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),this.raoLuc=performance.now(),i.flush()),l&&this.xep?.length&&this.chayViec(),l}boGl(t,e,n){let i=new t;return this.r.properties.get(i).__webglTexture=n,i.loai=e,i}gan(t,e){this.r.state.activeTexture(this.gl.TEXTURE0),this.r.state.bindTexture(t,e);let n=this.gl;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ALIGNMENT,1)}chong(t,e,n){let i=this.gl,r=Math.log2(t)+1;e||(t=1,e=1);let a=i.createTexture();this.gan(i.TEXTURE_2D_ARRAY,a),i.texStorage3D(i.TEXTURE_2D_ARRAY,t==1?1:r,n?i.SRGB8_ALPHA8:i.RGBA8,t,t,e);let l=(o,c)=>i.texParameteri(i.TEXTURE_2D_ARRAY,o,c);return l(i.TEXTURE_MIN_FILTER,t==1?i.LINEAR:i.LINEAR_MIPMAP_LINEAR),l(i.TEXTURE_MAG_FILTER,i.LINEAR),l(i.TEXTURE_WRAP_S,i.REPEAT),l(i.TEXTURE_WRAP_T,i.REPEAT),this.an>1&&t>1&&i.texParameterf(i.TEXTURE_2D_ARRAY,this.AN.TEXTURE_MAX_ANISOTROPY_EXT,n?this.an:Math.min(2,this.an)),t>1&&(this.anhMB+=t*t*4*e*1.333/1e6),{co:t,sl:e,trong:Array.from({length:e},(o,c)=>e-1-c),t:this.boGl(qi,i.TEXTURE_2D_ARRAY,a),g:a}}khoiTaoAnh(){let{DL:t,dt:e,gl:n}=this,i=e?0:1,r={q:0,s:0,l:0,x:0,ns:0,nl:0};this.anh=t.anh.map((d,m)=>({...d,so:m,hang:d.k==1?["ns","nl","nl"][d.c[i]]:["s","l","x","q"][d.c[i]],lop:-1}));let a=d=>new Set((t.vung[d]?.vl||t.vl.map((m,v)=>v)).flatMap(m=>[t.vl[m].a,t.vl[m].n]).filter(m=>m>=0));this.anhVung={};for(let d in t.vung)this.anhVung[d]=a(d);for(let d in t.vung){let m=new Set;for(let E of[d,...mf[d]])for(let M of this.anhVung[E]||[])m.add(M);let v={};for(let E of m){if(e&&this.anh[E].b)continue;let M=this.anh[E].hang;v[M]=(v[M]||0)+1}for(let E in v)r[E]=Math.max(r[E],v[E])}let l=e?{q:110,s:44,l:13,x:0,ns:28,nl:0}:{q:0,s:150,l:60,x:6,ns:90,nl:40};for(let d in r)r[d]=Math.min(r[d],l[d]);this.demLop=r,this.be={q:this.chong(256,r.q,1),s:this.chong(512,r.s,1),l:this.chong(1024,r.l,1),x:this.chong(2048,r.x,1),ns:this.chong(512,r.ns,0),nl:this.chong(1024,r.nl,0)};let o=t.vl.length||1,c=this.bangD=new Uint16Array(o*36),h=(d,m,v)=>v.forEach((E,M)=>c[d*36+m*4+M]=ko(E));this.Z=h,t.vl.forEach((d,m)=>{let v=(d.mk==1?1:0)|(d.mk==2?2:0)|(d.vien?4:0)|(d.bong?8:0)|(d.dich?32:0)|(d.rm?64:0)|(/^(gau|lacda|bong)_bui/.test(d.ten)?128:0)|(/^mat_cafe/.test(d.ten)?1024:0)|(d.pa?256:0)|(/^tham_x|tham_bui/.test(d.ten)&&d.cat?512:0);h(m,0,[...d.mau,-1]),h(m,1,[0,0,0,-1]),h(m,2,[d.r,d.kl,d.f0,d.vai||0]),h(m,3,[...d.phat||[0,0,0],v]),h(m,4,[...d.vien?d.vien[0]:[0,0,0],d.vien?d.vien[2]:1]),h(m,5,[...d.vien?d.vien[1]:[0,0,0],d.bong?d.bong[0]:0]),h(m,6,[...d.vaim||[1,1,1],d.bong?d.bong[1]:0]),h(m,7,d.kinh?[...d.kinh,0]:[...d.dich?d.dich.slice(1,4).map(E=>E*d.dich[0]):[0,0,0],d.mo??1]),h(m,8,[d.nk??1,0,0,0])});let f=this.bangG=n.createTexture();this.gan(n.TEXTURE_2D,f),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,9,o);for(let d of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,d,n.NEAREST);n.texSubImage2D(n.TEXTURE_2D,0,0,0,9,o,n.RGBA,n.HALF_FLOAT,c);let u=n.createTexture(),p=n.createTexture();for(let[d,m,v,E,M,w]of[[u,33,n.RGB8,n.RGB,n.UNSIGNED_BYTE,null],[p,1,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array([128,150,128,255])]])this.khoi3(d,[m,m,m],v,E,M,w);let g=this.u={tVL:{value:this.boGl(xe,n.TEXTURE_2D,f)},tQ:{value:this.be.q.t},tS:{value:this.be.s.t},tL:{value:this.be.l.t},tX:{value:this.be.x.t},nS:{value:this.be.ns.t},nL:{value:this.be.nl.t},tLut:{value:this.boGl(si,n.TEXTURE_3D,u)},uWB:{value:new Ot},uLs:{value:new H(2**-8,-8,1/12.026)},uXem:{value:this.xem},uXn:{value:new Vt(3,4.5)}};this.hgMac=this.boGl(si,n.TEXTURE_3D,p);let x=t.lut;if(x)g.uLs.value.set(x.toe,x.lo,1/(x.hi-x.lo)),this.sangXong=this.viec({v:"bin",f:x.f,n:33**3*3}).then(d=>{this.gan(n.TEXTURE_3D,u),n.texSubImage3D(n.TEXTURE_3D,0,0,0,0,33,33,33,n.RGB,n.UNSIGNED_BYTE,d),this.ban=!0}),this.moc=Object.values(x.noi);else{let d=new Uint8Array(107811);for(let m=0,v=0;m<33;m++)for(let E=0;E<33;E++)for(let M=0;M<33;M++)for(let w of[M,E,m]){let b=2**(-8+w/32*12.026)-.00390625;d[v++]=255*z_(b/(b+.6)*1.15,0,1)**.4545}this.gan(n.TEXTURE_3D,u),n.texSubImage3D(n.TEXTURE_3D,0,0,0,0,33,33,33,n.RGB,n.UNSIGNED_BYTE,d),this.moc=[{vt:[0,1.5,0],ev:2,wb:0}]}this.phong=t.phong.map(()=>null),this.sang_=null}khoi3(t,e,n,i,r,a){let l=this.gl;this.gan(l.TEXTURE_3D,t),l.texStorage3D(l.TEXTURE_3D,1,n,...e);for(let[o,c]of[[l.TEXTURE_MIN_FILTER,l.LINEAR],[l.TEXTURE_MAG_FILTER,l.LINEAR],[l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_R,l.CLAMP_TO_EDGE]])l.texParameteri(l.TEXTURE_3D,o,c);a&&l.texSubImage3D(l.TEXTURE_3D,0,0,0,0,...e,i,r,a)}lopCho(t){if(t.lop>=0)return!0;let e=this.be[t.hang],n=this.anhVung[this.oVung];if(!e.trong.length&&n?.has(t.so)){let i=this.anh.find(r=>r.hang==t.hang&&r.lop>=0&&r.ok&&!n.has(r.so));i&&(this.boAnh(i.so),i.k!=1&&setTimeout(()=>{Object.keys(this.vung).some(r=>this.anhVung[r].has(i.so))&&this.napAnh(i.so,3)},0))}if(!e.trong.length){let i=this.be.q;return t.k!=1&&t.f0&&i.co>1&&i.trong.length?(t.hang0=t.hang,t.hang="q",t.lop=i.trong.pop(),!0):(this.thieuLop=(this.thieuLop||0)+1,!1)}return t.lop=e.trong.pop(),!0}maLop(t){return{s:0,l:512,x:1024,q:1536,ns:0,nl:512}[t.hang]+t.lop}nhap(t,e){let{gl:n}=this,i=(this.khoNhap||={})[t+e]||=[],r=i.find(a=>!a.ban&&this.khungSo-a.khi>2);if(!r&&i.length<(e>1024?2:4)){let a=n.createTexture(),l=n.createFramebuffer();this.gan(n.TEXTURE_2D,a),n.texStorage2D(n.TEXTURE_2D,1,t,e,e),n.bindFramebuffer(n.READ_FRAMEBUFFER,l),n.framebufferTexture2D(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),i.push(r={t:a,f:l,khi:-9,ban:!1})}return r&&(r.ban=!0),r}async dayLop(t,e,n){let{gl:i}=this,r=this.be[t.hang],a=[],l=t.k==1?i.RGBA8:i.SRGB8_ALPHA8;for(let o=0,c=e.w;o<e.muc.length&&!(!n&&t.w0&&c<=t.w0);o++,c=Math.max(1,c>>1)){let h=c,f=e.muc[o],u=0,p=0,g=null;a.push(this.day(h*h*4/1e6,x=>{if(t.lop<0||!n&&t.p===null){g&&(g.ban=!1);return}let d=(v,E)=>{this.gan(i.TEXTURE_2D_ARRAY,r.g),i.texSubImage3D(i.TEXTURE_2D_ARRAY,o+n,0,v,t.lop,h,E,1,i.RGBA,i.UNSIGNED_BYTE,f.subarray(v*h*4,(v+E)*h*4))};if(x)return g&&(g.ban=!1),d(p,h-p),!0;if(h<128)return d(0,h),!0;if(!g&&!(g=this.nhap(l,h)))return d(p,h-p),!0;if(u<h){let v=Math.min(h-u,Math.max(1,65536/h|0));return this.gan(i.TEXTURE_2D,g.t),i.texSubImage2D(i.TEXTURE_2D,0,0,u,h,v,i.RGBA,i.UNSIGNED_BYTE,f.subarray(u*h*4,(u+v)*h*4)),u+=v,!1}let m=Math.min(h-p,Math.max(1,2**18/h|0));return i.bindFramebuffer(i.READ_FRAMEBUFFER,g.f),this.gan(i.TEXTURE_2D_ARRAY,r.g),i.copyTexSubImage3D(i.TEXTURE_2D_ARRAY,o+n,0,p,t.lop,0,p,h,m),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),p+=m,g.khi=this.khungSo,p<h?!1:(g.ban=!1,!0)},n?1.5:this.uuCua({so_:t.so}),n?-1:t.so))}await Promise.all(a)}napNho(t){let e=this.anh[t];if(!e||!e.f0||e.p||e.p0)return e?.p0||e?.p;if(this.lopCho(e))return e.p0=(async()=>{let n=await this.viec({v:"anh",f:e.f0,kieu:e.k,uu:1});if(e.p||(await this.dayLop(e,n,Math.log2(this.be[e.hang].co/n.w)),e.lop>=0&&e.p0&&(e.w0=n.w),e.ok||e.lop<0))return;let i=this.maLop(e);this.DL.vl.forEach((r,a)=>{r.a==t&&(this.Z(a,0,[...r.nhan,-2-i]),this.Z(a,1,r.cong))}),this.bangDoi=!0,this.ban=!0})().catch(()=>{})}napAnh(t,e=2){let n=this.anh[t];if(!n||n.p||this.dt&&n.b)return n?.p;if(this.lopCho(n))return n.hang0?this.napNho(t):n.p=(async()=>{let i;n.p0&&await n.p0;try{i=await this.viec({v:"anh",f:n.f[this.dt?0:1],kieu:n.k,uu:e,so_:t})}catch(a){console.warn("\u1EA3nh h\u1ECFng",n.f,a.message),n.p=null;return}if(i.w!=this.be[n.hang].co){console.warn("\u1EA3nh sai c\u1EE1",n.f,i.w);return}if(await this.dayLop(n,i,0),n.lop<0)return;let r=this.maLop(n);this.DL.vl.forEach((a,l)=>{a.a==t&&(this.Z(l,0,[...a.nhan,r]),this.Z(l,1,a.cong)),a.n==t&&(this.bangD[l*36+7]=ko(r),this.bangD[l*36+33]=ko(i.muc[i.muc.length-1][2]/255))}),this.bangDoi=!0,n.ok=1,this.ban=!0})()}boAnh(t){let e=this.anh[t];if(e.lop<0)return;this.be[e.hang].trong.push(e.lop),e.lop=-1,e.ok=0,e.w0=0,e.p=e.p0=null,e.hang0&&(e.hang=e.hang0,e.hang0=null),this.DL.vl.forEach((i,r)=>{i.a==t&&(this.Z(r,0,[...i.mau,-1]),this.Z(r,1,[0,0,0])),i.n==t&&(this.bangD[r*36+7]=ko(-1))}),this.bangDoi=!0}async napTam2(t,e,n=!0){let{gl:i}=this,r=await this.viec(t),a=i.createTexture(),l=r.muc?.length??1,o=e.mip?3:l;this.gan(i.TEXTURE_2D,a),i.texStorage2D(i.TEXTURE_2D,o,n?i.SRGB8_ALPHA8:i.RGBA8,r.w,r.h);for(let[f,u]of[[i.TEXTURE_MIN_FILTER,o>1?i.LINEAR_MIPMAP_LINEAR:i.LINEAR],[i.TEXTURE_MAG_FILTER,i.LINEAR],[i.TEXTURE_WRAP_S,e.lap?i.REPEAT:i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE]])i.texParameteri(i.TEXTURE_2D,f,u);if(r.w*r.h>1e6){let f=this.r.state,u=this.fXoa||=i.createFramebuffer();f.setScissorTest(!1),f.buffers.color.setMask(!0),f.buffers.color.setClear(0,0,0,0,!1),f.bindFramebuffer(i.FRAMEBUFFER,u);for(let p=0;p<o;p++)i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,p),i.clear(i.COLOR_BUFFER_BIT);i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,null,0),f.bindFramebuffer(i.FRAMEBUFFER,null)}if(r.giu!=null){let f=r.w,u=r.h,p=Math.max(1,2**18/f|0),g=Math.max(1,2**16/f|0),x=[];for(let d=0;d<u;d+=p){let m=Math.min(u,d+p),v=++this.so,E=new Promise((M,w)=>{this.cho[v]=[M,w,{}],r.tho.postMessage({i:v,v:"khuc",id:r.giu,a:d*f*4,b:m*f*4,het:m==u})});x.push(E.then(M=>{let w=[];for(let b=d;b<m;b+=g){let _=Math.min(g,m-b);w.push(this.day(f*_*4/1e6,()=>{this.gan(i.TEXTURE_2D,a),i.texSubImage2D(i.TEXTURE_2D,0,0,b,f,_,i.RGBA,i.UNSIGNED_BYTE,M.subarray((b-d)*f*4,(b-d+_)*f*4))},1))}return Promise.all(w)})),x.length>5&&await x.shift()}await Promise.all(x)}let c=[];if(r.muc)for(let f=0,u=r.w,p=r.h;f<l;f++,u=Math.max(1,u>>1),p=Math.max(1,p>>1)){let g=Math.max(1,65536/u|0);for(let x=0;x<p;x+=g){let d=Math.min(g,p-x);c.push(this.day(u*d*4/1e6,()=>{this.gan(i.TEXTURE_2D,a),i.texSubImage2D(i.TEXTURE_2D,f,0,x,u,d,i.RGBA,i.UNSIGNED_BYTE,r.muc[f].subarray(x*u*4,(x+d)*u*4))},1))}}await Promise.all(c),e.mip&&await this.day(4,()=>{this.gan(i.TEXTURE_2D,a),i.generateMipmap(i.TEXTURE_2D)},1);let h=this.boGl(xe,i.TEXTURE_2D,a);return h.mb=r.w*r.h*4*(o>1?1.33:1)/1e6,this.tamMB+=h.mb,h.g=a,h}bo2(t){t?.g&&(this.gl.deleteTexture(t.g),this.r.properties.remove(t),this.tamMB-=t.mb||0,t.g=null)}napVung(t,e=3,n=1/0,i=99){let r=this.DL.vung[t];if(!r)return Promise.resolve();let a=this.vung[t];a||(a=this.vung[t]={ten:t,lo:[],tam:[],manh:r.manh.map(()=>null),hien:!0},a.nen=this.napNen(t,a,r));let l=[a.nen],o=0;if(r.manh.forEach((h,f)=>{(h.dot<e||h.dot==e&&o++<i)&&!a.manh[f]&&(a.manh[f]=this.napManh(t,a,r,h).catch(u=>{a.manh[f]=null,console.warn(t,f,u.message)})),a.manh[f]&&l.push(a.manh[f])}),a.choVo||=Promise.all([a.nen,...r.manh.map((h,f)=>!h.dot&&a.manh[f])]).then(()=>{a.vo=1,this.ban=!0}),this.dt&&a.canDep&&(this.oVung==t||e==3&&zo.includes(this.oVung+t))){let h=a.canDep;a.canDep=null,a.nen.then(()=>{for(let f of h)f()})}a.choHinh=Promise.all(l);let c=[...this.anhVung[t]].sort((h,f)=>(this.anh[f].k==2)-(this.anh[h].k==2));if(n<1/0){for(let f of c)l.push(this.napNho(f));let h=0;for(let f of c){let u=this.DL.co[this.anh[f].f[this.dt?0:1]]||0;this.anh[f].k==1||h+u>n||(h+=u,l.push(this.napAnh(f)))}}else for(let h of c)l.push(this.napAnh(h,this.oVung==t?2:3));return Promise.all(l).then(h=>(a.xong=Math.max(a.xong||0,i<99?e-1:e),this.ban=!0,h))}async napNen(t,e,n){let{gl:i}=this,r=[],a=this.dt?0:1;e.uR=n.R,n.tam.forEach((l,o)=>{let c=u=>{if(this.vung[t]!=e||u.nho&&e.tam[o]&&!e.canDep){this.bo2(u);return}let p=e.tam[o];e.tam[o]=u,this.ganTam(e),p&&this.bo2(p)},h=()=>this.napTam2({v:"anh",f:this.dt?l.f0:l.f[0],kieu:"tam"},{mip:1}).then(u=>{u.nho=1,c(u)}),f=u=>this.napTam2({v:"anh",f:l.f[a],kieu:"tam",uu:u},{mip:1}).then(c);this.dt&&l.f0&&(e.thuNho||=[]).push({nho:h,dep:()=>f(1).catch(()=>{})}),this.oVung&&this.oVung!=t&&l.f0&&l.f[0]&&!(this.dt&&zo.includes(this.oVung+t))?((e.canDep||=[]).push(()=>f(1).catch(()=>{})),r.push(h())):this.oVung||!l.f0?r.push(f(0)):r.push(this.napTam2({v:"anh",f:l.f0,kieu:"tam"},{mip:1}).then(c).then(()=>{let u=()=>f(1).catch(()=>{});this.hoan?this.hoan.push(u):u()}))}),n.ls&&r.push(this.viec({v:"ls",f:n.ls.f,kt:n.ls.n}).then(({o:l,h:o})=>{let[c,h,f]=n.ls.n,u=i.createTexture(),p=i.createTexture();this.khoi3(u,[c,h,f*6],i.RGBA16F,i.RGBA,i.HALF_FLOAT,l),this.khoi3(p,[c,h,f],i.RGBA8,i.RGBA,i.UNSIGNED_BYTE,o),e.khoi=this.boGl(si,i.TEXTURE_3D,u),e.hg=this.boGl(si,i.TEXTURE_3D,p),e.khoiG=[u,p],this.ganTam(e)})),await Promise.all(r)}napPhong(t){let e=this.DL.phong[t];if(!e||!e.f)return null;if(this.phong[t])return this.phong[t].p;let n=this.phong[t]={};return n.p=this.napTam2({v:"anh",f:e.f,kieu:"pc",so:e.muc},{lap:1}).then(i=>{n.t=i;for(let r in this.vung)this.ganTam(this.vung[r])})}ganTam(t){let e=this.DL.vung[t.ten];for(let n of t.lo){let i=n.material.uniforms,r=n.d;if(r.k=="T"){let l=t.tam[r.tam];i.tTam.value=l||null,i.uR.value=e.R[r.tam]??1}t.khoi&&(i.tHg.value=t.hg,i.tKhoi&&(i.tKhoi.value=t.khoi));let a=this.phong[r.ph];i.tPc&&(i.tPc.value=a?.t||null),i.tPc2&&(i.tPc2.value=this.phong[r.ph2]?.t||a?.t||null),n.san=(r.k!="T"||!!t.tam[r.tam])&&(!i.tPc||!!a?.t||!this.DL.phong[r.ph]?.f)&&(!i.tKhoi||!!t.khoi)}this.ban=!0}vatLieu(t,e,n=null,i=null){if(e.k=="G"){let g=new An({glslVersion:Yn,vertexShader:af,fragmentShader:of,side:Ye,uniforms:{uGm:{value:new oe},tG:{value:null},uCoG:{value:0},tHg:{value:null}}});return g.ct=999,g}let r=this.DL.vung[t.ten],a=this.DL.phong[e.ph],l=!!(a&&a.f),o={},c={...this.u,uG:{value:new H(...e.g)},uB:{value:e.b},uUb:{value:e.ub},uRv:{value:r.Rv??1},tHg:{value:this.hgMac},uHg:{value:new H},uHb:{value:new H},uHn:{value:new H(1,1,1)}};this.dt&&(o.NHE=1),this.xem!=null&&self.location?.search.includes("xem")&&(o.XEM=1);let h=e.k;if(h=="N"&&!r.ls&&(h="X"),h=="T"&&(o.TAM=1,c.tTam={value:null},c.uR={value:1}),h=="V"&&(o.DINH=1),h=="D"&&(o.DEN=1),h=="K"&&(o.KINH=1),e.cm&&(o.CM=1),e.kn&&h!="K"&&h!="D"&&(o.KHONGNR=1),(h=="N"||h=="K"&&r.ls)&&(o.KHOI=1,c.tKhoi={value:null}),e.lap&&(o.LAP=1),e.mc&&(o.MC=1),r.ls){let g=r.ls;c.uHg.value.set(...g.goc),c.uHb.value.set(...g.buoc.map(x=>1/x)),c.uHn.value.set(...g.n),c.uKg=c.uHg,c.uKb=c.uHb,c.uKn=c.uHn}if(l){o.PC=1,c.tPc={value:null},c.uPt={value:new H(...a.tam)},c.uPa={value:new H(...a.hc[0])},c.uPb={value:new H(...a.hc[1])},c.uPr={value:a.R},c.uPs={value:new H(1,a.muc-1,a.tb??.25)},c.uH0={value:new H(...a.hop[0])},c.uH1={value:new H(...a.hop[1])};let g=this.DL.phong[e.ph2],x=g&&g.f?g:a;x!=a&&(o.PC2=1,c.uCo2={value:x==a?0:1},c.tPc2={value:null},c.uPt2={value:new H(...x.tam)},c.uPa2={value:new H(...x.hc[0])},c.uPb2={value:new H(...x.hc[1])},c.uH2={value:new H(...x.hop[0])},c.uH3={value:new H(...x.hop[1])},c.uPr2={value:x.R})}for(let g of this.thuBot||=(new URLSearchParams(self.location?.search||"").get("bot")||"").split(","))delete o[g];for(let g of this.thuThem||=(new URLSearchParams(self.location?.search||"").get("them")||"").split(",").filter(Boolean))o[g]=1;e.co==1&&(o.CAT=1,c.uMo={value:1},o.PC&&(delete o.PC,delete o.PC2,o.CATN=1),n&&(o.TRUOC=1,delete o.CATN,c=n.uniforms,this.mau4>1&&(o.ATC=1))),i&&(o.KHONGNR=1,o.XA_=1,c=i.uniforms),e.co==2&&(o.MONG=1),e.co==3&&(o.NHUOM=1);let f=e.co==2||h=="K",u=JSON.stringify(o),p=new An({glslVersion:Yn,vertexShader:ef,fragmentShader:nf,defines:o,uniforms:c,side:h=="K"&&e.co!=2?Wn:Ye,forceSinglePass:!0,alphaToCoverage:!!n&&this.mau4>1,colorWrite:!n,transparent:f,depthWrite:!f&&(e.co!=1||!!n),...e.co==1&&!n?{depthFunc:Ss}:{},...e.co==3?{blending:$i,blendEquation:mn,blendSrc:Ha,blendDst:dr,blendSrcAlpha:dr,blendDstAlpha:Xn}:f?{blending:$i,blendEquation:mn,blendSrc:Xn,blendDst:Ds,blendSrcAlpha:Xn,blendDstAlpha:Ds}:{}});return p.ct=(this.soCt||=new Map).get(u)??(this.soCt.set(u,this.soCt.size),this.soCt.size-1),p}vlChung(t,e,n=null){if(e.co==1||e.lap||e.k=="G")return this.vatLieu(t,e,null,n);let i=t.vlc||=new Map,r=[e.k,e.co,e.cm,e.kn,e.mk,e.tam,e.ph,e.ph2,e.ub,n?1:0].join(),a=i.get(r);return a||i.set(r,a=this.vatLieu(t,e,null,n)),a}datMT(t){t.d.cua?t.updateMatrix():t.matrix.identity(),t.matrixWorld.copy(t.matrix),t.mt&&t.matrixWorld.multiply(t.mt)}lamLa(t,e,n){if(n.ct=n.material.ct,this.coXa(e)&&(n.mG=n.material,n.mX=this.vlChung(t,e,n.material)),e.co!=1)return n;n.lop=3;let i=n.tr=new Se(n.geometry,this.vatLieu(t,e,n.material));return i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorld=n.matrixWorld,i.laAnh=1,i.lop=2,i.ct=i.material.ct,i.xa=0,i.visible=!1,this.canh.add(i),n}coXa(t){return!t.kn&&!t.mk&&t.k!="K"&&t.k!="D"&&t.k!="G"&&!t.cua}boLuoi(t){this.canh.remove(t),t.geometry.dispose(),(t.d?.co==1||t.d?.lap||t.laAnh)&&(t.material.dispose(),t.mX&&(t.mX.dispose(),t.mG.dispose())),t.tr&&(this.canh.remove(t.tr),t.tr.material.dispose()),t.anh&&(this.boLuoi(t.anh),t.anh=null)}async napManh(t,e,n,i){let r=await this.viec({v:"hinh",f:i.f,n:i.n,lo:i.lo,z:i.z,vg:t,dot:i.dot}),a=new Map;for(let l of i.lo)l.ph>=0&&this.napPhong(l.ph),l.ph2>=0&&this.napPhong(l.ph2);for(let l=0;l<r.length;l++){let o=i.lo[l],c=r[l],h=(c.P.byteLength+c.N.byteLength+c.U.byteLength+(c.L?.byteLength||0)+(c.S?.byteLength||0)+c.I.byteLength+(c.W?.byteLength||0))/1e6;await this.day(h,()=>{if(this.vung[t]!=e)return;let f=o.lap?new Ri:new Oe,u=a.get(c.o);if(u||a.set(c.o,u={P:new se(c.P,4),N:new se(c.N,4,!0),U:new se(c.U,2),L:c.L&&new se(c.L,2,!0),S:c.S&&new se(c.S,4,!0),I:new se(c.I,1)}),f.setAttribute("aP",u.P),f.setAttribute("aN",u.N),f.setAttribute("aU",u.U),u.L&&f.setAttribute("aL",u.L),u.S&&f.setAttribute("aS",u.S),f.setIndex(u.I),o.lap){let g=new Cs(c.W,12);for(let x=0;x<3;x++)f.setAttribute("aW"+x,new As(g,4,x*4));c.MC&&f.setAttribute("aMc",new Ti(c.MC,4,!0)),f.instanceCount=o.lap}let p=new Se(f,this.vlChung(e,o));if(p.mt=o.lap?null:new oe().makeScale(o.b,o.b,o.b).setPosition(...o.g),o.nhe&&e.coLo?.has(o.i)){f.dispose();return}if(p.d=o,p.V=e,p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.xa=0,p.moi=2,p.h=o.hop,p.tg=o.ni/3*(o.lap||1),o.cua&&(p.position.set(...o.bl),(this.cua[o.cua]||=[]).push(p),this.gocCua?.[o.cua]&&(p.rotation.y=this.gocCua[o.cua])),this.datMT(p),p.mb=h,this.hinhMB+=h,e.lo.push(p),this.canh.add(p),this.lamLa(e,o,p),o.vang&&(this.coVang||=new Set).add(o.vang),this.ganTam(e),o.nhe)(e.nhe||=new Map).set(o.i,p);else{(e.coLo||=new Set).add(o.i);let g=e.nhe?.get(o.i);if(g){e.nhe.delete(o.i),e.lo.splice(e.lo.indexOf(g),1);let x=()=>{this.boLuoi(g),this.hinhMB-=g.mb};o.co==1&&g.visible?(g.laAnh=1,(this.mo||=[]).push({o:p,b:g,t:0,bo:x})):x()}}},i.dot<3?0:.5)}}depKhiYen(){if(this.dt||this.dangDep)return;let t=[this.oVung,...this.canV||[]].find(i=>this.vung[i]?.canDep&&this.vung[i].tam.length);if(!t)return;let e=this.vung[t],n=e.canDep;e.canDep=null,this.dangDep=1,e.nen.then(()=>Promise.all(n.map(i=>i()))).catch(()=>{}).then(()=>{this.dangDep=0,this.ban=!0})}don(t){let e=this.dangBo||(this.dangBo=this.choBo?.shift());if(!e)return;let n=this.vung[e];if(!n){this.dangBo=null;return}for(;t-- >0&&n.lo.length;){let i=n.lo.pop();this.boLuoi(i),this.hinhMB-=i.mb,i.d.cua&&(this.cua[i.d.cua]=this.cua[i.d.cua].filter(r=>r!=i))}n.lo.length||(this.boVung(e),this.dangBo=null)}boVung(t){let e=this.vung[t];if(!e)return;delete this.vung[t],this.mo&&(this.mo=this.mo.filter(i=>(i.o.V==e&&i.bo?.(),i.o.V!=e)));for(let i of e.lo)this.boLuoi(i),this.hinhMB-=i.mb,i.d.cua&&(this.cua[i.d.cua]=this.cua[i.d.cua].filter(r=>r!=i));for(let i of e.vlc?.values()||[])i.dispose();for(let i of e.tam)this.bo2(i);for(let i of e.khoiG||[])this.gl.deleteTexture(i);for(let i of e.lg||[])this.canh.remove(i),i.geometry.dispose(),i.material.dispose();this.quang();let n=new Set(Object.keys(this.vung).flatMap(i=>[...this.anhVung[i]]));this.anhVung[t].forEach(i=>n.has(i)||this.boAnh(i))}gocMo(t,e){(this.gocCua||={})[t]=e;for(let n of this.cua[t]||[])n.rotation.y=e,this.datMT(n);this.ban=!0}async moDau(t){this.hoan=[],this.napKhuat().catch(()=>{}),await this.sangXong;let e=[this.napTroi(),this.napVung(t,1,6e5)];t=="mt"&&e.push(this.napVung("thang",1,0)),t=="mt"&&this.DL.vung.quan&&e.push(this.napVung("quan",1,0,1)),e.push(this.nong());let n=performance.now(),i=this.gioMo=[];e.forEach((r,a)=>r?.then?.(()=>i.push([["tr\u1EDDi",t,"qu\xE1n","m\xE0u"][e.length==3&&a==2?3:a],Math.round(performance.now()-n)]))),await Promise.all(e),this.quang()}xaHoan(){let t=this.hoan||[];this.hoan=null;for(let e of t)e()}napTroi(){let t=this.DL.troi;if(!t||this.mT)return;let e=new Oe;e.setAttribute("aP",new se(new Float32Array([-1,-1,3,-1,-1,3]),2)),e.setIndex([0,1,2]);let n={tTroi:{value:null},uTr:{value:t.R},uTv:{value:t.v},uK:{value:new Vt},tLut:this.u.tLut,uWB:this.u.uWB,uLs:this.u.uLs},i=this.mT=new Se(e,new An({glslVersion:Yn,vertexShader:lf,fragmentShader:cf,uniforms:n,depthWrite:!1}));return i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.visible=!1,i.xa=1e6,i.lop=1,this.canh.add(i),this.napTam2({v:"anh",f:t.f[this.dt?0:1],kieu:"tam"},{lap:1}).then(r=>{n.tTroi.value=r,i.visible=!0,this.ban=!0})}luoiGia(t){let e=t.lap?new Ri:new Oe,n=(i,r,a,l)=>e.setAttribute(i,new se(r,a,!!l));if(n("aP",new Int16Array(12),4),n("aN",new Int8Array(12),4,1),n("aU",new Int16Array(6),2),t.k=="T"&&n("aL",new Uint16Array(6),2,1),(t.k=="V"||t.cm)&&n("aS",new Uint8Array(12),4,1),e.setIndex(new se(new Uint16Array([0,1,2]),1)),t.lap){let i=new Cs(new Float32Array(12),12);for(let r=0;r<3;r++)e.setAttribute("aW"+r,new As(i,4,r*4));t.mc&&e.setAttribute("aMc",new Ti(new Uint8Array(4),4,!0)),e.instanceCount=1}return e}async nong(){if(this.daNong)return;this.daNong=1;let t=new Yi,e=new Set;t.matrixWorldAutoUpdate=!1,this.giuVL=[];let n=(h,f)=>{let u=new Se(h,f);u.frustumCulled=!1,u.visible=!0,this.giuVL.push(f),t.add(u)};for(let h in this.DL.vung)for(let f of this.DL.vung[h].manh)for(let u of f.lo){let p=[u.k,u.co,u.kn,this.coXa(u),u.cm,!!u.lap,u.mc,!!this.DL.phong[u.ph]?.f,!!this.DL.phong[u.ph2]?.f&&u.ph2!=u.ph,!!this.DL.vung[h].ls].join();if(e.has(p))continue;e.add(p);let g=this.luoiGia(u),x=this.vatLieu({ten:h},u);n(g,x),this.coXa(u)&&n(g,this.vatLieu({ten:h},u,null,x)),u.co==1&&n(g,this.vatLieu({ten:h},u,x))}this.r.compileAsync&&await this.r.compileAsync(t,this.mayAnh).catch(()=>{});let{r:i,gl:r}=this,a=t.children.slice(),l=new Uint8Array(4),o=new Pe(1,1,{depthBuffer:!1}),c=performance.now();for(let h of[this.mau4])for(let f of a){for(let p of a)p.visible=p==f;let u=this.khungMs(h);o.viewport.set(0,0,4,4),i.setRenderTargetFramebuffer(o,u.f),i.setRenderTarget(o),i.render(t,this.mayAnh),i.setRenderTarget(null),performance.now()-c>7&&(r.flush(),await k_(),c=performance.now())}r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,l);for(let h of a)h.geometry.dispose();this.ban=!0}den(t,e=[]){let n=t!=this.oVung,i=o=>this.DL.vung[o];if(this.sapV=e,!n&&e.every(o=>!i(o)||this.canV.includes(o))){this.xepLai(),e[0]&&i(e[0])&&this.napVung(e[0],2,0).then(()=>this.quang()).catch(()=>{});return}this.oVung=t,this.xepLai();let r=this.canV=[t,...e,...n?[]:this.canV,...mf[t]||[]].filter((o,c,h)=>i(o)&&h.indexOf(o)==c&&(o==t||o=="thang"||t=="thang"&&o=="t3"||e.includes(o)||!n&&this.canV.includes(o)||i(o).tam.length));if(n&&(this.dt||this.tamMB>210)&&(this.choBo=Object.keys(this.vung).filter(o=>!r.includes(o))),this.dangBo&&r.includes(this.dangBo)&&(this.boVung(this.dangBo),this.dangBo=null),n&&this.anh.forEach((o,c)=>{o.hang0&&this.be[o.hang0].trong.length&&this.anhVung[t].has(c)&&this.boAnh(c)}),n&&this.dt)for(let o in this.vung){let c=this.vung[o],h=zo.includes(t+o);if(!(o==t||h||c.canDep||!c.thuNho||!c.tam.some(f=>f&&!f.nho))){c.canDep=c.thuNho.map(f=>f.dep);for(let f of c.thuNho)f.nho().catch(()=>{})}}let a=this.luotDen=(this.luotDen||0)+1,l=async(o,c,h)=>{this.luotDen==a&&(this.napVung(o,c,h).catch(f=>console.warn(f)),await this.vung[o]?.choHinh,this.quang())};(async()=>{await l(t,2,0);for(let o of r)(e.includes(o)||t=="mt"&&o=="quan")&&await l(o,2,0);await l(t);for(let o of r)await l(o,2,0);for(let o of r)(!this.dt||e.includes(o)||zo.includes(t+o))&&await l(o)})().catch(o=>console.warn(o))}quang(){let t=Object.keys(this.vung).join();if(t==this.khQ&&this.mQ)return;this.khQ=t,this.mQ&&(this.canh.remove(this.mQ),this.mQ.geometry.dispose(),this.mQ=null);let e=Object.values(this.vung).flatMap(c=>{let h=this.DL.vung[c.ten].qg;return h?(c.qg_||=Float32Array.from(new Int16Array(Uint8Array.from(atob(h),f=>f.charCodeAt(0)).buffer),(f,u)=>u%7<3?f/1e3:f/1e4),[c.qg_]):[]}),n=0;for(let c of e)n+=c.length/7;if(!n)return;let i=new Float32Array(n*4),r=new Float32Array(n*3),a=0;for(let c of e)for(let h=0;h<c.length;h+=7,a++)i.set(c.slice(h,h+4),a*4),r.set(c.slice(h+4,h+7),a*3);let l=new Ri;l.setAttribute("aP",new se(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("aO",new Ti(i,4)),l.setAttribute("aM",new Ti(r,3)),l.instanceCount=n,this.uQ||={value:new ee(4.5,.004,.5,26)},this.quangLogo();let o=this.mQ=new Se(l,this.vQ||=new An({glslVersion:Yn,vertexShader:sf,fragmentShader:rf,uniforms:{uQ:this.uQ},transparent:!0,depthWrite:!1,blending:$i,blendEquation:mn,blendSrc:Xn,blendDst:Xn}));o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.xa=-1,o.san=1,this.canh.add(o),this.ban=!0}quangLogo(){for(let t in this.vung){let e=this.vung[t],n=this.DL.vung[t].lg;!n||e.lg||(e.lg=n.map(({g:i,b:r})=>{let{gl:a}=this,l=Uint8Array.from(atob(r),f=>f.charCodeAt(0)),o=a.createTexture();this.gan(a.TEXTURE_2D,o),a.texStorage2D(a.TEXTURE_2D,1,a.RGB8,128,48);for(let[f,u]of[[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR],[a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE]])a.texParameteri(a.TEXTURE_2D,f,u);a.texSubImage2D(a.TEXTURE_2D,0,0,0,128,48,a.RGB,a.UNSIGNED_BYTE,l);let c=new Oe;c.setAttribute("aP",new se(new Float32Array(i),3)),c.setAttribute("aU",new se(new Float32Array([0,0,1,0,0,1,1,1]),2)),c.setIndex([0,2,1,1,2,3]);let h=new Se(c,new An({glslVersion:Yn,vertexShader:hf,fragmentShader:uf,uniforms:{tL:{value:this.boGl(xe,a.TEXTURE_2D,o)},uM:{value:.62}},transparent:!0,depthWrite:!1,side:Ye,blending:$i,blendEquation:mn,blendSrc:Xn,blendDst:Xn}));return h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.xa=-.5,h.laAnh=1,this.canh.add(h),h}))}}async napKhuat(){let t=this.DL.khuat;if(!t)return;let e=await this.viec({v:"bin",f:t.f,n:t.n}),n=t.d.B+4,i=this.oK=new Map;for(let r=0;r<e.length;r+=n){let a=e[r]*4096+e[r+1];(i.get(a)||i.set(a,[]).get(a)).push({y:(e[r+2]|e[r+3]<<8)/100-2,b:e.subarray(r+4,r+n)})}this.ban=!0}locO(t){let e=this.oK,n=this.DL.khuat;if(!e||this.khuatTinh||this.boKhuat)return null;let i=Math.floor((t.x+5-n.d.x0)/n.d.o)*4096+Math.floor((10-t.z-n.d.z0)/n.d.o),r=t.y-1.35,a=e.get(i),l=null,o=1.5;for(let c of a||[]){let h=Math.abs(c.y-r);h<o&&(o=h,l=c)}return l?l.b:null}sangTai(t,e,n){let i=this.moc.map(o=>({m:o,d:Math.hypot(o.vt[0]-t,(o.vt[1]-e)*2.5,o.vt[2]-n)})).sort((o,c)=>o.d-c.d).slice(0,4),r=0,a=0,l=new Float64Array(9);for(let{m:o,d:c}of i){let h=1/(c*c+.04)**2,f=this.DL.lut?this.DL.lut.ma_tran[o.wb]:[1,0,0,0,1,0,0,0,1];r+=h,a+=o.ev*h;for(let u=0;u<9;u++)l[u]+=f[u]*h}return{ev:a/r,W:l.map(o=>o/r)}}datSang(t,e){let n=this.sangTai(t.x,t.y,t.z),i=this.sang_;if(!i||e<=0)this.sang_=n;else{let l=1-Math.exp(-e/.45),o=Math.abs(n.ev-i.ev);i.ev+=(n.ev-i.ev)*l;for(let c=0;c<9;c++)o+=Math.abs(n.W[c]-i.W[c]),i.W[c]+=(n.W[c]-i.W[c])*l;o>.002&&(this.ban=!0)}let r=2**this.sang_.ev,a=this.sang_.W;this.u.uWB.value.set(a[0]*r,a[1]*r,a[2]*r,a[3]*r,a[4]*r,a[5]*r,a[6]*r,a[7]*r,a[8]*r)}co(t,e,n){this.r.setPixelRatio(1),this.W=Math.max(1,Math.round(t*n)),this.H=Math.max(1,Math.round(e*n)),this.r.setSize(this.W,this.H,!1),this.w=t,this.h=e,this.ban=!0}can(){return this.ban||this.hang.length>0}ve(t,e,n=0,i=3){if(this.mat)return;let{gl:r,r:a,mayAnh:l}=this;this.ban=!1,this.khungSo=(this.khungSo||0)+1,this.dayBot(i),this.bangDoi&&(this.bangDoi=!1,this.gan(r.TEXTURE_2D,this.bangG),r.texSubImage2D(r.TEXTURE_2D,0,0,0,9,this.DL.vl.length,r.RGBA,r.HALF_FLOAT,this.bangD)),this.datSang(t,n),this.u.uXem.value=this.xem;let o=l.near,c=l.far;l.projectionMatrix.makePerspective(-e[0]*o,e[0]*o,e[1]*o,-e[1]*o,o,c),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l.position.set(t.x,t.y,t.z),l.quaternion.set(...t.q),l.updateMatrixWorld(),this.mT&&this.mT.material.uniforms.uK.value.set(e[0],e[1]);let h=l.matrixWorld.elements,f=[h[0],h[1],h[2]],u=[h[4],h[5],h[6]],p=[-h[8],-h[9],-h[10]],g=[t.x,t.y,t.z],x=[p,...[[e[0],f,-1],[e[0],f,1],[e[1],u,-1],[e[1],u,1]].map(([_,T,I])=>[_*p[0]+I*T[0],_*p[1]+I*T[1],_*p[2]+I*T[2]])],d=(this.xaNhe??1)*3384*e[1]/this.H,m=this.locO(t),v=(this.oVung=="mt"||!this.oVung)&&t.y<3.4&&t.z>7,E=this.gocCua||{},M=Math.max(Math.abs(E.trai||0),Math.abs(E.phai||0)),w=0,b=0;this.veGuong(l,e,m);for(let _ of this.canh.children){if(_==this.mQ||_==this.mT||_.laAnh)continue;let T=_.h,I=!!_.san&&!_.anTam&&(!this.chiVe||this.chiVe(_))&&(_.d.vang?v||!this.vung[_.d.vang]?.vo:(_.V.vo||!this.coVang?.has(_.V.ten))&&!(v&&/^t[234]$/.test(_.V.ten)))&&(!m||m[_.d.i>>3]>>(_.d.i&7)&1||!!_.d.cua||_.d.k=="T"&&T[3]-T[0]<50&&(this.oVung!="mt"||_.V.ten=="mt"))&&(!_.d.tt||this.khuatTinh||_.d.tt.endsWith("khep")==M<.05),C=0;for(let P=0;P<3;P++){let R=Math.max(T[P]-g[P],0,g[P]-T[P+3]);C+=R*R}if(_.xa=Math.sqrt(C)+(_.d.k=="T"?0:.3),I&&!_.d.cua)for(let P of x){let R=0;for(let L=0;L<3;L++)R+=P[L]*(T[L+(P[L]>0?3:0)]-g[L]);if(R<0){I=!1;break}}if(_.moi&&_.san){if(!I){_.geometry.setDrawRange(0,3),_.visible=!0,_.moi--,this.ban=!0;continue}_.moi=0}let N=Math.sqrt(C)*d;if(_.mX){let P=this.u.uXn.value.y,R=_.material==_.mX?Math.sqrt(C)>P-.3?_.mX:_.mG:Math.sqrt(C)>P?_.mX:_.mG;R!=_.material&&(_.material=R,_.ct=R.ct)}if(_.d.be&&N>2.6&&this.mQ&&(I=!1),_.visible=!!I,I){let P=_.d,R=0;if(P.n1||P.n2){let L=_.muc,z=this.dt?P.dx?2.6:4:P.dx?3.5:5,X=P.dx?9:this.dt?7.5:18,k=L==null||n==0?0:.3;R=C<9.6?0:N>X+(L==2?-k:k)?2:N>z+(L>=1?-k:k)?1:0,L!=null&&R!=L&&n>0&&P.co==1&&_.daVe&&this.phai(_,L),_.muc=R}w+=this.nacHinh(_.geometry,P,R)/3*(P.lap||1),b++}_.daVe=_.visible,_.tr&&(_.tr.visible=_.visible)}if(this.mo?.length){for(let _ of this.mo)_.t=Math.min(1,_.t+n/.4),_.o.material.uniforms.uMo.value=Math.min(1,_.t*2),_.b.material.uniforms.uMo.value=Math.min(1,2-_.t*2),_.b.visible=_.o.visible&&_.t<1,_.b.tr&&(_.b.tr.visible=_.b.visible);this.mo=this.mo.filter(_=>(_.t>=1&&_.bo?.(),_.t<1)),this.ban=!0}this.tg=w,this.sl=b,this.veKhung(l)}veGuong(t,e,n){let i=null,r=.0012,a=null,l=this.gV||=Array.from({length:9},()=>new H),o=(F,K)=>{let ot=1,gt=1,rt=-1,St=-1,Zt=F.h;for(let Ct=0;Ct<8;Ct++){let Wt=l[8].set(Zt[Ct&1?3:0],Zt[Ct&2?4:1],Zt[Ct&4?5:2]).applyMatrix4(K.matrixWorldInverse);if(Wt.z>-.05)return[-1,-1,1,1];Wt.applyMatrix4(K.projectionMatrix),ot=Math.min(ot,Wt.x),gt=Math.min(gt,Wt.y),rt=Math.max(rt,Wt.x),St=Math.max(St,Wt.y)}return ot=Math.max(ot,-1),gt=Math.max(gt,-1),rt=Math.min(rt,1),St=Math.min(St,1),rt>ot&&St>gt?[ot,gt,rt,St]:null};for(let F of this.canh.children)if(F.d?.k=="G"){let K=F.d.mg,ot=t.position;if((ot.x-K[3])*K[0]+(ot.y-K[4])*K[1]+(ot.z-K[5])*K[2]<.03||Math.hypot(ot.x-K[3],ot.y-K[4],ot.z-K[5])>9||n&&!(n[F.d.i>>3]>>(F.d.i&7)&1))continue;let rt=o(F,t),St=rt?(rt[2]-rt[0])*(rt[3]-rt[1])/4:0;St>r&&(r=St,i=F)}if(!i)return;let[c,h,f,u,p]=l,g=this.mG||=new Fe(60,1,.06,60);c.set(i.d.mg[0],i.d.mg[1],i.d.mg[2]),h.set(i.d.mg[3],i.d.mg[4],i.d.mg[5]),f.copy(h).sub(t.position).reflect(c).negate().add(h),u.set(0,0,-1).applyQuaternion(t.quaternion).add(t.position),u.subVectors(h,u).reflect(c).negate().add(h),g.position.copy(f),g.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(c),g.lookAt(u),g.updateMatrixWorld(),g.projectionMatrix.copy(t.projectionMatrix);let x=i.material.uniforms;x.uGm.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),a=o(i,g)||[-1,-1,1,1];let d=(this.gP||=new nn).setFromNormalAndCoplanarPoint(c,h).applyMatrix4(g.matrixWorldInverse),m=l[5].copy(d.normal),v=g.projectionMatrix.elements,E=(Math.sign(m.x)+v[8])/v[0],M=(Math.sign(m.y)+v[9])/v[5],w=(1+v[10])/v[14],b=2/(m.x*E+m.y*M-m.z+d.constant*w);v[2]=m.x*b,v[6]=m.y*b,v[10]=m.z*b+1-.003,v[14]=d.constant*b,g.projectionMatrixInverse.copy(g.projectionMatrix).invert();let _=g.matrixWorld.elements,T=[_[0],_[1],_[2]],I=[_[4],_[5],_[6]],C=[-_[8],-_[9],-_[10]],N=[f.x,f.y,f.z],P=[[-a[0]*e[0],T,1],[a[2]*e[0],T,-1],[-a[1]*e[1],I,1],[a[3]*e[1],I,-1]].map(([F,K,ot])=>[0,1,2].map(gt=>F*C[gt]+ot*K[gt]));P.push([c.x,c.y,c.z]);for(let F of this.canh.children)F.laAnh&&(F.visible=!1);for(let F of this.canh.children){if(F==this.mQ||F==this.mT||F.laAnh)continue;let K=F.h,ot=F.san&&!F.moi&&F.d.k!="G"&&(F.V==i.V||F.V.ten=="mt")&&!F.d.vang&&!F.d.tt;if(ot&&!F.d.cua)for(let gt=0;gt<5;gt++){let rt=P[gt],St=0;for(let Zt=0;Zt<3;Zt++)St+=rt[Zt]*(K[Zt+(rt[Zt]>0?3:0)]-(gt<4?N[Zt]:i.d.mg[3+Zt]));if(St<0){ot=!1;break}}if(F.visible=!!ot,F.tr&&(F.tr.visible=F.visible),ot){let gt=0;for(let St=0;St<3;St++){let Zt=Math.max(K[St]-N[St],0,N[St]-K[St+3]);gt+=Zt*Zt}gt=Math.sqrt(gt),F.xa=gt;let rt=F.d;this.nacHinh(F.geometry,rt,gt>(rt.dx?9:16)?2:gt>(rt.dx?3.5:7)?1:0)}}let{gl:R,r:L}=this,z=Math.round(this.W*this.tl*.7),X=Math.round(this.H*this.tl*.7),k=this.khungG(z,X),J=this.rtG||=new Pe(1,1,{depthBuffer:!1}),B=F=>Math.round((a[F]*.5+.5)*(F&1?X:z)),q=Math.max(0,B(0)-2),tt=Math.max(0,B(1)-2),at=Math.min(z,B(2)+2)-q,bt=Math.min(X,B(3)+2)-tt;J.viewport.set(0,0,z,X),J.scissor.set(q,tt,at,bt),J.scissorTest=!0,L.setRenderTargetFramebuffer(J,k.f),L.setRenderTarget(J),L.render(this.canh,g),L.state.setScissorTest(!1),R.bindFramebuffer(R.DRAW_FRAMEBUFFER,k.f2),R.blitFramebuffer(q,tt,q+at,tt+bt,q,tt,q+at,tt+bt,R.COLOR_BUFFER_BIT,R.NEAREST),L.state.bindFramebuffer(R.FRAMEBUFFER,k.f),L.setRenderTarget(null),x.tG.value=k.e,x.uCoG.value=1}khungG(t,e){let{gl:n}=this,i=this.kG;if(i&&i.W==t&&i.H==e)return i;i&&(this.boKhung(i),n.deleteFramebuffer(i.f2),this.r.properties.remove(i.e)),i=this.kG={W:t,H:e,b:[],f:n.createFramebuffer(),f2:n.createFramebuffer()},n.bindFramebuffer(n.FRAMEBUFFER,i.f);for(let[a,l]of[[n.RGBA8,n.COLOR_ATTACHMENT0],[n.DEPTH_COMPONENT24,n.DEPTH_ATTACHMENT]]){let o=n.createRenderbuffer();i.b.push(o),n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.mau4,a,t,e),n.framebufferRenderbuffer(n.FRAMEBUFFER,l,n.RENDERBUFFER,o)}let r=i.t=n.createTexture();this.gan(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,e);for(let[a,l]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,a,l);return n.bindFramebuffer(n.FRAMEBUFFER,i.f2),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),i.e=this.boGl(xe,n.TEXTURE_2D,r),n.bindFramebuffer(n.FRAMEBUFFER,null),i}khungMs(t){let{gl:e,W:n,H:i}=this,r=this.khungCo[t];if(r&&r.W==n&&r.H==i)return r;r&&this.boKhung(r),r=this.khungCo[t]={W:n,H:i,f:e.createFramebuffer(),b:[]},e.bindFramebuffer(e.FRAMEBUFFER,r.f);for(let[a,l]of[[this.kieuMau,e.COLOR_ATTACHMENT0],[e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT]]){let o=e.createRenderbuffer();r.b.push(o),e.bindRenderbuffer(e.RENDERBUFFER,o),t>1?e.renderbufferStorageMultisample(e.RENDERBUFFER,t,a,n,i):e.renderbufferStorage(e.RENDERBUFFER,a,n,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,l,e.RENDERBUFFER,o)}return r}boKhung(t){let{gl:e}=this;e.deleteFramebuffer(t.f);for(let n of t.b)e.deleteRenderbuffer(n);t.t&&e.deleteTexture(t.t)}khungThu(){let{gl:t,W:e,H:n}=this,i=this.khungCo.thu;if(i&&i.W==e&&i.H==n)return i;i&&(this.boKhung(i),this.r.properties.remove(i.e));let r=t.createTexture();i=this.khungCo.thu={W:e,H:n,b:[],t:r,f:t.createFramebuffer()},this.gan(t.TEXTURE_2D,r),t.texStorage2D(t.TEXTURE_2D,1,this.kieuMau,e,n);for(let[a,l]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,a,l);return t.bindFramebuffer(t.FRAMEBUFFER,i.f),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),i.e=this.boGl(xe,t.TEXTURE_2D,r),i}veKhung(t){let{r:e,gl:n,W:i,H:r}=this,a=this.tl,l=Math.round(i*a),o=Math.round(r*a),c=a<1||!this.thang?this.khungThu():null,h=this.khungMs(Math.min(this.mau,this.mau4)),f=this.rt||=new Pe(1,1,{depthBuffer:!1});if(f.viewport.set(0,0,l,o),f.scissor.set(0,0,l,o),f.scissorTest=a<1,e.setRenderTargetFramebuffer(f,h.f),e.setRenderTarget(f),e.render(this.canh,t),this.lenh=e.info.render.calls,this.tgT=e.info.render.triangles,e.state.setScissorTest(!1),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[n.DEPTH_ATTACHMENT]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c?c.f:null),n.blitFramebuffer(0,0,l,o,0,0,l,o,n.COLOR_BUFFER_BIT,n.NEAREST),e.state.bindFramebuffer(n.FRAMEBUFFER,h.f),e.setRenderTarget(null),c){if(!this.cPh){let u=new Oe;u.setAttribute("aP",new se(new Float32Array([-1,-1,3,-1,-1,3]),2)),u.setIndex([0,1,2]);let p=new Se(u,new An({glslVersion:Yn,vertexShader:ff,fragmentShader:df,uniforms:{tA:{value:null},uC:{value:new ee},uS:{value:new Vt}},depthTest:!1,depthWrite:!1}));p.frustumCulled=!1,p.matrixAutoUpdate=!1,this.cPh=new Yi,this.cPh.matrixWorldAutoUpdate=!1,this.cPh.add(p),this.vPh=p.material.uniforms}this.vPh.tA.value=c.e,this.vPh.uC.value.set(l,o,1/i,1/r),this.vPh.uS.value.set(l/i,o/r),e.render(this.cPh,t)}}nacHinh(t,e,n){let[i,r]=n==2&&e.n2?[e.ni+(e.n1||0),e.n2]:n&&e.n1?[e.ni,e.n1]:[0,e.ni];return t.setDrawRange(i,r),r}phai(t,e){let n=t.anh;if(!n){let i=t.geometry,r=t.d.lap?new Ri:new Oe;for(let l in i.attributes)r.setAttribute(l,i.attributes[l]);r.setIndex(i.index),t.d.lap&&(r.instanceCount=t.d.lap);let a=this.vatLieu(t.V,t.d);a.uniforms={...t.material.uniforms,uMo:{value:0}},n=t.anh=new Se(r,a),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorld.copy(t.matrixWorld),n.laAnh=1,this.canh.add(n),this.lamLa(t.V,t.d,n)}n.mX&&(n.material=t.material==t.mX?n.mX:n.mG,n.ct=n.material.ct),n.xa=t.xa,this.nacHinh(n.geometry,t.d,e),this.mo||=[],this.mo=this.mo.filter(i=>(i.o==t&&i.bo?.(),i.o!=t)),this.mo.push({o:t,b:n,t:0})}doGio(t,e=5){let{gl:n}=this,i=new Uint8Array(4),r=()=>n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,i);t(),r();let a=performance.now();for(let l=0;l<e;l++)t();return r(),(performance.now()-a)/e}datNet([t,e,n,i=3,r=4]){this.tl=t,this.mau=e,this.xaNhe=n,this.u.uXn.value.set(i,i*1.5);let a=Math.min(this.an,r);if(a&&a!=this.anCu){this.anCu=a;let{gl:l}=this;for(let o in this.be){let c=this.be[o];!c?.g||o[0]=="n"||(this.gan(l.TEXTURE_2D_ARRAY,c.g),l.texParameterf(l.TEXTURE_2D_ARRAY,this.AN.TEXTURE_MAX_ANISOTROPY_EXT,a))}}}soLieu(){let t=this.r.info;return{W:this.W,H:this.H,msaa:this.mau4,tamGiac:Math.round(this.tg),lo:this.sl,lenhVe:this.lenh,tgThat:this.tgT,tl:this.tl,mau:this.mau,thang:this.thang,kieuMau:this.kieuMau,anhMB:Math.round(this.anhMB),tamMB:Math.round(this.tamMB),hinhMB:+this.hinhMB.toFixed(1),lop:this.demLop,thieuLop:this.thieuLop||0,hang:this.hang.length,vung:Object.fromEntries(Object.entries(this.vung).map(([e,n])=>[e,n.lo.length])),chuongTrinh:t.programs?.length}}};var Ke=(s,t,e)=>s<t?t:s>e?e:s,Jn=s=>Math.atan2(Math.sin(s),Math.cos(s)),Li=(s,t,e)=>(e=Ke((e-s)/(t-s),0,1),e*e*(3-2*e));var _f=35*Math.PI/180,xf=[[1.3,.85],[1.5,.95],[1.8,1.05],[2.15,1.2],[2.5,1.35]],vf=10*Math.PI/180,Ar=.5,V_=10,yf=5.4,H_=1.2;function W_(s,t){let e=new Uint8Array(t),n=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],i=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],r=[],a=[];for(let d=0,m=1;d<30;d++)a[d]=d<2?0:(d>>1)-1,r[d]=m,m+=1<<a[d];let l=0,o=0,c=0,h=0,f=d=>{for(;o<d;)c|=s[l++]<<o,o+=8;let m=c&(1<<d)-1;return c>>>=d,o-=d,m},u=d=>{let m=new Uint16Array(16),v=new Uint16Array(16),E=new Uint16Array(d.length);for(let M of d)m[M]++;m[0]=0;for(let M=1;M<16;M++)v[M]=v[M-1]+m[M-1];for(let M=0;M<d.length;M++)d[M]&&(E[v[d[M]]++]=M);return[m,E]},p=([d,m])=>{let v=0,E=0,M=0;for(let w=1;w<16;w++){v|=f(1);let b=d[w];if(v-b<E)return m[M+v-E];M+=b,E=E+b<<1,v<<=1}throw Error("di.bin h\u1ECFng")},g=u([...Array(144).fill(8),...Array(112).fill(9),...Array(24).fill(7),...Array(8).fill(8)]),x=u(Array(30).fill(5));for(let d=0;!d;){d=f(1);let m=f(2),v=g,E=x;if(!m){c=o=0;let M=s[l]|s[l+1]<<8;l+=4,e.set(s.subarray(l,l+M),h),l+=M,h+=M;continue}if(m==2){let M=f(5)+257,w=f(5)+1,b=f(4)+4,_=Array(19).fill(0);for(let C=0;C<b;C++)_[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][C]]=f(3);let T=u(_),I=[];for(;I.length<M+w;){let C=p(T);if(C<16)I.push(C);else{let N=C==16?I[I.length-1]:0;for(let P=C==16?3+f(2):C==17?3+f(3):11+f(7);P--;)I.push(N)}}v=u(I.slice(0,M)),E=u(I.slice(M))}for(let M;(M=p(v))!=256;)if(M<256)e[h++]=M;else{let w=n[M-257]+f(i[M-257]),b=p(E),_=r[b]+f(a[b]);for(;w--;h++)e[h]=e[h-_]}}return e}function Bs(s,t,e,n,i,r){let a=Ke(n*n*Ke(t,-2*i/n,2*i/n)-2*n*s.v,-r,r);return s.v+=a*e,s.v*e}var Vo=class{constructor(t,e,{cuaT2:n=!1}={}){let i=this.dl=t,r=a=>[a[0]-5,a[2],10-a[1]];this._T=r,this.noi_=i.noi,this.menu=i.menu,this.cho_=Object.fromEntries(i.cho.map(a=>[a.ma,a])),this.choNgoi=i.cho.map(a=>({ma:a.ma,nut:a.nut,ten:a.ten,phu:a.phu,goc:a.goc,kieu:a.kieu,dau:r(a.dau)})),this.cua=i.cua.map(a=>({ten:a.ten,ban_le:r([...a.ban_le,0]),goc:0,mo:0,rong:a.rong,cao:a.cao,huong:[a.huong[0],-a.huong[1]],toiDa:a.do*Math.PI/180})),this._nhom=i.nhom.map(a=>({...a,mo:0,l:{v:0},dich:0,canh:a.canh.map(l=>this.cua.find(o=>o.ten==l))}));for(let a of this._nhom){let l=i.cua.filter(o=>o.ten==a.canh[0].ten||o.ten==a.canh[a.canh.length-1].ten);a.a=l[0].ban_le,a.b=l[1]?l[1].ban_le:l[0].ban_le.map((o,c)=>o+l[0].huong[c]*l[0].rong)}this.nhom=this._nhom.filter(a=>!a.them),this.cuaT2=!1,this.cua_=this.cua,this.cua=this.cua.filter(a=>a.ten!="l"),this._moLuoi(new Uint8Array(e)),this.cam={x:0,y:1.5,z:14,yaw:0,pitch:0,q:[0,0,0,1]},this.bao=null,this.v=0,this.luot=0,this.tt="dung",this.cho=null,this.noi="pho",this.vung="mt",this.sapQua=[],this.dich=null,this.duong=[],this.conMet=0,this.chop=0,this.giuToi=!1,this.nhay=null,this.viec=null,this.nganSach=H_,this.kho_={},this.am=null,this.x=this.z=this.h=0,this.vx=this.vz=0,this.mx=this.mz=this.mh=this.ux=this.uz=this.uh=0,this.ly={v:0},this.lp={v:0},this.nga=null,this.keoLuc=99,this.keoDi=0,this.qx=this.qy=0,this.P=null,this.hen=null,this.den=null,this.u=0,this.lu={v:0},this.quayV=0,this.a_=0,this._m={h:0,c:0,gx:0,gz:0},this.t1_=[0,0,0],this.t2_=[0,0,0],this.t4_=[0,0,0],this.khoa=!1,this.t3_=[0,0,0],n&&this.batCuaT2(!0),this.datTai(i.menu[0].ma)}get nhan(){return this.cho_[this.cho]||this.noi_[this.noi]}_moLuoi(t){let{lop:e,khoi:n,goc:i,co:r,dai:a}=this.dl.luoi,l=W_(t,a),o=0;[this.NX,this.NZ]=r,[this.X0,this.Z0,this.H0]=i;let c=this.N=r[0]*r[1],h=this.NL=e.length;this.CO=new Float32Array(h*c),this.KC=new Uint8Array(h*c),e.forEach(({o:[d,m,v,E],h0:M},w)=>{let b=v*E,_=o,T=o+b,I=T+b;o=I+b;let C=0;for(let N=0,P=0;N<v;N++)for(let R=0;R<E;R++,P++){let L=l[T+P]|l[I+P]<<8;C+=L&1?-(L+1>>1):L>>1;let z=w*c+(d+N)*r[1]+m+R;(this.KC[z]=l[_+P])&&(this.CO[z]=M+C/1e3)}});let[f,u,p]=n;this.KN=n,this.KB=l.subarray(o,o+Math.ceil(f*u*p/8)),o+=Math.ceil(f*u*p/8);let g=this.dl.cuaT2;if(g){let d=g.o[2]*g.o[3];g.c=l.subarray(o,o+d),g.h=l.subarray(o+d,o+2*d),o+=2*d}this.tuyen_=[new Map,new Map];let x=this.dl.tuyen;if(x)for(let[d,m]of[x.thuong,x.cuaT2||[]].entries())for(let[v,E,M]of m){let w=[[(l[o]|l[o+1]<<8)/250-4,(l[o+2]|l[o+3]<<8)/250-11]],b=w[0][0],_=w[0][1];o+=4;for(let T=1;T<M;T++,o+=2)w.push([b+=(l[o]<<24>>24)/250,_+=(l[o+1]<<24>>24)/250]);this.tuyen_[d].set(v+">"+E,w)}this.lg=0,this.G=new Float32Array(h*c),this.TR=new Int32Array(h*c),this.DAU=new Uint32Array(h*c),this.LAN=0,this.KIN=new Uint32Array(h*c);for(let d of[this.G,this.TR,this.DAU,this.KIN])d.fill(0)}_o(t,e,n,i=.45){if(t<0||e<0||t>=this.NX||e>=this.NZ)return-1;let r=t*this.NZ+e,{N:a,NL:l,KC:o,CO:c}=this,h=this.lg*a+r,f=-1;if(o[h]){let u=Math.abs(c[h]-n);if(u<.17&&u<i)return h}for(let u=0;u<l;u++)if(h=u*a+r,o[h]){let p=Math.abs(c[h]-n);if(p<i){if(f=h,p<.17)return this.lg=u,h;i=p}}return f}_mau(t,e,n){let i=(t-this.X0)/.05-.5,r=(e-this.Z0)/.05-.5,a=Math.floor(i),l=Math.floor(r),o=i-a,c=r-l,h=this._m,f=this._o(a,l,n),u=this._o(a+1,l,n),p=this._o(a,l+1,n),g=this._o(a+1,l+1,n),x=I=>I<0?0:this.KC[I]*.005,d=x(f),m=x(u),v=x(p),E=x(g),M=f<0?0:(1-o)*(1-c),w=u<0?0:o*(1-c),b=p<0?0:(1-o)*c,_=g<0?0:o*c,T=M+w+b+_;return h.c=d*(1-o)*(1-c)+m*o*(1-c)+v*(1-o)*c+E*o*c,h.gx=((m-d)*(1-c)+(E-v)*c)/.05,h.gz=((v-d)*(1-o)+(E-m)*o)/.05,h.h=T>1e-6?((f<0?0:this.CO[f]*M)+(u<0?0:this.CO[u]*w)+(p<0?0:this.CO[p]*b)+(g<0?0:this.CO[g]*_))/T:n,h}_tam(t){let e=t%this.N,n=Math.floor(e/this.NZ);return[this.X0+(n+.5)*.05,this.Z0+(e-n*this.NZ+.5)*.05,this.CO[t]]}_ganNhat(t,e,n,i=1.2,r=.24,a=.45){let l=Math.floor((t-this.X0)/.05),o=Math.floor((e-this.Z0)/.05),c=Math.ceil(i/.05),h=-1,f=1e9;for(let u=-c;u<=c;u++)for(let p=-c;p<=c;p++){let g=u*u+p*p;if(g<f&&g<=c*c){let x=this._o(l+u,o+p,n,a);x>=0&&this.KC[x]*.005>=r&&(f=g,h=x)}}return h<0&&r>.21+.005?this._ganNhat(t,e,n,i,.21+.005,a):h}*_loang(t,e,n=null,i=2){let{NZ:r,N:a,KC:l,CO:o,G:c,TR:h,DAU:f}=this,u=++this.LAN,p=[],g=[],x=this.KIN,[d,m,v]=e>=0?this._tam(e):[0,0,0],E=e%a,M=Math.floor(E/r),w=E-M*r,b=Math.ceil((.21+.004)/.005),_=[1,-1,0,0,1,1,-1,-1],T=[0,0,1,-1,1,-1,1,-1],I=new Int32Array(4),C=i*.05,N=(B,q)=>{let tt=p.length;for(p.push(B),g.push(q);tt;){let at=tt-1>>1;if(g[at]<=q)break;p[tt]=p[at],g[tt]=g[at],tt=at}p[tt]=B,g[tt]=q},P=()=>{let B=p[0],q=p.pop(),tt=g.pop(),at=p.length;if(at){let bt=0;for(;;){let F=2*bt+1;if(F>=at||(F+1<at&&g[F+1]<g[F]&&F++,g[F]>=tt))break;p[bt]=p[F],g[bt]=g[F],bt=F}p[bt]=q,g[bt]=tt}return B},R=B=>{if(n)return 0;let q=B%a,tt=Math.floor(q/r);return Math.hypot(this.X0+(tt+.5)*.05-d,this.Z0+(q-tt*r+.5)*.05-m)},L=-1,z=null,X=0,k=1e9;for(c[t]=0,h[t]=-1,f[t]=u,N(t,R(t));p.length;){let B=P();if(x[B]==u)continue;x[B]=u,++X%40==0&&(yield);let q=B%a,tt=Math.floor(q/r),at=q-tt*r,bt=o[B];if(n){let F=n.get(Math.floor((this.X0+tt*.05)/.2)*1e3+Math.floor((this.Z0+at*.05)/.2));if(F){for(let K of F)if(Math.abs(K[3]-bt)<.3){let ot=c[B]+K[2];(!z||ot<z[0])&&(z=[ot,B,K],k=Math.min(k,c[B]))}}if(z&&(c[B]>k+1||c[B]>z[0]))break}else if(Math.abs(tt-M)<i&&Math.abs(at-w)<i&&Math.abs(bt-v)<.2){L=B;break}for(let F=0;F<8;F++){if(F>3&&(I[_[F]>0?0:1]<0||I[T[F]>0?2:3]<0))continue;let K=this._o(tt+_[F]*i,at+T[F]*i,bt,.1+.06*i);if(K>=0&&l[K]<b&&(K=-1),K>=0&&i>1){let St=this._o(tt+_[F],at+T[F],bt,.16);(St<0||l[St]<b)&&(K=-1)}if(F<4&&(I[F]=K),K<0||x[K]==u)continue;let ot=l[K]*.005,gt=ot<Ar+.1?(Ar+.1-ot)/.36:0,rt=c[B]+C*(F>3?Math.SQRT2:1)*(1+1.7*gt*gt+(this.TAM&&this.TAM[K]<100?.0015*(100-this.TAM[K])**2:0));(f[K]!=u||rt<c[K])&&(f[K]=u,c[K]=rt,h[K]=B,N(K,rt+R(K)))}}if(z&&(L=z[1]),L<0)return i>1?yield*this._loang(t,e,n,1):null;let J=n||L==e?[]:[e];for(let B=L;B>=0;B=h[B])J.push(B);return[J.reverse(),z&&z[2]]}_thang(t,e,n){let i=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(1,Math.ceil(i/.04)),a=t[2];for(let l=1;l<=r;l++){let o=this._mau(t[0]+(e[0]-t[0])*l/r,t[1]+(e[1]-t[1])*l/r,a);if(o.c<n||Math.abs(o.h-a)>.09)return!1;a=o.h}return Math.abs(a-e[2])<.2}*_duong(t,e,n=null,i=!1){let r=e.p,a=this._ganNhat(t[0],t[1],t[2],.5,.21+.005);if(a<0)return null;let l=i||!e.ma?null:yield*this._moc(e.ma),o=l?-1:this._ganNhat(r[0],r[1],r[2],.6,.21+.005);if(!l&&o<0)return null;let c=yield*this._loang(a,o,l);if(!c)return i||!l?null:yield*this._duong(t,e,n,!0);let[h,f]=c,u=h.map(P=>this._tam(P)),p=h.map(P=>this.KC[P]*.005);u[0]=t;let g=[];if(f){g=f[0].slice(Math.min(f[0].length-1,f[1]+2));let P=g[0];u.push([P[0],P[1],P[2]]),p.push(p[p.length-1]),g=g.slice(1)}else u.length>1?u[u.length-1]=[r[0],r[1],u[u.length-1][2]]:u.push([r[0],r[1],t[2]]);let x=0,d=[t];for(yield;x<u.length-1;){let P=x+1,R=1,L=p[x],z=[];for(let k=x;k<u.length;k++)L=Math.min(L,p[k]),z.push(L);let X=x+1;for(let k=x+2;k<u.length&&k<x+400;k+=Math.max(1,R)){if(this._thang(u[x],u[k],Math.max(.21,Math.min(Ar,z[k-x]-.012))))P=k,R=Math.min(8,R+1),X=k;else if(R>1)k-=R,R=1,k<X&&(k=X);else if(k>X+12)break;k%3==0&&(yield)}d.push(u[P]),x=P,yield}let m=!1;if(n){let P=d[1];g.length&&Math.hypot(P[0]-t[0],P[1]-t[1])<.3&&(P=g[0]);let R=Math.hypot(P[0]-t[0],P[1]-t[1])||1,L=((P[0]-t[0])*n[0]+(P[1]-t[1])*n[1])/R;if(m=L<.3,!m&&L<.995){let z=Math.min(.35,R*.4),X=[t[0]+n[0]*z,t[1]+n[1]*z,0];X[2]=this._mau(X[0],X[1],t[2]).h,this._thang(t,X,.21+.008)&&this._thang(X,P,.21)?d.splice(1,0,X):m=L<.8}}let v=d.length,E=d.concat(g),M=[[t[0],t[1],t[2]]],w=0,b=t[2];for(let P=1;P<E.length;P++){let R=E[P-1],L=E[P],z=E[P-2]||R,X=E[P+1]||L,k=Math.hypot(L[0]-R[0],L[1]-R[1]),J=Math.max(1,Math.round(k/.08)),B=P>v;for(let q=1;q<=J;q++){let tt=q/J,at=K=>B?R[K]+.5*tt*(L[K]-z[K]+tt*(2*z[K]-5*R[K]+4*L[K]-X[K]+tt*(3*(R[K]-L[K])+X[K]-z[K]))):R[K]+(L[K]-R[K])*tt,bt=[at(0),at(1),0],F=this._mau(bt[0],bt[1],b);b=bt[2]=F.h,M.push(bt)}P==v-1&&(w=M.length),P%8==0&&(yield)}let _=g.length?Math.min(M.length-1,w+19):M.length-1;yield;for(let P=0;P<70;P++){for(let R=1;R<_;R++){let L=M[R],z=M[R-1],X=M[R+1];if(P&&P%6&&Math.abs(z[0]+X[0]-2*L[0])+Math.abs(z[1]+X[1]-2*L[1])<4e-5)continue;R%60==0&&(yield);let k=L[0]+((z[0]+X[0])/2-L[0])*.7,J=L[1]+((z[1]+X[1])/2-L[1])*.7,B=this._mau(k,J,L[2]);if(B.c<Ar){let q=Math.hypot(B.gx,B.gz),tt=B.c,at=B.h;if(q>.2){let bt=Math.min(.02,(Ar-tt)*.3)/q,F=k+B.gx*bt,K=J+B.gz*bt;B=this._mau(F,K,L[2]),B.c>tt?(k=F,J=K):(B.c=tt,B.h=at)}}B.c>=.21+.008&&Math.abs(B.h-L[2])<.12&&(L[0]=k,L[1]=J,L[2]=B.h)}yield}for(let P=0;P<5;P++){let R=M.slice(0,_+1).map(L=>L.slice());for(let L=1;L<_;L++){let z=(R[L-1][0]+2*R[L][0]+R[L+1][0])/4,X=(R[L-1][1]+2*R[L][1]+R[L+1][1])/4;this._mau(z,X,R[L][2]).c>=.21+.003&&(M[L][0]=z,M[L][1]=X)}yield}M.length<2&&M.push(M[0].slice());let T=[0];for(let P=1;P<M.length;P++)T.push(T[P-1]+Math.hypot(M[P][0]-M[P-1][0],M[P][1]-M[P-1][1]));let I=T[T.length-1],C=Math.max(1,Math.round(I/.08)),N=[[...M[0].slice(0,3),.5]];yield;for(let P=1,R=1,L=t[2];P<=C;P++){let z=I*P/C;for(;R<M.length-1&&T[R]<z;)R++;let X=(z-T[R-1])/(T[R]-T[R-1]||1),k=M[R-1][0]+(M[R][0]-M[R-1][0])*X,J=M[R-1][1]+(M[R][1]-M[R-1][1])*X,B=[k,J,L,0],q;for(let tt=0;tt<4;tt++){q=this._mau(B[0],B[1],L);let at=Math.hypot(q.gx,q.gz);if(q.c>=.21+.003||at<.1||P==C)break;let bt=Math.min(.03,(.21+.006-q.c)/Math.max(.6,at))/at;B[0]+=q.gx*bt,B[1]+=q.gz*bt}q=this._mau(B[0],B[1],L),B[2]=L=q.h,B[3]=q.c,N.push(B),P%80==0&&(yield)}return N.gat=m,N}*_moc(t){let e=this.cuaT2?1:0,n=this.kho_,i=t+e;if(n[i])return n[i];let r=new Map;for(let o=0;o<=e;o++)for(let[c,h]of this.tuyen_[o]){let[f,u]=c.split(">");u==t?r.set(f,[h,0]):f==t&&r.set(u,[h,1])}if(!r.size)return null;let a=this.cho_[t]?this.cho_[t].vao:this.noi_[t].v,l=new Map;for(let[o,c]of r.values()){let h=o.map(g=>g.slice());c&&h.reverse(),yield;let f=0,u=a[2],p=h.length;for(let g=p-1;g>=0;g--){let x=h[g];g<p-1&&(f+=Math.hypot(x[0]-h[g+1][0],x[1]-h[g+1][1])),u=x[2]=this._mau(x[0],x[1],u).h;for(let d=0;d<(g?2:1);d++){let m=x[0]+(d?(h[g-1][0]-x[0])/2:0),v=x[1]+(d?(h[g-1][1]-x[1])/2:0),E=Math.floor(m/.2)*1e3+Math.floor(v/.2),M=l.get(E),w=[h,g,f,u];M?M.push(w):l.set(E,[w])}g%60==0&&(yield)}}return n[i]=l}*_nong(){let t=[...this.menu.map(e=>e.ma),...this.choNgoi.map(e=>e.ma)];for(let e of t)yield*this._moc(e),yield;for(let e of t.slice(0,6)){let n=this.noi_[e];yield*this._duong([this.x,this.z,this.h],{ma:e,p:n.v});let i=yield*this._duong([this.x,this.z,this.h],{ma:null,p:this.noi_[this.noi].v});i&&this._nhip(i,1),yield}this.am=0}_lamHet(t){let e;do e=t.next();while(!e.done);return e.value}_nhip(t,e){let n=t.length,i=new Float32Array(n),r=new Float32Array(n);for(let g=1;g<n;g++)i[g]=i[g-1]+Math.hypot(t[g][0]-t[g-1][0],t[g][1]-t[g-1][1]);let a=new Float32Array(n),l=new Float32Array(n),o=new Uint8Array(n),c=0,h=0;for(let g=0;g<n;g++){for(;i[g]-i[c]>.7;)c++;for(;h<n-1&&i[h]-i[g]<.7;)h++;let x=t[g],d=t[c],m=t[h];i[g]-i[c]>.15&&i[h]-i[g]>.15&&(a[g]=Math.abs(Jn(Math.atan2(m[0]-x[0],m[1]-x[1])-Math.atan2(x[0]-d[0],x[1]-d[1])))/Math.max(.6,(i[h]-i[c])/2));let v=t[Math.max(0,g-2)],E=t[Math.min(n-1,g+2)];g>1&&g<n-2&&(l[g]=Math.abs(Jn(Math.atan2(E[0]-x[0],E[1]-x[1])-Math.atan2(x[0]-v[0],x[1]-v[1])))/.16),o[g]=Math.abs(m[2]-d[2])/Math.max(.3,i[h]-i[c])>.18?1:0}let f=0,u=0;for(let[g,x]of e?xf:xf.slice(0,2)){this.muc_=u;let d=.8;for(let m=0;m<n;m++)r[m]=Math.min(o[m]?x:g>1.5?1.5+(g-1.5)*Li(.42,.72,t[m][3]):g,Math.max(.45,d/Math.max(.01,a[m])),Math.max(.4,Math.sqrt(2/Math.max(.01,l[m]))));r[n-1]=0;for(let m=n-2;m>=0;m--)r[m]=Math.min(r[m],Math.sqrt(r[m+1]*r[m+1]+2*.85*(i[m+1]-i[m])));f=0;for(let m=1;m<n;m++)f+=(i[m]-i[m-1])/Math.max(.15,(r[m]+r[m-1])/2);if(f<=(e?15:9))break;u++}let p=new Float32Array(n);for(let g=n-2;g>=0;g--)p[g]=p[g+1]+(i[g+1]-i[g])/Math.max(.15,(r[g]+r[g+1])/2);return{S:t,s:i,bang:r,doc:o,con:p,L:i[n-1],T:f,muc:this.muc_}}datTai(t){this.khoa=!1;let e=this.cho_[t],n=this.noi_[e?e.goc:t];if(!n)return!1;let i=e?e.vao:n.v;return this.x=i[0],this.z=i[1],this.h=this._mau(i[0],i[1],i[2]).h,this.vx=this.vz=this.v=0,this._thoi(),this.cho=e?t:null,this.ngoi=e||null,this.u=e?1:0,this.lu.v=0,this.tt=e?"ngoi":"dung",this.nga=null,this.ly.v=this.lp.v=this.qx=this.qy=this.quayV=0,this.cam.yaw=(e||n).yaw,this.cam.pitch=(e||n).pitch,this._dich3(),[this.mx,this.mz,this.mh]=this.t3_,this.ux=this.uz=this.uh=0,this._cam(),this._noi(),!0}_thoi(){this.P=this.hen=this.den=this.viec=null,this.dich=null,this.duong=[],this.sapQua=[],this.conMet=0}diToi(t){let e=this.cho_[t],n=e||this.noi_[t];return!n||e&&this.cho==t&&this.tt=="ngoi"?!1:this._di({ma:t,p:e?e.vao:n.v,ngoi:e||null,nhin:[n.yaw,n.pitch],menu:1})}_di(t){if(this.khoa=!1,this.nhay=this.nhay&&this.nhay.xong?this.nhay:null,this.keoLuc=99,this.keoDi=this.qx=this.qy=0,this.ngoi)return t.ngoi==this.ngoi?(this.hen=this.viec=null,this.tt="ngoixuong",this.nga=t.nhin,!0):(this.hen=t,this.dich=this._T([t.p[0],t.p[1],t.p[2]]),this._viec(t,[this.x,this.z,this.h]),this._dungDay(),!0);this.dich=this._T([t.p[0],t.p[1],t.p[2]]);let e=Math.hypot(this.vx,this.vz),n=this.P;if(n){let i=n.at+n.v*n.v/1.6+n.v*.2+.1,r=1;for(;r<n.S.length-1&&n.s[r]<i;)r++;for(n.cat=Math.min(n.cat??1e9,n.s[r]);r>1&&n.s[r]>n.cat+1e-4;)r--;this.den=n.y={ma:null,ngoi:null,nhin:null,menu:0};let a=n.S[Math.max(0,r-2)],l=n.S[r],o=Math.hypot(l[0]-a[0],l[1]-a[1])||1;return this.hen=null,this._viec(t,l.slice(0,3),[(l[0]-a[0])/o,(l[1]-a[1])/o],n,r),!0}return e>.06?(this.hen=t,this.viec=null,this.tt="tay",!0):(this.hen=null,this.nga=null,this.tt="di",this._viec(t,[this.x,this.z,this.h]),!0)}_viec(t,e,n=null,i=null,r=0){this.viec={y:t,g:this._duong(e,t,n),cu:i,ic:r,S:null,xong:!1},this.am&&(this.am=null)}_lam(){let t=this.viec;if(!t.xong){let e=performance.now(),n;do n=t.g.next();while(!n.done&&performance.now()-e<this.nganSach);if(!n.done||(t.xong=!0,t.S=n.value,t.S&&!t.cu&&!this.ngoi))return}if(!t.S){this.viec=this.hen=null,this.dich=null,this.tt=="di"&&!this.P&&(this.tt="dung");return}if(!this.ngoi){if(t.cu){let e=this.P;if(e!=t.cu){this.viec=null;return}if(t.S.gat){if(e.at<e.cat-.004&&e.v>.03)return;this._batDau(t.S,t.y,0);return}let n=Math.max(0,(e.i_||0)-2),i=e.S.slice(n,t.ic).concat(t.S),r=e.at-e.s[n];this._batDau(i,t.y,e.v,r,e.a);return}this._batDau(t.S,t.y,0)}}_batDau(t,e,n,i=0,r=0){let a=this.P=this._nhip(t,e.menu);this.viec=this.hen=null,a.at=i,a.y=e,a.v=n,a.a=r,a.cua=this._cuaTren(a),this.tt="di",this.den=e,this.nga=null;let l=t[t.length-1];this.dich=this._T(l),this.duong=t.filter((o,c)=>c%3==0||c==t.length-1).map(this._T),this.sapQua=[];for(let o=0;o<t.length;o+=8){let c=this._vung(t[o][0],t[o][1],t[o][2]);c!=this.vung&&!this.sapQua.includes(c)&&this.sapQua.push(c)}}conLai(){let t=this.P;if(!t||t.cat!=null)return 0;let e=t.i_||0;return t.con[e]?Math.max(0,t.con[e]-(t.at-t.s[e])/Math.max(.15,t.bang[e])):0}get coToiNgay(){return!!(this.P&&this.den&&this.den.ma&&!this.nhay&&this.conLai()>15)}toiNgay(){return this.coToiNgay?(this.nhay={ma:this.den.ma,t:0,xong:!1},!0):!1}_buocNhay(t){let e=this.nhay;if(!e.xong){if(e.t+=t,this.chop=Li(0,.25,e.t),e.t>=.25){let n=this.cho_[e.ma];e.xong=!0,e.t=0,this.datTai(e.ma),this.chop=1,this.doiCho=!0,this.bao&&(this.bao("ngay",e.ma),this.bao(n?"ngoi":"toi",e.ma))}return}this.giuToi||(e.t+=t,this.chop=1-Li(0,.35,e.t),e.t>=.35&&(this.chop=0,this.nhay=null))}batCuaT2(t){let e=this.dl.cuaT2;if(!e||t==this.cuaT2)return!1;this.am=null;let[n,i,r,a]=e.o,{NZ:l,N:o,KC:c,CO:h}=this;if(!e.goc_){e.goc_=[new Uint8Array(r*a),new Float32Array(r*a)];for(let f=0,u=0;f<r;f++)for(let p=0;p<a;p++,u++){let g=o*e.lop+(n+f)*l+i+p;e.goc_[0][u]=c[g],e.goc_[1][u]=h[g]}e.kb=this.KB.slice()}for(let f=0,u=0;f<r;f++)for(let p=0;p<a;p++,u++){let g=o*e.lop+(n+f)*l+i+p;c[g]=t?e.c[u]:e.goc_[0][u],h[g]=t?e.san+(e.h[u]-128)/1e3:e.goc_[1][u]}if(t){let[f,u,p]=this.KN;for(let[g,x,d,m,v,E]of e.trong)for(let M=Math.floor((g-this.X0)/.1);M<(x-this.X0)/.1;M++)for(let w=Math.floor((d-this.Z0)/.1);w<(m-this.Z0)/.1;w++)for(let b=Math.floor((v-this.H0)/.1);b<(E-this.H0)/.1;b++){let _=(M*u+w)*p+b;this.KB[_>>3]&=~(1<<7-(_&7))}}else this.KB.set(e.kb);return this.cuaT2=t,this.nhom=this._nhom.filter(f=>t||!f.them),this.cua=this.cua_.filter(f=>t||f.ten!="l"),!0}_cuaTren(t){let e=[],n=t.S,i=(a,l)=>{let o=a.b[0]-a.a[0],c=a.b[1]-a.a[1],h=Ke(((l[0]-a.a[0])*o+(l[1]-a.a[1])*c)/(o*o+c*c),0,1);return Math.hypot(l[0]-a.a[0]-o*h,l[1]-a.a[1]-c*h)<.26},r=(a,l,o)=>(l[0]-a[0])*(o[1]-a[1])-(l[1]-a[1])*(o[0]-a[0]);for(let a of this.nhom)for(let l=1;l<n.length;l++){let o=n[l-1],c=n[l];Math.abs(o[2]-a.tam[2])<1&&(r(a.a,a.b,o)*r(a.a,a.b,c)<=0&&r(o,c,a.a)*r(o,c,a.b)<0||(l==1||l==n.length-1)&&i(a,c))&&e.push({g:a,s:t.s[l]})}return e}dung(){this.hen=this.viec=null;let t=this.P;if(!t){this.dich=null,this.tt=="di"&&(this.tt="dung");return}let e=t.at+t.v*t.v/1.6+.08;if(e>(t.cat??t.L)-.1)return;let n=1;for(;n<t.S.length-1&&t.s[n]<e;)n++;t.cat=t.s[n],t.y={...t.y,ma:null,ngoi:null,nhin:null},this.den=t.y,this.dich=this._T(t.S[n])}dungDay(){this.hen=this.viec=null,this.dich=null,this.ngoi&&this._dungDay()}_dungDay(){if(this.tt=="dungday")return;this.tt="dungday";let t=this.ngoi;this.nga=null,this.bao&&this.bao("dungday",t.ma)}_dac(t,e,n){let[i,r,a]=this.KN,l=Math.floor((t-this.X0)/.1),o=Math.floor((e-this.Z0)/.1),c=Math.floor((n-this.H0)/.1);if(l<0||o<0||c<0||l>=i||o>=r||c>=a)return 0;let h=(l*r+o)*a+c;return this.KB[h>>3]>>7-(h&7)&1}ngam(t,e){let n=Math.hypot(...e)||1,i=e[0]/n,r=e[1]/n,a=-e[2]/n,l=t[0]+5,o=t[1],c=10-t[2],h=.3,f=0,u=Math.abs(r)>1e-4;for(;h<34;h+=.035){let m=l+i*h,v=c+a*h,E=o+r*h;if(r<-.01){let M=this._o(Math.floor((m-this.X0)/.05),Math.floor((v-this.Z0)/.05),E,.14);if(M>=0&&E<=this.CO[M]+.02){f=2;break}}if(this._dac(m,v,E)){f=1;break}}if(!f)return null;let p=[l+i*h,c+a*h,o+r*h],g=null,x=1;for(let m of this.dl.cho){let v=Math.hypot(p[0]-m.dau[0],p[1]-m.dau[1],(p[2]-m.dau[2])*.8)/m.rong;v<x&&(x=v,g=m)}if(g&&f==1)return{...this._xyz(g.vao),cho:g.ma};let d=-1;if(f==2)d=this._ganNhat(p[0],p[1],p[2],.6,.27,.3);else{let m=Math.hypot(i,a)||1,v=i/m,E=a/m;for(let M=.1;M<1.7&&d<0;M+=.1)for(let w of[0,-.25,.25]){let b=p[0]-v*M-E*w,_=p[1]-E*M+v*w;for(let T of[.2,.8,1.4,2]){let I=this._o(Math.floor((b-this.X0)/.05),Math.floor((_-this.Z0)/.05),p[2]-T,.4);if(I>=0&&this.KC[I]*.005>=.24){d=I;break}}if(d>=0)break}if(d<0){for(let M of[.3,1,1.7])if((d=this._ganNhat(p[0],p[1],p[2]-M,1.3,.24,.4))>=0)break}}return d<0?null:this._xyz(f==2&&this.KC[d]&&Math.hypot(this._tam(d)[0]-p[0],this._tam(d)[1]-p[1])<.05?[p[0],p[1],this.CO[d]]:this._tam(d))}_xyz(t){return{x:t[0]-5,y:t[2],z:10-t[1]}}cham(t,e){let n=this.ngam(t,e);return n?n.cho?this.diToi(n.cho)?n:null:this._di({ma:null,p:[n.x+5,10-n.z,n.y],ngoi:null,nhin:null,menu:0})?n:null:null}update(t,e={}){if(this.khoa)return!1;t=Ke(t,0,.1);let n=this.cam,i=n.x,r=n.y,a=n.z,l=n.yaw,o=n.pitch,c=0;for(let d of this.cua)c+=Math.abs(d.goc);let h=e.xoay||0,f=e.cui||0;h||f?this.keoDi+=Math.abs(h)+Math.abs(f):e.keo||(this.keoDi=0);let u=this.keoDi>.022;if(e.keo&&!u&&(e={...e,keo:!1}),(h||f)&&!u)n.yaw+=h,n.pitch+=f;else if(h||f){n.yaw+=h,n.pitch+=f,this.keoLuc=0,this.ly.v=this.lp.v=0;let d=1-Math.exp(-t/.05);this.qx+=((e.xoay||0)/(t||.016)-this.qx)*d,this.qy+=((e.cui||0)/(t||.016)-this.qy)*d}else if(e.keo){let d=Math.exp(-t/.05);this.qx*=d,this.qy*=d,this.keoLuc=0}if(this.viec)this._lam();else if(this.am!==0&&!this.P&&this.tt!="tay"){this.am||=this._nong();let d=performance.now();for(;this.am&&performance.now()-d<this.nganSach*.6;)this.am.next()}this.nhay&&this._buocNhay(t);let p=Math.max(1,Math.ceil(t*120-1e-6));for(let d=0;d<p&&t>0;d++)this._buoc(t/p,e);n.pitch=Ke(n.pitch,-1.35,1.35),n.yaw=Jn(n.yaw),this._cam(),this._noi();let g=0;for(let d of this.cua)g+=Math.abs(d.goc);let x=this.nhay||this.doiCho;return this.doiCho=!1,!!x||Math.abs(n.x-i)+Math.abs(n.y-r)+Math.abs(n.z-a)>2e-5||Math.abs(Jn(n.yaw-l))+Math.abs(n.pitch-o)>2e-5||Math.abs(g-c)>1e-4}_buoc(t,e){let n=this.cam,i=!!this.P;this.keoLuc+=t;let r=e.keo,a=e.tien||0,l=e.ngang||0,o=Math.hypot(a,l)>.05;if(!r&&this.keoLuc>0)if(Math.abs(this.qx)+Math.abs(this.qy)>.004){let m=Math.exp(-t/.22);n.yaw+=this.qx*t,n.pitch+=this.qy*t,this.qx*=m,this.qy*=m}else this.qx=this.qy=0;let c=Ke(e.quay||0,-1,1)*1.05;if(c||Math.abs(this.quayV)>.002?(this.quayV+=(c-this.quayV)*(1-Math.exp(-t/.16)),n.yaw+=this.quayV*t,this.keoLuc=0):this.quayV=0,this.ngoi?this._buocNgoi(t,o):this.P&&!o?this._buocDuong(t,r):this._buocTay(t,a,l,e.nhanh),this.nga&&!r&&this.keoLuc>.25&&!(i&&this.keoLuc>1.6)){let m=Jn(this.nga[0]-n.yaw),v=this.nga[1]-n.pitch;n.yaw+=Bs(this.ly,m,t,2.4,_f,1.4),n.pitch+=Bs(this.lp,v,t,2.2,.3,.8),Math.abs(m)+Math.abs(v)<.002&&Math.abs(this.ly.v)+Math.abs(this.lp.v)<.004&&(this.nga=null,this.ly.v=this.lp.v=0)}else if(!this.nga&&!i){let m=Math.exp(-t/.2);this.ly.v*=m,this.lp.v*=m,n.yaw+=this.ly.v*t,n.pitch+=this.lp.v*t}r&&this.nga&&(this.nga=null),this._dich3();let h=this.t3_,f=V_,u=f*f*(h[0]-this.mx)-2*f*this.ux,p=f*f*(h[1]-this.mz)-2*f*this.uz,g=f*f*(h[2]-this.mh)-2*f*this.uh,x=Math.hypot(u,p,g);if(x>yf){let m=yf/x;u*=m,p*=m,g*=m}this.ux+=u*t,this.uz+=p*t,this.uh+=g*t,this.mx+=this.ux*t,this.mz+=this.uz*t,this.mh+=this.uh*t,this._cuaMo(t),this.v=this.ngoi?0:Math.hypot(this.vx,this.vz);let d=this.P?Li(1.6,2.5,this.v):0;this.luot+=(d-this.luot)*(1-Math.exp(-t/.4))}_buocTay(t,e,n,i){let r=this.cam,a=Math.hypot(e,n)>.05;a&&((this.P||this.hen||this.viec)&&this._thoi(),this.nga=null,this.tt="tay");let l=this._mau(this.x,this.z,this.h),o=Math.sin(r.yaw),c=Math.cos(r.yaw),h=Math.max(1,Math.hypot(e,n)),f=i?2.1:1.35,u=Math.hypot(this.vx,this.vz);if(u>.1){let I=this._mau(this.x+this.vx/u*.3,this.z+this.vz/u*.3,this.h);I.c>.05&&Math.abs(I.h-this.h)>.06&&(f=Math.min(f,i?1.2:.9))}e<0&&(f*=.75);let p=a?(o*e+c*n)/h*f:0,g=a?(c*e-o*n)/h*f:0;for(let I of this.nhom)if(I.dich&&I.mo<.6){let C=I.tam[0]-this.x,N=I.tam[1]-this.z,P=Math.hypot(C,N);if(P<1.1&&Math.abs(I.tam[2]-this.h)<1){let R=(p*C+g*N)/(P||1);if(R>0){let L=R*(1-Ke((P-.5)/.5,0,1))/(P||1);p-=C*L,g-=N*L}}}let x=4*t,d=(I,C,N)=>{let P=p*I+g*C,R=-Math.min(5*Math.max(0,N),Math.sqrt(7*Math.max(0,N)));P<R&&(p-=I*(P-R),g-=C*(P-R),x=9*t)},m=Math.hypot(l.gx,l.gz),v=l.c,E=l.gx/m,M=l.gz/m;if(u>.15)for(let I=.08;I<.3+u*.3;I+=.09){let C=this._mau(this.x+this.vx/u*I,this.z+this.vz/u*I,this.h);if(C.c<.21+.01){let N=Math.hypot(C.gx,C.gz);N>.3&&d(C.gx/N,C.gz/N,I-.07);break}}m>.3&&v<.7&&d(E,M,v-.21);let w=1-Math.exp(-t/(x>5*t?.06:.12)),b=(p-this.vx)*w,_=(g-this.vz)*w,T=Math.hypot(b,_);if(T>x&&(b*=x/T,_*=x/T),this.vx+=b,this.vz+=_,Math.hypot(this.vx,this.vz)<.004&&!a?(this.vx=this.vz=0,this.tt=="tay"&&(this.tt="dung")):this._dich(this.vx*t,this.vz*t),this.hen&&!a&&Math.hypot(this.vx,this.vz)<.06){let I=this.hen;this.hen=null,this._di(I)}}_dich(t,e){let n=this.x,i=this.z,r=n+t,a=i+e,l=this._mau(r,a,this.h);for(let o=0;o<4&&l.c<.21;o++){let c=Math.hypot(l.gx,l.gz);if(c<.05)break;let h=Math.min(.03,(.21-l.c)/Math.max(.6,c))/c;r+=l.gx*h,a+=l.gz*h;let f=l.gx/c,u=l.gz/c,p=this.vx*f+this.vz*u;p<0&&(this.vx-=f*p,this.vz-=u*p),l=this._mau(r,a,this.h)}if(l.c<.21-.012&&l.c<this._mau(n,i,this.h).c){this.vx*=.5,this.vz*=.5;return}if(l=this._mau(r,a,this.h),Math.abs(l.h-this.h)>.2){this.vx=this.vz=0;return}this.x=r,this.z=a,this.h=l.h}_xaNhin(t,e,n,i){if(t.dem=(t.dem??9)+n,t.dem>.03){t.dem=0;let r=this.t4_,a=t.i_,l=1.5;for(let o=2;o<=4.01;o+=.5){this._tai(t,Math.min(e,t.at+o),r);let c=r[0]-this.x,h=r[1]-this.z,f=r[2]-this.h-.35,u=Math.hypot(c,h),p=Math.ceil(u/.08),g=3,x=-h/u*.17,d=c/u*.17;for(;g<p-1;g++){let m=this.x+c*g/p,v=this.z+h*g/p,E=this.h+1.45+f*g/p;if(this._dac(m+x,v+d,E)||this._dac(m-x,v-d,E))break}if(g<p-1)break;l=o}t.xaD=l,this._xetCui(t),t.i_=a}return t.xa??=t.xaD,t.xa+=(t.xaD-t.xa)*(1-Math.exp(-n/.3)),t.xa}_xetCui(t){let e=t.S,n=e.length,i=Math.ceil(n/3);t.cui||(t.cui=new Float32Array(i).fill(-.095),t.cuiN=Math.floor((t.i_||0)/3));for(let h=0;h<10&&t.cuiN<i;h++,t.cuiN++){let f=t.cuiN*3,u=e[f],p=v=>e[Math.min(n-1,f+v)],g=v=>Math.atan2(v[0]-u[0],v[1]-u[1]);if(n-1-f<8)continue;let x=p(17),d=Math.min(this._tuong(u[0],u[1],u[2],g(p(14))),this._tuong(u[0],u[1],u[2],g(p(26)))),m=Math.atan2(x[2]-u[2],Math.max(.6,Math.hypot(x[0]-u[0],x[1]-u[1])));t.cui[t.cuiN]=Math.min(-.095,m<-.12?Math.max(-.48,m*.82):0,-Math.min(.48,Math.max(0,Math.atan(1.5/d)-.42)*(1-Li(2,2.7,d))))}let r=t.i_||0,a=t.con[r],l=-.095,o=0;for(let h=Math.floor(r/3);h<t.cuiN;h++){let f=a-t.con[h*3];if(f>8)break;let u=t.cui[h];l=Math.min(l,u+vf*.9*Math.max(0,f-1.2)),f>.4&&(o=Math.min(o,u))}let c=t.cuiD??this.cam.pitch;t.cuiD=l>c&&o<-.12?Math.min(l,Math.max(c,o)):l}_tuong(t,e,n,i){let r=0;for(let a of[-.2,0,.2]){let l=Math.sin(i+a),o=Math.cos(i+a),c=.3;for(;c<2.8&&!(this._dac(t+l*c,e+o*c,n+1.55)||this._dac(t+l*c,e+o*c,n+1.15));c+=.08);r+=c}return r/3}_tai(t,e,n){let i=t.S,r=i.length-1,a=t.i_||0;for(t.s[a]>e&&(a=0);a<r-1&&t.s[a+1]<e;)a++;t.i_=a;let l=r?Ke((e-t.s[a])/(t.s[a+1]-t.s[a]||1),0,1):0,o=i[a],c=i[Math.min(r,a+1)],h=a?i[a-1]:[2*o[0]-c[0],2*o[1]-c[1],o[2]],f=a<r-1?i[a+2]:[2*c[0]-o[0],2*c[1]-o[1],c[2]];for(let u=0;u<3;u++)n[u]=o[u]+.5*l*(c[u]-h[u]+l*(2*h[u]-5*o[u]+4*c[u]-f[u]+l*(3*(o[u]-c[u])+f[u]-h[u])));return n}_buocDuong(t,e){let n=this.P,i=this.cam,r=n.cat??n.L,a=this.t1_,l=this.t2_,o=r-n.at,c=n.i_||0;for(;c<n.S.length-2&&n.s[c+1]<n.at;)c++;let h=Ke((n.at-n.s[c])/(n.s[c+1]-n.s[c]||1),0,1),f=n.bang[c]+(n.bang[Math.min(n.S.length-1,c+1)]-n.bang[c])*h;f=Math.min(f,Math.sqrt(2*.85*Math.max(0,o)),2.2*o+.012);for(let z of n.cua){let X=z.s-n.at;X>-.2&&z.g.mo<.85&&(f=Math.min(f,Math.max(0,(X-.75)*1.3)))}let u=n.doc[c],p=this._xaNhin(n,r,t,u);this._tai(n,Math.min(r,n.at+p),l),n.i_=c;let g=l[0]-this.x,x=l[1]-this.z,d=Math.hypot(g,x),m=this.den,v=m&&m.nhin?1-Li(.5,2.6,o):0,E=d>.25,M=E?Math.atan2(g,x):n.h0??i.yaw;E&&(n.h0=M);let w=(z,X)=>Math.sign(z)*Math.max(0,Math.abs(z)-X),b=(v?Jn(m.nhin[0]-i.yaw)*v:0)+w(Jn(M-i.yaw),.04)*(1-v),_=l[2]-this.h,T=n.cuiD??-.095,I=v?(m.nhin[1]-i.pitch)*v+(T-i.pitch)*(1-v):T-i.pitch,C=this.keoLuc>1.6||this.keoLuc>98;if(C&&!e?(n.tu=Math.min(1,(n.tu??1)+t/1.2),i.yaw+=Bs(this.ly,b*n.tu,t,2.4,_f,1.4),i.pitch+=Bs(this.lp,I*n.tu,t,1.4,vf,.27)):(n.tu=0,this.ly.v=this.lp.v=0),C&&this.keoLuc>3){let z=Math.abs(Jn(M-i.yaw));f*=1-.8*Li(.75,1.7,z)*(1-v)}let N=Ke((f-n.v)*5,-2.2,1);n.a+=Ke(N-n.a,-9*t,5*t),n.v>f+.02&&n.a>0&&(n.a=0),n.v=Math.max(0,n.v+n.a*t),n.v>3*o+.012&&(n.v=3*o+.012,n.a=Math.min(0,n.a)),n.at=Math.min(r,n.at+n.v*t);let P=this.x,R=this.z;this._tai(n,n.at,a),this.x=a[0],this.z=a[1],this.h=this._mau(a[0],a[1],this.h).h,this.vx=(this.x-P)/t,this.vz=(this.z-R)/t,this.conMet=o;let L=m&&m.ngoi;(L&&o<.02&&Math.abs(Jn(m.nhin[0]-i.yaw))<1.2||o<.003&&!(this.viec&&this.viec.cu==n))&&(this._thoi(),this.vx=this.vz=0,this.tt="dung",m&&m.nhin&&this.keoLuc>1.6&&(this.nga=m.nhin),L?(this.ngoi=L,this.tt="ngoixuong",this.u=0,this.lu.v=0,this.nga=m.nhin):this.bao&&this.bao("toi",m&&m.ma))}_buocNgoi(t,e){let n=this.tt=="dungday";e&&!n&&(this.hen=null,this._dungDay());let i=n||this.tt=="dungday"?0:1,r=1;if(i&&this.nga&&this.keoLuc>.25&&(r=1-.85*Li(.9,1.7,Math.abs(Jn(this.nga[0]-this.cam.yaw)))),this.u=Ke(this.u+Bs(this.lu,(i?1.012:-.012)-this.u,t,2.5,.62*r,1.5),0,1),i&&this.tt=="ngoixuong"&&this.u>=1&&(this.tt="ngoi",this.cho=this.ngoi.ma,this.bao&&this.bao("ngoi",this.cho)),!i&&this.u<=0){let a=this.hen;this.u=0,this.lu.v=0,this.ngoi=this.cho=null,this.tt="dung",this.hen=null,a&&(this.viec&&this.viec.y==a?this.tt="di":this._di(a))}}_cuaMo(t){let e=Math.hypot(this.vx,this.vz),n=this.cam;for(let i of this.nhom){let r=i.tam[0]-this.x,a=i.tam[1]-this.z,l=Math.hypot(r,a),o=Math.abs(i.tam[2]-this.h)<1,c=i.dich,h=this.P&&this.P.cua.find(p=>p.g==i&&p.s>this.P.at-.7),f=h?h.s-this.P.at:1e9;h&&f>-.6&&f<Math.max(2.2,this.P.v*1.9)||o&&!this.P&&!this.ngoi&&(l<.8||l<1.7&&(e>.2&&(this.vx*r+this.vz*a)/(e*l)>.5||Math.sin(n.yaw)*r/l+Math.cos(n.yaw)*a/l>.75))?c=1:(!o||l>(this.P?2:2.7))&&(c=0),o&&l<1.15&&(c=i.mo>.05||c?1:c),i.dich=c;let u=c-i.mo;if(Math.abs(u)>1e-4||Math.abs(i.l.v)>1e-4){i.mo=Ke(i.mo+Bs(i.l,u,t,c?4.2:2.2,c?1.15:.5,5),0,1);for(let p of i.canh)p.goc=p.toiDa*i.mo}}}_vung(t,e,n){for(let[i,r,a,l,o,c,h]of this.dl.vung)if(n>=r&&n<a&&t>=l&&t<o&&e>=c&&e<h)return i;return"mt"}_noi(){let t=this._vung(this.x,this.z,this.h);if(t!=this.vung){this.vung=t;let n=this.sapQua.indexOf(t);n>=0&&(this.sapQua=this.sapQua.slice(n+1)),this.bao&&this.bao("vung",t)}let e=null;for(let[n,i,r,a,l,o,c]of this.dl.khu)if(this.h>=i&&this.h<r&&this.x>=a&&this.x<l&&this.z>=o&&this.z<c){e=n;break}e&&e!=this.noi&&(this.noi=e,this.bao&&this.bao("noi",e))}_q(){this.khoa=!0,this._cam()}_dich3(){let t=this.t3_,e=this.h+1.5;if(this.ngoi){let n=this.ngoi.v,i=this.ngoi.cong,r=this.u,a=(1-r)*(1-r),l=2*r*(1-r),o=r*r;t[0]=this.x*a+i[0]*l+n[0]*o,t[1]=this.z*a+i[1]*l+n[1]*o,t[2]=e*a+i[2]*l+n[2]*o}else t[0]=this.x,t[1]=this.z,t[2]=e}_cam(){let t=this.cam;this.khoa||(t.x=this.mx-5,t.y=this.mh,t.z=10-this.mz);let e=-t.yaw/2,n=t.pitch/2,i=Math.cos(e),r=Math.sin(e),a=Math.cos(n),l=Math.sin(n);t.q[0]=i*l,t.q[1]=r*a,t.q[2]=-r*l,t.q[3]=i*a}};var Di=window.DL,Nt=s=>document.getElementById(s),pi=Nt("c"),$e=Nt("canh"),as=(s,t,e)=>Math.max(t,Math.min(e,s)),X_=s=>Math.atan2(Math.sin(s),Math.cos(s));var ol=new URLSearchParams(location.search),Jc=matchMedia("(pointer:coarse)").matches,ke=ol.has("dt")||Jc&&Math.min(screen.width,screen.height)<700,Gc=matchMedia("(prefers-reduced-motion:reduce)"),on=Gc.matches;Gc.addEventListener?.("change",()=>on=Gc.matches);var $c=[$e,...document.querySelectorAll(".phai,.duoi")],ze=document.body.classList,ll=(s,t,e,n)=>{Nt("mot").textContent=s,Nt("mop").textContent=t;let i=Nt("vao");i.hidden=!e,i.disabled=!1,i.textContent=e||"",i.onclick=n,Nt("mo").classList.remove("het"),ze.add("bia"),Nt("goiY")?.classList.remove("co");for(let r of $c)r.inert=!0;e&&i.focus({preventScroll:!0})},Mt;try{Mt=new Go(pi,Di,{dt:ke,xem:+(ol.get("xem")||0)})}catch(s){throw ll("Ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c nh\xE0","Tr\xECnh duy\u1EC7t n\xE0y ch\u01B0a xem \u0111\u01B0\u1EE3c c\u1EA3nh 3D. B\u1EA1n m\u1EDF b\u1EB1ng Chrome, Edge ho\u1EB7c Safari b\u1EA3n m\u1EDBi gi\xFAp nh\xE9."),s}var Vc=s=>s*Math.PI/180,q_=()=>{let s={pho:["Ngo\xE0i ph\u1ED1","Shophouse 10B, Xu\xE2n H\xF2a \u2013 Tu L\u1EC5",-12,9],cua:["Tr\u01B0\u1EDBc c\u1EEDa qu\xE1n","Lillian Coffee",-13,-1],quan:["Trong qu\xE1n Lillian","Lillian Coffee, t\u1EA7ng 1",-20,-4],goc:["G\xF3c Noel","T\u1EA7ng 1",-32,-5],quay:["Qu\u1EA7y pha ch\u1EBF","T\u1EA7ng 1",17,-3],t2:["Ph\xF2ng kh\xE1ch chung","Homestay, t\u1EA7ng 2",-104,-6],t2b:["Ph\xF2ng tr\xE0","Homestay, t\u1EA7ng 2",-58,-6],ngu1:["Ph\xF2ng ng\u1EE7 \u0110\u1EA5t Nung","Homestay, t\u1EA7ng 3",-92,-8],ngu2:["Ph\xF2ng ng\u1EE7 L\xE1 Th\xF4ng","Homestay, t\u1EA7ng 3",92,-8],khach:["Ph\xF2ng kh\xE1ch v\xE0 b\u1EBFp","Homestay, t\u1EA7ng 3",-114,-7],tum:["Ph\xF2ng \xE1p m\xE1i","Homestay, t\u1EA7ng tum",50,-8],san:["S\xE2n th\u01B0\u1EE3ng","Nh\xECn ra m\xE1i ng\xF3i",-158,-6]},t={pho:"Ngo\xE0i ph\u1ED1",cua:"C\u1EEDa qu\xE1n",quan:"Qu\xE1n",goc:"G\xF3c Noel",quay:"Qu\u1EA7y",t2:"Ph\xF2ng kh\xE1ch",t2b:"Ph\xF2ng tr\xE0",ngu1:"Ph\xF2ng \u0110\u1EA5t Nung",ngu2:"Ph\xF2ng L\xE1 Th\xF4ng",khach:"Kh\xE1ch v\xE0 b\u1EBFp",tum:"\xC1p m\xE1i",san:"S\xE2n th\u01B0\u1EE3ng"},e={};for(let n in s){let i=Di.lut?.noi[n]?.vt||[0,1.5,12];e[n]={ten:s[n][0],phu:s[n][1],v:i,yaw:Vc(s[n][2]),pitch:Vc(s[n][3])}}return{noi:e,menu:Object.entries(t).map(([n,i])=>({ma:n,nhan:i})),cho:[],cua:[]}},Nr=class{constructor(t){this.noi_=t.noi,this.menu=t.menu,this.choNgoi=[],this.cua=[],this.cam={},this.tt="dung",this.cho=null,this.vung="mt",this.sapQua=[],this.dich=null}get nhan(){return this.noi_[this.noi]}_q(){let t=this.cam;t.q=nl(t.yaw,t.pitch)}datTai(t){let e=this.noi_[t];return Object.assign(this.cam,{x:e.v[0],y:e.v[1],z:e.v[2],yaw:e.yaw,pitch:e.pitch}),this.noi=t,this.vung=t=="pho"||t=="cua"?"mt":/^t2/.test(t)?"t2":/^(ngu|khach)/.test(t)?"t3":/^(tum|san)/.test(t)?"t4":"quan",this._q(),!0}update(t,e){let n=this.cam,i=Math.sin(n.yaw+e.xoay),r=Math.cos(n.yaw+e.xoay);return!e.xoay&&!e.cui&&!e.tien&&!e.ngang?!1:(n.yaw+=e.xoay,n.pitch=as(n.pitch+e.cui,-1.4,1.4),n.x+=(i*e.tien+r*e.ngang)*1.4*t,n.z+=(i*e.ngang-r*e.tien)*1.4*t,this._q(),!0)}diToi(t){return this.datTai(t)}cham(){return null}ngam(){return null}dungDay(){}},et=null,Ni=78,mi=78,Ie=1,qe=1,cl=1,we=!1,ve=!0,Qc=!1,Nf=()=>Ie<qe?.6494:.7265,Uf=Math.tan(39*Math.PI/180),Ff=()=>360/Math.PI*Math.atan(.8391/Nf()*Uf),gi=(s=Ni)=>{let t=Math.min(.8391,Nf()*Math.tan(s*Math.PI/360)/Uf);return Ie<qe?[t*Ie/qe,t]:[t,t*qe/Ie]},ui=ke?[[1,4,1,3],[.9,4,1,3],[.8,4,1.15,3],[.8,2,1.3,1.6]]:[[1,4,1,3],[.9,4,1,3],[.8,4,1,3],[.7,4,1,3],[.7,2,1.2,1.6]],Gs=ke?14:13,Dn=s=>{me=s,tl=s*$n/1e3},$o=0,Qo=0,Xo=0,hi=0,Uc=[],Ee=ke?0:1,is=[],Lr=0,li=-1,Fc=0,Ur=0,Hc=0,jc=()=>Math.min(devicePixelRatio||1,ke?2.5:2,Math.sqrt((ke?34e5:83e5)/(Ie*qe)));function Of(){cl=0,Ie=pi.clientWidth||innerWidth,qe=pi.clientHeight||innerHeight,Mt.co(Ie,qe,jc()),ve=!0}var Ui=()=>Mt.hang.length+(Mt.xep||[]).length+(Mt.dangLam||0),jo=s=>{let t=[...ui[s]];return ke||(t[0]=Math.max(t[0],Math.min(1,2e3/(Ie*jc())))),t},In=s=>{Ee=s,Mt.datNet(jo(s)),ve=!0},qo=null,Bf=()=>!!Mt.vung.quan?.lo?.some(s=>s.d.co==1&&!s.d.lap),Oc={pho:()=>({x:.9,y:1.4,z:14.75,q:nl(-.2,0)}),goc:()=>({x:-1.45,y:1.5,z:.25,q:nl(Ie<qe?-.489:-.558,-.087)})};function ss(s,t=3,e=0){let n=gi(),i=a=>{let l=1e9;for(let o=0;o<(e?5:t)&&l>e;o++)l=Math.min(l,Mt.doGio(()=>Mt.ve(a,n,0,0),t));return l};Mt.datNet(jo(s));let r;if(!Mt.vung.mt?.xong)r=i(hl(!1));else if(qo)r=i(Oc[qo]());else if(r=i(Oc.pho()),Bf()){let a=i(Oc.goc());qo=a>r?"goc":"pho",r=Math.max(r,a)}return Mt.datNet(jo(Ee)),ve=!0,r}var tl=1/60,zf=0,$n=16.7,me=1,Je=[],Rr=[],Hs=s=>Math.max(1,Math.ceil((s-.1)/$n-.12)),fi=()=>Hs(16.6),Ln=()=>Hs(33.3),Wc=ke?20:21,Ws=ke?14:15;function Xc(s){let t=s.findIndex(e=>e<=Gs);return t>=0?[t,fi()]:s[s.length-1]<=Ws?[s.findIndex(e=>e<=Ws&&e<=s[s.length-1]*1.04),fi()]:(t=s.findIndex(e=>e<=Wc),t>=0?[t,Ln()]:[ui.length-1,as(Hs(s[s.length-1]*.78*1.1),Ln(),Hs(66.6))])}function th(){try{return Y_()}catch(s){return console.warn("\u0111o s\u1EE9c m\xE1y h\u1ECFng",s),In(ui.length-1),Dn(Ln()),99}}var kf=()=>(Mt.vung.mt?.xong||0)>=3&&Bf();function Y_(){let s=[],t=ui.length-2;if(Mt.datNet(jo(t)),Mt.doGio(()=>Mt.ve(hl(!1),gi(),0,0),1),!ke&&!kf()){let i=[];for(let o=0;o<=t&&(i.push(ss(o)*1.4),!(i[o]<=Gs));o++);let r=i.at(-1),[a,l]=Xc(i);return r>Ws&&r<=Ws*1.3&&([a,l]=[t,fi()]),In(a),Dn(l),Je=[],i[a]??r}for(let i=0;i<=t&&(s.push(ss(i)),!(s[i]<=Gs));i++);let[e,n]=Xc(s);return In(e),Dn(n),Je=[],s[e]??s[s.length-1]}function K_(){let s=()=>{let a=1e9;for(let l=0;l<2;l++)a=Math.min(a,ss(Ee,2));return a},t=jc(),e=s(),n=Mt.nacHinh;Mt.co(Ie,qe,t*.15);let i=s();Mt.nacHinh=a=>(a.setDrawRange(0,3),3);let r=s();return delete Mt.nacHinh,Mt.nacHinh!=n&&(Mt.nacHinh=n),Mt.co(Ie,qe,t),In(Ee),[e-i,i-r,r].map(a=>+a.toFixed(1))}function Z_(s,t){let e=performance.now();if(t){Lr=e,li=-1,!Ui()&&s<.1&&is.push(s*1e3);return}if(!(!we||e-Lr<350||Ui())){if(!Ur){if(li<0&&(li=0,Fc=e),e>=Fc)if(li||(Uc=[]),(Uc[li]=ss(li))<=Gs||li==ui.length-2){Ur=1;let[i,r]=Xc(Uc);i!=Ee&&In(i),Dn(r),Je=[],li=-1}else li++,Fc=e+90;is=[];return}if(!ke&&!Hc&&et.vung=="mt"&&Di.vung.t2&&e-Lr>3e3&&(Hc=1,Mt.napVung("t2").then(()=>Mt.quang()).catch(()=>{})),$o<2&&Qo<6&&(ke||kf())&&(Ee>0||me>fi())&&e-Lr>2e3&&e-zf>1e3&&!an.size&&e>Xo){is=[];let n=0;if(me>Ln())ss(Ee,2,Wc*.93)<=Wc*.93&&(Dn(Ln()),n=1);else if(me>fi()){if(hi<Ee&&(hi=Ee),ss(hi,2,Ws)<=Ws)hi!=Ee&&In(hi),Dn(fi()),rs=0,n=1;else if(hi<ui.length-2){hi++,Xo=e+150;return}}else ss(Ee-1,2,Gs*.93)<=Gs*.93&&(In(Ee-1),n=1);Qo++,hi=0,n&&($o++,Je=[],xn=[]),Xo=e+(n?2500:4e3);return}if(is.length>90){let n=me*$n;is.filter(r=>r>n+7).length/is.length>.08&&me>=Ln()&&Ee<ui.length-1&&In(Ee+1),is=[]}}}var Yo=ol.has("do")&&(()=>{let s=document.createElement("div"),t=Mt.gl,e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)).replace(/^ANGLE \(|\)$|Unspecified Version|Renderer: /g,"").slice(0,48);s.id="do_",s.style.cssText="position:fixed;left:8px;top:calc(env(safe-area-inset-top) + 74px);z-index:9;padding:6px 9px;border-radius:8px;background:rgba(0,0,0,.72);color:#fff;font:11px/1.45 ui-monospace,Menlo,monospace;white-space:pre-wrap;max-width:calc(100vw - 34px);pointer-events:none",document.body.append(s);let i=[],r=0,a=0;return(l,o)=>{let c=performance.now();for(i.push([c,l*1e3,o]);i[0][0]<c-5e3;)i.shift();if(l>.034&&a++,c-r<500)return;r=c;let h=Mt.soLieu(),f=i.filter(p=>p[0]>c-1e3),u=i.reduce((p,g)=>g[1]>p[1]?g:p);s.textContent=`${Math.round(1e3/(f.reduce((p,g)=>p+g[1],0)/f.length))} h\xECnh/gi\xE2y, ch\u1EADm nh\u1EA5t 5s: ${Math.round(u[1])} ms (m\xE1y t\xEDnh ${Math.round(u[2])})
khung tr\u1EC5 t\u1EEB \u0111\u1EA7u: ${a}   \u0111o \u1EDF c\u1EEDa: ${Ze.khung??"-"} ms = \u0111i\u1EC3m \u1EA3nh, tam gi\xE1c, l\u1EC7nh ${Ze.chia?.join(" ")??"-"}
${h.W}x${h.H}  m\xE0n ${Ie}x${qe} x${devicePixelRatio}  m\u1EE9c ${Ee}  nh\u1ECBp ${Math.round(1e3/(me*$n))}${rs?"*":""}  kh\u1EED r\u0103ng c\u01B0a ${h.msaa}
${(h.tamGiac/1e3).toFixed(0)} ngh\xECn tam gi\xE1c  ${h.lenhVe} l\u1EC7nh  \u1EA3nh ${h.anhMB+h.tamMB} MB  ch\u1EDD ${Ui()}
${n}
${et?.noi||""} ${et?[et.cam.x,et.cam.y,et.cam.z].map(p=>p.toFixed(1)).join(" "):""}  b\u1EA3n ${window.BAN||""}`}})(),Fr=0,el=0,vn=new Set,Xe={tien:0,ngang:0,xoay:0,cui:0,keo:!1,nhanh:!1};function J_(){if(!Mt)return;if(Mt.trangCu){we&&(we=!1,ll("Nh\xE0 v\u1EEBa c\xF3 b\u1EA3n m\u1EDBi","B\u1EA1n t\u1EA3i l\u1EA1i trang \u0111\u1EC3 xem ti\u1EBFp nh\xE9.","T\u1EA3i l\u1EA1i",()=>location.reload()));return}let s=Nt("goiY");if(!Mt.hong?.size){kc=0,Ho&&(Ho=0,s.classList.remove("co"));return}kc||=Fr,!Ho&&Fr-kc>2500&&!s.classList.contains("co")&&(Ho=1,s.textContent="M\u1EA1ng \u0111ang y\u1EBFu, ph\u1EA7n c\xF2n thi\u1EBFu s\u1EBD hi\u1EC7n d\u1EA7n",s.classList.add("co"))}var rs=0,xn=[],Mf=2,Sf=-1e9,Dr=0,Ko=0,bf=0;function Gf(s){requestAnimationFrame(Gf);let t=s-bf;bf=s,t>3&&t<40&&Rr.length<60&&(Rr.push(t),Rr.length>20&&($n=as([...Rr].sort((r,a)=>r-a)[Rr.length>>1],6,17)));let e=s-Fr;if(me>1&&e<(me-.5)*$n)return;let n=as(e/1e3,0,.1),i=Yo?performance.now():0;if(Fr=s,tl+=(Math.min(n,.045)-tl)*.3,el||Vf(n),Yo&&Yo(n,performance.now()-i),we&&et&&(et.tt=="di"||et.tt=="tay")){let r=et.cam,a=e>(me+.6)*$n?1:0;Je.push(a),Je.length>80&&Je.shift();let l=Je.reduce((o,c)=>o+c);Dr>0?(Dr--,l>7&&(xn.push({x:r.x,z:r.z,t:s,ve:me}),Dn(Mf),rs=1,Dr=0,Ko++,Je=[])):Je.length==80&&me<Hs(66.6)&&l>(me<Ln()?16:26)?(!ke&&me<Ln()&&Ee<ui.length-2?In(Ee+1):(s-Sf<2e4&&Ko++,xn.push({x:r.x,z:r.z,t:s,ve:me}),Dn(me<Ln()?Ln():me+Math.max(1,fi())),rs=1),Je=[]):xn.length&&s-xn.at(-1).t>1500*2**Ko&&Math.hypot(r.x-xn.at(-1).x,r.z-xn.at(-1).z)>1.2&&(Mf=me,Sf=s,Dn(xn.pop().ve),xn.length&&Object.assign(xn.at(-1),{x:r.x,z:r.z,t:s}),rs=xn.length?1:0,Je=[],Dr=30)}}function Vf(s){if(Qc||!et)return;cl&&Of();let t=(...v)=>v.some(E=>vn.has(E))?1:0,e=ze.contains("nham")||ze.contains("he");Xe.tien=e?0:t("ArrowUp","KeyW")-t("ArrowDown","KeyS"),Xe.ngang=e?0:t("KeyD")-t("KeyA");let n=t("ArrowRight","KeyE")-t("ArrowLeft","KeyQ"),i=t("PageUp")-t("PageDown");Cr+=(n*1.35*Ni/78-Cr)*(1-Math.exp(-s/.09)),Pr+=(i*.9-Pr)*(1-Math.exp(-s/.09)),!n&&Math.abs(Cr)<.002&&(Cr=0),!i&&Math.abs(Pr)<.002&&(Pr=0),Xe.quay=et instanceof Nr?0:n,et instanceof Nr&&(Xe.xoay+=Cr*s),Xe.cui+=Pr*s,Xe.keo=!!di,Xe.nhanh=vn.has("ShiftLeft")||vn.has("ShiftRight"),Xe.tien&&et.tt=="ngoi"&&et.dungDay(),we&&Di.vung[et.vung]&&!Mt.vung[et.vung]?.vo?(Bc||(Bc=1,Mt.den(et.vung,et.sapQua),Nt("toi_").classList.add("cho")),ci=Math.min(1,ci+s/.2)):ci>0&&(ci=Math.max(0,ci-s/.35),ci||(Bc=0,Nt("toi_").classList.remove("cho"))),et.nganSach=Tf?1.2:6;let a=ci>=1?!1:et.update(el?s:tl,Xe);ci>0&&(a=!0),Xe.xoay=Xe.cui=0,Math.abs(mi-Ni)>.02&&(Ni+=(mi-Ni)*(1-Math.exp(-s/.07)),a=!0),Tf=a;for(let v of et.cua)v.goc!==v._g&&(v._g=v.goc,Mt.gocMo(v.ten,v.goc),a=!0);!we&&!on&&ze.contains("coanh")&&(ks+=s,a=!0);let l=we&&!on&&et.tt=="ngoi"&&$_()=="nam";l&&(ks+=s);let o=Math.max(et.chop||0,ci);o!==Rf&&(Rf=o,Nt("toi_").style.opacity=o);let c=!!et.coToiNgay&&!et.chop;c!=qc&&(qc=c,Yf()),Z_(s,a||l),et.luot!==Af&&(Af=et.luot,Nt("goc").style.opacity=(et.luot||0)*.55),(et.noi!=Yc||et.tt!=Hf||et.cho!=Wf)&&fl(),(et.vung!=Zo||et.sapQua!=zc)&&(Zo=et.vung,zc=et.sapQua,we&&Mt.den(Zo,zc)),J_();let h=performance.now(),f=we&&(o>.97||et.giuToi),u=!a&&!l||f,p=Mt.mo?.length;if(u&&(we&&h-Lr>500&&Mt.depKhiYen(),Mt.hang.length&&Mt.dayBot(f?32:6,!0,we),!p&&(!ve&&!Mt.ban||!ve&&h-Ef<(f?250:120)))){Lf();return}(Mt.dangBo||Mt.choBo?.length)&&Mt.don(u?200:3),s*1e3>me*$n+6&&(wf=h);let g=(me*$n-(Ze.khung||9))/Math.max(1,(Ze.khung||9)/(ke?8:13)),x=et.cam,d=(Math.hypot(x.x-zs.x,x.y-zs.y,x.z-zs.z)+(Math.abs(X_(x.yaw-zs.yaw))+Math.abs(x.pitch-zs.pitch))*.04)/Math.max(s,.004);Object.assign(zs,{x:x.x,y:x.y,z:x.z,yaw:x.yaw,pitch:x.pitch});let m=d<.004&&!Xe.tien?4:h-wf<500?1e-4:g>10?.54:g>6?.27:g>3?.13:.06;Mt.tranMoi=g>10?1.5:g>6?.8:.27,Mt.tranSo=g>6?8:2,Mt.dangDi=we&&a,ve=!1,Ef=h,Mt.ve(hl(l),gi(),s,u?0:we?m:24),Lf()}var Tf=!1,zs={x:0,y:0,z:0,yaw:0,pitch:0},Ef=0,wf=0,ci=0,Bc=0,Af=0,Rf=0,qc=!1,Cr=0,Pr=0,ks=0,Yc=null,Hf=null,Wf=null,Zo=null,zc=null,kc=0,Ho=0,te={x:0,y:0,z:0,q:[0,0,0,1]},nl=(s,t)=>{let e=-s/2,n=t/2,i=Math.cos(e),r=Math.sin(e),a=Math.cos(n),l=Math.sin(n);return[i*l,r*a,-r*l,i*a]};function hl(s){let t=et.cam;return te.x=t.x,te.y=t.y,te.z=t.z,te.yaw=t.yaw,te.pitch=t.pitch,!we&&!on&&(te.yaw+=.1*Math.sin(ks/7),te.x+=.14*Math.sin(ks/7)*Math.cos(t.yaw)),s&&(te.yaw+=.0022*Math.sin(ks/3.1),te.pitch+=.0042*Math.sin(ks/1.5)),te.q=nl(te.yaw,te.pitch),te}var Xf=()=>{let{yaw:s,pitch:t}=te,e=Math.cos(t),n=Math.sin(t),i=Math.sin(s),r=Math.cos(s);return{r:[r,0,i],u:[-i*n,e,r*n],f:[i*e,n,-r*e]}},$_=()=>et.choNgoi.find(s=>s.ma==et.cho)?.kieu,il=()=>et.tt=="ngoi"||et.tt=="ngoixuong",Ir=s=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s}"/></svg>`,qf={ngoi:Ir("M7 12V5.5A1.5 1.5 0 0 1 8.500 4h7A1.500 1.500 0 0 1 17 5.500V12M5 12h14v4H5zM7 16v4M17 16v4"),nam:Ir("M3 6v13M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M7 13.200a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z"),dung:Ir("M12 20V5M6 11l6-6 6 6"),toi:Ir("M5 5l7 7-7 7M13 5l7 7-7 7"),mat:Ir("M3 10c2.500 3.300 5.500 5 9 5s6.500-1.700 9-5M6 13.500 4.500 16M12 15v3M18 13.500l1.500 2.500")},ul=s=>{Xs(),Nt("goiY").classList.remove("co"),Kc(et.choNgoi.find(t=>t.ma==s)?.goc||s),et.diToi(s)===!1&&Kc(et.noi),ve=!0,on&&fl()},eh=()=>{Xs(),et.dungDay(),ve=!0},sl=[];function Q_(){ze.contains("nham")||(sl.forEach(clearTimeout),ze.add("he"),sl=[setTimeout(()=>ze.replace("he","nham"),on?0:900),setTimeout(Xs,on?4e3:9e3)],Nt("momat").tabIndex=0)}function Xs(){!ze.contains("nham")&&!ze.contains("he")||(sl.forEach(clearTimeout),ze.remove("nham"),ze.add("he"),sl=[setTimeout(()=>ze.remove("he"),on?0:1100)],Nt("momat").tabIndex=-1,ve=!0)}var Cf="";function Yf(){let s=il()&&et.choNgoi.find(i=>i.ma==et.cho),t=s?[["dung","\u0110\u1EE9ng d\u1EADy",eh],...s.kieu=="nam"?[["mat","Ch\u1EE3p m\u1EAFt",Q_,1]]:[]]:qc?[["toi","T\u1EDBi ngay",()=>{et.toiNgay(),ve=!0}]]:et.tt=="dung"||et.tt=="tay"?et.choNgoi.filter(i=>i.goc==et.noi).map(i=>[i.kieu,i.nut,()=>ul(i.ma)]):[],e=JSON.stringify(t.map(i=>i[1])),n=Nt("viec");if(n.classList.toggle("an",!t.length),!(e==Cf||!t.length)){Cf=e,n.textContent="";for(let[i,r,a,l]of t){let o=document.createElement("button");o.innerHTML=qf[i],o.append(r),o.onclick=a,l&&(o.className="phu"),n.append(o)}}}function Kc(s){for(let t of Nt("day").children){let e=t.dataset.id==s;e!=t.hasAttribute("aria-current")&&(e?(t.setAttribute("aria-current","location"),Kf(t)):t.removeAttribute("aria-current"))}}var Kf=s=>{let t=Nt("day");t.scrollTo({left:s.offsetLeft+s.offsetWidth/2-t.clientWidth/2,behavior:on?"auto":"smooth"})};function fl(){let s=et.noi!=Yc;Yc=et.noi,Hf=et.tt,Wf=et.cho;let t=il()&&et.choNgoi.find(n=>n.ma==et.cho),e=t?{ten:t.ten,phu:t.phu||et.nhan?.ten||""}:et.nhan||{ten:"",phu:""};if(Nt("ten").textContent!=e.ten&&(Nt("ten").textContent=e.ten,Nt("phu").textContent=e.phu),(s&&!et.dich||!et.dich&&et.tt=="dung")&&Kc(et.noi),pi.setAttribute("aria-label",`C\u0103n nh\xE0 3D, ${e.ten}. Ph\xEDm tr\xE1i ph\u1EA3i \u0111\u1EC3 nh\xECn quanh, ${t?"ph\xEDm l\xEAn \u0111\u1EC3 \u0111\u1EE9ng d\u1EADy":"ph\xEDm l\xEAn \u0111\u1EC3 \u0111i t\u1EDBi"}.`),Yf(),ze.toggle("coDi",Jc&&!on),s)try{history.replaceState(null,"","#"+et.noi)}catch{}nh()}var Zf=[],Zc=[],Jf=0,rl=null,Pf=0,If=null;function j_(){Nt("diem").textContent="",Zf=et.choNgoi.map(s=>{let t=document.createElement("div");t.className="diem lam",t.innerHTML=`<button><i class="vong">${qf[s.kieu]}</i><span class="nhan"></span></button>`,t.querySelector(".nhan").textContent=s.nut;let e=t.firstChild;e.setAttribute("aria-label",s.nut+", "+s.ten),e.onclick=()=>{Vs||ul(s.ma)},Nt("diem").append(t);let n=t.querySelector(".nhan");return n.style.transform="translate(-50%,-50%) translate(0,-34px)",t.querySelector(".vong").style.transform="scale(.5)",{c:s,d:t}})}function Wo(s,t,e){let n=[s[0]-te.x,s[1]-te.y,s[2]-te.z],i=n[0]*t.f[0]+n[1]*t.f[1]+n[2]*t.f[2];return[((n[0]*t.r[0]+n[1]*t.r[1]+n[2]*t.r[2])/i/e[0]*.5+.5)*Ie,(.5-(n[0]*t.u[0]+n[1]*t.u[1]+n[2]*t.u[2])/i/e[1]*.5)*qe,i]}function Lf(){let s=Xf(),t=gi();for(let{c:f,d:u}of Zf){let p=f.dau,g=Math.hypot(p[0]-te.x,p[1]-te.y,p[2]-te.z),x=Wo(p,s,t),d=we&&!il()&&et.tt!="dungday"&&!et.dich&&f.goc==et.noi&&g<7&&g>.7&&x[2]>.3&&x[0]>30&&x[0]<Ie-30&&x[1]>60&&x[1]+24<Jf&&!Zc.slice(0,2).some(m=>x[0]>m[0]&&x[0]<m[2]&&x[1]>m[1]-30&&x[1]<m[3]+40);d&&(u.style.transform=`translate(${x[0].toFixed(1)}px,${x[1].toFixed(1)}px)`),u.classList.toggle("co",d)}let e=Nt("vsan"),n=null;if(et.dich)n=et.dich;else if(rl&&we&&!di&&!il()){if(performance.now()-Pf>60){Pf=performance.now();let f=et.ngam([te.x,te.y,te.z],Qf(...rl));If=f&&!f.cho?[f.x,f.y,f.z]:null}n=If}if($e.style.cursor=n&&!et.dich?"pointer":"",!n){e.classList.remove("co");return}let i=[n[0],n[1]+.01,n[2]],r=i[0]-te.x,a=i[2]-te.z,l=Math.hypot(r,a)||1e-6,o=Wo(i,s,t);if(o[2]<.35||l<.6){e.classList.remove("co");return}let c=Wo([i[0]-a/l*.28,i[1],i[2]+r/l*.28],s,t),h=Wo([i[0]+r/l*.28,i[1],i[2]+a/l*.28],s,t);e.style.transform=`translate(${o[0].toFixed(1)}px,${o[1].toFixed(1)}px) matrix(${[c[0]-o[0],c[1]-o[1],h[0]-o[0],h[1]-o[1]].map(f=>(f/37).toFixed(4)).join()},0,0)`,e.classList.add("co")}function nh(){Nt("tenk").style.maxWidth=Math.max(120,document.querySelector(".phai").getBoundingClientRect().left-32)+"px",Zc=[".ten",".phai",".duoi"].map(s=>{let t=document.querySelector(s).getBoundingClientRect();return[t.left-6,t.top-6,t.right+6,t.bottom+6]}),Jf=Zc[2][1]+6,$f()}function $f(){let s=Nt("day"),t=s.scrollLeft,e=s.scrollWidth-s.clientWidth,n=t>6,i=t<e-6;s.style.setProperty("--t",n?"56px":"0px"),s.style.setProperty("--p",i?"56px":"0px"),Nt("mt").classList.toggle("co",n),Nt("mp").classList.toggle("co",i)}var di=null,Vs=!1,an=new Map,al=s=>{mi=as(mi*s,38,Ff()),ve=!0};$e.addEventListener("pointerdown",s=>{s.button>0||(an.size||(Vs=!1,di={di:0,t0:performance.now()}),an.set(s.pointerId,[s.clientX,s.clientY]))});$e.addEventListener("pointermove",s=>{s.pointerType=="mouse"&&(rl=s.target.closest?.("button")?null:[s.clientX,s.clientY]);let t=an.get(s.pointerId);if(!t)return;let e=[s.clientX,s.clientY];if(an.size>=2){let[a,l]=[...an.values()],o=Math.hypot(a[0]-l[0],a[1]-l[1]);an.set(s.pointerId,e);let[c,h]=[...an.values()],f=Math.hypot(c[0]-h[0],c[1]-h[1]);o>8&&f>8&&(al(o/f),Ni=mi),Vs=!0;return}an.set(s.pointerId,e);let n=e[0]-t[0],i=e[1]-t[1];if(di.di+=Math.abs(n)+Math.abs(i),di.di>7&&!Vs){Vs=!0,$e.classList.add("keo");try{$e.setPointerCapture(s.pointerId)}catch{}}let r=gi()[1]*2/qe;Xe.xoay-=n*r,Xe.cui+=i*r});var Qf=(s,t)=>{let{r:e,u:n,f:i}=Xf(),r=gi(),a=(s/Ie*2-1)*r[0],l=(1-t/qe*2)*r[1],o=[0,1,2].map(h=>i[h]+e[h]*a+n[h]*l),c=Math.hypot(...o);return o.map(h=>h/c)},jf=s=>{s.type=="lostpointercapture"&&s.target!=$e||!an.delete(s.pointerId)||an.size||(we&&s.type=="pointerup"&&!Vs&&di&&performance.now()-di.t0<450&&!s.target.closest?.("button")&&(et.tt=="ngoi"?eh():et.cham([te.x,te.y,te.z],Qf(s.clientX,s.clientY))&&Nt("goiY").classList.remove("co"),ve=!0),di=null,$e.classList.remove("keo"))};for(let s of["pointerup","pointercancel","lostpointercapture"])$e.addEventListener(s,jf);addEventListener("pointerup",jf);addEventListener("blur",()=>{vn.clear(),an.clear(),di=null,$e.classList.remove("keo")});$e.addEventListener("pointerleave",()=>{rl=null});$e.addEventListener("contextmenu",s=>s.preventDefault());$e.addEventListener("dragstart",s=>s.preventDefault());$e.addEventListener("wheel",s=>{s.preventDefault();let t=s.deltaMode==1?18:s.deltaMode==2?300:1,e=s.deltaX*t,n=s.deltaY*t;!s.ctrlKey&&Math.abs(e)>Math.abs(n)?Xe.xoay+=e*gi()[1]*2/qe:al(Math.exp(as(n,-120,120)*(s.ctrlKey?.01:.0014)))},{passive:!1});addEventListener("wheel",s=>{s.ctrlKey&&s.preventDefault()},{passive:!1});Nt("day").addEventListener("wheel",s=>{!s.ctrlKey&&Math.abs(s.deltaY)>Math.abs(s.deltaX)&&(s.preventDefault(),Nt("day").scrollLeft+=s.deltaY*(s.deltaMode?18:1))},{passive:!1});{let s=78;addEventListener("gesturestart",t=>{t.preventDefault(),s=mi},{passive:!1}),addEventListener("gesturechange",t=>{t.preventDefault(),an.size||(mi=as(s/t.scale,38,Ff()),ve=!0)},{passive:!1})}var tx=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown","KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);addEventListener("keydown",s=>{if(!we||s.metaKey||s.ctrlKey||s.altKey)return;let t=s.key.startsWith("Arrow")||s.key.startsWith("Page")?s.key:s.code;tx.has(t)?(t.startsWith("Shift")||s.preventDefault(),vn.add(t),/Up$|Down$|KeyW|KeyS/.test(t)&&Nt("goiY").classList.remove("co"),(t=="ArrowUp"||t=="KeyW")&&Xs()):s.key=="+"||s.key=="="?al(.86):s.key=="-"?al(1.16):s.key=="Escape"&&!document.fullscreenElement&&(ze.contains("nham")?Xs():et.tt=="ngoi"&&eh())});addEventListener("keyup",s=>{vn.delete(s.key),vn.delete(s.code)});{let s=Nt("diNut"),t=()=>{vn.delete("ArrowUp"),s.classList.remove("giu")};s.addEventListener("pointerdown",e=>{e.preventDefault();try{s.setPointerCapture(e.pointerId)}catch{}s.classList.add("giu"),Nt("goiY").classList.remove("co"),vn.add("ArrowUp")});for(let e of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(e,t);s.addEventListener("contextmenu",e=>e.preventDefault()),s.addEventListener("keydown",e=>{(e.key==" "||e.key=="Enter")&&(e.preventDefault(),vn.add("ArrowUp"))}),s.addEventListener("keyup",t)}Nt("momat").onclick=Xs;{let s=document,t=Nt("full"),e=s.documentElement,n=()=>s.fullscreenElement||s.webkitFullscreenElement,i=()=>{let r=n()?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh";t.title=r,t.setAttribute("aria-label",r),Nt("fullv").setAttribute("d",n()?"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5":"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")};t.hidden=!(s.fullscreenEnabled||s.webkitFullscreenEnabled),t.onclick=()=>{(n()?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(e.requestFullscreen||e.webkitRequestFullscreen).call(e))?.catch?.(()=>{})};for(let r of["fullscreenchange","webkitfullscreenchange"])s.addEventListener(r,i);i()}Nt("day").addEventListener("scroll",$f,{passive:!0});Nt("mt").onclick=()=>Nt("day").scrollBy({left:-Ie*.6,behavior:on?"auto":"smooth"});Nt("mp").onclick=()=>Nt("day").scrollBy({left:Ie*.6,behavior:on?"auto":"smooth"});addEventListener("resize",()=>{cl=1});new ResizeObserver(()=>{cl=1,et&&nh()}).observe(pi);var ex=()=>{let s=new URL(location.href);s.searchParams.set("vao",""),s.hash=et?.noi||"",s.href==location.href?location.reload():location.replace(s)};pi.addEventListener("webglcontextlost",s=>{s.preventDefault(),Qc=Mt.mat=!0;let t=()=>{document.hidden||(document.removeEventListener("visibilitychange",t),pi.style.visibility="hidden",ll("H\xECnh b\u1ECB ng\u1EAFt gi\u1EEFa ch\u1EEBng","M\xE1y v\u1EEBa thu l\u1EA1i b\u1ED9 nh\u1EDB \u0111\u1ED3 ho\u1EA1. B\u1EA1n b\u1EA5m \u0111\u1EC3 v\xE0o ti\u1EBFp ch\u1ED7 \u0111ang xem.","V\xE0o ti\u1EBFp",ex))};document.addEventListener("visibilitychange",t),setTimeout(t,1200)});document.addEventListener("visibilitychange",()=>{vn.clear(),ve=!0});var Df=()=>{!Ur&&!Ui()&&(th(),Ur=1),we=!0,te.yaw=et.cam.yaw,Nt("mo").classList.add("het"),ze.remove("bia");for(let s of $c)s.inert=!1;if(ve=!0,pi.focus({preventScroll:!0}),Zo=et.vung,Mt.den(et.vung,et.sapQua),!on){let s=Nt("goiY");s.textContent=Jc?"Gi\u1EEF n\xFAt m\u0169i t\xEAn \u0111\u1EC3 \u0111i, vu\u1ED1t \u0111\u1EC3 ng\xF3 quanh":"Gi\u1EEF ph\xEDm W \u0111\u1EC3 \u0111i, k\xE9o chu\u1ED9t \u0111\u1EC3 ng\xF3 quanh",setTimeout(()=>s.classList.add("co"),900),setTimeout(()=>s.classList.remove("co"),8e3)}fl()},Jo=performance.now(),Ze={};(async()=>{for(let n of $c)n.inert=!0;if(Di.di){let n=async a=>window.MOT?Uint8Array.from(atob(Nt(a).textContent),l=>l.charCodeAt(0)).buffer:(await fetch(a)).arrayBuffer(),[i,r]=await Promise.all(Di.di.map(n));{let a=JSON.parse(new TextDecoder().decode(i));if(innerWidth<innerHeight)for(let[l,o]of[["t2",-110],["goc",-28],["tum",45]])a.noi[l]&&(a.noi[l].yaw=Vc(o));et=new Vo(a,r)}}else et=new Nr(q_());for(let{ma:n,nhan:i}of et.menu){let r=document.createElement("button");r.textContent=i,r.dataset.id=n,r.onclick=()=>ul(n),r.onfocus=()=>r.matches(":focus-visible")&&Kf(r),Nt("day").append(r)}let s=location.hash.slice(1);et.datTai(et.menu.some(n=>n.ma==s)||et.choNgoi.some(n=>n.ma==s)?s:"pho"),et.bao=(n,i)=>{if(n!="ngay")return;let r=et.vung;if(Mt.vung[r]?.xong>1||!Di.vung[r])return;et.giuToi=!0;let a=setTimeout(()=>Nt("toi_").classList.add("cho"),700);Mt.den(r,et.sapQua),Mt.napVung(r,2,12e5).catch(()=>{}).then(()=>{clearTimeout(a),Nt("toi_").classList.remove("cho"),et.giuToi=!1,ve=!0})},j_(),Of(),requestAnimationFrame(Gf),Ze.di=performance.now()-Jo,await Mt.moDau(et.vung||"mt"),Ze.nap=performance.now()-Jo,ve=!0,fl(),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),ze.add("coanh"),Ze.xong=performance.now()-Jo,Ze.tung=Mt.gioMo;let t=(Mt.byXong||0)/Ze.nap>1300;if(t){Mt.xaHoan(),Mt.den(et.vung,et.sapQua);let n=performance.now(),i=Mt.byXong||0,r=ke?2200:4e3;for(;Ui();){await new Promise(l=>setTimeout(l,50));let a=performance.now()-n;if(a>r||a>800&&(Mt.byXep-Mt.byXong)/Math.max(1,Mt.byXong-i)*a>r*1.8)break}if(!ke&&!Ui()&&et.vung=="mt"&&Di.vung.t2&&performance.now()-n<4200)for(Hc=1,Mt.napVung("t2").then(()=>Mt.quang()).catch(()=>{});Ui()&&performance.now()-n<5600;)await new Promise(a=>setTimeout(a,50));Ze.cho=performance.now()-n}if(Ze.khung=+th().toFixed(1),Yo)try{Ze.chia=K_()}catch(n){console.warn(n)}Ur=1,Ze.con=Ui();let e=Nt("vao");e.disabled=!1,e.textContent="B\u01B0\u1EDBc v\xE0o",e.onclick=Df,e.focus({preventScroll:!0}),t||(Mt.xaHoan(),Mt.den(et.vung,et.sapQua)),ol.has("vao")&&Df(),document.fonts?.ready.then(nh)})().catch(s=>{throw Qc||ll("Ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c nh\xE0",/fetch|network|load|mạng|^\d{3}$/i.test(String(s?.message))?"M\u1EA1ng ch\u1EADp ch\u1EDDn n\xEAn ch\u01B0a t\u1EA3i xong. B\u1EA1n th\u1EED t\u1EA3i l\u1EA1i trang gi\xFAp nh\xE9.":"C\xF3 tr\u1EE5c tr\u1EB7c l\xFAc m\u1EDF nh\xE0. B\u1EA1n th\u1EED t\u1EA3i l\u1EA1i trang gi\xFAp nh\xE9.","T\u1EA3i l\u1EA1i",()=>location.reload()),s});for(let s of["pointerdown","pointermove","keydown","wheel","touchstart"])addEventListener(s,()=>{zf=performance.now()},{passive:!0,capture:!0});window.__nha={may:Mt,T0:Jo,get di(){return et},MOC:Ze,phim:vn,dat:(s,t,e,n,i=0,r)=>{Object.assign(et.cam,{x:s,y:t,z:e,yaw:n,pitch:i}),r&&(Ni=mi=r),et._q?.();let a=et._vung?.(s+5,10-e,t-1.45);a&&a!=Mt.oVung&&Mt.den(a),ve=!0},toi:ul,tk:gi,fov:s=>{Ni=mi=s,ve=!0},so:()=>Mt.soLieu(),nac:()=>[Ee,Ee],datNhip:(s,t)=>{In(s),Dn(t*fi()),$o=Qo=Xo=hi=0,Je=[]},nhip:()=>[me,+$n.toFixed(2),rs,$o,Qo,Dr,Ko,qo],haThu:s=>{let t=[fi(),Ln(),Hs(50)];xn=t.slice(0,s||1).map(e=>({x:et.cam.x,z:et.cam.z,t:Fr,ve:e})),Dn(t[s||1]),rs=1,Je=[]},doSuc:th,datCh:In,CH:ui,khung:s=>{el=1,Vf(s)},tha:()=>{el=0},anh:(s="image/png",t)=>(Mt.ve(hl(!1),gi(),0,0),pi.toDataURL(s,t)),xem:s=>{Mt.xem=s,ve=!0}};
