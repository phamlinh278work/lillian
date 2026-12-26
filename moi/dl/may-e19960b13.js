var Rh=0,Ll=1,Ch=2;var sr=1,Ph=2,As=3,Bn=0,ke=1,We=2,Yi=0,Rs=1,Dl=2,Nl=3,Ul=4,Ki=5;var hn=100,Ih=101,Lh=102,Dh=103,Nh=104,rr=200,zn=201,Uh=202,Fh=203,Fl=204,Cs=205,Oh=206,Bh=207,Ua=208,zh=209,kh=210,Gh=211,Vh=212,Hh=213,Wh=214,sa=0,ra=1,aa=2,_s=3,xs=4,oa=5,la=6,ca=7,Ol=0,Xh=1,qh=2,un=0,Bl=1,zl=2,kl=3,Gl=4,Vl=5,Hl=6,Wl=7;var Xl=300,ni=301,bi=302,ar=303,or=304,ha=1e3,In=1001,ua=1002,fe=1003,Fa=1004;var ql=1005;var ze=1006,Yh=1007;var Zi=1008;var je=1009,Yl=1010,Kl=1011,Ps=1012,Oa=1013,Tn=1014,fn=1015,wn=1016,Ba=1017,za=1018,Ji=1020,Zl=35902,Jl=35899,$l=1021,Ql=1022,En=1023,Dn=1026,kn=1027,jl=1028,ka=1029,Ti=1030,Ga=1031;var Va=1033,lr=33776,cr=33777,hr=33778,ur=33779,Ha=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Ka=37492,Za=37496,Ja=37488,$a=37489,fr=37490,Qa=37491,ja=37808,to=37809,eo=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,_o=36283,xo=36284,dr=36285,vo=36286;var Hs=2300,fa=2301,na=2302,El=2303,Al=2400,Rl=2401,Cl=2402;var Kh=3200;var tc=0,Zh=1,ii="",Je="srgb",Vi="srgb-linear",Ws="linear",jt="srgb";var ia=7680;var Jh=519,$h=512,Qh=513,jh=514,ec=515,tu=516,eu=517,nc=518,ic=519,sc=35044;var Gn="300 es",ln=2e3,Xs=2001;function Gf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Vf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vf.Float16Array=Float16Array);function Hf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nu(){let s=qs("canvas");return s.style.display="block",s}var ih={},vs=null;function Ys(...s){let t="THREE."+s.shift();vs?vs("log",t,...s):console.log(t,...s)}function iu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=iu(s);let t="THREE."+s.shift();if(vs)vs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Lt(...s){s=iu(s);let t="THREE."+s.shift();if(vs)vs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ln(...s){let t=s.join(" ");t in ih||(ih[t]=!0,Ut(...s))}function su(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ru={[sa]:sa,[aa]:la,[xs]:xs,[_s]:oa,[ra]:ra,[la]:aa,[ca]:ca,[oa]:_s},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var il=Math.PI/180,da=180/Math.PI;function $i(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[s&255]+Ie[s>>8&255]+Ie[s>>16&255]+Ie[s>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function Wf(s,t){return(s%t+t)%t}function sl(s,t,e){return(1-e)*s+e*t}function yo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Mo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function au(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ou(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];if(f!==x||o!==u||c!==p||h!==_){let d=o*u+c*p+h*_+f*x;d<0&&(u=-u,p=-p,_=-_,x=-x,d=-d);let m=1-l;if(d<.9995){let v=Math.acos(d),w=Math.sin(v);m=Math.sin(m*v)/w,l=Math.sin(l*v)/w,o=o*m+u*l,c=c*m+p*l,h=h*m+_*l,f=f*m+x*l}else{o=o*m+u*l,c=c*m+p*l,h=h*m+_*l,f=f*m+x*l;let v=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=v,c*=v,h*=v,f*=v}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return t[e]=l*_+h*f+o*p-c*u,t[e+1]=o*_+h*u+c*f-l*p,t[e+2]=c*_+h*p+l*u-o*f,t[e+3]=h*_-l*f-o*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),f=l(r/2),u=o(n/2),p=o(i/2),_=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-o)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*i-l*n),h=2*(l*e-r*i),f=2*(r*n-a*e);return this.x=e+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=i+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new W,sh=new Un,Ft=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c)}set(t,e,n,i,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],_=n[8],x=i[0],d=i[3],m=i[6],v=i[1],w=i[4],y=i[7],E=i[2],b=i[5],g=i[8];return r[0]=a*x+l*v+o*E,r[3]=a*d+l*w+o*b,r[6]=a*m+l*y+o*g,r[1]=c*x+h*v+f*E,r[4]=c*d+h*w+f*b,r[7]=c*m+h*y+f*g,r[2]=u*x+p*v+_*E,r[5]=u*d+p*w+_*b,r[8]=u*m+p*y+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,p=c*r-a*o,_=e*f+n*u+i*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(l*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*o)*x,t[5]=(i*r-l*e)*x,t[6]=p*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-i*c,i*o,-i*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},al=new Ft,rh=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let s={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Vi]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}var Yt=Xf();function jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var is,pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=qs("canvas")),is.width=t.width,is.height=t.height;let i=is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qf=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(ol(i[a].image)):r.push(ol(i[a]))}else r=ol(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Yf=0,ll=new W,xe=class s extends Nn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=In,i=In,r=ze,a=Zi,l=En,o=je,c=s.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=$i(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xe.DEFAULT_IMAGE=null;xe.DEFAULT_MAPPING=Xl;xe.DEFAULT_ANISOTROPY=1;var ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],p=o[5],_=o[9],x=o[2],d=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(_+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(p+1)/2,E=(m+1)/2,b=(h+u)/4,g=(f+x)/4,T=(_+d)/4;return w>y&&w>E?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=g/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=T/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=g/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((d-_)*(d-_)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(d-_)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hi=class extends xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fe,this.minFilter=fe,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ti=class extends xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fe,this.minFilter=fe,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,l,o,c,h,f,u,p,_,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c,h,f,u,p,_,x,d)}set(t,e,n,i,r,a,l,o,c,h,f,u,p,_,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=_,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,_=l*h,x=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=p+_*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=_+p*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,p=o*f,_=c*h,x=c*f;e[0]=u+x*l,e[4]=_*l-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=p*l-_,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,p=o*f,_=c*h,x=c*f;e[0]=u-x*l,e[4]=-a*f,e[8]=_+p*l,e[1]=p+_*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,p=a*f,_=l*h,x=l*f;e[0]=o*h,e[4]=_*c-p,e[8]=u*c+x,e[1]=o*f,e[5]=x*c+u,e[9]=p*c-_,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,p=a*c,_=l*o,x=l*c;e[0]=o*h,e[4]=x-u*f,e[8]=_*f+p,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*f+_,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*o,p=a*c,_=l*o,x=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,Zf)}lookAt(t,e,n){let i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),fi.crossVectors(n,Ke),fi.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),fi.crossVectors(n,Ke)),fi.normalize(),Ir.crossVectors(Ke,fi),i[0]=fi.x,i[4]=Ir.x,i[8]=Ke.x,i[1]=fi.y,i[5]=Ir.y,i[9]=Ke.y,i[2]=fi.z,i[6]=Ir.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],_=n[2],x=n[6],d=n[10],m=n[14],v=n[3],w=n[7],y=n[11],E=n[15],b=i[0],g=i[4],T=i[8],D=i[12],C=i[1],U=i[5],P=i[9],R=i[13],I=i[2],k=i[6],G=i[10],F=i[14],K=i[3],O=i[7],q=i[11],tt=i[15];return r[0]=a*b+l*C+o*I+c*K,r[4]=a*g+l*U+o*k+c*O,r[8]=a*T+l*P+o*G+c*q,r[12]=a*D+l*R+o*F+c*tt,r[1]=h*b+f*C+u*I+p*K,r[5]=h*g+f*U+u*k+p*O,r[9]=h*T+f*P+u*G+p*q,r[13]=h*D+f*R+u*F+p*tt,r[2]=_*b+x*C+d*I+m*K,r[6]=_*g+x*U+d*k+m*O,r[10]=_*T+x*P+d*G+m*q,r[14]=_*D+x*R+d*F+m*tt,r[3]=v*b+w*C+y*I+E*K,r[7]=v*g+w*U+y*k+E*O,r[11]=v*T+w*P+y*G+E*q,r[15]=v*D+w*R+y*F+E*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],_=t[3],x=t[7],d=t[11],m=t[15],v=o*p-c*u,w=l*p-c*f,y=l*u-o*f,E=a*p-c*h,b=a*u-o*h,g=a*f-l*h;return e*(x*v-d*w+m*y)-n*(_*v-d*E+m*b)+i*(_*w-x*E+m*g)-r*(_*y-x*b+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],_=t[12],x=t[13],d=t[14],m=t[15],v=e*l-n*a,w=e*o-i*a,y=e*c-r*a,E=n*o-i*l,b=n*c-r*l,g=i*c-r*o,T=h*x-f*_,D=h*d-u*_,C=h*m-p*_,U=f*d-u*x,P=f*m-p*x,R=u*m-p*d,I=v*R-w*P+y*U+E*C-b*D+g*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return t[0]=(l*R-o*P+c*U)*k,t[1]=(i*P-n*R-r*U)*k,t[2]=(x*g-d*b+m*E)*k,t[3]=(u*b-f*g-p*E)*k,t[4]=(o*C-a*R-c*D)*k,t[5]=(e*R-i*C+r*D)*k,t[6]=(d*y-_*g-m*w)*k,t[7]=(h*g-u*y+p*w)*k,t[8]=(a*P-l*C+c*T)*k,t[9]=(n*C-e*P-r*T)*k,t[10]=(_*b-x*y+m*v)*k,t[11]=(f*y-h*b-p*v)*k,t[12]=(l*D-a*U-o*T)*k,t[13]=(e*U-n*D+i*T)*k,t[14]=(x*w-_*E-d*v)*k,t[15]=(h*E-f*w+u*v)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,p=r*h,_=r*f,x=a*h,d=a*f,m=l*f,v=o*c,w=o*h,y=o*f,E=n.x,b=n.y,g=n.z;return i[0]=(1-(x+m))*E,i[1]=(p+y)*E,i[2]=(_-w)*E,i[3]=0,i[4]=(p-y)*b,i[5]=(1-(u+m))*b,i[6]=(d+v)*b,i[7]=0,i[8]=(_+w)*g,i[9]=(d-v)*g,i[10]=(1-(u+x))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ss.set(i[0],i[1],i[2]).length(),l=ss.set(i[4],i[5],i[6]).length(),o=ss.set(i[8],i[9],i[10]).length();r<0&&(a=-a),vn.copy(this);let c=1/a,h=1/l,f=1/o;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,i,r,a,l=ln,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),_,x;if(o)_=r/(a-r),x=a*r/(a-r);else if(l===ln)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Xs)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,l=ln,o=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),p=-(n+i)/(n-i),_,x;if(o)_=1/(a-r),x=a/(a-r);else if(l===ln)_=-2/(a-r),x=-(a+r)/(a-r);else if(l===Xs)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ss=new W,vn=new oe,Kf=new W(0,0,0),Zf=new W(1,1,1),fi=new W,Ir=new W,Ke=new W,oh=new oe,lh=new Un,gi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],f=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jf=0,ch=new W,rs=new Un,Kn=new oe,Lr=new W,zs=new W,$f=new W,Qf=new Un,hh=new W(1,0,0),uh=new W(0,1,0),fh=new W(0,0,1),dh={type:"added"},jf={type:"removed"},as={type:"childadded",child:null},cl={type:"childremoved",child:null},hl=!0,ul=!0,Fn=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new gi,n=new Un,i=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ft}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=hl,this.matrixWorldAutoUpdate=ul,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(hh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return ch.copy(t).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(zs,Lr,this.up):Kn.lookAt(Lr,zs,this.up),this.quaternion.setFromRotationMatrix(Kn),i&&(Kn.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(Kn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dh),as.child=t,this.dispatchEvent(as),as.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jf),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));i.material=l}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul=t}};Fn.DEFAULT_UP=new W(0,1,0);var Gi=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},td={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(td)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function fl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=Wf(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fl(a,r,t+1/3),this.g=fl(a,r,t),this.b=fl(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,i),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Yt.workingToColorSpace(Le.copy(this),t),Math.round(Kt(Le.r*255,0,255))*65536+Math.round(Kt(Le.g*255,0,255))*256+Math.round(Kt(Le.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Le.copy(this),e);let n=Le.r,i=Le.g,r=Le.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(i-r)/f+(i<r?6:0);break;case i:o=(r-n)/f+2;break;case r:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Je){Yt.workingToColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,i=Le.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yn),t.getHSL(Fi),yn.s===0&&(yn.h=Fi.h),Fi.s===0&&(Fi.h=yn.h);let n=sl(yn.h,Fi.h,e),i=sl(yn.s,Fi.s,e),r=sl(yn.l,Fi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new $t;$t.NAMES=lu;var Wi=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mn=new W,Zn=new W,dl=new W,Jn=new W,os=new W,ls=new W,ph=new W,pl=new W,ml=new W,gl=new W,_l=new ee,xl=new ee,vl=new ee,Zs=class s{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mn.subVectors(t,e),i.cross(Mn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Mn.subVectors(i,e),Zn.subVectors(n,e),dl.subVectors(t,e);let a=Mn.dot(Mn),l=Mn.dot(Zn),o=Mn.dot(dl),c=Zn.dot(Zn),h=Zn.dot(dl),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*o-l*h)*u,_=(a*h-l*o)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,i,r,a,l,o){return this.getBarycoord(t,e,n,i,Jn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Jn.x),o.addScaledVector(a,Jn.y),o.addScaledVector(l,Jn.z),o)}static getInterpolatedAttribute(t,e,n,i,r,a){return _l.setScalar(0),xl.setScalar(0),vl.setScalar(0),_l.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),vl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(t,e,n,i){return Mn.subVectors(n,e),Zn.subVectors(t,e),Mn.cross(Zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Mn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,l;os.subVectors(i,n),ls.subVectors(r,n),pl.subVectors(t,n);let o=os.dot(pl),c=ls.dot(pl);if(o<=0&&c<=0)return e.copy(n);ml.subVectors(t,i);let h=os.dot(ml),f=ls.dot(ml);if(h>=0&&f<=h)return e.copy(i);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(os,a);gl.subVectors(t,r);let p=os.dot(gl),_=ls.dot(gl);if(_>=0&&p<=_)return e.copy(r);let x=p*c-o*_;if(x<=0&&c>=0&&_<=0)return l=c/(c-_),e.copy(n).addScaledVector(ls,l);let d=h*_-p*f;if(d<=0&&f-h>=0&&p-_>=0)return ph.subVectors(r,i),l=(f-h)/(f-h+(p-_)),e.copy(i).addScaledVector(ph,l);let m=1/(d+x+u);return a=x*m,l=u*m,e.copy(n).addScaledVector(os,a).addScaledVector(ls,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Nr.subVectors(this.max,ks),cs.subVectors(t.a,ks),hs.subVectors(t.b,ks),us.subVectors(t.c,ks),!yl(ed,cs,hs,us,Nr)))return!1;di.subVectors(hs,cs),pi.subVectors(us,hs),Oi.subVectors(cs,us);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Oi.z,Oi.y,di.z,0,-di.x,pi.z,0,-pi.x,Oi.z,0,-Oi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Oi.y,Oi.x,0];return yl(e,cs,hs,us,Nr)?(Ur.crossVectors(di,pi),e=[Ur.x,Ur.y,Ur.z],yl(e,cs,hs,us,Nr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new W,new W,new W,new W,new W,new W,new W,new W],Sn=new W,Dr=new _i,cs=new W,hs=new W,us=new W,di=new W,pi=new W,Oi=new W,ks=new W,Nr=new W,Ur=new W,Bi=new W,ed=[1,0,0,0,1,0,0,0,1];function yl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Bi.fromArray(s,r);let l=i.x*Math.abs(Bi.x)+i.y*Math.abs(Bi.y)+i.z*Math.abs(Bi.z),o=t.dot(Bi),c=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var _e=new W,Fr=new Vt,nd=0,se=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?Mo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):au(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ou(t,this.array)}};var Js=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var cn=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},id=new _i,Gs=new W,Ml=new W,Ss=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):id.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Ml)),this.expandByPoint(Gs.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sd=0,on=new oe,Sl=new Fn,fs=new W,Ze=new _i,Vs=new _i,Cn=new W,Or=new W,Br=new W,Ne=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gf(t)?$s:Js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,Ze.min),Br.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Or),this.boundingBox.expandByPoint(Br)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Vs.setFromBufferAttribute(l),this.morphTargetsRelative?(Or.addVectors(Ze.min,Vs.min),Br.addVectors(Ze.max,Vs.max),Ze.expandByPoint(Or),Ze.expandByPoint(Br)):(Ze.expandByPoint(Vs.min),Ze.expandByPoint(Vs.max))}Ze.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Cn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Cn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Cn.fromBufferAttribute(l,c),o&&(fs.fromBufferAttribute(t,c),Cn.add(fs)),i=Math.max(i,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new se(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new W,o[D]=new W;let h=new W,f=new W,u=new W,p=new Vt,_=new Vt,x=new Vt,d=new W,m=new W;function v(D,C,U){c[D]=c[C]=c[U]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,U),p.fromBufferAttribute(r,D),_.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),f.sub(h),u.sub(h),_.sub(p),x.sub(p);let P=1/(_.x*x.y-x.x*_.y);isFinite(P)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-_.y).multiplyScalar(P),m.copy(u).multiplyScalar(_.x).addScaledVector(f,-x.x).multiplyScalar(P),l[D].add(d),l[C].add(d),l[U].add(d),o[D].add(m),o[C].add(m),o[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,C=w.length;D<C;++D){let U=w[D],P=U.start,R=U.count;for(let I=P,k=Math.min(t.count,P+R);I<k;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new W,E=new W,b=new W,g=new W;function T(D){b.fromBufferAttribute(i,D),g.copy(b);let C=l[D];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),E.crossVectors(g,C);let P=E.dot(o[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,P)}for(let D=0,C=n.count;D<C;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new W,r=new W,a=new W,l=new W,o=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),l.add(h),o.add(h),c.add(h),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),p=0,_=0;for(let x=0,d=o.length;x<d;x++){l.isInterleavedBufferAttribute?p=o[x]*l.data.stride+l.offset:p=o[x]*h;for(let m=0;m<h;m++)u[_++]=c[p++]}return new se(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);o.push(p)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(i[o]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$i()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Be=new W,bs=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Mo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ys("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ys("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):au(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ou(t,this.data.array)}},bl=new W,rd=new W,ad=new Ft,$e=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=bl.subVectors(n,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(bl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ad.getNormalMatrix(t),i=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},od=0,Xi=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Rs,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Cs,this.blendEquation=hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $e().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qn=new W,Tl=new W,zr=new W,kr=new W,_a=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tl.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),kr.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zr),l=kr.dot(this.direction),o=-kr.dot(zr),c=kr.lengthSq(),h=Math.abs(1-a*a),f,u,p,_;if(h>0)if(f=a*o-l,u=a*l-o,_=r*h,f>=0)if(u>=-_)if(u<=_){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u<=-_?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Tl).addScaledVector(zr,u),p}intersectSphere(t,e){if(t.radius<0)return null;Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,_=e.x-a.x,x=e.y-a.y,d=e.z-a.z,m=n.x-a.x,v=n.y-a.y,w=n.z-a.z,y=Math.abs(o),E=Math.abs(c),b=Math.abs(h),g,T,D,C,U,P,R,I,k,G,F,K;if(y>=E&&y>=b?(D=o,P=f,k=_,K=m,o>=0?(g=c,T=h,C=u,U=p,R=x,I=d,G=v,F=w):(g=h,T=c,C=p,U=u,R=d,I=x,G=w,F=v)):E>=b?(D=c,P=u,k=x,K=v,c>=0?(g=h,T=o,C=p,U=f,R=d,I=_,G=w,F=m):(g=o,T=h,C=f,U=p,R=_,I=d,G=m,F=w)):(D=h,P=p,k=d,K=w,h>=0?(g=o,T=c,C=f,U=u,R=_,I=x,G=m,F=v):(g=c,T=o,C=u,U=f,R=x,I=_,G=v,F=m)),D===0)return null;let O=g/D,q=T/D,tt=1/D,at=C-O*P,St=U-q*P,B=R-O*k,Z=I-q*k,ot=G-O*K,gt=F-q*K,rt=ot*Z-gt*B,Mt=at*gt-St*ot,Zt=B*St-Z*at;if(i){if(rt<0||Mt<0||Zt<0)return null}else if((rt<0||Mt<0||Zt<0)&&(rt>0||Mt>0||Zt>0))return null;let Rt=rt+Mt+Zt;if(Rt===0)return null;let Wt=tt*(rt*P+Mt*k+Zt*K);return(Rt>0?Wt<0:Wt>0)?null:this.at(Wt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xa=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gh=new oe,zi=new _a,Gr=new Ss,_h=new W,Vr=new W,Hr=new W,Wr=new W,xh=new W,vh=new W,yh=new W,Xr=new Vt,qr=new Vt,Yr=new Vt,wl=new ee,Kr=new ee,Mh=new W,Zr=new W,Me=class extends Fn{constructor(t=new Ne,e=new xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],l=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Kr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(wl.fromBufferAttribute(a[c],e),l?Kr.addScaledVector(wl,f):Kr.addScaledVector(wl.sub(n),f))}n.add(Kr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(Gr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Gr,_h)===null||zi.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(gh.copy(r).invert(),zi.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){let d=u[_],m=a[d.materialIndex],v=Math.max(d.start,p.start),w=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let y=v,E=w;y<E;y+=3){let b=l.getX(y),g=l.getX(y+1),T=l.getX(y+2);i=Jr(this,m,t,n,c,h,f,b,g,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=_,m=x;d<m;d+=3){let v=l.getX(d),w=l.getX(d+1),y=l.getX(d+2);i=Jr(this,a,t,n,c,h,f,v,w,y),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){let d=u[_],m=a[d.materialIndex],v=Math.max(d.start,p.start),w=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let y=v,E=w;y<E;y+=3){let b=y,g=y+1,T=y+2;i=Jr(this,m,t,n,c,h,f,b,g,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=_,m=x;d<m;d+=3){let v=d,w=d+1,y=d+2;i=Jr(this,a,t,n,c,h,f,v,w,y),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}}};function ld(s,t,e,n,i,r,a,l){let o;if(t.side===ke?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,t.side===Bn,l),o===null)return null;Zr.copy(l),Zr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:s}}function Jr(s,t,e,n,i,r,a,l,o,c){s.getVertexAttribute("position",l,Vr),s.getVertexAttribute("position",o,Hr),s.getVertexAttribute("position",c,Wr);let h=ld(s,t,e,n,Vr,Hr,Wr,Mh);if(h){let f=new W;Zs.getBarycoord(Mh,Vr,Hr,Wr,f),i&&(s.getVertexAttribute("uv",l,Xr),s.getVertexAttribute("uv",o,qr),s.getVertexAttribute("uv",c,Yr),h.uv=new Vt().addScaledVector(Xr,f.x).addScaledVector(qr,f.y).addScaledVector(Yr,f.z)),r&&(s.getVertexAttribute("uv1",l,Xr),s.getVertexAttribute("uv1",o,qr),s.getVertexAttribute("uv1",c,Yr),h.uv1=new Vt().addScaledVector(Xr,f.x).addScaledVector(qr,f.y).addScaledVector(Yr,f.z)),a&&(s.getVertexAttribute("normal",l,xh),s.getVertexAttribute("normal",o,vh),s.getVertexAttribute("normal",c,yh),h.normal=new W().addScaledVector(xh,f.x).addScaledVector(vh,f.y).addScaledVector(yh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new W,materialIndex:0};Zs.getNormal(Vr,Hr,Wr,u.normal),h.face=u,h.barycoord=f}return h}var va=class extends xe{constructor(t=null,e=1,n=1,i,r,a,l,o,c=fe,h=fe,f,u){super(null,a,l,o,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ki=new Ss,cd=new Vt(.5,.5),$r=new W,qi=class{constructor(t=new $e,e=new $e,n=new $e,i=new $e,r=new $e,a=new $e){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ln,n=!1){let i=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],_=r[8],x=r[9],d=r[10],m=r[11],v=r[12],w=r[13],y=r[14],E=r[15];if(i[0].setComponents(c-a,p-h,m-_,E-v).normalize(),i[1].setComponents(c+a,p+h,m+_,E+v).normalize(),i[2].setComponents(c+l,p+f,m+x,E+w).normalize(),i[3].setComponents(c-l,p-f,m-x,E-w).normalize(),n)i[4].setComponents(o,u,d,y).normalize(),i[5].setComponents(c-o,p-u,m-d,E-y).normalize();else if(i[4].setComponents(c-o,p-u,m-d,E-y).normalize(),e===ln)i[5].setComponents(c+o,p+u,m+d,E+y).normalize();else if(e===Xs)i[5].setComponents(o,u,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=cd.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if($r.x=i.normal.x>0?t.max.x:t.min.x,$r.y=i.normal.y>0?t.max.y:t.min.y,$r.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sh=new oe,ya=class s{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Sh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new qi),n[i].setFromProjectionMatrix(Sh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new qi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Qs=class extends xe{constructor(t=[],e=ni,n,i,r,a,l,o,c,h){super(t,e,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ei=class extends xe{constructor(t,e,n=Tn,i,r,a,l=fe,o=fe,c,h=Dn,f=1){if(h!==Dn&&h!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},js=class extends ei{constructor(t,e=Tn,n=ni,i,r,a=fe,l=fe,o,c=Dn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tr=class extends xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ts=class s extends Ne{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(f,2));function _(x,d,m,v,w,y,E,b,g,T,D){let C=y/g,U=E/T,P=y/2,R=E/2,I=b/2,k=g+1,G=T+1,F=0,K=0,O=new W;for(let q=0;q<G;q++){let tt=q*U-R;for(let at=0;at<k;at++){let St=at*C-P;O[x]=St*v,O[d]=tt*w,O[m]=I,c.push(O.x,O.y,O.z),O[x]=0,O[d]=0,O[m]=b>0?1:-1,h.push(O.x,O.y,O.z),f.push(at/g),f.push(1-q/T),F+=1}}for(let q=0;q<T;q++)for(let tt=0;tt<g;tt++){let at=u+tt+k*q,St=u+tt+k*(q+1),B=u+(tt+1)+k*(q+1),Z=u+(tt+1)+k*q;o.push(at,St,Z),o.push(St,B,Z),K+=6}l.addGroup(p,K,D),p+=K,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var er=class s extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,f=t/l,u=e/o,p=[],_=[],x=[],d=[];for(let m=0;m<h;m++){let v=m*u-a;for(let w=0;w<c;w++){let y=w*f-r;_.push(y,-v,0),x.push(0,0,1),d.push(w/l),d.push(1-m/o)}}for(let m=0;m<o;m++)for(let v=0;v<l;v++){let w=v+c*m,y=v+c*(m+1),E=v+1+c*(m+1),b=v+1+c*m;p.push(w,y,b),p.push(y,E,b)}this.setIndex(p),this.setAttribute("position",new cn(_,3)),this.setAttribute("normal",new cn(x,3)),this.setAttribute("uv",new cn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Qi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(bh(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(bh(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ue(s){let t={};for(let e=0;e<s.length;e++){let n=Qi(s[e]);for(let i in n)t[i]=n[i]}return t}function bh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var cu={clone:Qi,merge:Ue},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(i.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bn=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ma=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sa=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Qr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var vi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ba=class extends vi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,l=2*e-n;break;case Cl:r=i.length-2,l=e+i[r]-i[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Rl:a=t,o=2*n-e;break;case Cl:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n-e)/(i-e),x=_*_,d=x*_,m=-u*d+2*u*x-u*_,v=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*_+1,w=(-1-p)*d+(1.5+p)*x+.5*_,y=p*d-p*x;for(let E=0;E!==l;++E)r[E]=m*a[h+E]+v*a[c+E]+w*a[o+E]+y*a[f+E];return r}},Ta=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},wa=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends vi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(i-e),x=1-_;for(let d=0;d!==l;++d)r[d]=a[c+d]*x+a[o+d]*_;return r}let u=l*2,p=t-1;for(let _=0;_!==l;++_){let x=a[c+_],d=a[o+_],m=p*u+_*2,v=f[m],w=f[m+1],y=t*u+_*2,E=h[y],b=h[y+1],g=pd(n,e,v,E,i);r[_]=hu(g,x,w,b,d)}return r}};function hu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function dd(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function pd(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let l=hu(r,t,e,n,i)-s;if(Math.abs(l)<1e-10)break;let o=dd(r,t,e,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Qe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Qr(t.settings)&&(n.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break;case El:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Qr(this.settings)&&(Th(this.settings.inTangents,t),Th(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Qr(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Lt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Lt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(i!==void 0&&Hf(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===na,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(i)o=!0;else{let f=l*n,u=f-n,p=f+n;for(let _=0;_!==n;++_){let x=e[f+_];if(x!==e[u+_]||x!==e[p+_]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Qr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Th(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function wh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=fa;var yi=class extends Qe{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Hs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Qe{constructor(t,e,n,i){super(t,e,n,i)}};Aa.prototype.ValueTypeName="color";var Ra=class extends Qe{constructor(t,e,n,i){super(t,e,n,i)}};Ra.prototype.ValueTypeName="number";var Ca=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(i-e),c=t*l;for(let h=c+l;c!==h;c+=4)Un.slerpFlat(r,0,a,c-l,a,c,o);return r}},nr=class extends Qe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Qe{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Hs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Qe{constructor(t,e,n,i){super(t,e,n,i)}};Pa.prototype.ValueTypeName="vector";var Ia=class{constructor(t,e,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ia,La=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};La.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=new W,ta=new Un,Pn=new W,ir=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jr,ta,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,ta,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(jr,ta,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,ta,Pn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},mi=new W,Eh=new Vt,Ah=new Vt,De=class extends ir{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Ah),e.subVectors(Ah,Eh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(il*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,e-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Da=class extends ir{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,l=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Si=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ws=class extends ga{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ps=-90,ms=1,Es=class extends Fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(ps,ms,t,e);i.layers=this.layers,this.add(i);let r=new De(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new De(ps,ms,t,e);a.layers=this.layers,this.add(a);let l=new De(ps,ms,t,e);l.layers=this.layers,this.add(l);let o=new De(ps,ms,t,e);o.layers=this.layers,this.add(o);let c=new De(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Na=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ac="\\[\\]\\.:\\/",md=new RegExp("["+ac+"]","g"),oc="[^"+ac+"]",gd="[^"+ac.replace("\\.","")+"]",_d=/((?:WC+[\/:])*)/.source.replace("WC",oc),xd=/(WCOD+)?/.source.replace("WCOD",gd),vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),Md=new RegExp("^"+_d+xd+vd+yd+"$"),Sd=["material","materials","bones","map"],ea=["__proto__","constructor","prototype"],Pl=class{constructor(t,e,n){let i=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(md,"")}static parseTrackName(t){let e=Md.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(ea.includes(n)||ea.includes(e.objectIndex)||ea.includes(i)||ea.includes(r)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Pl;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var Il=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function lc(s,t,e,n){let i=bd(n);switch(e){case $l:return s*t;case jl:return s*t/i.components*i.byteLength;case ka:return s*t/i.components*i.byteLength;case Ti:return s*t*2/i.components*i.byteLength;case Ga:return s*t*2/i.components*i.byteLength;case Ql:return s*t*3/i.components*i.byteLength;case En:return s*t*4/i.components*i.byteLength;case Va:return s*t*4/i.components*i.byteLength;case lr:case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(s,16)*Math.max(t,8)/4;case Ha:case Xa:return Math.max(s,8)*Math.max(t,8)/2;case Ya:case Ka:case Ja:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:case fr:case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case io:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case so:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case po:case mo:case go:return Math.ceil(s/4)*Math.ceil(t/4)*16;case _o:case xo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case dr:case vo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bd(s){switch(s){case je:case Yl:return{byteLength:1,components:1};case Ps:case Kl:case wn:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case Tn:case Oa:case fn:return{byteLength:4,components:1};case Zl:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Du(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wd(s){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,f),o.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=s.HALF_FLOAT;else if(h instanceof Uint16Array)_=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let p=0;for(let _=1;_<u.length;_++){let x=u[p],d=u[_];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,u[p]=d)}u.length=p+1;for(let _=0,x=u.length;_<x;_++){let d=u[_];s.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_p=`#ifdef USE_ANISOTROPY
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,bp=`uniform sampler2D dfgLUT;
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
}`,Tp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform float backgroundBlurriness;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Dm=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,$m=`#define TOON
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
}`,Qm=`#define TOON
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
}`,jm=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Ed,alphahash_pars_fragment:Ad,alphamap_fragment:Rd,alphamap_pars_fragment:Cd,alphatest_fragment:Pd,alphatest_pars_fragment:Id,aomap_fragment:Ld,aomap_pars_fragment:Dd,batching_pars_vertex:Nd,batching_vertex:Ud,begin_vertex:Fd,beginnormal_vertex:Od,bsdfs:Bd,iridescence_fragment:zd,bumpmap_pars_fragment:kd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Wd,color_fragment:Xd,color_pars_fragment:qd,color_pars_vertex:Yd,color_vertex:Kd,common:Zd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:$d,displacementmap_vertex:Qd,emissivemap_fragment:jd,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:_p,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:dp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:yp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:bp,lights_fragment_begin:Tp,lights_fragment_maps:wp,lights_fragment_end:Ep,lightprobes_pars_fragment:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Ip,map_fragment:Lp,map_pars_fragment:Dp,map_particle_fragment:Np,map_particle_pars_fragment:Up,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:Bp,morphcolor_vertex:zp,morphnormal_vertex:kp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Vp,normal_fragment_begin:Hp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:Qp,opaque_fragment:jp,packing:tm,premultiplied_alpha_fragment:em,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:fm,skinning_vertex:dm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:_m,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:Mm,uv_pars_vertex:Sm,uv_vertex:bm,worldpos_vertex:Tm,background_vert:wm,background_frag:Em,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Im,depth_frag:Lm,distance_vert:Dm,distance_frag:Nm,equirect_vert:Um,equirect_frag:Fm,linedashed_vert:Om,linedashed_frag:Bm,meshbasic_vert:zm,meshbasic_frag:km,meshlambert_vert:Gm,meshlambert_frag:Vm,meshmatcap_vert:Hm,meshmatcap_frag:Wm,meshnormal_vert:Xm,meshnormal_frag:qm,meshphong_vert:Ym,meshphong_frag:Km,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:$m,meshtoon_frag:Qm,points_vert:jm,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},gr=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ts(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Yi});r.uniforms.tEquirect.value=e;let a=new Me(i,r),l=e.minFilter;return e.minFilter===Zi&&(e.minFilter=ze),new Es(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},To=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Es(1,10,null),this._boxMesh=new Me(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ni||t.mapping===bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wo(s,t,e){return new gr(s,{minFilter:Zi,generateMipmaps:t,type:wn,colorSpace:Vi,depthBuffer:e})}function Ls(s,t,e){return new On({name:s,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:ke,blending:Yi,depthTest:!1,depthWrite:!1})}function fu(s){return Ls(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(s){return Ls(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rg=256,pu=256,ag=512,uc=class{constructor(t){this._cubeMapGenerator=new To(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(yo(6/r),16),rg),l=Math.min(2*a,pu),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wo(a,!1,!1),n.texture.minFilter=ze);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=og());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ni||t.mapping===bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yo(i),pu),ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function og(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Hn={basic:{uniforms:Ue([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ue([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ue([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ue([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ue([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ue([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ue([vt.points,vt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ue([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ue([vt.common,vt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ue([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ue([vt.sprite,vt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Ue([vt.common,vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Ue([vt.lights,vt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Hn.physical={uniforms:Ue([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var So={r:0,b:0,g:0},lg=new oe,Nu=new Ft;Nu.set(-1,0,0,0,1,0,0,0,1);function cg(s,t,e,n,i,r){let a=new $t(0),l=i===!0?0:1,o,c,h=null,f=0,u=null,p=new WeakMap,_=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let g=b.mapping;(g===ni||g===bi||g===ar||g===or)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(E):b=t.get(b)}return b}function d(E){let b=E.background,g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));let T=E.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==T){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new uc(s)),g.renderTarget=_.fromTexture(b,T,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function m(E){let b=!1,g=x(E);g===null?w(a,l):g&&g.isColor&&(w(g,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,b){let g=x(b);g&&g.isCubeTexture?(c===void 0&&(c=new Me(new Ts(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Qi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=Yt.getTransfer(g.colorSpace)!==jt,(h!==g||f!==g.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new Me(new er(2,2),new On({name:"BackgroundMaterial",uniforms:Qi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=Yt.getTransfer(g.colorSpace)!==jt,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==s.toneMapping)&&(o.material.needsUpdate=!0,h=g,f=g.version,u=s.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function w(E,b){E.getRGB(So,rc(s)),e.buffers.color.setClear(So.r,So.g,So.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),l=b,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,w(a,l)},render:m,addToRenderList:v,dispose:y}}function hg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function l(U,P,R,I,k){let G=!1,F=f(U,I,R,P);r!==F&&(r=F,c(r.object)),G=p(U,I,R,k),G&&_(U,I,R,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(U,P,R,I),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function o(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function f(U,P,R,I){let k=I.wireframe===!0,G=n[P.id];G===void 0&&(G={},n[P.id]=G);let F=U.isInstancedMesh===!0?U.id:0,K=G[F];K===void 0&&(K={},G[F]=K);let O=K[R.id];O===void 0&&(O={},K[R.id]=O);let q=O[k];return q===void 0&&(q=u(o()),O[k]=q),q}function u(U){let P=[],R=[],I=[];for(let k=0;k<e;k++)P[k]=0,R[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:I,object:U,attributes:{},index:null}}function p(U,P,R,I){let k=r.attributes,G=P.attributes,F=0,K=R.getAttributes();for(let O in K)if(K[O].location>=0){let tt=k[O],at=G[O];if(at===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(at=U.instanceColor)),tt===void 0||tt.attribute!==at||at&&tt.data!==at.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function _(U,P,R,I){let k={},G=P.attributes,F=0,K=R.getAttributes();for(let O in K)if(K[O].location>=0){let tt=G[O];tt===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor));let at={};at.attribute=tt,tt&&tt.data&&(at.data=tt.data),k[O]=at,F++}r.attributes=k,r.attributesNum=F,r.index=I}function x(){let U=r.newAttributes;for(let P=0,R=U.length;P<R;P++)U[P]=0}function d(U){m(U,0)}function m(U,P){let R=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;R[U]=1,I[U]===0&&(s.enableVertexAttribArray(U),I[U]=1),k[U]!==P&&(s.vertexAttribDivisor(U,P),k[U]=P)}function v(){let U=r.newAttributes,P=r.enabledAttributes;for(let R=0,I=P.length;R<I;R++)P[R]!==U[R]&&(s.disableVertexAttribArray(R),P[R]=0)}function w(U,P,R,I,k,G,F){F===!0?s.vertexAttribIPointer(U,P,R,k,G):s.vertexAttribPointer(U,P,R,I,k,G)}function y(U,P,R,I){x();let k=I.attributes,G=R.getAttributes(),F=P.defaultAttributeValues;for(let K in G){let O=G[K];if(O.location>=0){let q=k[K];if(q===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),q!==void 0){let tt=q.normalized,at=q.itemSize,St=t.get(q);if(St===void 0)continue;let B=St.buffer,Z=St.type,ot=St.bytesPerElement,gt=Z===s.INT||Z===s.UNSIGNED_INT||q.gpuType===Oa;if(q.isInterleavedBufferAttribute){let rt=q.data,Mt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Zt=q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Rt=0;Rt<O.locationSize;Rt++)m(O.location+Rt,rt.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<O.locationSize;Rt++)d(O.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let Rt=0;Rt<O.locationSize;Rt++)w(O.location+Rt,at/O.locationSize,Z,tt,Mt*ot,(Zt+at/O.locationSize*Rt)*ot,gt)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt,q.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<O.locationSize;rt++)d(O.location+rt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let rt=0;rt<O.locationSize;rt++)w(O.location+rt,at/O.locationSize,Z,tt,at*ot,at/O.locationSize*rt*ot,gt)}}else if(F!==void 0){let tt=F[K];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(O.location,tt);break;case 3:s.vertexAttrib3fv(O.location,tt);break;case 4:s.vertexAttrib4fv(O.location,tt);break;default:s.vertexAttrib1fv(O.location,tt)}}}}v()}function E(){D();for(let U in n){let P=n[U];for(let R in P){let I=P[R];for(let k in I){let G=I[k];for(let F in G)h(G[F].object),delete G[F];delete I[k]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let P=n[U.id];for(let R in P){let I=P[R];for(let k in I){let G=I[k];for(let F in G)h(G[F].object),delete G[F];delete I[k]}}delete n[U.id]}function g(U){for(let P in n){let R=n[P];for(let I in R){let k=R[I];if(k[U.id]===void 0)continue;let G=k[U.id];for(let F in G)h(G[F].object),delete G[F];delete k[U.id]}}}function T(U){for(let P in n){let R=n[P],I=U.isInstancedMesh===!0?U.id:0,k=R[I];if(k!==void 0){for(let G in k){let F=k[G];for(let K in F)h(F[K].object),delete F[K];delete k[G]}delete R[I],Object.keys(R).length===0&&delete n[P]}}}function D(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function ug(s,t,e){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function fg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==En&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let T=g===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==je&&g!==fn&&!T&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:E,samples:b}}function dg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new $e,l=new Ft,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||i;return i=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,m=s.get(f);if(!i||_===null||_.length===0||r&&!d)r?h(null):c();else{let v=r?0:n,w=v*4,y=m.clippingState||null;o.value=y,y=h(_,u,w,p);for(let E=0;E!==w;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,_){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=o.value,_!==!0||d===null){let m=p+x*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let w=0,y=p;w!==x;++w,y+=4)a.copy(f[w]).applyMatrix4(v,l),a.normal.toArray(d,y),d[y+3]=a.constant}o.value=d,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var mu=256,pg=3,mg=20,Uu=256,Fu=16,gg=3,_g=new W,xg=new $t,Eo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new To(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:l=_g}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,_=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(xg));let d=new Es(n,i,h);return d.position.copy(l),d.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,yo(t))}_fromTexture(t,e){t.mapping===ni||t.mapping===bi?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wo(t,!1,!1),n=Math.log2(t)-pg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vg(),this._integrationMaterial=yg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-gg)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function vg(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uu}u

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
	`)}function yg(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function Mg(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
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
	`)}function Sg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ar||p===or)if(t.has(u)){let _=t.get(u).texture;return l(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let x=new gr(_.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===ar||p===or,x=p===ni||p===bi;if(_||x){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Eo(s)),d=_?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let v=u.image;return _&&v&&v.height>0||x&&v&&o(v)?(n===null&&(n=new Eo(s)),d=_?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,p){return p===ar?u.mapping=ni:p===or&&(u.mapping=bi),u}function o(u){let p=0,_=6;for(let x=0;x<_;x++)u[x]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function bg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ln("WebGLRenderer: "+n+" extension not supported."),i}}}function Tg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(_=>delete i[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(let d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",l),delete i[_.id],a.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(_){let x=_.attributes;for(let d in x)t.update(x[d],s.ARRAY_BUFFER)}function f(_){let x=_.index,d=_.attributes.position,m=0;if(d===void 0)return;let v=x!==null?x.count:d.count-1,w=d.count>=65535?$s:Js,y=new w(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){let g=x.array;m=x.version;for(let T=0,D=0;T<v;T+=3){let C=g[T+0],U=g[T+1],P=g[T+2];E[D++]=C,E[D++]=U,E[D++]=U,E[D++]=P,E[D++]=P,E[D++]=C}}else{m=d.version;for(let g=0,T=0;g<v;g+=3){let D=g+0,C=g+1,U=g+2;E[T++]=D,E[T++]=C,E[T++]=C,E[T++]=U,E[T++]=U,E[T++]=D}}y.version=m;let b=r.get(_);b&&t.remove(b),r.set(_,y)}function u(_){let x=r.get(_);if(x){let d=_.index;d!==null&&x.version<d.version&&f(_)}else f(_);return r.get(_)}function p(){for(let _ in i){let x=i[_].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function wg(s,t,e){let n;function i(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let x=0;for(let d=0;d<p;d++)x+=u[d];e.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Eg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ag(s,t,e){let n=new WeakMap,i=new ee;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let D=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],w=0;p===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let y=l.attributes.position.count*w,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*E*4*f),g=new Hi(b,y,E,f);g.type=fn,g.needsUpdate=!0;let T=w*4;for(let C=0;C<f;C++){let U=d[C],P=m[C],R=v[C],I=y*E*4*C;for(let k=0;k<U.count;k++){let G=k*T;p===!0&&(i.fromBufferAttribute(U,k),b[I+G+0]=i.x,b[I+G+1]=i.y,b[I+G+2]=i.z,b[I+G+3]=0),_===!0&&(i.fromBufferAttribute(P,k),b[I+G+4]=i.x,b[I+G+5]=i.y,b[I+G+6]=i.z,b[I+G+7]=0),x===!0&&(i.fromBufferAttribute(R,k),b[I+G+8]=i.x,b[I+G+9]=i.y,b[I+G+10]=i.z,b[I+G+11]=R.itemSize===4?i.w:1)}}u={count:f,texture:g,size:new Vt(y,E)},n.set(l,u),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let _=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(s,"morphTargetBaseInfluence",_),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Rg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Cg={[Bl]:"LINEAR_TONE_MAPPING",[zl]:"REINHARD_TONE_MAPPING",[kl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Hl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Vl]:"CUSTOM_TONE_MAPPING"};function Pg(s,t,e,n,i,r){let a=new Re(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ne;h.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new cn([0,2,0,0,2,0],2));let f=new bn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(h,f),p=new Da(-1,1,1,-1,0,1),_=null,x=null,d=!1,m,v=null,w=[],y=!1,E=performance.now();this.setSize=function(b,g){a.setSize(b,g),l!==null&&l.setSize(b,g),o!==null&&o.setSize(b,g);for(let T=0;T<w.length;T++){let D=w[T];D.setSize&&D.setSize(b,g)}},this.setEffects=function(b){w=b,y=w.length>0&&w[0].isRenderPass===!0;let g=a.width,T=a.height;w.length>0&&l===null&&(l=new Re(g,T,{type:wn,depthBuffer:!1,stencilBuffer:!1}),o=new Re(g,T,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&w.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ei(g,T),r===!0&&(c.format=kn,c.type=Ji)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<w.length;C++){let U=w[C];U.setSize&&U.setSize(g,T),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,g){if(d||b.toneMapping===un&&w.length===0)return!1;if(v=g,g!==null){let T=g.width,D=g.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=un,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,d=!0;let g=performance.now(),T=(g-E)/1e3;E=g;let D=a,C=l;for(let U=0;U<w.length;U++){let P=w[U];P.enabled!==!1&&(P.render(b,C,D,T),P.needsSwap!==!1&&(D=C,C=C===l?o:l))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,f.defines={},Yt.getTransfer(_)===jt&&(f.defines.SRGB_TRANSFER="");let U=Cg[x];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(v),b.render(u,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ou=new xe,Bu=new ei(1,1),zu=new js(1),ku=new Hi,Gu=new ti,Vu=new Qs,gu=[],_u=[],xu=new Float32Array(16),vu=new Float32Array(9),yu=new Float32Array(4);function Ds(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=gu[i];if(r===void 0&&(r=new Float32Array(i),gu[i]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,s[a].toArray(r,l)}return r}function Se(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ro(s,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2fv(this.addr,t),be(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;s.uniform3fv(this.addr,t),be(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4fv(this.addr,t),be(e,t)}}function Ug(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;yu.set(n),s.uniformMatrix2fv(this.addr,!1,yu),be(e,n)}}function Fg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;vu.set(n),s.uniformMatrix3fv(this.addr,!1,vu),be(e,n)}}function Og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;xu.set(n),s.uniformMatrix4fv(this.addr,!1,xu),be(e,n)}}function Bg(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2iv(this.addr,t),be(e,t)}}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3iv(this.addr,t),be(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4iv(this.addr,t),be(e,t)}}function Vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2uiv(this.addr,t),be(e,t)}}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3uiv(this.addr,t),be(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4uiv(this.addr,t),be(e,t)}}function Co(s){return s.version===0&&(s.compareFunction=ic,s.needsUpdate=!0),s}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Co(Bu):r=Ou,e.setTexture2D(t||r,i)}function Yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gu,i)}function Kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Co(zu):r=Vu,e.setTextureCube(t||r,i)}function Zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ku,i)}function Jg(s){switch(s){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Zg}}function $g(s,t){s.uniform1fv(this.addr,t)}function Qg(s,t){let e=Ds(t,this.size,2);s.uniform2fv(this.addr,e)}function jg(s,t){let e=Ds(t,this.size,3);s.uniform3fv(this.addr,e)}function t0(s,t){let e=Ds(t,this.size,4);s.uniform4fv(this.addr,e)}function e0(s,t){let e=Ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function n0(s,t){let e=Ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function i0(s,t){let e=Ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function s0(s,t){s.uniform1iv(this.addr,t)}function r0(s,t){s.uniform2iv(this.addr,t)}function a0(s,t){s.uniform3iv(this.addr,t)}function o0(s,t){s.uniform4iv(this.addr,t)}function l0(s,t){s.uniform1uiv(this.addr,t)}function c0(s,t){s.uniform2uiv(this.addr,t)}function h0(s,t){s.uniform3uiv(this.addr,t)}function u0(s,t){s.uniform4uiv(this.addr,t)}function f0(s,t,e){let n=this.cache,i=t.length,r=Ro(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),be(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Co(Bu):a=Ou;for(let l=0;l!==i;++l)e.setTexture2D(t[l]||a,r[l])}function d0(s,t,e){let n=this.cache,i=t.length,r=Ro(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Gu,r[a])}function p0(s,t,e){let n=this.cache,i=t.length,r=Ro(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),be(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Co(zu):a=Vu;for(let l=0;l!==i;++l)e.setTextureCube(t[l]||a,r[l])}function m0(s,t,e){let n=this.cache,i=t.length,r=Ro(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ku,r[a])}function g0(s){switch(s){case 5126:return $g;case 35664:return Qg;case 35665:return jg;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}},dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g0(e.type)}},pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(t,e[l.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function Mu(s,t){s.seq.push(t),s.map[t.id]=t}function _0(s,t,e){let n=s.name,i=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),a=cc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){Mu(e,c===void 0?new fc(l,s,t):new dc(l,s,t));break}else{let f=e.map[l];f===void 0&&(f=new pc(l),Mu(e,f)),e=f}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);_0(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Su(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var x0=37297,v0=0;function y0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var bu=new Ft;function M0(s){Yt._getMatrix(bu,Yt.workingColorSpace,s);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Ws:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y0(s.getShaderSource(t),l)}else return r}function S0(s,t){let e=M0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b0={[Bl]:"Linear",[zl]:"Reinhard",[kl]:"Cineon",[Gl]:"ACESFilmic",[Hl]:"AgX",[Wl]:"Neutral",[Vl]:"Custom"};function T0(s,t){let e=b0[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bo=new W;function w0(){Yt.getLuminanceCoefficients(bo);let s=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function A0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:l}}return e}function mr(s){return s!==""}function wu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(s){return s.replace(C0,P0)}function P0(s,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mc(e)}var I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(s){return s.replace(I0,L0)}function L0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ru(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var D0={[sr]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function N0(s){return D0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U0={[bi]:"ENVMAP_MODE_REFRACTION"};function F0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":U0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O0={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Xh]:"ENVMAP_BLENDING_MIX",[qh]:"ENVMAP_BLENDING_ADD"};function B0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":O0[s.combine]||"ENVMAP_BLENDING_NONE"}function z0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=N0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F0(e),f=B0(e),u=E0(e),p=A0(r),_=i.createProgram(),x,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mr).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mr).join(`
`),d.length>0&&(d+=`
`)):(x=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),d=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?Gt.tonemapping_pars_fragment:"",e.toneMapping!==un?T0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,S0("linearToOutputTexel",e.outputColorSpace),w0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=mc(a),a=wu(a,e),a=Eu(a,e),l=mc(l),l=wu(l,e),l=Eu(l,e),a=Au(a),l=Au(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Gn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+x+a,w=m+d+l,y=Su(i,i.VERTEX_SHADER,v),E=Su(i,i.FRAGMENT_SHADER,w);i.attachShader(_,y),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function b(C){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(_)||"",P=i.getShaderInfoLog(y)||"",R=i.getShaderInfoLog(E)||"",I=U.trim(),k=P.trim(),G=R.trim(),F=!0,K=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,y,E);else{let O=Tu(i,y,"vertex"),q=Tu(i,E,"fragment");Lt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+O+`
`+q)}else I!==""?Ut("WebGLProgram: Program Info Log:",I):(k===""||G==="")&&(K=!1);K&&(C.diagnostics={runnable:F,programLog:I,vertexShader:{log:k,prefix:x},fragmentShader:{log:G,prefix:d}})}i.deleteShader(y),i.deleteShader(E),g=new Is(i,_),T=R0(i,_)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(_,x0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=E,this}var k0=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _c(t),e.set(t,n)),n}},_c=class{constructor(t){this.id=k0++,this.code=t,this.usedTimes=0}};function G0(s){return s===Ti||s===fr||s===dr}function V0(s,t,e,n,i,r){let a=new Ks,l=new gc,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return o.add(g),g===0?"uv":`uv${g}`}function _(g,T,D,C,U,P){let R=C.fog,I=U.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||k,G),K=u[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&Ut("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=q!==void 0?q.length:0,at=0;I.morphAttributes.position!==void 0&&(at=1),I.morphAttributes.normal!==void 0&&(at=2),I.morphAttributes.color!==void 0&&(at=3);let St,B,Z,ot;if(K){let xt=Hn[K];St=xt.vertexShader,B=xt.fragmentShader}else{St=g.vertexShader,B=g.fragmentShader;let xt=l.getVertexShaderStage(g),kt=l.getFragmentShaderStage(g);l.update(g,xt,kt),Z=xt.id,ot=kt.id}let gt=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),Mt=U.isInstancedMesh===!0,Zt=U.isBatchedMesh===!0,Rt=!!g.map,Wt=!!g.matcap,le=!!F,Xt=le&&F.isPMREMTexture===!0,Ee=!!g.aoMap,de=!!g.lightMap,nn=!!g.bumpMap&&g.wireframe===!1,ce=!!g.normalMap,gn=!!g.displacementMap,Ae=!!g.emissiveMap,Ye=!!g.metalnessMap,sn=!!g.roughnessMap,rn=g.anisotropy>0,z=g.clearcoat>0,an=g.diffuseRoughness>0,he=g.dispersion>0,ue=g.retroreflectivity>0,ut=g.iridescence>0,ve=g.sheen>0,Pt=g.transmission>0,Bt=rn&&!!g.anisotropyMap,A=z&&!!g.clearcoatMap,M=z&&!!g.clearcoatNormalMap,V=z&&!!g.clearcoatRoughnessMap,et=an&&!!g.diffuseRoughnessMap,j=ut&&!!g.iridescenceMap,ct=ut&&!!g.iridescenceThicknessMap,ft=ve&&!!g.sheenColorMap,$=ve&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ht=!!g.specularColorMap,bt=!!g.specularIntensityMap,L=Pt&&!!g.transmissionMap,J=Pt&&!!g.thicknessMap,nt=!!g.gradientMap,lt=!!g.alphaMap,mt=g.alphaTest>0,_t=!!g.alphaHash,It=!!g.extensions,it=un;g.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(it=s.toneMapping);let zt=Xt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,At={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:St,fragmentShader:B,defines:g.defines,customVertexShaderID:Z,customFragmentShaderID:ot,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:Zt,batchingColor:Zt&&U._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&U.instanceColor!==null,instancingMorph:Mt&&U.morphTexture!==null,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:Wt,envMap:le,envMapMode:le&&F.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?zt.length-1:null,envMapSize:Xt?zt[0].width:null,aoMap:Ee,lightMap:de,bumpMap:nn,normalMap:ce,displacementMap:gn,emissiveMap:Ae,normalMapObjectSpace:ce&&g.normalMapType===Zh,normalMapTangentSpace:ce&&g.normalMapType===tc,packedNormalMap:ce&&g.normalMapType===tc&&G0(g.normalMap.format),metalnessMap:Ye,roughnessMap:sn,anisotropy:rn,anisotropyMap:Bt,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:an,diffuseRoughnessMap:et,dispersion:he,retroreflection:ue,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:ve,sheenColorMap:ft,sheenRoughnessMap:$,specularMap:Q,specularColorMap:ht,specularIntensityMap:bt,transmission:Pt,transmissionMap:L,thicknessMap:J,gradientMap:nt,opaque:g.transparent===!1&&g.blending===Rs&&g.alphaToCoverage===!1,alphaMap:lt,alphaTest:mt,alphaHash:_t,combine:g.combine,mapUv:Rt&&p(g.map.channel),aoMapUv:Ee&&p(g.aoMap.channel),lightMapUv:de&&p(g.lightMap.channel),bumpMapUv:nn&&p(g.bumpMap.channel),normalMapUv:ce&&p(g.normalMap.channel),displacementMapUv:gn&&p(g.displacementMap.channel),emissiveMapUv:Ae&&p(g.emissiveMap.channel),metalnessMapUv:Ye&&p(g.metalnessMap.channel),roughnessMapUv:sn&&p(g.roughnessMap.channel),anisotropyMapUv:Bt&&p(g.anisotropyMap.channel),clearcoatMapUv:A&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(g.sheenRoughnessMap.channel),specularMapUv:Q&&p(g.specularMap.channel),specularColorMapUv:ht&&p(g.specularColorMap.channel),specularIntensityMapUv:bt&&p(g.specularIntensityMap.channel),transmissionMapUv:L&&p(g.transmissionMap.channel),thicknessMapUv:J&&p(g.thicknessMap.channel),alphaMapUv:lt&&p(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ce||rn),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Rt||lt),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&ce===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:at,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&Yt.getTransfer(g.map.colorSpace)===jt,decodeVideoTextureEmissive:Ae&&g.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(g.emissiveMap.colorSpace)===jt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===We,flipSided:g.side===ke,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:It&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&g.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return At.vertexUv1s=o.has(1),At.vertexUv2s=o.has(2),At.vertexUv3s=o.has(3),o.clear(),At}function x(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)T.push(D),T.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(d(T,g),m(T,g)),T.push(g.customProgramCacheKey),T.join()}function d(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function m(g,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let T=u[g.type],D;if(T){let C=Hn[T];D=cu.clone(C.uniforms)}else D=g.uniforms;return D}function w(g,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new z0(s,T,g,i),c.push(D),h.set(T,D)),D}function y(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){l.remove(g)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:b}}function H0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function W0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Cu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,_,x,d,m){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:m},s[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=_,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=d,v.group=m),t++,v}function o(u,p,_,x,d,m,v){v.reversedDepth===!0&&(d=-d);let w=l(u,p,_,x,d,m);_.transmission>0?n.push(w):_.transparent===!0?i.push(w):e.push(w)}function c(u,p,_,x,d,m){let v=l(u,p,_,x,d,m);_.transmission>0?n.unshift(v):_.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||W0),n.length>1&&n.sort(p||Cu),i.length>1&&i.sort(p||Cu)}function f(){for(let u=t,p=s.length;u<p;u++){let _=s[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:f,sort:h}}function X0(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Pu,s.set(n,[a])):i>=r.length?(a=new Pu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function q0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new $t};break;case"SpotLight":e={position:new W,direction:new W,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function Y0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var K0=0;function Z0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function J0(s){let t=new q0,e=Y0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,r=new oe,a=new oe;function l(c){let h=0,f=0,u=0,p=0,_=0,x=0,d=0,m=0,v=0,w=0,y=0,E=0,b=0,g=0,T=0,D=0;c.sort(Z0);for(let U=0,P=c.length;U<P;U++){let R=c[U],I=R.color,k=R.intensity,G=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ti?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=I.r*k,f+=I.g*k,u+=I.b*k;else if(R.isSunLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,q=e.get(R);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[_]=q,n.sunShadowMap[_]=F;let tt=O.getViewportCount();for(let at=0;at<tt;at++)n.sunShadowMatrix[x+at]=O.getMatrix(at),n.sunShadowCascade[x+at]=O._cascadeData[at];x+=tt,_++}n.sun[p]=K,p++}else if(R.isDirectionalLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,q=e.get(R);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=R.shadow.matrix,E++}n.directional[d]=K,d++}else if(R.isSpotLight){let K=t.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(I).multiplyScalar(k),K.distance=G,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,n.spot[v]=K;let O=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,O.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[v]=O.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=F,g++}v++}else if(R.isRectAreaLight){let K=t.get(R);K.color.copy(I).multiplyScalar(k),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=K,w++}else if(R.isPointLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){let O=R.shadow,q=e.get(R);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=K,m++}else if(R.isHemisphereLight){let K=t.get(R);K.skyColor.copy(R.color).multiplyScalar(k),K.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[y]=K,y++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==w||C.hemiLength!==y||C.numSunShadows!==_||C.numDirectionalShadows!==E||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=d,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,C.sunLength=p,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=w,C.hemiLength=y,C.numSunShadows=_,C.numDirectionalShadows=E,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=T,n.version=K0++)}function o(c,h){let f=0,u=0,p=0,_=0,x=0,d=0,m=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),u++}else if(y.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),_++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),d++}}}return{setup:l,setupView:o,state:n}}function Iu(s){let t=new J0(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function l(f){n.push(f)}function o(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function $0(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),l;return a===void 0?(l=new Iu(s),t.set(i,[l])):r>=a.length?(l=new Iu(s),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`,t_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],e_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Lu=new oe,pr=new W,hc=new W;function n_(s,t,e){let n=new qi,i=new Vt,r=new Vt,a=new ee,l=new Ma,o=new Sa,c={},h=e.maxTextureSize,f={[Bn]:ke,[ke]:Bn,[We]:We},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Q0,fragmentShader:j0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ne;_.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(_,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(b,g,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Ph&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let D=s.getRenderTarget(),C=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Yi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=m!==this.type;R&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=b.length;I<k;I++){let G=b[I],F=G.shadow;if(F===void 0){Ut("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let K=F.getFrameExtents();i.multiply(K),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,F.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=O,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===As){if(G.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Re(i.x,i.y,{format:Ti,type:wn,minFilter:ze,magFilter:ze,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new ei(i.x,i.y,fn),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=Dn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=fe,F.map.depthTexture.magFilter=fe}else G.isPointLight?(F.map=new gr(i.x),F.map.depthTexture=new js(i.x,Tn)):(F.map=new Re(i.x,i.y),F.map.depthTexture=new ei(i.x,i.y,Tn)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=Dn,this.type===sr?(F.map.depthTexture.compareFunction=O?nc:ec,F.map.depthTexture.minFilter=ze,F.map.depthTexture.magFilter=ze):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=fe,F.map.depthTexture.magFilter=fe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,T);let tt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:T.layers;for(let at=0;at<q;at++){let St=F.getCamera(at);if(G.isPointLight){let B=F.camera,Z=F.matrix,ot=G.distance||B.far;ot!==B.far&&(B.far=ot,B.updateProjectionMatrix()),pr.setFromMatrixPosition(G.matrixWorld),B.position.copy(pr),hc.copy(B.position),hc.add(t_[at]),B.up.copy(e_[at]),B.lookAt(hc),B.updateMatrixWorld(),Z.makeTranslation(-pr.x,-pr.y,-pr.z),Lu.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Lu,B.coordinateSystem,B.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,at),s.clear();else{at===0&&(s.setRenderTarget(F.map),s.clear());let B=F.getViewport(at);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),P.viewport(a)}n=F.getFrustum(at),y(g,T,St,G,tt,this.type)}F.isPointLightShadow!==!0&&this.type===As&&v(F,T),F.needsUpdate=!1}m=this.type,d.needsUpdate=!1,s.setRenderTarget(D,C,U)};function v(b,g){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Re(i.x,i.y,{format:Ti,type:wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(g,null,T,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(g,null,T,p,x,null)}function w(b,g,T,D){let C=null,U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=T.isPointLight===!0?o:l,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=C.uuid,R=g.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let k=I[R];k===void 0&&(k=C.clone(),I[R]=k,g.addEventListener("dispose",E)),C=k}if(C.visible=g.visible,C.wireframe=g.wireframe,D===As?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:f[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=s.properties.get(C);P.light=T}return C}function y(b,g,T,D,C,U){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===As)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let I=t.update(b),k=b.material;if(Array.isArray(k)){let G=I.groups;for(let F=0,K=G.length;F<K;F++){let O=G[F],q=k[O.materialIndex];if(q&&q.visible){let tt=w(b,q,D,U);b.onBeforeShadow(s,b,g,T,I,tt,O),s.renderBufferDirect(T,null,I,tt,b,O),b.onAfterShadow(s,b,g,T,I,tt,O)}}}else if(k.visible){let G=w(b,k,D,U);b.onBeforeShadow(s,b,g,T,I,G,null),s.renderBufferDirect(T,null,I,G,b,null),b.onAfterShadow(s,b,g,T,I,G,null)}}let R=b.children;for(let I=0,k=R.length;I<k;I++)y(R[I],g,T,D,C,U)}function E(b){b.target.removeEventListener("dispose",E);for(let T in c){let D=c[T],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function i_(s,t){function e(){let L=!1,J=new ee,nt=null,lt=new ee(0,0,0,0);return{setMask:function(mt){nt!==mt&&!L&&(s.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){L=mt},setClear:function(mt,_t,It,it,zt){zt===!0&&(mt*=it,_t*=it,It*=it),J.set(mt,_t,It,it),lt.equals(J)===!1&&(s.clearColor(mt,_t,It,it),lt.copy(J))},reset:function(){L=!1,nt=null,lt.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,nt=null,lt=null,mt=null;return{setReversed:function(_t){if(J!==_t){let It=t.get("EXT_clip_control");_t?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),J=_t;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return J},setTest:function(_t){_t?rt(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!L&&(s.depthMask(_t),nt=_t)},setFunc:function(_t){if(J&&(_t=ru[_t]),lt!==_t){switch(_t){case sa:s.depthFunc(s.NEVER);break;case ra:s.depthFunc(s.ALWAYS);break;case aa:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case xs:s.depthFunc(s.EQUAL);break;case oa:s.depthFunc(s.GEQUAL);break;case la:s.depthFunc(s.GREATER);break;case ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=_t}},setLocked:function(_t){L=_t},setClear:function(_t){mt!==_t&&(mt=_t,J&&(_t=1-_t),s.clearDepth(_t))},reset:function(){L=!1,nt=null,lt=null,mt=null,J=!1}}}function i(){let L=!1,J=null,nt=null,lt=null,mt=null,_t=null,It=null,it=null,zt=null;return{setTest:function(At){L||(At?rt(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(At){J!==At&&!L&&(s.stencilMask(At),J=At)},setFunc:function(At,xt,kt){(nt!==At||lt!==xt||mt!==kt)&&(s.stencilFunc(At,xt,kt),nt=At,lt=xt,mt=kt)},setOp:function(At,xt,kt){(_t!==At||It!==xt||it!==kt)&&(s.stencilOp(At,xt,kt),_t=At,It=xt,it=kt)},setLocked:function(At){L=At},setClear:function(At){zt!==At&&(s.clearStencil(At),zt=At)},reset:function(){L=!1,J=null,nt=null,lt=null,mt=null,_t=null,It=null,it=null,zt=null}}}let r=new e,a=new n,l=new i,o={},c=new WeakMap,h={},f={},u={},p=new WeakMap,_=[],x=null,d=!1,m=null,v=null,w=null,y=null,E=null,b=null,g=null,T=new $t(0,0,0),D=0,C=!1,U=null,P=null,R=null,I=null,k=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=K>=2);let q=null,tt={},at=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),B=new ee().fromArray(at),Z=new ee().fromArray(St);function ot(L,J,nt,lt){let mt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(L,_t),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<nt;It++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(J+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return _t}let gt={};gt[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),rt(s.DEPTH_TEST),a.setFunc(_s),ce(!1),gn(Ll),rt(s.CULL_FACE),de(Yi);function rt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Mt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Zt(L,J){return L===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===J&&u[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),u[s.DRAW_FRAMEBUFFER]=J,u[s.READ_FRAMEBUFFER]=J,!0):u[L]===J?!1:(s.bindFramebuffer(L,J),u[L]=J,!0)}function Rt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),u[L]||null}function Wt(L,J){let nt=_,lt=!1;if(L){nt=p.get(J),nt===void 0&&(nt=[],p.set(J,nt));let mt=L.textures;if(nt.length!==mt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,It=mt.length;_t<It;_t++)nt[_t]=s.COLOR_ATTACHMENT0+_t;nt.length=mt.length,lt=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,lt=!0);lt&&s.drawBuffers(nt)}function le(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let Xt={[hn]:s.FUNC_ADD,[Ih]:s.FUNC_SUBTRACT,[Lh]:s.FUNC_REVERSE_SUBTRACT};Xt[Dh]=s.MIN,Xt[Nh]=s.MAX;let Ee={[rr]:s.ZERO,[zn]:s.ONE,[Uh]:s.SRC_COLOR,[Fl]:s.SRC_ALPHA,[kh]:s.SRC_ALPHA_SATURATE,[Ua]:s.DST_COLOR,[Oh]:s.DST_ALPHA,[Fh]:s.ONE_MINUS_SRC_COLOR,[Cs]:s.ONE_MINUS_SRC_ALPHA,[zh]:s.ONE_MINUS_DST_COLOR,[Bh]:s.ONE_MINUS_DST_ALPHA,[Gh]:s.CONSTANT_COLOR,[Vh]:s.ONE_MINUS_CONSTANT_COLOR,[Hh]:s.CONSTANT_ALPHA,[Wh]:s.ONE_MINUS_CONSTANT_ALPHA};function de(L,J,nt,lt,mt,_t,It,it,zt,At){if(L===Yi){d===!0&&(Mt(s.BLEND),d=!1);return}if(d===!1&&(rt(s.BLEND),d=!0),L!==Ki){if(L!==m||At!==C){if((v!==hn||E!==hn)&&(s.blendEquation(s.FUNC_ADD),v=hn,E=hn),At)switch(L){case Rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dl:s.blendFunc(s.ONE,s.ONE);break;case Nl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ul:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",L);break}else switch(L){case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nl:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",L);break}w=null,y=null,b=null,g=null,T.set(0,0,0),D=0,m=L,C=At}return}mt=mt||J,_t=_t||nt,It=It||lt,(J!==v||mt!==E)&&(s.blendEquationSeparate(Xt[J],Xt[mt]),v=J,E=mt),(nt!==w||lt!==y||_t!==b||It!==g)&&(s.blendFuncSeparate(Ee[nt],Ee[lt],Ee[_t],Ee[It]),w=nt,y=lt,b=_t,g=It),(it.equals(T)===!1||zt!==D)&&(s.blendColor(it.r,it.g,it.b,zt),T.copy(it),D=zt),m=L,C=!1}function nn(L,J){L.side===We?Mt(s.CULL_FACE):rt(s.CULL_FACE);let nt=L.side===ke;J&&(nt=!nt),ce(nt),L.blending===Rs&&L.transparent===!1?de(Yi):de(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let lt=L.stencilWrite;l.setTest(lt),lt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(L){U!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),U=L)}function gn(L){L!==Rh?(rt(s.CULL_FACE),L!==P&&(L===Ll?s.cullFace(s.BACK):L===Ch?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),P=L}function Ae(L){L!==R&&(F&&s.lineWidth(L),R=L)}function Ye(L,J,nt){L?(rt(s.POLYGON_OFFSET_FILL),(I!==J||k!==nt)&&(I=J,k=nt,a.getReversed()&&(J=-J,nt=-nt),s.polygonOffset(J,nt))):Mt(s.POLYGON_OFFSET_FILL)}function sn(L){L?rt(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function rn(L){L===void 0&&(L=s.TEXTURE0+G-1),q!==L&&(s.activeTexture(L),q=L)}function z(L,J,nt){nt===void 0&&(q===null?nt=s.TEXTURE0+G-1:nt=q);let lt=tt[nt];lt===void 0&&(lt={type:void 0,texture:void 0},tt[nt]=lt),(lt.type!==L||lt.texture!==J)&&(q!==nt&&(s.activeTexture(nt),q=nt),s.bindTexture(L,J||gt[L]),lt.type=L,lt.texture=J)}function an(){let L=tt[q];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function he(){try{s.compressedTexImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function ut(){try{s.texSubImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function ve(){try{s.texSubImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function Pt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function A(){try{s.texStorage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function M(){try{s.texStorage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function V(){try{s.texImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function et(){try{s.texImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function j(L){return f[L]!==void 0?f[L]:s.getParameter(L)}function ct(L,J){f[L]!==J&&(s.pixelStorei(L,J),f[L]=J)}function ft(L){B.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function $(L){Z.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function Q(L,J){let nt=c.get(J);nt===void 0&&(nt=new WeakMap,c.set(J,nt));let lt=nt.get(L);lt===void 0&&(lt=s.getUniformBlockIndex(J,L.name),s.uniformBlockBinding(J,lt,lt),nt.set(L,lt))}function ht(L,J,nt){let mt=c.get(J).get(L);o[mt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,nt),o[mt]=nt)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,tt={},u={},o={},p=new WeakMap,_=[],x=null,d=!1,m=null,v=null,w=null,y=null,E=null,b=null,g=null,T=new $t(0,0,0),D=0,C=!1,U=null,P=null,R=null,I=null,k=null,B.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:rt,disable:Mt,bindFramebuffer:Zt,getBoundFramebuffer:Rt,drawBuffers:Wt,useProgram:le,setBlending:de,setMaterial:nn,setFlipSided:ce,setCullFace:gn,setLineWidth:Ae,setPolygonOffset:Ye,setScissorTest:sn,activeTexture:rn,bindTexture:z,unbindTexture:an,compressedTexImage2D:he,compressedTexImage3D:ue,texImage2D:V,texImage3D:et,pixelStorei:ct,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:A,texStorage3D:M,texSubImage2D:ut,texSubImage3D:ve,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Bt,scissor:ft,viewport:$,reset:bt}}function s_(s,t,e,n,i,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,f=new Set,u,p=new WeakMap,_=new Set,x=new FinalizationRegistry(A=>_.delete(A)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return d?new OffscreenCanvas(A,M):qs("canvas")}function v(A,M,V){let et=1,j=Bt(A);if((j.width>V||j.height>V)&&(et=V/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(et*j.width),ft=Math.floor(et*j.height);u===void 0&&(u=m(ct,ft));let $=M?m(ct,ft):u;return $.width=ct,$.height=ft,$.getContext("2d").drawImage(A,0,0,ct,ft),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+ft+")."),$}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.type===fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,M,V,et,j,ct=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;et&&(ft=t.get("EXT_texture_norm16"),ft||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===s.RED&&(V===s.FLOAT&&($=s.R32F),V===s.HALF_FLOAT&&($=s.R16F),V===s.UNSIGNED_BYTE&&($=s.R8),V===s.UNSIGNED_SHORT&&ft&&($=ft.R16_EXT),V===s.SHORT&&ft&&($=ft.R16_SNORM_EXT)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.R8UI),V===s.UNSIGNED_SHORT&&($=s.R16UI),V===s.UNSIGNED_INT&&($=s.R32UI),V===s.BYTE&&($=s.R8I),V===s.SHORT&&($=s.R16I),V===s.INT&&($=s.R32I)),M===s.RG&&(V===s.FLOAT&&($=s.RG32F),V===s.HALF_FLOAT&&($=s.RG16F),V===s.UNSIGNED_BYTE&&($=s.RG8),V===s.UNSIGNED_SHORT&&ft&&($=ft.RG16_EXT),V===s.SHORT&&ft&&($=ft.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RG8UI),V===s.UNSIGNED_SHORT&&($=s.RG16UI),V===s.UNSIGNED_INT&&($=s.RG32UI),V===s.BYTE&&($=s.RG8I),V===s.SHORT&&($=s.RG16I),V===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGB8UI),V===s.UNSIGNED_SHORT&&($=s.RGB16UI),V===s.UNSIGNED_INT&&($=s.RGB32UI),V===s.BYTE&&($=s.RGB8I),V===s.SHORT&&($=s.RGB16I),V===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGBA8UI),V===s.UNSIGNED_SHORT&&($=s.RGBA16UI),V===s.UNSIGNED_INT&&($=s.RGBA32UI),V===s.BYTE&&($=s.RGBA8I),V===s.SHORT&&($=s.RGBA16I),V===s.INT&&($=s.RGBA32I)),M===s.RGB&&(V===s.UNSIGNED_SHORT&&ft&&($=ft.RGB16_EXT),V===s.SHORT&&ft&&($=ft.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){let Q=ct?Ws:Yt.getTransfer(j);V===s.FLOAT&&($=s.RGBA32F),V===s.HALF_FLOAT&&($=s.RGBA16F),V===s.UNSIGNED_BYTE&&($=Q===jt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ft&&($=ft.RGBA16_EXT),V===s.SHORT&&ft&&($=ft.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function g(A,M){let V;return A?M===null||M===Tn||M===Ji?V=s.DEPTH24_STENCIL8:M===fn?V=s.DEPTH32F_STENCIL8:M===Ps&&(V=s.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Tn||M===Ji?V=s.DEPTH_COMPONENT24:M===fn?V=s.DEPTH_COMPONENT32F:M===Ps&&(V=s.DEPTH_COMPONENT16),V}function T(A,M){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==fe&&A.minFilter!==ze?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function D(A){let M=new WeakRef(A);n.get(A).__ref=M,_.add(M),x.register(A,M,M)}function C(A){let M=n.get(A).__ref;M!==void 0&&(_.delete(M),x.unregister(M))}function U(A){R(A.target)}function P(A){I(A.target)}function R(A){A.removeEventListener("dispose",U),C(A),G(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function I(A){A.removeEventListener("dispose",P),C(A),K(A)}function k(){for(let A of _){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):R(M))}_.clear(),f.clear()}function G(A){let M=n.get(A);if(M.__webglInit===void 0)return;let V=A.source,et=p.get(V);if(et){let j=et[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(A),Object.keys(et).length===0&&p.delete(V)}n.remove(A)}function F(A){let M=n.get(A);s.deleteTexture(M.__webglTexture);let V=A.source,et=p.get(V);delete et[M.__cacheKey],a.memory.textures--}function K(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&R(V),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ct=0;ct<M.__webglFramebuffer[j].length;ct++)s.deleteFramebuffer(M.__webglFramebuffer[j][ct]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=A.textures;for(let j=0,ct=et.length;j<ct;j++){let ft=n.get(et[j]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(A)}let O=0;function q(){O=0}function tt(){return O}function at(A){O=A}function St(){let A=O;return A>=i.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,A}function B(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Z(A,M){let V=n.get(A);if(A.isVideoTexture&&ve(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let et=A.image;if(et===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{de(V,A,M);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function ot(A,M){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){de(V,A,M);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function gt(A,M){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){de(V,A,M);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function rt(A,M){let V=n.get(A);if(A.version>0&&V.__version!==A.version){nn(V,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}let Mt={[ha]:s.REPEAT,[In]:s.CLAMP_TO_EDGE,[ua]:s.MIRRORED_REPEAT},Zt={[fe]:s.NEAREST,[Fa]:s.NEAREST_MIPMAP_NEAREST,[ql]:s.NEAREST_MIPMAP_LINEAR,[ze]:s.LINEAR,[Yh]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},Rt={[$h]:s.NEVER,[ic]:s.ALWAYS,[Qh]:s.LESS,[ec]:s.LEQUAL,[jh]:s.EQUAL,[nc]:s.GEQUAL,[tu]:s.GREATER,[eu]:s.NOTEQUAL};function Wt(A,M){let V=M.magFilter,et=M.minFilter;if(M.type===fn&&M.format!==Dn&&M.format!==kn&&t.has("OES_texture_float_linear")===!1&&((V!==fe||et!==fe&&et!==Fa)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=fe,et=et!==fe&&et!==ze&&M.mipmaps.length>0?Fa:fe),s.texParameteri(A,s.TEXTURE_WRAP_S,Mt[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Mt[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Mt[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Zt[V]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Zt[et]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===fe||M.minFilter!==ql&&M.minFilter!==Zi||M.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function le(A,M){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",U),D(M));let et=M.source,j=p.get(et);j===void 0&&(j={},p.set(et,j));let ct=B(M);if(ct!==A.__cacheKey){j[ct]===void 0&&(j[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[ct].usedTimes++;let ft=j[A.__cacheKey];ft!==void 0&&(j[A.__cacheKey].usedTimes--,ft.usedTimes===0&&F(M)),A.__cacheKey=ct,A.__webglTexture=j[ct].texture}return V}function Xt(A,M,V){return Math.floor(Math.floor(A/V)/M)}function Ee(A,M,V,et){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,V,et,M.data);else{ct.sort((bt,L)=>bt.start-L.start);let ft=0;for(let bt=1;bt<ct.length;bt++){let L=ct[ft],J=ct[bt],nt=L.start+L.count,lt=Xt(J.start,M.width,4),mt=Xt(L.start,M.width,4);J.start<=nt+1&&lt===mt&&Xt(J.start+J.count-1,M.width,4)===lt?L.count=Math.max(L.count,J.start+J.count-L.start):(++ft,ct[ft]=J)}ct.length=ft+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let bt=0,L=ct.length;bt<L;bt++){let J=ct[bt],nt=Math.floor(J.start/4),lt=Math.ceil(J.count/4),mt=nt%M.width,_t=Math.floor(nt/M.width),It=lt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(s.TEXTURE_2D,0,mt,_t,It,it,V,et,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function de(A,M,V){let et=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=s.TEXTURE_3D);let j=le(A,M),ct=M.source;e.bindTexture(et,A.__webglTexture,s.TEXTURE0+V);let ft=n.get(ct);if(ct.version!==ft.__version||j===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=Yt.getPrimaries(Yt.workingColorSpace),zt=M.colorSpace===ii?null:Yt.getPrimaries(M.colorSpace),At=M.colorSpace===ii||it===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=v(M.image,!1,i.maxTextureSize);Q=Pt(M,Q);let ht=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),L=b(M.internalFormat,ht,bt,M.normalized,M.colorSpace,M.isVideoTexture);Wt(et,M);let J,nt=M.mipmaps,lt=M.isVideoTexture!==!0,mt=ft.__version===void 0||j===!0,_t=ct.dataReady,It=T(M,Q);if(M.isDepthTexture)L=g(M.format===kn,M.type),mt&&(lt?e.texStorage2D(s.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,L,Q.width,Q.height,0,ht,bt,null));else if(M.isDataTexture)if(nt.length>0){lt&&mt&&e.texStorage2D(s.TEXTURE_2D,It,L,nt[0].width,nt[0].height);for(let it=0,zt=nt.length;it<zt;it++)J=nt[it],lt?_t&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,J.width,J.height,ht,bt,J.data):e.texImage2D(s.TEXTURE_2D,it,L,J.width,J.height,0,ht,bt,J.data);M.generateMipmaps=!1}else lt?(mt&&e.texStorage2D(s.TEXTURE_2D,It,L,Q.width,Q.height),_t&&Ee(M,Q,ht,bt)):e.texImage2D(s.TEXTURE_2D,0,L,Q.width,Q.height,0,ht,bt,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){lt&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,L,nt[0].width,nt[0].height,Q.depth);for(let it=0,zt=nt.length;it<zt;it++)if(J=nt[it],M.format!==En)if(ht!==null)if(lt){if(_t)if(M.layerUpdates.size>0){let At=lc(J.width,J.height,M.format,M.type);for(let xt of M.layerUpdates){let kt=J.data.subarray(xt*At/J.data.BYTES_PER_ELEMENT,(xt+1)*At/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,xt,J.width,J.height,1,ht,kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,Q.depth,ht,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,L,J.width,J.height,Q.depth,0,J.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,Q.depth,ht,bt,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,L,J.width,J.height,Q.depth,0,ht,bt,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{lt&&mt&&e.texStorage2D(s.TEXTURE_2D,It,L,nt[0].width,nt[0].height);for(let it=0,zt=nt.length;it<zt;it++)J=nt[it],M.format!==En?ht!==null?lt?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,J.width,J.height,ht,J.data):e.compressedTexImage2D(s.TEXTURE_2D,it,L,J.width,J.height,0,J.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?_t&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,J.width,J.height,ht,bt,J.data):e.texImage2D(s.TEXTURE_2D,it,L,J.width,J.height,0,ht,bt,J.data)}else if(M.isDataArrayTexture)if(lt){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,It,L,Q.width,Q.height,Q.depth),_t)if(M.layerUpdates.size>0){let it=lc(Q.width,Q.height,M.format,M.type);for(let zt of M.layerUpdates){let At=Q.data.subarray(zt*it/Q.data.BYTES_PER_ELEMENT,(zt+1)*it/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,zt,Q.width,Q.height,1,ht,bt,At)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,bt,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ht,bt,Q.data);else if(M.isData3DTexture)lt?(mt&&e.texStorage3D(s.TEXTURE_3D,It,L,Q.width,Q.height,Q.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,bt,Q.data)):e.texImage3D(s.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ht,bt,Q.data);else if(M.isFramebufferTexture){if(mt)if(lt)e.texStorage2D(s.TEXTURE_2D,It,L,Q.width,Q.height);else{let it=Q.width,zt=Q.height;for(let At=0;At<It;At++)e.texImage2D(s.TEXTURE_2D,At,L,it,zt,0,ht,bt,null),it>>=1,zt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==it){it.appendChild(Q),f.add(M),it.onpaint=kt=>{let ge=kt.changedElements;for(let _n of f)ge.includes(_n.image)&&(_n.needsUpdate=!0)},it.requestPaint();return}let zt;try{zt=it.getElementImageDefaultSize(Q)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;it.requestPaint();return}let At=Math.ceil(zt.width),xt=Math.ceil(zt.height);if(At===0||xt===0)return;(mt||A.__width!==At||A.__height!==xt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,At,xt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=At,A.__height=xt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:At,height:xt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&mt){let it=Bt(nt[0]);e.texStorage2D(s.TEXTURE_2D,It,L,it.width,it.height)}for(let it=0,zt=nt.length;it<zt;it++)J=nt[it],lt?_t&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ht,bt,J):e.texImage2D(s.TEXTURE_2D,it,L,ht,bt,J);M.generateMipmaps=!1}else if(lt){if(mt){let it=Bt(Q);e.texStorage2D(s.TEXTURE_2D,It,L,it.width,it.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,bt,Q)}else e.texImage2D(s.TEXTURE_2D,0,L,ht,bt,Q);w(M)&&M.mipmapsAutoUpdate===!0&&y(et),ft.__version=ct.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function nn(A,M,V){if(M.image.length!==6)return;let et=le(A,M),j=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+V);let ct=n.get(j);if(j.version!==ct.__version||et===!0){e.activeTexture(s.TEXTURE0+V);let ft=Yt.getPrimaries(Yt.workingColorSpace),$=M.colorSpace===ii?null:Yt.getPrimaries(M.colorSpace),Q=M.colorSpace===ii||ft===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=M.isCompressedTexture||M.image[0].isCompressedTexture,bt=M.image[0]&&M.image[0].isDataTexture,L=[];for(let xt=0;xt<6;xt++)!ht&&!bt?L[xt]=v(M.image[xt],!0,i.maxCubemapSize):L[xt]=bt?M.image[xt].image:M.image[xt],L[xt]=Pt(M,L[xt]);let J=L[0],nt=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),mt=b(M.internalFormat,nt,lt,M.normalized,M.colorSpace),_t=M.isVideoTexture!==!0,It=ct.__version===void 0||et===!0,it=j.dataReady,zt=T(M,J);Wt(s.TEXTURE_CUBE_MAP,M);let At;if(M.isDepthTexture){if(mt=g(M.format===kn,M.type),It)if(_t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,J.width,J.height);else for(let xt=0;xt<6;xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,J.width,J.height,0,nt,lt,null)}else if(ht){_t&&It&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,mt,J.width,J.height);for(let xt=0;xt<6;xt++){At=L[xt].mipmaps;for(let kt=0;kt<At.length;kt++){let ge=At[kt];M.format!==En?nt!==null?_t?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,0,0,ge.width,ge.height,nt,ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,mt,ge.width,ge.height,0,ge.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,0,0,ge.width,ge.height,nt,lt,ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,mt,ge.width,ge.height,0,nt,lt,ge.data)}}}else{if(At=M.mipmaps,_t&&It){At.length>0&&zt++;let xt=Bt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,L[xt].width,L[xt].height,nt,lt,L[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,L[xt].width,L[xt].height,0,nt,lt,L[xt].data);for(let kt=0;kt<At.length;kt++){let _n=At[kt].image[xt].image;_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,0,0,_n.width,_n.height,nt,lt,_n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,mt,_n.width,_n.height,0,nt,lt,_n.data)}}else{_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,nt,lt,L[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,nt,lt,L[xt]);for(let kt=0;kt<At.length;kt++){let ge=At[kt];_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,0,0,nt,lt,ge.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,mt,nt,lt,ge.image[xt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ct.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ce(A,M,V,et,j,ct){let ft=r.convert(V.format,V.colorSpace),$=r.convert(V.type),Q=b(V.internalFormat,ft,$,V.normalized,V.colorSpace),ht=n.get(M),bt=n.get(V);if(bt.__renderTarget=M,!ht.__hasExternalTextures){let L=Math.max(1,M.width>>ct),J=Math.max(1,M.height>>ct);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,Q,L,J,M.depth,0,ft,$,null):e.texImage2D(j,ct,Q,L,J,0,ft,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ut(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,bt.__webglTexture,0,ue(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,bt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(A,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let et=M.depthTexture,j=et&&et.isDepthTexture?et.type:null,ct=g(M.stencilBuffer,j),ft=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(M),ct,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(M),ct,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ct,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,A)}else{let et=M.textures;for(let j=0;j<et.length;j++){let ct=et[j],ft=r.convert(ct.format,ct.colorSpace),$=r.convert(ct.type),Q=b(ct.internalFormat,ft,$,ct.normalized,ct.colorSpace);ut(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(M),Q,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(M),Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(A,M,V){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let ct=et?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),et?rt(M.depthTexture,0):Z(M.depthTexture,0);let ft=j.__webglTexture,$=ue(M),Q=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,ht=M.depthTexture.format===kn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Dn)ut(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,Q,ft,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ht,Q,ft,0);else if(M.depthTexture.format===kn)ut(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,Q,ft,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ht,Q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(A){let M=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=et}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)Ae(M.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Ae(M.__webglFramebuffer[0],A,0):Ae(M.__webglFramebuffer,A,0);else if(V){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=s.createRenderbuffer(),gn(M.__webglDepthbuffer[et],A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),gn(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function sn(A,M,V){let et=n.get(A);M!==void 0&&ce(et.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ye(A)}function rn(A){let M=A.texture,V=n.get(A),et=n.get(M);A.addEventListener("dispose",P),D(A);let j=A.textures,ct=A.isWebGLCubeRenderTarget===!0,ft=j.length>1;if(ft||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=M.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let Q=0;Q<M.mipmaps.length;Q++)V.__webglFramebuffer[$][Q]=s.createFramebuffer()}else V.__webglFramebuffer[$]=s.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)V.__webglFramebuffer[$]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ft)for(let $=0,Q=j.length;$<Q;$++){let ht=n.get(j[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let Q=j[$];V.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let ht=r.convert(Q.format,Q.colorSpace),bt=r.convert(Q.type),L=b(Q.internalFormat,ht,bt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),J=ue(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,L,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,V.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),gn(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)ce(V.__webglFramebuffer[$][Q],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else ce(V.__webglFramebuffer[$],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(M)?y(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let $=0,Q=j.length;$<Q;$++){let ht=j[$],bt=n.get(ht),L=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,bt.__webglTexture),Wt(L,ht),ce(V.__webglFramebuffer,A,ht,s.COLOR_ATTACHMENT0+$,L,0),w(ht)&&y(L)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),Wt($,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)ce(V.__webglFramebuffer[Q],A,M,s.COLOR_ATTACHMENT0,$,Q);else ce(V.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,$,0);w(M)?y($):M.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ye(A)}function z(A){let M=A.textures;for(let V=0,et=M.length;V<et;V++){let j=M[V];if(w(j)&&j.mipmapsAutoUpdate===!0){let ct=E(A),ft=n.get(j).__webglTexture;e.bindTexture(ct,ft),y(ct),e.unbindTexture()}}}let an=[];function he(A){if(A.samples>0){if(ut(A)===!1){let M=A.textures,V=A.width,et=A.height,j=s.COLOR_BUFFER_BIT,ct=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=n.get(A),$=M.length>1;if($)for(let ht=0;ht<M.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let bt=n.get(M[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,V,et,0,0,V,et,j,s.NEAREST),o===!0&&(an.length=0,an.push(s.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&an.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<M.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let bt=n.get(M[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&o){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ue(A){return Math.min(i.maxSamples,A.samples)}function ut(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ve(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Pt(A,M){let V=A.colorSpace,et=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Vi&&V!==ii&&(Yt.getTransfer(V)===jt?(et!==En||j!==je)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",V)),M}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=at,this.setTexture2D=Z,this.setTexture2DArray=ot,this.setTexture3D=gt,this.setTextureCube=rt,this.rebindTextures=sn,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ut,this.dispose=k}function r_(s,t){function e(n,i=ii){let r,a=Yt.getTransfer(i);if(n===je)return s.UNSIGNED_BYTE;if(n===Ba)return s.UNSIGNED_SHORT_4_4_4_4;if(n===za)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return s.BYTE;if(n===Kl)return s.SHORT;if(n===Ps)return s.UNSIGNED_SHORT;if(n===Oa)return s.INT;if(n===Tn)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===wn)return s.HALF_FLOAT;if(n===$l)return s.ALPHA;if(n===Ql)return s.RGB;if(n===En)return s.RGBA;if(n===Dn)return s.DEPTH_COMPONENT;if(n===kn)return s.DEPTH_STENCIL;if(n===jl)return s.RED;if(n===ka)return s.RED_INTEGER;if(n===Ti)return s.RG;if(n===Ga)return s.RG_INTEGER;if(n===Va)return s.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Ka||n===Za||n===Ja||n===$a||n===fr||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Ka)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ja)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return r.COMPRESSED_RG11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ro)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===mo||n===go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===po)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_o||n===xo||n===dr||n===vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends Nn{constructor(t,e){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,p=null,_=null,x=typeof XRWebGLBinding<"u",d=new xc,m={},v=e.getContextAttributes(),w=null,y=null,E=[],b=[],g=new Vt,T=null,D=null,C=new De;C.viewport=new ee;let U=new De;U.viewport=new ee;let P=[C,U],R=new Na,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=E[B];return Z===void 0&&(Z=new Ms,E[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=E[B];return Z===void 0&&(Z=new Ms,E[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=E[B];return Z===void 0&&(Z=new Ms,E[B]=Z),Z.getHandSpace()};function G(B){let Z=b.indexOf(B.inputSource);if(Z===-1)return;let ot=E[Z];ot!==void 0&&(ot.update(B.inputSource,B.frame,c||a),ot.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",K);for(let B=0;B<E.length;B++){let Z=b[B];Z!==null&&(b[B]=null,E[B].disconnect(Z))}I=null,k=null,d.reset();for(let B in m)delete m[B];if(t.setRenderTarget(w),p=null,u=null,f=null,i=null,y=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),D!==null){let B=D.camera;B.fov=D.fov,B.zoom=D.zoom,B.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){l=B,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",F),i.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,gt=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?kn:Dn,gt=v.stencil?Ji:Tn);let Mt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Mt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Re(u.textureWidth,u.textureHeight,{format:En,type:je,depthTexture:new ei(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Re(p.framebufferWidth,p.framebufferHeight,{format:En,type:je,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(B){for(let Z=0;Z<B.removed.length;Z++){let ot=B.removed[Z],gt=b.indexOf(ot);gt>=0&&(b[gt]=null,E[gt].disconnect(ot))}for(let Z=0;Z<B.added.length;Z++){let ot=B.added[Z],gt=b.indexOf(ot);if(gt===-1){for(let Mt=0;Mt<E.length;Mt++)if(Mt>=b.length){b.push(ot),gt=Mt;break}else if(b[Mt]===null){b[Mt]=ot,gt=Mt;break}if(gt===-1)break}let rt=E[gt];rt&&rt.connect(ot)}}function O(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let Z=B.near,ot=B.far;d.texture!==null&&(d.depthNear>0&&(Z=d.depthNear),d.depthFar>0&&(ot=d.depthFar)),R.near=U.near=C.near=Z,R.far=U.far=C.far=ot,(I!==R.near||k!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,k=R.far),R.layers.mask=B.layers.mask|6,C.layers.mask=R.layers.mask&-5,U.layers.mask=R.layers.mask&-3;let gt=B.parent,rt=R.cameras;O(R,gt);for(let Mt=0;Mt<rt.length;Mt++)O(rt[Mt],gt);R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&B.isPerspectiveCamera&&(D={camera:B,fov:B.fov,zoom:B.zoom}),q(B,R,gt)};function q(B,Z,ot){ot===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(ot.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=da*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(B){o=B,u!==null&&(u.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(R)},this.getCameraTexture=function(B){return m[B]};let tt=null;function at(B,Z){if(h=Z.getViewerPose(c||a),_=Z,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let gt=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,gt=!0);for(let Rt=0;Rt<ot.length;Rt++){let Wt=ot[Rt],le=null;if(p!==null)le=p.getViewport(Wt);else{let Ee=f.getViewSubImage(u,Wt);le=Ee.viewport,Rt===0&&(t.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(y))}let Xt=P[Rt];Xt===void 0&&(Xt=new De,Xt.layers.enable(Rt),Xt.viewport=new ee,P[Rt]=Xt),Xt.matrix.fromArray(Wt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Wt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(le.x,le.y,le.width,le.height),Rt===0&&(R.matrix.copy(Xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),gt===!0&&R.cameras.push(Xt)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Rt=f.getDepthInformation(ot[0]);Rt&&Rt.isValid&&Rt.texture&&d.init(Rt,i.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Rt=0;Rt<ot.length;Rt++){let Wt=ot[Rt].camera;if(Wt){let le=m[Wt];le||(le=new tr,m[Wt]=le);let Xt=f.getCameraImage(Wt);le.sourceTexture=Xt}}}}for(let ot=0;ot<E.length;ot++){let gt=b[ot],rt=E[ot];gt!==null&&rt!==void 0&&rt.update(gt,Z,c||a)}tt&&tt(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),_=null}let St=new Du;St.setAnimationLoop(at),this.setAnimationLoop=function(B){tt=B},this.dispose=function(){}}},l_=new oe,Hu=new Ft;Hu.set(-1,0,0,0,1,0,0,0,1);function c_(s,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,rc(s)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function i(d,m,v,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),_(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?o(d,m,v,w):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===ke&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===ke&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,y=v.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Hu),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function o(d,m,v,w){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=w*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ke&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function h_(s,t,e,n){let i={},r={};function a(v,w){let y=w.program;n.uniformBlockBinding(v,y,i[v.id])}function l(v,w){let y=i[v.id];y===void 0&&(_(v),y=o(v),i[v.id]=y,v.addEventListener("dispose",d));let E=w.program;n.updateUBOMapping(v,E);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function o(v){let w=s.createBuffer(),y=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(v){let w=i[v.id],y=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,g=y.length;b<g;b++){let T=y[b];if(Array.isArray(T))for(let D=0,C=T.length;D<C;D++)h(T[D],b,D,E);else h(T,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,w,y,E){if(u(v,w,y,E)===!0){let b=v.__offset,g=v.value;if(Array.isArray(g)){let T=0;for(let D=0;D<g.length;D++){let C=g[D],U=x(C,!0);f(C,v.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function f(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function u(v,w,y,E){let b=v.value,g=w+"_"+y;if(Array.isArray(b)){E[g]===void 0&&(E[g]=[]);let T=E[g],D=!1;for(let C=0;C<b.length;C++)p(b[C],T,C)===!0&&(D=!0);return D}return p(b,E,g)}function p(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let E=w[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function _(v){let w=v.uniforms,y=0,E=16;for(let g=0,T=w.length;g<T;g++){let D=Array.isArray(w[g])?w[g]:[w[g]];for(let C=0,U=D.length;C<U;C++){let P=D[C],R=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(w[g])||Array.isArray(P.value),k=y;for(let F=0,K=R.length;F<K;F++){let O=R[F],q=x(O,I),tt=y%E,at=tt%q.boundary,St=tt+at;y+=at,St!==0&&E-St<q.storage&&(y+=E-St),F===0&&(k=y),y+=q.storage}let G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((y-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let b=y%E;return b>0&&(y+=E-b),v.__size=y,v.__cache={},this}function x(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(v){let w=v.target;w.removeEventListener("dispose",d),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:l,dispose:m}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function f_(){return Vn===null&&(Vn=new va(u_,16,16,Ti,wn),Vn.name="DFG_LUT",Vn.minFilter=ze,Vn.magFilter=ze,Vn.wrapS=In,Vn.wrapT=In,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var Ao=class{constructor(t={}){let{canvas:e=nu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=je}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=p,d=new Set([Va,Ga,ka]),m=new Set([je,Tn,Ps,Ji,Ba,za]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,g=[],T=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,P=null,R=null,I=null,k=null;this._outputColorSpace=Je;let G=0,F=0,K=null,O=-1,q=null,tt=new ee,at=new ee,St=null,B=new $t(0),Z=0,ot=e.width,gt=e.height,rt=1,Mt=null,Zt=null,Rt=new ee(0,0,ot,gt),Wt=new ee(0,0,ot,gt),le=!1,Xt=new qi,Ee=new ya,de=!1,nn=!1,ce=new oe,gn=new W,Ae=new ee,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},sn=!1;function rn(){return K===null?rt:1}let z=n;function an(S,N){return e.getContext(S,N)}let he,ue,ut,ve,Pt,Bt,A,M,V,et,j,ct,ft,$,Q,ht,bt,L,J,nt,lt,mt,_t;try{let S={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",xt,!1),z===null){let N="webgl2";if(z=an(N,S),z===null)throw an(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(S){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Lt("WebGLRenderer: "+S.message),S}function It(){he=new bg(z),he.init(),lt=new r_(z,he),ue=new fg(z,he,t,lt),ut=new i_(z,he),ue.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),R=z.createFramebuffer(),I=z.createFramebuffer(),k=z.createFramebuffer(),ve=new Eg(z),Pt=new H0,Bt=new s_(z,he,ut,Pt,ue,lt,ve),A=new Sg(C),M=new wd(z),mt=new hg(z,M),V=new Tg(z,M,ve,mt),et=new Rg(z,V,M,mt,ve),L=new Ag(z,ue,Bt),Q=new dg(Pt),j=new V0(C,A,he,ue,mt,Q),ct=new c_(C,Pt),ft=new X0,$=new $0(he),bt=new cg(C,A,ut,et,_,o),ht=new n_(C,et,ue),_t=new h_(z,ve,ue,ut),J=new ug(z,he,ve),nt=new wg(z,he,ve),ve.programs=j.programs,C.capabilities=ue,C.extensions=he,C.properties=Pt,C.renderLists=ft,C.shadowMap=ht,C.state=ut,C.info=ve}x!==je&&(D=new Pg(x,e.width,e.height,l,i,r));let it=new vc(C,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(S){S===void 0||S===rt||(rt=S,this.setSize(ot,gt,!1))},this.getSize=function(S){return S.set(ot,gt)},this.setSize=function(S,N,Y=!0){if(it.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=S,gt=N,e.width=Math.floor(S*rt),e.height=Math.floor(N*rt),Y===!0&&(e.style.width=S+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(ot*rt,gt*rt).floor()},this.setDrawingBufferSize=function(S,N,Y){ot=S,gt=N,rt=Y,e.width=Math.floor(S*Y),e.height=Math.floor(N*Y),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===je){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(tt)},this.getViewport=function(S){return S.copy(Rt)},this.setViewport=function(S,N,Y,H){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,N,Y,H),ut.viewport(tt.copy(Rt).multiplyScalar(rn()).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,N,Y,H){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,N,Y,H),ut.scissor(at.copy(Wt).multiplyScalar(rn()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(S){ut.setScissorTest(le=S)},this.setOpaqueSort=function(S){Mt=S},this.setTransparentSort=function(S){Zt=S},this.getClearColor=function(S){return S.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Y=!0){let H=0;if(S){let X=!1;if(K!==null){let dt=K.texture.format;X=d.has(dt)}if(X){let dt=K.texture.type,Tt=m.has(dt),pt=bt.getClearColor(),yt=bt.getClearAlpha(),Ct=pt.r,Nt=pt.g,qt=pt.b;Tt?(v[0]=Ct,v[1]=Nt,v[2]=qt,v[3]=yt,z.clearBufferuiv(z.COLOR,0,v)):(w[0]=Ct,w[1]=Nt,w[2]=qt,w[3]=yt,z.clearBufferiv(z.COLOR,0,w))}else H|=z.COLOR_BUFFER_BIT}N&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),D!==null&&D.dispose(),bt.dispose(),ft.dispose(),$.dispose(),Bt.dispose(),Pt.dispose(),A.dispose(),et.dispose(),V.dispose(),mt.dispose(),_t.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Yc),it.removeEventListener("sessionend",Kc),Di.stop()};function zt(S){S.preventDefault(),Ys("WebGLRenderer: Context Lost."),U=!0}function At(){Ys("WebGLRenderer: Context Restored."),U=!1;let S=ve.autoReset,N=ht.enabled,Y=ht.autoUpdate,H=ht.needsUpdate,X=ht.type;It(),ve.autoReset=S,ht.enabled=N,ht.autoUpdate=Y,ht.needsUpdate=H,ht.type=X}function xt(S){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){let N=S.target;N.removeEventListener("dispose",kt),ge(N)}function ge(S){_n(S),Pt.remove(S)}function _n(S){let N=Pt.get(S).programs;N!==void 0&&(N.forEach(function(Y){j.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Y,H,X,dt){N===null&&(N=Ye);let Tt=X.isMesh&&X.matrixWorld.determinantAffine()<0,pt=Bf(S,N,Y,H,X);ut.setMaterial(H,Tt);let yt=Y.index,Ct=1;if(H.wireframe===!0){if(yt=V.getWireframeAttribute(Y),yt===void 0)return;Ct=2}let Nt=Y.drawRange,qt=Y.attributes.position,Et=Nt.start*Ct,Ht=(Nt.start+Nt.count)*Ct;dt!==null&&(Et=Math.max(Et,dt.start*Ct),Ht=Math.min(Ht,(dt.start+dt.count)*Ct)),yt!==null?(Et=Math.max(Et,0),Ht=Math.min(Ht,yt.count)):qt!=null&&(Et=Math.max(Et,0),Ht=Math.min(Ht,qt.count));let pe=Ht-Et;if(pe<0||pe===1/0)return;mt.setup(X,H,pt,Y,yt);let ie,ne=J;if(yt!==null&&(ie=M.get(yt),ne=nt,ne.setIndex(ie)),X.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*rn()),ne.setMode(z.LINES)):ne.setMode(z.TRIANGLES);else if(X.isLine){let Ce=H.linewidth;Ce===void 0&&(Ce=1),ut.setLineWidth(Ce*rn()),X.isLineSegments?ne.setMode(z.LINES):X.isLineLoop?ne.setMode(z.LINE_LOOP):ne.setMode(z.LINE_STRIP)}else X.isPoints?ne.setMode(z.POINTS):X.isSprite&&ne.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(he.get("WEBGL_multi_draw"))ne.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ce=X._multiDrawStarts,wt=X._multiDrawCounts,Oe=X._multiDrawCount,Qt=yt?M.get(yt).bytesPerElement:1,Ni=Pt.get(H).currentProgram.getUniforms();for(let Pe=0;Pe<Oe;Pe++)Ni.setValue(z,"_gl_DrawID",Pe),ne.render(Ce[Pe]/Qt,wt[Pe])}else if(X.isInstancedMesh)ne.renderInstances(Et,pe,X.count);else if(Y.isInstancedBufferGeometry){let Ce=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,wt=Math.min(Y.instanceCount,Ce);ne.renderInstances(Et,pe,wt)}else ne.render(Et,pe)};function qc(S,N,Y,H){P!==null&&S.isNodeMaterial&&P.setObject(H,S),de===!0&&Q.setState(S,Y,!1),S.transparent===!0&&S.side===We&&S.forceSinglePass===!1?(S.side=ke,S.needsUpdate=!0,Bs(S,N,H),S.side=Bn,S.needsUpdate=!0,Bs(S,N,H),S.side=We):Bs(S,N,H)}this.compile=function(S,N,Y=null){Y===null&&(Y=S),P!==null&&P.renderStart(S,N,Y),b=$.get(Y),b.init(N),T.push(b),Y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),S!==Y&&S.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),nn=this.localClippingEnabled,de=Q.init(this.clippingPlanes,nn),de===!0&&Q.setGlobalState(this.clippingPlanes,N),P!==null&&ht.render(b.state.shadowsArray,Y,N);let H=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let dt=X.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let pt=dt[Tt];qc(pt,Y,N,X),H.add(pt)}else qc(dt,Y,N,X),H.add(dt)}),b=T.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(S,N,Y=null){let H=this.compile(S,N,Y);return new Promise(X=>{function dt(){if(H.forEach(function(Tt){let yt=Pt.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&H.delete(Tt)}),H.size===0){X(S);return}setTimeout(dt,10)}he.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let el=null;function Ff(S){el&&el(S)}function Yc(){Di.stop()}function Kc(){Di.start()}let Di=new Du;Di.setAnimationLoop(Ff),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(S){el=S,it.setAnimationLoop(S),S===null?Di.stop():Di.start()},it.addEventListener("sessionstart",Yc),it.addEventListener("sessionend",Kc),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;P!==null&&P.renderStart(S,N);let Y=it.enabled===!0&&it.isPresenting===!0,H=D!==null&&(K===null||Y)&&D.begin(C,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,K),b=$.get(S,T.length),b.init(N),b.state.textureUnits=Bt.getTextureUnits(),T.push(b),ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ee.setFromArrayCamera(N):Xt.setFromProjectionMatrix(ce,ln,N.reversedDepth),nn=this.localClippingEnabled,de=Q.init(this.clippingPlanes,nn),E=ft.get(S,g.length),E.init(),g.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Tt=C.xr.getDepthSensingMesh();Tt!==null&&nl(Tt,N,-1/0,C.sortObjects)}nl(S,N,0,C.sortObjects),E.finish(),P!==null&&P.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(Mt,Zt),sn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,sn&&bt.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),de===!0&&Q.beginShadows();let X=b.state.shadowsArray;if(ht.render(X,S,N),de===!0&&Q.endShadows(),(H&&D.hasRenderPass())===!1){let Tt=E.opaque,pt=E.transmissive;if(b.setupLights(),N.isArrayCamera){let yt=N.cameras;if(pt.length>0)for(let Ct=0,Nt=yt.length;Ct<Nt;Ct++){let qt=yt[Ct];Jc(Tt,pt,S,qt)}sn&&bt.render(S);for(let Ct=0,Nt=yt.length;Ct<Nt;Ct++){let qt=yt[Ct];Zc(E,S,qt,qt.viewport)}}else pt.length>0&&Jc(Tt,pt,S,N),sn&&bt.render(S),Zc(E,S,N)}K!==null&&F===0&&(Bt.updateMultisampleRenderTarget(K),Bt.updateRenderTargetMipmap(K)),H&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),mt.resetDefaultState(),O=-1,q=null,T.pop(),T.length>0?(b=T[T.length-1],Bt.setTextureUnits(b.state.textureUnits),de===!0&&Q.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,P!==null&&P.renderEnd()};function nl(S,N,Y,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Tt=N.isArrayCamera?Ee:Xt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){H&&Ae.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ce);let pt=et.update(S),yt=S.material;yt.visible&&E.push(S,pt,yt,Y,Ae.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Tt=N.isArrayCamera?Ee:Xt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){let pt=et.update(S),yt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ae.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ae.copy(pt.boundingSphere.center)),Ae.applyMatrix4(S.matrixWorld).applyMatrix4(ce)),Array.isArray(yt)){let Ct=pt.groups;for(let Nt=0,qt=Ct.length;Nt<qt;Nt++){let Et=Ct[Nt],Ht=yt[Et.materialIndex];Ht&&Ht.visible&&E.push(S,pt,Ht,Y,Ae.z,Et,N)}}else yt.visible&&E.push(S,pt,yt,Y,Ae.z,null,N)}}}let dt=S.children;for(let Tt=0,pt=dt.length;Tt<pt;Tt++)nl(dt[Tt],N,Y,H)}function Zc(S,N,Y,H){let{opaque:X,transmissive:dt,transparent:Tt}=S;b.setupLightsView(Y),de===!0&&Q.setGlobalState(C.clippingPlanes,Y),H&&ut.viewport(tt.copy(H)),X.length>0&&Cr(X,N,Y),dt.length>0&&Cr(dt,N,Y),Tt.length>0&&Cr(Tt,N,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Jc(S,N,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Et=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Re(1,1,{generateMipmaps:!0,type:Et?wn:je,minFilter:Zi,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let dt=b.state.transmissionRenderTarget[H.id],Tt=H.viewport||tt;dt.setSize(Tt.z*C.transmissionResolutionScale,Tt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),yt=C.getActiveCubeFace(),Ct=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(B),Z=C.getClearAlpha(),Z<1&&C.setClearColor(16777215,.5),C.clear(),sn&&bt.render(Y);let Nt=C.toneMapping;C.toneMapping=un;let qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),de===!0&&Q.setGlobalState(C.clippingPlanes,H),Cr(S,Y,H),Bt.updateMultisampleRenderTarget(dt),Bt.updateRenderTargetMipmap(dt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Ht=0,pe=N.length;Ht<pe;Ht++){let ie=N[Ht],{object:ne,geometry:Ce,material:wt,group:Oe}=ie;if(wt.side===We&&ne.layers.test(H.layers)){let Qt=wt.side;wt.side=ke,wt.needsUpdate=!0,$c(ne,Y,H,Ce,wt,Oe),wt.side=Qt,wt.needsUpdate=!0,Et=!0}}Et===!0&&(Bt.updateMultisampleRenderTarget(dt),Bt.updateRenderTargetMipmap(dt))}C.setRenderTarget(pt,yt,Ct),C.setClearColor(B,Z),qt!==void 0&&(H.viewport=qt),C.toneMapping=Nt}function Cr(S,N,Y){let H=N.isScene===!0?N.overrideMaterial:null;for(let X=0,dt=S.length;X<dt;X++){let Tt=S[X],{object:pt,geometry:yt,group:Ct}=Tt,Nt=Tt.material;Nt.allowOverride===!0&&H!==null&&(Nt=H),pt.layers.test(Y.layers)&&$c(pt,N,Y,yt,Nt,Ct)}}function $c(S,N,Y,H,X,dt){P!==null&&X.isNodeMaterial&&P.setObject(S,X),S.onBeforeRender(C,N,Y,H,X,dt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(C,N,Y,H,S,dt),X.transparent===!0&&X.side===We&&X.forceSinglePass===!1?(X.side=ke,X.needsUpdate=!0,C.renderBufferDirect(Y,N,H,X,S,dt),X.side=Bn,X.needsUpdate=!0,C.renderBufferDirect(Y,N,H,X,S,dt),X.side=We):C.renderBufferDirect(Y,N,H,X,S,dt),S.onAfterRender(C,N,Y,H,X,dt)}function Qc(S){let N=0;for(let Y of S)Y.texture!==null&&N++;return N}function Bs(S,N,Y){N.isScene!==!0&&(N=Ye);let H=Pt.get(S),X=b.state.lights,dt=b.state.shadowsArray,Tt=X.state.version,pt=j.getParameters(S,X.state,dt,N,Y,b.state.lightProbeGridArray),yt=j.getProgramCacheKey(pt),Ct=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Nt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=A.get(S.envMap||H.environment,Nt),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ct===void 0&&(S.addEventListener("dispose",kt),Ct=new Map,H.programs=Ct,H.programVariants=new Map);let qt=Ct.get(yt);if(qt!==void 0){if(H.currentProgram===qt&&H.lightsStateVersion===Tt)return th(S,pt),qt}else pt.uniforms=j.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,Y,pt),S.onBeforeCompile(pt,C),qt=j.acquireProgram(pt,yt),Ct.set(yt,qt),H.uniforms=pt.uniforms;let Et=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Et.clippingPlanes=Q.uniform),th(S,pt),H.needsLights=kf(S),H.lightsStateVersion=Tt,H.needsLights&&(Et.ambientLightColor.value=X.state.ambient,Et.sunLights.value=X.state.sun,Et.sunLightShadows.value=X.state.sunShadow,Et.directionalLights.value=X.state.directional,Et.directionalLightShadows.value=X.state.directionalShadow,Et.spotLights.value=X.state.spot,Et.spotLightShadows.value=X.state.spotShadow,Et.rectAreaLights.value=X.state.rectArea,Et.ltc_1.value=X.state.rectAreaLTC1,Et.ltc_2.value=X.state.rectAreaLTC2,Et.pointLights.value=X.state.point,Et.pointLightShadows.value=X.state.pointShadow,Et.hemisphereLights.value=X.state.hemi,Et.sunShadowMatrix.value=X.state.sunShadowMatrix,Et.sunShadowCascade.value=X.state.sunShadowCascade,Et.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Et.spotLightMatrix.value=X.state.spotLightMatrix,Et.spotLightMap.value=X.state.spotLightMap,Et.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=Qc(b.state.lightProbeGridArray),H.currentProgram=qt,H.uniformsList=null,qt}function Of(S,N,Y,H,X){let dt=Pt.get(S),Tt=dt.currentProgram.id+","+H+","+X,pt=dt.programVariants.get(Tt);return pt===void 0?(pt=Bs(S,N,Y),dt.programVariants.set(Tt,pt)):(dt.currentProgram=pt,dt.uniformsList=null,dt.outputColorSpace=H,dt.toneMapping=X),pt}function jc(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Is.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function th(S,N){let Y=Pt.get(S);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Bf(S,N,Y,H,X){N.isScene!==!0&&(N=Ye),Bt.resetTextureUnits();let dt=N.fog,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,pt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Yt.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ct=A.get(H.envMap||Tt,yt),Nt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Et=!!Y.morphAttributes.position,Ht=!!Y.morphAttributes.normal,pe=!!Y.morphAttributes.color,ie=un;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ie=C.toneMapping);let ne=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ce=ne!==void 0?ne.length:0,wt=Pt.get(H),Oe=b.state.lights;if(de===!0&&(nn===!0||S!==q)){let re=S===q&&H.id===O;Q.setState(H,S,re)}let Qt=!1,Ni=!1;H.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Oe.state.version||X.isBatchedMesh&&wt.batching===!1||!X.isBatchedMesh&&wt.batching===!0||X.isBatchedMesh&&wt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&wt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&wt.instancing===!1||!X.isInstancedMesh&&wt.instancing===!0||X.isSkinnedMesh&&wt.skinning===!1||!X.isSkinnedMesh&&wt.skinning===!0||X.isInstancedMesh&&wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&wt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&wt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&wt.instancingMorph===!1&&X.morphTexture!==null||wt.envMap!==Ct||H.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==qt||wt.morphTargets!==Et||wt.morphNormals!==Ht||wt.morphColors!==pe||wt.morphTargetsCount!==Ce||wt.numLightProbeGrids!==Qc(b.state.lightProbeGridArray)?Qt=!0:(wt.outputColorSpace!==pt||wt.toneMapping!==ie)&&(Ni=!0):(Qt=!0,wt.__version=H.version);let Pe=wt.currentProgram;(Qt===!0||Ni===!0)&&(Pe=Ni===!0?Of(H,N,X,pt,ie):Bs(H,N,X),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Pe,wt));let Pr=!1,ui=!1,Ui=!1,Jt=Pe.getUniforms(),we=wt.uniforms;if(ut.useProgram(Pe.program)&&(Pr=!0,ui=!0,Ui=!0),H.id!==O&&(O=H.id,ui=!0),Pr||q!==S){ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Jt.setValue(z,"projectionMatrix",S.projectionMatrix),Jt.setValue(z,"viewMatrix",S.matrixWorldInverse);let ye=Jt.map.cameraPosition;ye!==void 0&&ye.setValue(z,gn.setFromMatrixPosition(S.matrixWorld)),ue.logarithmicDepthBuffer&&Jt.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Jt.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),q!==S&&(q=S,ui=!0,Ui=!0)}if(wt.needsLights&&(Oe.state.sunShadowMap.length>0&&Jt.setValue(z,"sunShadowMap",Oe.state.sunShadowMap,Bt),Oe.state.directionalShadowMap.length>0&&Jt.setValue(z,"directionalShadowMap",Oe.state.directionalShadowMap,Bt),Oe.state.spotShadowMap.length>0&&Jt.setValue(z,"spotShadowMap",Oe.state.spotShadowMap,Bt),Oe.state.pointShadowMap.length>0&&Jt.setValue(z,"pointShadowMap",Oe.state.pointShadowMap,Bt)),X.isSkinnedMesh){Jt.setOptional(z,X,"bindMatrix"),Jt.setOptional(z,X,"bindMatrixInverse");let re=X.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),Jt.setValue(z,"boneTexture",re.boneTexture,Bt))}X.isBatchedMesh&&(Jt.setOptional(z,X,"batchingTexture"),Jt.setValue(z,"batchingTexture",X._matricesTexture,Bt),Jt.setOptional(z,X,"batchingIdTexture"),Jt.setValue(z,"batchingIdTexture",X._indirectTexture,Bt),Jt.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Jt.setValue(z,"batchingColorTexture",X._colorsTexture,Bt));let xn=Y.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&L.update(X,Y,Pe),(ui||wt.receiveShadow!==X.receiveShadow)&&(wt.receiveShadow=X.receiveShadow,Jt.setValue(z,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(we.envMapIntensity.value=N.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=f_()),ui){if(Jt.setValue(z,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&zf(we,Ui),dt&&H.fog===!0&&ct.refreshFogUniforms(we,dt),ct.refreshMaterialUniforms(we,H,rt,gt,b.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let re=y,ye=0;for(let Rn of b.state.lightProbeGridArray)Rn.texture!==null&&(re.textures[ye]=Rn.texture,re.min[ye]=Rn.boundingBox.min,re.max[ye]=Rn.boundingBox.max,re.resolution[ye]=Rn.resolution,re.intensity[ye]=Rn.intensity,ye++);for(let Rn in re)re[Rn].length=ye;we.probesSH.value=re.textures,we.probesMin.value=re.min,we.probesMax.value=re.max,we.probesResolution.value=re.resolution,we.probesIntensity.value=re.intensity}Is.upload(z,jc(wt),we,Bt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Is.upload(z,jc(wt),we,Bt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Jt.setValue(z,"center",X.center),Jt.setValue(z,"modelViewMatrix",X.modelViewMatrix),Jt.setValue(z,"normalMatrix",X.normalMatrix),Jt.setValue(z,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let re=H.uniformsGroups;for(let ye=0,Rn=re.length;ye<Rn;ye++){let nh=re[ye];_t.update(nh,Pe),_t.bind(nh,Pe)}}return Pe}function zf(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function kf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,N,Y){let H=Pt.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Pt.get(S.texture).__webglTexture=N,Pt.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let Y=Pt.get(S);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Y=0){K=S,G=N,F=Y;let H=null,X=!1,dt=!1;if(S){let pt=Pt.get(S);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(z.FRAMEBUFFER,pt.__webglFramebuffer),tt.copy(S.viewport),at.copy(S.scissor),St=S.scissorTest,ut.viewport(tt),ut.scissor(at),ut.setScissorTest(St),O=-1;return}else if(pt.__webglFramebuffer===void 0)Bt.setupRenderTarget(S);else if(pt.__hasExternalTextures)Bt.rebindTextures(S,Pt.get(S.texture).__webglTexture,Pt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Nt=S.depthTexture;if(pt.__boundDepthTexture!==Nt){if(Nt!==null&&Pt.has(Nt)&&(S.width!==Nt.image.width||S.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(S)}}let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Ct=Pt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?H=Ct[N][Y]:H=Ct[N],X=!0):S.samples>0&&Bt.useMultisampledRTT(S)===!1?H=Pt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ct)?H=Ct[Y]:H=Ct,tt.copy(S.viewport),at.copy(S.scissor),St=S.scissorTest}else tt.copy(Rt).multiplyScalar(rt).round(),at.copy(Wt).multiplyScalar(rt).round(),St=le;if(Y!==0&&(H=R),ut.bindFramebuffer(z.FRAMEBUFFER,H)&&ut.drawBuffers(S,H),ut.viewport(tt),ut.scissor(at),ut.setScissorTest(St),X){let pt=Pt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,Y)}else if(dt){let pt=N;for(let yt=0;yt<S.textures.length;yt++){let Ct=Pt.get(S.textures[yt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,Y,pt)}}else if(S!==null&&Y!==0){let pt=Pt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,Y)}O=-1};function eh(S){let N=Pt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=ue.textureFormatReadable(S.format),N.__typeReadable=ue.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,Y,H,X,dt,Tt,pt=0){if(!(S&&S.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ct=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,yt);try{let Nt=S.textures[pt],qt=Nt.format,Et=Nt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let Ht=eh(Nt);if(Ht.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&Y>=0&&Y<=S.height-X&&z.readPixels(N,Y,H,X,lt.convert(qt),lt.convert(Et),dt)}finally{ut.bindFramebuffer(z.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,N,Y,H,X,dt,Tt,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(N>=0&&N<=S.width-H&&Y>=0&&Y<=S.height-X){let Ct=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,yt);let Nt=S.textures[pt],qt=Nt.format,Et=Nt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let Ht=eh(Nt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pe),z.bufferData(z.PIXEL_PACK_BUFFER,dt.byteLength,z.STREAM_READ),z.readPixels(N,Y,H,X,lt.convert(qt),lt.convert(Et),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(z.READ_FRAMEBUFFER,Ct);let ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await su(z,ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,dt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(pe),z.deleteSync(ie),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Y=0){let H=Math.pow(2,-Y),X=Math.floor(S.image.width*H),dt=Math.floor(S.image.height*H),Tt=N!==null?N.x:0,pt=N!==null?N.y:0;Bt.setTexture2D(S,0),ut.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Tt,pt,X,dt),ut.unbindTexture()},this.copyTextureToTexture=function(S,N,Y=null,H=null,X=0,dt=0){let Tt,pt,yt,Ct,Nt,qt,Et,Ht,pe,ie=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(Y!==null)Tt=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,Ct=Y.min.x,Nt=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{let Jt=Math.pow(2,-X);Tt=Math.floor(S.width*Jt),pt=Math.floor(S.height*Jt),S.isDataArrayTexture?yt=ie.depth:S.isData3DTexture?yt=Math.floor(ie.depth*Jt):yt=1,Ct=0,Nt=0,qt=0}H!==null?(Et=H.x,Ht=H.y,pe=H.z):(Et=0,Ht=0,pe=0);let ne=lt.convert(N.format),Ce=lt.convert(N.type),wt;N.isData3DTexture?(Bt.setTexture3D(N,0),wt=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Bt.setTexture2DArray(N,0),wt=z.TEXTURE_2D_ARRAY):(Bt.setTexture2D(N,0),wt=z.TEXTURE_2D),ut.activeTexture(z.TEXTURE0),ut.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let Oe=ut.getParameter(z.UNPACK_ROW_LENGTH),Qt=ut.getParameter(z.UNPACK_IMAGE_HEIGHT),Ni=ut.getParameter(z.UNPACK_SKIP_PIXELS),Pe=ut.getParameter(z.UNPACK_SKIP_ROWS),Pr=ut.getParameter(z.UNPACK_SKIP_IMAGES);ut.pixelStorei(z.UNPACK_ROW_LENGTH,ie.width),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ie.height),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,Ct),ut.pixelStorei(z.UNPACK_SKIP_ROWS,Nt),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,qt);let ui=S.isDataArrayTexture||S.isData3DTexture,Ui=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let Jt=Pt.get(S),we=Pt.get(N),xn=Pt.get(Jt.__renderTarget),re=Pt.get(we.__renderTarget);ut.bindFramebuffer(z.READ_FRAMEBUFFER,xn.__webglFramebuffer),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ye=0;ye<yt;ye++)ui&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.get(S).__webglTexture,X,qt+ye),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,dt,pe+ye)),z.blitFramebuffer(Ct,Nt,Ct+Tt,Nt+pt,Et,Ht,Et+Tt,Ht+pt,z.DEPTH_BUFFER_BIT,z.NEAREST);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Pt.has(S)){let Jt=Pt.get(S),we=Pt.get(N);ut.bindFramebuffer(z.READ_FRAMEBUFFER,I),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let xn=0;xn<yt;xn++)ui?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Jt.__webglTexture,X,qt+xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Jt.__webglTexture,X),Ui?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.__webglTexture,dt,pe+xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,we.__webglTexture,dt),X!==0?z.blitFramebuffer(Ct,Nt,Ct+Tt,Nt+pt,Et,Ht,Et+Tt,Ht+pt,z.COLOR_BUFFER_BIT,z.NEAREST):Ui?z.copyTexSubImage3D(wt,dt,Et,Ht,pe+xn,Ct,Nt,Tt,pt):z.copyTexSubImage2D(wt,dt,Et,Ht,Ct,Nt,Tt,pt);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ui?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(wt,dt,Et,Ht,pe,Tt,pt,yt,ne,Ce,ie.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(wt,dt,Et,Ht,pe,ie.width,ie.height,yt,ne,ie.data):z.texSubImage3D(wt,dt,Et,Ht,pe,Tt,pt,yt,ne,Ce,ie):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,dt,Et,Ht,Tt,pt,ne,Ce,ie.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,dt,Et,Ht,ie.width,ie.height,ne,ie.data):z.texSubImage2D(z.TEXTURE_2D,dt,Et,Ht,Tt,pt,ne,Ce,ie);ut.pixelStorei(z.UNPACK_ROW_LENGTH,Oe),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,Ni),ut.pixelStorei(z.UNPACK_SKIP_ROWS,Pe),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,Pr),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(wt),ut.unbindTexture()},this.initRenderTarget=function(S){Pt.get(S).__webglFramebuffer===void 0&&Bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Bt.setTextureCube(S,0):S.isData3DTexture?Bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Bt.setTexture2DArray(S,0):Bt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){G=0,F=0,K=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Wu=`precision highp float;precision highp int;precision highp sampler3D;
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
gl_Position=projectionMatrix*(viewMatrix*w);}`,Xu=`precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler3D;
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
vec2 huong(vec3 r,vec3 a,vec3 b,vec3 c){vec3 q=(mix(a,b,step(0.,r))-vP)/(r+vec3(equal(r,vec3(0.)))*1e-5);vec3 d=normalize(vP+r*max(min(min(q.x,q.y),q.z),0.)-c);return vec2(atan(d.x,-d.z)*.15915494+.5,acos(clamp(d.y,-1.,1.))*.31830989);}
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
}`,qu=`precision highp float;in vec2 aP;in vec4 aO;in vec3 aM;uniform mat4 viewMatrix,projectionMatrix;uniform vec4 uQ;out vec2 p;out vec3 c;out float rc;
void main(){vec4 v=viewMatrix*vec4(aO.xyz,1.);float b=abs(aO.w),z=-v.z,r=max(b*uQ.x,uQ.y*z),k=clamp(b*uQ.x/(uQ.y*z),0.,1.);rc=aO.w<0.?-1.:(b+.0008*z)/r;v.xyz*=1.-min(.1,aO.w<0.?1.4*b:.5*b)/max(z,.1); /* b\xE1n k\xEDnh \xE2m: \u0111\xE8n sao, \u0111\xE8n l\u1ED3ng, ch\u1EC9 c\xF3 qu\u1EA7ng, kh\xF4ng c\xF3 l\xF5i */v.xy+=aP*r;p=aP;c=aM*uQ.z*mix(.35,1.,k)*smoothstep(uQ.w,uQ.w*.5,z);gl_Position=z<.15?vec4(2.,2.,2.,1.):projectionMatrix*v;}`,Yu="precision highp float;in vec2 p;in vec3 c;in float rc;out vec4 o;void main(){float d=dot(p,p);if(d>1.)discard;float g=exp(-5.5*d)-.0041,e=sqrt(d);if(rc<0.)g*=smoothstep(.12,.5,e);float l=rc<0.?0.:1.-smoothstep(rc-.5*fwidth(e)-.12*rc,rc+.5*fwidth(e)+.12*rc,e);o=vec4(c*g+l*mix(vec3(1.,.95,.86),vec3(1.),.3)*step(.001,c.r),0.);}",Ku="precision highp float;in vec4 aP;uniform mat4 modelMatrix,viewMatrix,projectionMatrix,uGm;out vec4 q;void main(){vec4 w=modelMatrix*vec4(aP.xyz,1.);q=uGm*w;gl_Position=projectionMatrix*viewMatrix*w;}",Zu="precision highp float;in vec4 q;uniform sampler2D tG;uniform float uCoG;out vec4 o;void main(){vec3 c=uCoG>.5?texture(tG,q.xy/q.w*.5+.5).rgb:vec3(.2,.17,.14);o=vec4(c*vec3(.93,.95,.93)+.012,1.);}",Ju="precision highp float;in vec2 aP;uniform mat4 viewMatrix;uniform vec2 uK;out vec3 d;void main(){d=transpose(mat3(viewMatrix))*vec3(aP*uK,-1.);gl_Position=vec4(aP,1.,1.);}",$u=`precision highp float;precision highp sampler3D;in vec3 d;out vec4 o;uniform sampler2D tTroi;uniform float uTr,uTv;uniform sampler3D tLut;uniform mat3 uWB;uniform vec3 uLs;
void main(){vec3 n=normalize(d);vec3 c=textureLod(tTroi,vec2(.5-atan(-n.z,n.x)*.15915494,min((.5-asin(clamp(n.y,-1.,1.))*.31830989)/uTv,.998)),0.).rgb*uTr;c=clamp((log2(max(uWB*c,0.)+uLs.x)-uLs.y)*uLs.z,0.,1.);
o=vec4(textureLod(tLut,c*(32./33.)+.5/33.,0.).rgb+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}`,Qu="precision highp float;in vec3 aP;in vec2 aU;uniform mat4 viewMatrix,projectionMatrix;out vec2 u;void main(){u=aU;gl_Position=projectionMatrix*viewMatrix*vec4(aP,1.);}",ju="precision highp float;in vec2 u;out vec4 o;uniform sampler2D tL;uniform float uM;void main(){vec3 c=texture(tL,u).rgb;o=vec4(c*c*uM,0.);}",tf="precision highp float;in vec2 aP;void main(){gl_Position=vec4(aP,0.,1.);}",ef=`precision highp float;uniform sampler2D tA;uniform vec4 uC;uniform vec2 uS;out vec4 o;
void main(){if(uS.x>=1.){o=vec4(texelFetch(tA,ivec2(gl_FragCoord.xy),0).rgb,1.);return;}vec2 p=gl_FragCoord.xy*uS,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,m=uC.xy-.5,a=clamp((c-1.),vec2(.5),m)*uC.zw,b=clamp(c+w2/w,vec2(.5),m)*uC.zw,d=clamp(c+2.,vec2(.5),m)*uC.zw;
vec3 q=texture(tA,b).rgb,x0=texture(tA,vec2(a.x,b.y)).rgb,x1=texture(tA,vec2(d.x,b.y)).rgb,y0=texture(tA,vec2(b.x,a.y)).rgb,y1=texture(tA,vec2(b.x,d.y)).rgb;
vec3 t=q*w.x*w.y+x0*w0.x*w.y+x1*w3.x*w.y+y0*w.x*w0.y+y1*w.x*w3.y;t/=w.x*w.y+(w0.x+w3.x)*w.y+w.x*(w0.y+w3.y);
o=vec4(clamp(t,min(q,min(min(x0,x1),min(y0,y1))),max(q,max(max(x0,x1),max(y0,y1)))),1.);}`;var ji=s=>new Uint8Array(s);function d_(s,t){let e=ji(t),n=0,i=0,r=0,a=0,l,o=u=>{for(;a<u;)r|=(s[n++]|0)<<a,a+=8},c=u=>{o(u);let p=r&(1<<u)-1;return r>>>=u,a-=u,p},h=u=>{let p=Math.max(1,...u),_=new Uint16Array(1<<p);for(let x=1,d=0;x<=p;x++,d<<=1)for(let m=0;m<u.length;m++)if(u[m]==x){let v=0;for(let w=0;w<x;w++)v|=(d>>w&1)<<x-1-w;for(;v<1<<p;v+=1<<x)_[v]=m<<4|x;d++}return{m:p,T:_}},f=u=>{o(u.m);let p=u.T[r&(1<<u.m)-1];return r>>>=p&15,a-=p&15,p>>4};do{l=c(1);let u=c(2);if(!u){n-=a>>3,r=a=0;let x=s[n]|s[n+1]<<8;e.set(s.subarray(n+4,n+4+x),i),n+=4+x,i+=x;continue}let p,_;if(u==1)p=h(Array.from({length:288},(x,d)=>d<144?8:d<256?9:d<280?7:8)),_=h(Array(30).fill(5));else{let x=c(5)+257,d=c(5)+1,m=c(4)+4,v=Array(19).fill(0);for(let E=0;E<m;E++)v[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][E]]=c(3);let w=h(v),y=[];for(;y.length<x+d;){let E=f(w);if(E<16)y.push(E);else{let b=E==16?y[y.length-1]:0;for(let g=E==16?3+c(2):E==17?3+c(3):11+c(7);g--;)y.push(b)}}p=h(y.slice(0,x)),_=h(y.slice(x))}for(let x;(x=f(p))!=256;){if(x<256){e[i++]=x;continue}x-=257;let d=x<8?x+3:x==28?258:0;if(!d){let w=(x>>2)-1;d=(4+(x&3)<<w)+3+c(w)}let m=f(_),v=m+1;if(m>3){let w=(m>>1)-1;v=(2+(m&1)<<w)+1+c(w)}for(;d--;i++)e[i]=e[i-v]}}while(!l);return e}async function nf(s,t){try{return ji(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}catch{return d_(ji(s),t)}}async function Mc(s){if(s.b)return s.b;for(let t=0;;t++)try{let e=await fetch(s.f);if(!e.ok)throw new Error(e.status);return await e.arrayBuffer()}catch(e){if(t||/^4/.test(e.message))throw e;await new Promise(n=>setTimeout(n,600))}}function _r(s,t,e,n,i,r){let a=r?65535:255;for(let l=0;l<n;l++){let o=0;if(r)for(let c=0;c<e;c++){let h=s[t+c]|s[t+e+c]<<8;o=o+(h&1?-(h+1>>1):h>>1)&a,i[c*n+l]=o}else for(let c=0;c<e;c++){let h=s[t+c];o=o+(h&1?-(h+1>>1):h>>1)&a,i[c*n+l]=o}t+=e*(r?2:1)}return t}async function p_(s){let t=await nf(await Mc(s),s.n),e=[],n=new Map;for(let i of s.lo){let r=n.get(i.o);if(!r){let l=i.nv,o=i.o;r={P:new Int16Array(l*4),N:new Int8Array(l*4),U:new Int16Array(l*2)},o=_r(t,o,l,4,r.P,1);{let u=new Int8Array(l*3);o=_r(t,o,l,3,u);for(let p=0;p<l;p++){let _=u[p*3]/127,x=u[p*3+1]/127,d=1-Math.abs(_)-Math.abs(x);if(d<0){let v=_;_=(1-Math.abs(x))*(v>=0?1:-1),x=(1-Math.abs(v))*(x>=0?1:-1)}let m=127/Math.hypot(_,x,d);r.N[p*4]=_*m,r.N[p*4+1]=x*m,r.N[p*4+2]=d*m,r.N[p*4+3]=u[p*3+2]}}o=_r(t,o,l,2,r.U,1),i.k=="T"&&(r.L=new Uint16Array(l*2),o=_r(t,o,l,2,r.L,1)),(i.k=="V"||i.cm)&&(r.S=ji(l*4),o=_r(t,o,l,4,r.S));let c=i.ni+(i.n1||0)+(i.n2||0),h=r.I=l>65535?new Uint32Array(c):new Uint16Array(c),f=0;for(let u=0;u<c;u++){let p=t[o+u]|t[o+c+u]<<8|t[o+2*c+u]<<16;h[u]=f-p,p||f++}n.set(i.o,r)}let a={...r,o:i.o};i.ow!=null&&(a.W=new Float32Array(t.slice(i.ow,i.ow+i.lap*48).buffer),i.mc&&(a.MC=t.slice(i.ow+i.lap*48,i.ow+i.lap*52))),e.push(a)}return e}var wi=Float32Array.from({length:256},(s,t)=>{let e=t/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),yc=new Uint8Array(4097);for(let s=0;s<=4096;s++){let t=s/4096;yc[s]=Math.round(255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055))}var m_=(s,t)=>self.OffscreenCanvas?new OffscreenCanvas(s,t):Object.assign(document.createElement("canvas"),{width:s,height:t});async function g_(s){let t=new Blob([await Mc(s)],{type:"image/webp"}),e;try{e=await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{try{e=await createImageBitmap(t)}catch(c){if(!self.document)throw c;e=new Image;let h=URL.createObjectURL(t);e.src=h,await e.decode(),URL.revokeObjectURL(h)}}let n=e.width,i=e.height,r=m_(n,i),a=r.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("kh\xF4ng c\xF3 khung v\u1EBD");a.drawImage(e,0,0),e.close&&e.close();let l=a.getImageData(0,0,n,i).data;return r.width=1,{w:n,h:i,d:new Uint8Array(l.buffer)}}async function __(s){let t=await g_(s),{w:e,h:n}=t;if(s.kieu=="tam")return{w:e,h:n,muc:[t.d]};if(s.kieu=="pc"){let c=[],h=0;for(let f=0;f<s.so;f++){let u=Math.max(1,e>>f),p=Math.max(1,e>>f+1),_=ji(u*p*4);for(let x=0;x<p;x++)_.set(t.d.subarray((h+x)*e*4,(h+x)*e*4+u*4),x*u*4);h+=p,c.push(_)}return{w:e,h:e/2,muc:c}}let i=e,r=t.d;if(s.kieu==1){r=ji(i*i*4);let c=i*i,h=n/i|0,f=t.d;for(let u=0;u<c;u++)r[u*4]=f[u*4],r[u*4+1]=f[(u+c)*4],r[u*4+2]=h>2?f[(u+2*c)*4]:255,r[u*4+3]=h>3?f[(u+3*c)*4]:255}else if(s.kieu==2){r=t.d.slice(0,i*i*4);for(let c=0,h=i*i;c<h;c++)r[c*4+3]=t.d[(c+h)*4]}let a=[r],l=s.kieu!=1,o=0;if(s.kieu==2){let c=0;for(let h=3;h<r.length;h+=4)c+=r[h]>127;o=c/(i*i)}for(let c=i,h=r;c>1;){let f=c>>1,u=ji(f*f*4),p=c*4;for(let _=0;_<f;_++)for(let x=0;x<f;x++){let d=(_*2*c+x*2)*4,m=(_*f+x)*4;if(s.kieu==2){let v=h[d+3]+8,w=h[d+7]+8,y=h[d+p+3]+8,E=h[d+p+7]+8,b=v+w+y+E;for(let g=0;g<3;g++)u[m+g]=yc[(wi[h[d+g]]*v+wi[h[d+4+g]]*w+wi[h[d+p+g]]*y+wi[h[d+p+4+g]]*E)/b*4096+.5|0]}else if(l)for(let v=0;v<3;v++)u[m+v]=yc[(wi[h[d+v]]+wi[h[d+4+v]]+wi[h[d+p+v]]+wi[h[d+p+4+v]])*1024+.5|0];else for(let v=0;v<3;v++)u[m+v]=h[d+v]+h[d+4+v]+h[d+p+v]+h[d+p+4+v]+2>>2;u[m+3]=h[d+3]+h[d+7]+h[d+p+3]+h[d+p+7]+2>>2}a.push(u),h=u,c=f}if(s.kieu==2)for(let c=1;c<a.length;c++){let h=a[c],f=h.length/4,u=.25,p=6;for(let x=0;x<9;x++){let d=(u+p)/2,m=0;for(let v=3;v<h.length;v+=4)m+=h[v]*d>127;m/f>o?p=d:u=d}let _=Math.min(4,(u+p)/2);for(let x=3;x<h.length;x+=4)h[x]=Math.min(255,h[x]*_)}return{w:e,h:e,muc:a}}var Sc=async s=>s.v=="hinh"?p_(s):s.v=="anh"?__(s):nf(await Mc(s),s.n||0);var sf={mt:["quan","thang"],quan:["mt","t2","thang"],t2:["mt","quan","t3","thang"],t3:["mt","t4","t2","thang"],t4:["mt","t3"],thang:["mt","t3","t2"]},Po=["mtquan","quanmt","thangt3","t2quan","t3t4"],x_=(s,t,e)=>s<t?t:s>e?e:s,v_=()=>new Promise(s=>{let t=setTimeout(s,90);requestAnimationFrame(()=>{clearTimeout(t),s()})}),rf=new Float32Array(1),y_=new Uint32Array(rf.buffer),xr=s=>{rf[0]=s;let t=y_[0],e=t>>>16&32768,n=(t>>>23&255)-112,i=t>>>13&1023;return n<=0?n<-10?e:e|(t&8388607|8388608)>>>14-n:n>=31?e|31743:e|n<<10|i},vr=s=>{let t=s&32768?-1:1,e=s>>10&31,n=s&1023;return t*(e?2**(e-15)*(1+n/1024):2**-14*n/1024)},Io=class{constructor(t,e,{dt:n=!1,xem:i=0}={}){Object.assign(this,{cv:t,DL:e,dt:n,muc:0,vung:{},lo:[],hang:[],tai:0,dem:{},ban:!0,mat:!1,cua:{},tamMB:0,anhMB:0,hinhMB:0});let r=this.r=new Ao({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});r.outputColorSpace=Vi,r.toneMapping=un,r.setClearColor(329484,1),r.sortObjects=!0,r.info.autoReset=!0,r.setOpaqueSort((o,c)=>{let h=o.object,f=c.object;return(h.lop||0)-(f.lop||0)||(h.ct||0)-(f.ct||0)||o.material.id-c.material.id||h.xa-f.xa}),r.setTransparentSort((o,c)=>c.object.xa-o.object.xa);let a=this.gl=r.getContext();{let o=+(new URLSearchParams(self.location?.search||"").get("mau")||4),c=a.getInternalformatParameter(a.RENDERBUFFER,a.RGB8,a.SAMPLES)||[];this.mau4=Math.min(o,c[0]||0),this.mauCo=c}this.khungCo={},this.tl=1,this.mau=this.mau4,this.W=t.width,this.H=t.height,this.thang=0,a.getError();for(let o of[a.RGB8,a.RGBA8]){this.kieuMau=o;let c=this.khungMs(this.mau4);a.bindFramebuffer(a.READ_FRAMEBUFFER,c.f),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.blitFramebuffer(0,0,c.W,c.H,0,0,c.W,c.H,a.COLOR_BUFFER_BIT,a.NEAREST);let h=a.getError();if(a.bindFramebuffer(a.FRAMEBUFFER,null),this.boKhung(c),delete this.khungCo[this.mau4],!h){this.thang=1;break}}this.thang||(this.kieuMau=a.RGB8);let l=a.getExtension("EXT_texture_filter_anisotropic");this.an=l?Math.min(a.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT),+(new URLSearchParams(self.location?.search||"").get("an")||0)||(n?6:8)):0,this.AN=l,this.canh=new Wi,this.canh.matrixWorldAutoUpdate=!1,this.mayAnh=new De(60,1,.06,160),this.xem=i,this.luong(),this.khoiTaoAnh()}luong(){this.cho={},this.so=0;let t=this.dt?2:Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-2));this.tho=[],this.vong=0;try{if(!self.OffscreenCanvas)throw 0;let e=URL.createObjectURL(new Blob([`var I=e=>new Uint8Array(e);function q(e,o){let i=I(o),h=0,c=0,f=0,g=0,y,w=r=>{for(;g<r;)f|=(e[h++]|0)<<g,g+=8},n=r=>{w(r);let s=f&(1<<r)-1;return f>>>=r,g-=r,s},t=r=>{let s=Math.max(1,...r),b=new Uint16Array(1<<s);for(let a=1,l=0;a<=s;a++,l<<=1)for(let p=0;p<r.length;p++)if(r[p]==a){let u=0;for(let A=0;A<a;A++)u|=(l>>A&1)<<a-1-A;for(;u<1<<s;u+=1<<a)b[u]=p<<4|a;l++}return{m:s,T:b}},m=r=>{w(r.m);let s=r.T[f&(1<<r.m)-1];return f>>>=s&15,g-=s&15,s>>4};do{y=n(1);let r=n(2);if(!r){h-=g>>3,f=g=0;let a=e[h]|e[h+1]<<8;i.set(e.subarray(h+4,h+4+a),c),h+=4+a,c+=a;continue}let s,b;if(r==1)s=t(Array.from({length:288},(a,l)=>l<144?8:l<256?9:l<280?7:8)),b=t(Array(30).fill(5));else{let a=n(5)+257,l=n(5)+1,p=n(4)+4,u=Array(19).fill(0);for(let M=0;M<p;M++)u[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][M]]=n(3);let A=t(u),k=[];for(;k.length<a+l;){let M=m(A);if(M<16)k.push(M);else{let x=M==16?k[k.length-1]:0;for(let v=M==16?3+n(2):M==17?3+n(3):11+n(7);v--;)k.push(x)}}s=t(k.slice(0,a)),b=t(k.slice(a))}for(let a;(a=m(s))!=256;){if(a<256){i[c++]=a;continue}a-=257;let l=a<8?a+3:a==28?258:0;if(!l){let A=(a>>2)-1;l=(4+(a&3)<<A)+3+n(A)}let p=m(b),u=p+1;if(p>3){let A=(p>>1)-1;u=(2+(p&1)<<A)+1+n(A)}for(;l--;c++)i[c]=i[c-u]}}while(!y);return i}async function S(e,o){try{return I(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}catch{return q(I(e),o)}}async function L(e){if(e.b)return e.b;for(let o=0;;o++)try{let i=await fetch(e.f);if(!i.ok)throw new Error(i.status);return await i.arrayBuffer()}catch(i){if(o||/^4/.test(i.message))throw i;await new Promise(h=>setTimeout(h,600))}}function d(e,o,i,h,c,f){let g=f?65535:255;for(let y=0;y<h;y++){let w=0;if(f)for(let n=0;n<i;n++){let t=e[o+n]|e[o+i+n]<<8;w=w+(t&1?-(t+1>>1):t>>1)&g,c[n*h+y]=w}else for(let n=0;n<i;n++){let t=e[o+n];w=w+(t&1?-(t+1>>1):t>>1)&g,c[n*h+y]=w}o+=i*(f?2:1)}return o}async function N(e){let o=await S(await L(e),e.n),i=[],h=new Map;for(let c of e.lo){let f=h.get(c.o);if(!f){let y=c.nv,w=c.o;f={P:new Int16Array(y*4),N:new Int8Array(y*4),U:new Int16Array(y*2)},w=d(o,w,y,4,f.P,1);{let r=new Int8Array(y*3);w=d(o,w,y,3,r);for(let s=0;s<y;s++){let b=r[s*3]/127,a=r[s*3+1]/127,l=1-Math.abs(b)-Math.abs(a);if(l<0){let u=b;b=(1-Math.abs(a))*(u>=0?1:-1),a=(1-Math.abs(u))*(a>=0?1:-1)}let p=127/Math.hypot(b,a,l);f.N[s*4]=b*p,f.N[s*4+1]=a*p,f.N[s*4+2]=l*p,f.N[s*4+3]=r[s*3+2]}}w=d(o,w,y,2,f.U,1),c.k=="T"&&(f.L=new Uint16Array(y*2),w=d(o,w,y,2,f.L,1)),(c.k=="V"||c.cm)&&(f.S=I(y*4),w=d(o,w,y,4,f.S));let n=c.ni+(c.n1||0)+(c.n2||0),t=f.I=y>65535?new Uint32Array(n):new Uint16Array(n),m=0;for(let r=0;r<n;r++){let s=o[w+r]|o[w+n+r]<<8|o[w+2*n+r]<<16;t[r]=m-s,s||m++}h.set(c.o,f)}let g={...f,o:c.o};c.ow!=null&&(g.W=new Float32Array(o.slice(c.ow,c.ow+c.lap*48).buffer),c.mc&&(g.MC=o.slice(c.ow+c.lap*48,c.ow+c.lap*52))),i.push(g)}return i}var U=Float32Array.from({length:256},(e,o)=>{let i=o/255;return i<=.04045?i/12.92:((i+.055)/1.055)**2.4}),B=new Uint8Array(4097);for(let e=0;e<=4096;e++){let o=e/4096;B[e]=Math.round(255*(o<=.0031308?o*12.92:1.055*o**(1/2.4)-.055))}var C=(e,o)=>self.OffscreenCanvas?new OffscreenCanvas(e,o):Object.assign(document.createElement("canvas"),{width:e,height:o});async function O(e){let o=new Blob([await L(e)],{type:"image/webp"}),i;try{i=await createImageBitmap(o,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{try{i=await createImageBitmap(o)}catch(n){if(!self.document)throw n;i=new Image;let t=URL.createObjectURL(o);i.src=t,await i.decode(),URL.revokeObjectURL(t)}}let h=i.width,c=i.height,f=C(h,c),g=f.getContext("2d",{willReadFrequently:!0});if(!g)throw new Error("kh\\xF4ng c\\xF3 khung v\\u1EBD");g.drawImage(i,0,0),i.close&&i.close();let y=g.getImageData(0,0,h,c).data;return f.width=1,{w:h,h:c,d:new Uint8Array(y.buffer)}}async function T(e){let o=await O(e),{w:i,h}=o;if(e.kieu=="tam")return{w:i,h,muc:[o.d]};if(e.kieu=="pc"){let n=[],t=0;for(let m=0;m<e.so;m++){let r=Math.max(1,i>>m),s=Math.max(1,i>>m+1),b=I(r*s*4);for(let a=0;a<s;a++)b.set(o.d.subarray((t+a)*i*4,(t+a)*i*4+r*4),a*r*4);t+=s,n.push(b)}return{w:i,h:i/2,muc:n}}let c=i,f=o.d;if(e.kieu==1){f=I(c*c*4);let n=c*c,t=h/c|0,m=o.d;for(let r=0;r<n;r++)f[r*4]=m[r*4],f[r*4+1]=m[(r+n)*4],f[r*4+2]=t>2?m[(r+2*n)*4]:255,f[r*4+3]=t>3?m[(r+3*n)*4]:255}else if(e.kieu==2){f=o.d.slice(0,c*c*4);for(let n=0,t=c*c;n<t;n++)f[n*4+3]=o.d[(n+t)*4]}let g=[f],y=e.kieu!=1,w=0;if(e.kieu==2){let n=0;for(let t=3;t<f.length;t+=4)n+=f[t]>127;w=n/(c*c)}for(let n=c,t=f;n>1;){let m=n>>1,r=I(m*m*4),s=n*4;for(let b=0;b<m;b++)for(let a=0;a<m;a++){let l=(b*2*n+a*2)*4,p=(b*m+a)*4;if(e.kieu==2){let u=t[l+3]+8,A=t[l+7]+8,k=t[l+s+3]+8,M=t[l+s+7]+8,x=u+A+k+M;for(let v=0;v<3;v++)r[p+v]=B[(U[t[l+v]]*u+U[t[l+4+v]]*A+U[t[l+s+v]]*k+U[t[l+s+4+v]]*M)/x*4096+.5|0]}else if(y)for(let u=0;u<3;u++)r[p+u]=B[(U[t[l+u]]+U[t[l+4+u]]+U[t[l+s+u]]+U[t[l+s+4+u]])*1024+.5|0];else for(let u=0;u<3;u++)r[p+u]=t[l+u]+t[l+4+u]+t[l+s+u]+t[l+s+4+u]+2>>2;r[p+3]=t[l+3]+t[l+7]+t[l+s+3]+t[l+s+7]+2>>2}g.push(r),t=r,n=m}if(e.kieu==2)for(let n=1;n<g.length;n++){let t=g[n],m=t.length/4,r=.25,s=6;for(let a=0;a<9;a++){let l=(r+s)/2,p=0;for(let u=3;u<t.length;u+=4)p+=t[u]*l>127;p/m>w?s=l:r=l}let b=Math.min(4,(r+s)/2);for(let a=3;a<t.length;a+=4)t[a]=Math.min(255,t[a]*b)}return{w:i,h:i,muc:g}}var R=async e=>e.v=="hinh"?N(e):e.v=="anh"?T(e):S(await L(e),e.n||0),j=e=>{let o=new Set,i=h=>{if(h){if(ArrayBuffer.isView(h))o.add(h.buffer);else if(typeof h=="object")for(let c in h)i(h[c])}};return i(e),[...o]};onmessage=async({data:e})=>{try{let o=await R(e);postMessage({i:e.i,r:o},j(o))}catch(o){postMessage({i:e.i,e:String(o&&o.message||o)})}};
`],{type:"text/javascript"}));for(let n=0;n<t;n++){let i=new Worker(e,{type:"module"});i.onmessage=({data:{i:r,r:a,e:l}})=>{let o=this.cho[r];delete this.cho[r],o&&(l?o[1](new Error(l)):o[0](a))},i.onerror=()=>{this.tho=[];for(let r in this.cho){let a=this.cho[r];delete this.cho[r],Sc(a[2]).then(a[0],a[1])}},this.tho.push(i)}}catch{this.tho=[]}}uuCua(t){let e=t.uu||0,n=this.sapV||[],i=r=>r==this.oVung||this.oVung==null?0:n.includes(r)||this.oVung=="mt"&&r=="quan"?1:2;return t.vg?(t.dot==0?[0,.02,.3]:t.dot<3?[.01,.05,.6]:[.5,.55,.7])[i(t.vg)]:t.so_!=null?2+(this.anhVung[this.oVung]?.has(t.so_)?0:n.some(r=>this.anhVung[r]?.has(t.so_))?.3:1):e}xepLai(){if(this.xep){for(let t of this.xep)t.uu=this.uuCua(t.d);this.xep.sort((t,e)=>t.uu-e.uu)}}viec(t){return new Promise((e,n)=>{this.xep||=[],this.hong||=new Set;let i=0,r=t.z||this.DL.co?.[t.f]||2e4;this.byXep=(this.byXep||0)+r;let a=()=>{let o=this.uuCua(t),c=this.xep.length;for(;c&&this.xep[c-1].uu>o;)c--;this.xep.splice(c,0,{d:t,uu:o,chay:()=>this.viec1({...t}).then(h=>{this.hong.delete(t),this.nghiMang=0,this.byXong=(this.byXong||0)+r,e(h)},l)}),this.chayViec()},l=o=>{i++;let c=String(o.message);if(/^4\d\d$/.test(c)&&(this.trangCu=1),this.trangCu||self.MOT||this.oVung==null&&i>3||i>2&&!/^5\d\d$|fetch|network|load|mạng/i.test(c))return this.hong.delete(t),n(o);this.hong.add(t),performance.now()>=(this.mangToi||0)&&(this.nghiMang=Math.min(8e3,(this.nghiMang||500)*2),this.mangToi=performance.now()+this.nghiMang,setTimeout(()=>this.chayViec(),this.nghiMang+5)),a()};a()})}chayViec(){if(this.dangLam||=0,!(performance.now()<(this.mangToi||0)))for(;this.xep.length&&this.dangLam<(this.nghiMang?1:this.dt?4:9);){let t=this.xep.shift();this.dangLam++;let e=()=>{this.dangLam--,this.chayViec()};t.chay().then(e,e)}}viec1(t){if(self.MOT){let n=document.getElementById(t.f);t.b=n._b||(n._b=Uint8Array.fromBase64?Uint8Array.fromBase64(n.textContent).buffer:Uint8Array.from(atob(n.textContent),i=>i.charCodeAt(0)).buffer)}else t.f=new URL(t.f,document.baseURI).href;if(!this.tho.length)return Sc(t);let e=++this.so;return new Promise((n,i)=>{this.cho[e]=[n,i,t],this.tho[this.vong++%this.tho.length].postMessage({i:e,...t})})}day(t,e,n=2){return new Promise(i=>{let r=this.hang,a=r.length;for(;a&&r[a-1][2]>n;)a--;r.splice(a,0,[t,()=>{e(),i()},n])})}dayBot(t){let e=Math.max(t,1);this.quy=Math.min((this.quy||0)+t,e);let n=0,i=performance.now();for(;this.hang.length&&Math.min(this.hang[0][0],e)<=this.quy&&performance.now()-i<(t>8?30:2.5);){let[r,a]=this.hang.shift();a(),n+=r,this.quy-=r}return n}boGl(t,e,n){let i=new t;return this.r.properties.get(i).__webglTexture=n,i.loai=e,i}gan(t,e){this.r.state.activeTexture(this.gl.TEXTURE0),this.r.state.bindTexture(t,e);let n=this.gl;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ALIGNMENT,1)}chong(t,e,n){let i=this.gl,r=Math.log2(t)+1;e||(t=1,e=1);let a=i.createTexture();this.gan(i.TEXTURE_2D_ARRAY,a),i.texStorage3D(i.TEXTURE_2D_ARRAY,t==1?1:r,n?i.SRGB8_ALPHA8:i.RGBA8,t,t,e);let l=(o,c)=>i.texParameteri(i.TEXTURE_2D_ARRAY,o,c);return l(i.TEXTURE_MIN_FILTER,t==1?i.LINEAR:i.LINEAR_MIPMAP_LINEAR),l(i.TEXTURE_MAG_FILTER,i.LINEAR),l(i.TEXTURE_WRAP_S,i.REPEAT),l(i.TEXTURE_WRAP_T,i.REPEAT),this.an>1&&t>1&&i.texParameterf(i.TEXTURE_2D_ARRAY,this.AN.TEXTURE_MAX_ANISOTROPY_EXT,n?this.an:Math.min(2,this.an)),t>1&&(this.anhMB+=t*t*4*e*1.333/1e6),{co:t,sl:e,trong:Array.from({length:e},(o,c)=>e-1-c),t:this.boGl(Hi,i.TEXTURE_2D_ARRAY,a),g:a}}khoiTaoAnh(){let{DL:t,dt:e,gl:n}=this,i=e?0:1,r={q:0,s:0,l:0,x:0,ns:0,nl:0};this.anh=t.anh.map((d,m)=>({...d,so:m,hang:d.k==1?["ns","nl","nl"][d.c[i]]:["s","l","x","q"][d.c[i]],lop:-1}));let a=d=>new Set((t.vung[d]?.vl||t.vl.map((m,v)=>v)).flatMap(m=>[t.vl[m].a,t.vl[m].n]).filter(m=>m>=0));this.anhVung={};for(let d in t.vung)this.anhVung[d]=a(d);for(let d in t.vung){let m=new Set;for(let w of[d,...sf[d]])for(let y of this.anhVung[w]||[])m.add(y);let v={};for(let w of m){if(e&&this.anh[w].b)continue;let y=this.anh[w].hang;v[y]=(v[y]||0)+1}for(let w in v)r[w]=Math.max(r[w],v[w])}let l=e?{q:110,s:44,l:13,x:0,ns:28,nl:0}:{q:0,s:150,l:60,x:6,ns:90,nl:40};for(let d in r)r[d]=Math.min(r[d],l[d]);this.demLop=r,this.be={q:this.chong(256,r.q,1),s:this.chong(512,r.s,1),l:this.chong(1024,r.l,1),x:this.chong(2048,r.x,1),ns:this.chong(512,r.ns,0),nl:this.chong(1024,r.nl,0)};let o=t.vl.length||1,c=this.bangD=new Uint16Array(o*36),h=(d,m,v)=>v.forEach((w,y)=>c[d*36+m*4+y]=xr(w));this.Z=h,t.vl.forEach((d,m)=>{let v=(d.mk==1?1:0)|(d.mk==2?2:0)|(d.vien?4:0)|(d.bong?8:0)|(d.dich?32:0)|(d.rm?64:0)|(/^(gau|lacda|bong)_bui/.test(d.ten)?128:0)|(/^mat_cafe/.test(d.ten)?1024:0)|(d.pa?256:0)|(/^tham_x|tham_bui/.test(d.ten)&&d.cat?512:0);h(m,0,[...d.mau,-1]),h(m,1,[0,0,0,-1]),h(m,2,[d.r,d.kl,d.f0,d.vai||0]),h(m,3,[...d.phat||[0,0,0],v]),h(m,4,[...d.vien?d.vien[0]:[0,0,0],d.vien?d.vien[2]:1]),h(m,5,[...d.vien?d.vien[1]:[0,0,0],d.bong?d.bong[0]:0]),h(m,6,[...d.vaim||[1,1,1],d.bong?d.bong[1]:0]),h(m,7,d.kinh?[...d.kinh,0]:[...d.dich?d.dich.slice(1,4).map(w=>w*d.dich[0]):[0,0,0],d.mo??1]),h(m,8,[d.nk??1,0,0,0])});let f=this.bangG=n.createTexture();this.gan(n.TEXTURE_2D,f),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,9,o);for(let d of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,d,n.NEAREST);n.texSubImage2D(n.TEXTURE_2D,0,0,0,9,o,n.RGBA,n.HALF_FLOAT,c);let u=n.createTexture(),p=n.createTexture();for(let[d,m,v,w,y,E]of[[u,33,n.RGB8,n.RGB,n.UNSIGNED_BYTE,null],[p,1,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array([128,150,128,255])]])this.khoi3(d,[m,m,m],v,w,y,E);let _=this.u={tVL:{value:this.boGl(xe,n.TEXTURE_2D,f)},tQ:{value:this.be.q.t},tS:{value:this.be.s.t},tL:{value:this.be.l.t},tX:{value:this.be.x.t},nS:{value:this.be.ns.t},nL:{value:this.be.nl.t},tLut:{value:this.boGl(ti,n.TEXTURE_3D,u)},uWB:{value:new Ft},uLs:{value:new W(2**-8,-8,1/12.026)},uXem:{value:this.xem},uXn:{value:new Vt(3,4.5)}};this.hgMac=this.boGl(ti,n.TEXTURE_3D,p);let x=t.lut;if(x)_.uLs.value.set(x.toe,x.lo,1/(x.hi-x.lo)),this.sangXong=this.viec({v:"bin",f:x.f,n:33**3*3}).then(d=>{this.gan(n.TEXTURE_3D,u),n.texSubImage3D(n.TEXTURE_3D,0,0,0,0,33,33,33,n.RGB,n.UNSIGNED_BYTE,d),this.ban=!0}),this.moc=Object.values(x.noi);else{let d=new Uint8Array(107811);for(let m=0,v=0;m<33;m++)for(let w=0;w<33;w++)for(let y=0;y<33;y++)for(let E of[y,w,m]){let b=2**(-8+E/32*12.026)-.00390625;d[v++]=255*x_(b/(b+.6)*1.15,0,1)**.4545}this.gan(n.TEXTURE_3D,u),n.texSubImage3D(n.TEXTURE_3D,0,0,0,0,33,33,33,n.RGB,n.UNSIGNED_BYTE,d),this.moc=[{vt:[0,1.5,0],ev:2,wb:0}]}this.phong=t.phong.map(()=>null),this.sang_=null}khoi3(t,e,n,i,r,a){let l=this.gl;this.gan(l.TEXTURE_3D,t),l.texStorage3D(l.TEXTURE_3D,1,n,...e);for(let[o,c]of[[l.TEXTURE_MIN_FILTER,l.LINEAR],[l.TEXTURE_MAG_FILTER,l.LINEAR],[l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_R,l.CLAMP_TO_EDGE]])l.texParameteri(l.TEXTURE_3D,o,c);a&&l.texSubImage3D(l.TEXTURE_3D,0,0,0,0,...e,i,r,a)}lopCho(t){if(t.lop>=0)return!0;let e=this.be[t.hang],n=this.anhVung[this.oVung];if(!e.trong.length&&n?.has(t.so)){let i=this.anh.find(r=>r.hang==t.hang&&r.lop>=0&&r.ok&&!n.has(r.so));i&&(this.boAnh(i.so),i.k!=1&&setTimeout(()=>{Object.keys(this.vung).some(r=>this.anhVung[r].has(i.so))&&this.napAnh(i.so,3)},0))}if(!e.trong.length){let i=this.be.q;return t.k!=1&&t.f0&&i.trong.length?(t.hang0=t.hang,t.hang="q",t.lop=i.trong.pop(),!0):(this.thieuLop=(this.thieuLop||0)+1,!1)}return t.lop=e.trong.pop(),!0}maLop(t){return{s:0,l:512,x:1024,q:1536,ns:0,nl:512}[t.hang]+t.lop}async dayLop(t,e,n){let{gl:i}=this,r=this.be[t.hang],a=[];for(let l=0,o=e.w;l<e.muc.length;l++,o=Math.max(1,o>>1)){let c=Math.min(o,Math.max(1,65536/o|0));for(let h=0;h<o;h+=c)a.push(this.day(o*c*4/1e6,()=>{t.lop<0||!n&&t.p===null||(this.gan(i.TEXTURE_2D_ARRAY,r.g),i.texSubImage3D(i.TEXTURE_2D_ARRAY,l+n,0,h,t.lop,o,c,1,i.RGBA,i.UNSIGNED_BYTE,e.muc[l].subarray(h*o*4,(h+c)*o*4)))}))}await Promise.all(a)}napNho(t){let e=this.anh[t];if(!e||!e.f0||e.p||e.p0)return e?.p0||e?.p;if(this.lopCho(e))return e.p0=(async()=>{let n=await this.viec({v:"anh",f:e.f0,kieu:e.k,uu:1});if(e.p||(await this.dayLop(e,n,Math.log2(this.be[e.hang].co/n.w)),e.ok||e.lop<0))return;let i=this.maLop(e);this.DL.vl.forEach((r,a)=>{r.a==t&&(this.Z(a,0,[...r.nhan,-2-i]),this.Z(a,1,r.cong))}),this.bangDoi=!0,this.ban=!0})().catch(()=>{})}napAnh(t,e=2){let n=this.anh[t];if(!n||n.p||this.dt&&n.b)return n?.p;if(this.lopCho(n))return n.hang0?this.napNho(t):n.p=(async()=>{let i;n.p0&&await n.p0;try{i=await this.viec({v:"anh",f:n.f[this.dt?0:1],kieu:n.k,uu:e,so_:t})}catch(a){console.warn("\u1EA3nh h\u1ECFng",n.f,a.message),n.p=null;return}if(i.w!=this.be[n.hang].co){console.warn("\u1EA3nh sai c\u1EE1",n.f,i.w);return}if(await this.dayLop(n,i,0),n.lop<0)return;let r=this.maLop(n);this.DL.vl.forEach((a,l)=>{a.a==t&&(this.Z(l,0,[...a.nhan,r]),this.Z(l,1,a.cong)),a.n==t&&(this.bangD[l*36+7]=xr(r),this.bangD[l*36+33]=xr(i.muc[i.muc.length-1][2]/255))}),this.bangDoi=!0,n.ok=1,this.ban=!0})()}boAnh(t){let e=this.anh[t];if(e.lop<0)return;this.be[e.hang].trong.push(e.lop),e.lop=-1,e.ok=0,e.p=e.p0=null,e.hang0&&(e.hang=e.hang0,e.hang0=null),this.DL.vl.forEach((i,r)=>{i.a==t&&(this.Z(r,0,[...i.mau,-1]),this.Z(r,1,[0,0,0])),i.n==t&&(this.bangD[r*36+7]=xr(-1))}),this.bangDoi=!0}async napTam2(t,e,n=!0){let{gl:i}=this,r=await this.viec(t),a=i.createTexture(),l=r.muc.length,o=e.mip?3:l;this.gan(i.TEXTURE_2D,a),i.texStorage2D(i.TEXTURE_2D,o,n?i.SRGB8_ALPHA8:i.RGBA8,r.w,r.h);for(let[f,u]of[[i.TEXTURE_MIN_FILTER,o>1?i.LINEAR_MIPMAP_LINEAR:i.LINEAR],[i.TEXTURE_MAG_FILTER,i.LINEAR],[i.TEXTURE_WRAP_S,e.lap?i.REPEAT:i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE]])i.texParameteri(i.TEXTURE_2D,f,u);if(r.w*r.h>1e6){let f=this.r.state,u=this.fXoa||=i.createFramebuffer();f.setScissorTest(!1),f.buffers.color.setMask(!0),f.buffers.color.setClear(0,0,0,0,!1),f.bindFramebuffer(i.FRAMEBUFFER,u);for(let p=0;p<o;p++)i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,p),i.clear(i.COLOR_BUFFER_BIT);i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,null,0),f.bindFramebuffer(i.FRAMEBUFFER,null)}let c=[];for(let f=0,u=r.w,p=r.h;f<l;f++,u=Math.max(1,u>>1),p=Math.max(1,p>>1)){let _=Math.max(1,65536/u|0);for(let x=0;x<p;x+=_){let d=Math.min(_,p-x);c.push(this.day(u*d*4/1e6,()=>{this.gan(i.TEXTURE_2D,a),i.texSubImage2D(i.TEXTURE_2D,f,0,x,u,d,i.RGBA,i.UNSIGNED_BYTE,r.muc[f].subarray(x*u*4,(x+d)*u*4))},1))}}await Promise.all(c),e.mip&&await this.day(4,()=>{this.gan(i.TEXTURE_2D,a),i.generateMipmap(i.TEXTURE_2D)},1);let h=this.boGl(xe,i.TEXTURE_2D,a);return h.mb=r.w*r.h*4*(o>1?1.33:1)/1e6,this.tamMB+=h.mb,h.g=a,h}bo2(t){t?.g&&(this.gl.deleteTexture(t.g),this.r.properties.remove(t),this.tamMB-=t.mb||0,t.g=null)}napVung(t,e=3,n=1/0,i=99){let r=this.DL.vung[t];if(!r)return Promise.resolve();let a=this.vung[t];a||(a=this.vung[t]={ten:t,lo:[],tam:[],manh:r.manh.map(()=>null),hien:!0},a.nen=this.napNen(t,a,r));let l=[a.nen],o=0;if(r.manh.forEach((h,f)=>{(h.dot<e||h.dot==e&&o++<i)&&!a.manh[f]&&(a.manh[f]=this.napManh(t,a,r,h).catch(u=>{a.manh[f]=null,console.warn(t,f,u.message)})),a.manh[f]&&l.push(a.manh[f])}),a.choVo||=Promise.all([a.nen,...r.manh.map((h,f)=>!h.dot&&a.manh[f])]).then(()=>{a.vo=1,this.ban=!0}),a.canDep&&(this.oVung==t||e==3&&Po.includes(this.oVung+t))){let h=a.canDep;a.canDep=null,a.nen.then(()=>{for(let f of h)f()})}let c=[...this.anhVung[t]].sort((h,f)=>(this.anh[f].k==2)-(this.anh[h].k==2));if(n<1/0){for(let f of c)l.push(this.napNho(f));let h=0;for(let f of c){let u=this.DL.co[this.anh[f].f[this.dt?0:1]]||0;this.anh[f].k==1||h+u>n||(h+=u,l.push(this.napAnh(f)))}}else for(let h of c)l.push(this.napAnh(h,this.oVung==t?2:3));return Promise.all(l).then(h=>(a.xong=Math.max(a.xong||0,i<99?e-1:e),this.ban=!0,h))}async napNen(t,e,n){let{gl:i}=this,r=[],a=this.dt?0:1;e.uR=n.R,n.tam.forEach((l,o)=>{let c=u=>{if(this.vung[t]!=e||u.nho&&e.tam[o]&&!e.canDep){this.bo2(u);return}let p=e.tam[o];e.tam[o]=u,this.ganTam(e),p&&this.bo2(p)},h=()=>this.napTam2({v:"anh",f:l.f0,kieu:"tam"},{mip:1}).then(u=>{u.nho=1,c(u)}),f=u=>this.napTam2({v:"anh",f:l.f[a],kieu:"tam",uu:u},{mip:1}).then(c);this.dt&&l.f0&&(e.thuNho||=[]).push({nho:h,dep:()=>f(1).catch(()=>{})}),this.dt&&this.oVung&&this.oVung!=t&&l.f0&&!Po.includes(this.oVung+t)?((e.canDep||=[]).push(()=>f(1).catch(()=>{})),r.push(h())):this.oVung||!l.f0?r.push(f(0)):r.push(this.napTam2({v:"anh",f:l.f0,kieu:"tam"},{mip:1}).then(c).then(()=>{let u=()=>f(1).catch(()=>{});this.hoan?this.hoan.push(u):u()}))}),n.ls&&r.push(this.viec({v:"bin",f:n.ls.f}).then(l=>{let[o,c,h]=n.ls.n,f=o*c*h,u=new Uint16Array(l.buffer,l.byteOffset,l.length>>1),p=u.length/(f*6),_=new Uint16Array(f*24),x=new Uint8Array(f*4),d=new Float32Array(6);for(let w=0;w<f*6;w++){for(let y=0;y<3;y++)_[w*4+y]=u[w*p+y];_[w*4+3]=15360}{let w=new Float32Array(f);for(let E=0;E<f;E++){let b=0;for(let g=0;g<6;g++)b+=vr(_[(g*f+E)*4+1]);w[E]=b}let y=Float32Array.from({length:31744},(E,b)=>vr(b));for(let E=0;E<2;E++){let b=w.slice(),g=_.slice();for(let T=0;T<h;T++)for(let D=0;D<c;D++)for(let C=0;C<o;C++){let U=(T*c+D)*o+C,P=[],R=0;for(let G=-1;G<=1;G++)for(let F=-1;F<=1;F++)for(let K=-1;K<=1;K++){let O=C+K,q=D+F,tt=T+G;if((K||F||G)&&O>=0&&q>=0&&tt>=0&&O<o&&q<c&&tt<h){let at=(tt*c+q)*o+O;P.push(at),R+=b[at]}}if(R/=P.length,b[U]>.4*R)continue;let I=P.filter(G=>b[G]>=.7*R);if(!I.length)continue;let k=0;for(let G=0;G<6;G++)for(let F=0;F<3;F++){let K=0;for(let O of I)K+=y[g[(G*f+O)*4+F]&32767]||0;K/=I.length,_[(G*f+U)*4+F]=xr(K),F==1&&(k+=K)}w[U]=k}}}for(let w=0;w<f;w++){for(let y=0;y<6;y++){let E=(y*f+w)*4;d[y]=vr(_[E])*.21+vr(_[E+1])*.72+vr(_[E+2])*.07}for(let y=0;y<3;y++)x[w*4+y]=128+127*(d[y*2]-d[y*2+1])/(d[y*2]+d[y*2+1]+1e-5);x[w*4+3]=255}let m=i.createTexture(),v=i.createTexture();this.khoi3(m,[o,c,h*6],i.RGBA16F,i.RGBA,i.HALF_FLOAT,_),this.khoi3(v,[o,c,h],i.RGBA8,i.RGBA,i.UNSIGNED_BYTE,x),e.khoi=this.boGl(ti,i.TEXTURE_3D,m),e.hg=this.boGl(ti,i.TEXTURE_3D,v),e.khoiG=[m,v],this.ganTam(e)})),await Promise.all(r)}napPhong(t){let e=this.DL.phong[t];if(!e||!e.f)return null;if(this.phong[t])return this.phong[t].p;let n=this.phong[t]={};return n.p=this.napTam2({v:"anh",f:e.f,kieu:"pc",so:e.muc},{lap:1}).then(i=>{n.t=i;for(let r in this.vung)this.ganTam(this.vung[r])})}ganTam(t){let e=this.DL.vung[t.ten];for(let n of t.lo){let i=n.material.uniforms,r=n.d;if(r.k=="T"){let l=t.tam[r.tam];i.tTam.value=l||null,i.uR.value=e.R[r.tam]??1}t.khoi&&(i.tHg.value=t.hg,i.tKhoi&&(i.tKhoi.value=t.khoi));let a=this.phong[r.ph];i.tPc&&(i.tPc.value=a?.t||null),i.tPc2&&(i.tPc2.value=this.phong[r.ph2]?.t||a?.t||null),n.san=(r.k!="T"||!!t.tam[r.tam])&&(!i.tPc||!!a?.t||!this.DL.phong[r.ph]?.f)&&(!i.tKhoi||!!t.khoi)}this.ban=!0}vatLieu(t,e,n=null,i=null){if(e.k=="G"){let _=new bn({glslVersion:Gn,vertexShader:Ku,fragmentShader:Zu,side:We,uniforms:{uGm:{value:new oe},tG:{value:null},uCoG:{value:0},tHg:{value:null}}});return _.ct=999,_}let r=this.DL.vung[t.ten],a=this.DL.phong[e.ph],l=!!(a&&a.f),o={},c={...this.u,uG:{value:new W(...e.g)},uB:{value:e.b},uUb:{value:e.ub},uRv:{value:r.Rv??1},tHg:{value:this.hgMac},uHg:{value:new W},uHb:{value:new W},uHn:{value:new W(1,1,1)}};this.dt&&(o.NHE=1),this.xem!=null&&self.location?.search.includes("xem")&&(o.XEM=1);let h=e.k;if(h=="N"&&!r.ls&&(h="X"),h=="T"&&(o.TAM=1,c.tTam={value:null},c.uR={value:1}),h=="V"&&(o.DINH=1),h=="D"&&(o.DEN=1),h=="K"&&(o.KINH=1),e.cm&&(o.CM=1),e.kn&&h!="K"&&h!="D"&&(o.KHONGNR=1),(h=="N"||h=="K"&&r.ls)&&(o.KHOI=1,c.tKhoi={value:null}),e.lap&&(o.LAP=1),e.mc&&(o.MC=1),r.ls){let _=r.ls;c.uHg.value.set(..._.goc),c.uHb.value.set(..._.buoc.map(x=>1/x)),c.uHn.value.set(..._.n),c.uKg=c.uHg,c.uKb=c.uHb,c.uKn=c.uHn}if(l){o.PC=1,c.tPc={value:null},c.uPt={value:new W(...a.tam)},c.uPa={value:new W(...a.hc[0])},c.uPb={value:new W(...a.hc[1])},c.uPr={value:a.R},c.uPs={value:new W(1,a.muc-1,a.tb??.25)},c.uH0={value:new W(...a.hop[0])},c.uH1={value:new W(...a.hop[1])};let _=this.DL.phong[e.ph2],x=_&&_.f?_:a;x!=a&&(o.PC2=1,c.uCo2={value:x==a?0:1},c.tPc2={value:null},c.uPt2={value:new W(...x.tam)},c.uPa2={value:new W(...x.hc[0])},c.uPb2={value:new W(...x.hc[1])},c.uH2={value:new W(...x.hop[0])},c.uH3={value:new W(...x.hop[1])},c.uPr2={value:x.R})}for(let _ of this.thuBot||=(new URLSearchParams(self.location?.search||"").get("bot")||"").split(","))delete o[_];for(let _ of this.thuThem||=(new URLSearchParams(self.location?.search||"").get("them")||"").split(",").filter(Boolean))o[_]=1;e.co==1&&(o.CAT=1,c.uMo={value:1},o.PC&&(delete o.PC,delete o.PC2,o.CATN=1),n&&(o.TRUOC=1,delete o.CATN,c=n.uniforms,this.mau4>1&&(o.ATC=1))),i&&(o.KHONGNR=1,o.XA_=1,c=i.uniforms),e.co==2&&(o.MONG=1),e.co==3&&(o.NHUOM=1);let f=e.co==2||h=="K",u=JSON.stringify(o),p=new bn({glslVersion:Gn,vertexShader:Wu,fragmentShader:Xu,defines:o,uniforms:c,side:h=="K"&&e.co!=2?Bn:We,forceSinglePass:!0,alphaToCoverage:!!n&&this.mau4>1,colorWrite:!n,transparent:f,depthWrite:!f&&(e.co!=1||!!n),...e.co==1&&!n?{depthFunc:xs}:{},...e.co==3?{blending:Ki,blendEquation:hn,blendSrc:Ua,blendDst:rr,blendSrcAlpha:rr,blendDstAlpha:zn}:f?{blending:Ki,blendEquation:hn,blendSrc:zn,blendDst:Cs,blendSrcAlpha:zn,blendDstAlpha:Cs}:{}});return p.ct=(this.soCt||=new Map).get(u)??(this.soCt.set(u,this.soCt.size),this.soCt.size-1),p}vlChung(t,e,n=null){if(e.co==1||e.lap||e.k=="G")return this.vatLieu(t,e,null,n);let i=t.vlc||=new Map,r=[e.k,e.co,e.cm,e.kn,e.mk,e.tam,e.ph,e.ph2,e.ub,n?1:0].join(),a=i.get(r);return a||i.set(r,a=this.vatLieu(t,e,null,n)),a}datMT(t){t.d.cua?t.updateMatrix():t.matrix.identity(),t.matrixWorld.copy(t.matrix),t.mt&&t.matrixWorld.multiply(t.mt)}lamLa(t,e,n){if(n.ct=n.material.ct,this.coXa(e)&&(n.mG=n.material,n.mX=this.vlChung(t,e,n.material)),e.co!=1)return n;n.lop=3;let i=n.tr=new Me(n.geometry,this.vatLieu(t,e,n.material));return i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.matrixWorld=n.matrixWorld,i.laAnh=1,i.lop=2,i.ct=i.material.ct,i.xa=0,i.visible=!1,this.canh.add(i),n}coXa(t){return!t.kn&&!t.mk&&t.k!="K"&&t.k!="D"&&t.k!="G"&&!t.cua}boLuoi(t){this.canh.remove(t),t.geometry.dispose(),(t.d?.co==1||t.d?.lap||t.laAnh)&&(t.material.dispose(),t.mX&&(t.mX.dispose(),t.mG.dispose())),t.tr&&(this.canh.remove(t.tr),t.tr.material.dispose()),t.anh&&(this.boLuoi(t.anh),t.anh=null)}async napManh(t,e,n,i){let r=await this.viec({v:"hinh",f:i.f,n:i.n,lo:i.lo,z:i.z,vg:t,dot:i.dot}),a=new Map;for(let l of i.lo)l.ph>=0&&this.napPhong(l.ph),l.ph2>=0&&this.napPhong(l.ph2);for(let l=0;l<r.length;l++){let o=i.lo[l],c=r[l],h=(c.P.byteLength+c.N.byteLength+c.U.byteLength+(c.L?.byteLength||0)+(c.S?.byteLength||0)+c.I.byteLength+(c.W?.byteLength||0))/1e6;await this.day(h,()=>{if(this.vung[t]!=e)return;let f=o.lap?new Si:new Ne,u=a.get(c.o);if(u||a.set(c.o,u={P:new se(c.P,4),N:new se(c.N,4,!0),U:new se(c.U,2),L:c.L&&new se(c.L,2,!0),S:c.S&&new se(c.S,4,!0),I:new se(c.I,1)}),f.setAttribute("aP",u.P),f.setAttribute("aN",u.N),f.setAttribute("aU",u.U),u.L&&f.setAttribute("aL",u.L),u.S&&f.setAttribute("aS",u.S),f.setIndex(u.I),o.lap){let _=new ws(c.W,12);for(let x=0;x<3;x++)f.setAttribute("aW"+x,new bs(_,4,x*4));c.MC&&f.setAttribute("aMc",new xi(c.MC,4,!0)),f.instanceCount=o.lap}let p=new Me(f,this.vlChung(e,o));if(p.mt=o.lap?null:new oe().makeScale(o.b,o.b,o.b).setPosition(...o.g),o.nhe&&e.coLo?.has(o.i)){f.dispose();return}if(p.d=o,p.V=e,p.frustumCulled=!1,p.matrixAutoUpdate=!1,p.xa=0,p.moi=2,p.h=o.hop,p.tg=o.ni/3*(o.lap||1),o.cua&&(p.position.set(...o.bl),(this.cua[o.cua]||=[]).push(p),this.gocCua?.[o.cua]&&(p.rotation.y=this.gocCua[o.cua])),this.datMT(p),p.mb=h,this.hinhMB+=h,e.lo.push(p),this.canh.add(p),this.lamLa(e,o,p),o.vang&&(this.coVang||=new Set).add(o.vang),this.ganTam(e),o.nhe)(e.nhe||=new Map).set(o.i,p);else{(e.coLo||=new Set).add(o.i);let _=e.nhe?.get(o.i);if(_){e.nhe.delete(o.i),e.lo.splice(e.lo.indexOf(_),1);let x=()=>{this.boLuoi(_),this.hinhMB-=_.mb};o.co==1&&_.visible?(_.laAnh=1,(this.mo||=[]).push({o:p,b:_,t:0,bo:x})):x()}}},i.dot<3?0:.5)}}boVung(t){let e=this.vung[t];if(!e)return;delete this.vung[t],this.mo&&(this.mo=this.mo.filter(i=>(i.o.V==e&&i.bo?.(),i.o.V!=e)));for(let i of e.lo)this.boLuoi(i),this.hinhMB-=i.mb,i.d.cua&&(this.cua[i.d.cua]=this.cua[i.d.cua].filter(r=>r!=i));for(let i of e.vlc?.values()||[])i.dispose();for(let i of e.tam)this.bo2(i);for(let i of e.khoiG||[])this.gl.deleteTexture(i);for(let i of e.lg||[])this.canh.remove(i),i.geometry.dispose(),i.material.dispose();this.quang();let n=new Set(Object.keys(this.vung).flatMap(i=>[...this.anhVung[i]]));this.anhVung[t].forEach(i=>n.has(i)||this.boAnh(i))}gocMo(t,e){(this.gocCua||={})[t]=e;for(let n of this.cua[t]||[])n.rotation.y=e,this.datMT(n);this.ban=!0}async moDau(t){this.hoan=[],this.napKhuat().catch(()=>{}),await this.sangXong;let e=[this.napTroi(),this.napVung(t,1,6e5)];t=="mt"&&e.push(this.napVung("thang",1,0)),t=="mt"&&this.DL.vung.quan&&e.push(this.napVung("quan",1,0,1)),e.push(this.nong());let n=performance.now(),i=this.gioMo=[];e.forEach((r,a)=>r?.then?.(()=>i.push([["tr\u1EDDi",t,"qu\xE1n","m\xE0u"][e.length==3&&a==2?3:a],Math.round(performance.now()-n)]))),await Promise.all(e),this.quang()}xaHoan(){let t=this.hoan||[];this.hoan=null;for(let e of t)e()}napTroi(){let t=this.DL.troi;if(!t||this.mT)return;let e=new Ne;e.setAttribute("aP",new se(new Float32Array([-1,-1,3,-1,-1,3]),2)),e.setIndex([0,1,2]);let n={tTroi:{value:null},uTr:{value:t.R},uTv:{value:t.v},uK:{value:new Vt},tLut:this.u.tLut,uWB:this.u.uWB,uLs:this.u.uLs},i=this.mT=new Me(e,new bn({glslVersion:Gn,vertexShader:Ju,fragmentShader:$u,uniforms:n,depthWrite:!1}));return i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.visible=!1,i.xa=1e6,i.lop=1,this.canh.add(i),this.napTam2({v:"anh",f:t.f[this.dt?0:1],kieu:"tam"},{lap:1}).then(r=>{n.tTroi.value=r,i.visible=!0,this.ban=!0})}luoiGia(t){let e=t.lap?new Si:new Ne,n=(i,r,a,l)=>e.setAttribute(i,new se(r,a,!!l));if(n("aP",new Int16Array(12),4),n("aN",new Int8Array(12),4,1),n("aU",new Int16Array(6),2),t.k=="T"&&n("aL",new Uint16Array(6),2,1),(t.k=="V"||t.cm)&&n("aS",new Uint8Array(12),4,1),e.setIndex(new se(new Uint16Array([0,1,2]),1)),t.lap){let i=new ws(new Float32Array(12),12);for(let r=0;r<3;r++)e.setAttribute("aW"+r,new bs(i,4,r*4));t.mc&&e.setAttribute("aMc",new xi(new Uint8Array(4),4,!0)),e.instanceCount=1}return e}async nong(){if(this.daNong)return;this.daNong=1;let t=new Wi,e=new Set;t.matrixWorldAutoUpdate=!1,this.giuVL=[];let n=(h,f)=>{let u=new Me(h,f);u.frustumCulled=!1,u.visible=!0,this.giuVL.push(f),t.add(u)};for(let h in this.DL.vung)for(let f of this.DL.vung[h].manh)for(let u of f.lo){let p=[u.k,u.co,u.kn,this.coXa(u),u.cm,!!u.lap,u.mc,!!this.DL.phong[u.ph]?.f,!!this.DL.phong[u.ph2]?.f&&u.ph2!=u.ph,!!this.DL.vung[h].ls].join();if(e.has(p))continue;e.add(p);let _=this.luoiGia(u),x=this.vatLieu({ten:h},u);n(_,x),this.coXa(u)&&n(_,this.vatLieu({ten:h},u,null,x)),u.co==1&&n(_,this.vatLieu({ten:h},u,x))}this.r.compileAsync&&await this.r.compileAsync(t,this.mayAnh).catch(()=>{});let{r:i,gl:r}=this,a=t.children.slice(),l=new Uint8Array(4),o=new Re(1,1,{depthBuffer:!1}),c=performance.now();for(let h of[this.mau4])for(let f of a){for(let p of a)p.visible=p==f;let u=this.khungMs(h);o.viewport.set(0,0,4,4),i.setRenderTargetFramebuffer(o,u.f),i.setRenderTarget(o),i.render(t,this.mayAnh),i.setRenderTarget(null),performance.now()-c>7&&(r.flush(),await v_(),c=performance.now())}r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,l);for(let h of a)h.geometry.dispose();this.ban=!0}den(t,e=[]){let n=t!=this.oVung,i=o=>this.DL.vung[o];if(this.sapV=e,!n&&e.every(o=>!i(o)||this.canV.includes(o))){this.xepLai(),e[0]&&i(e[0])&&this.napVung(e[0],2,0).then(()=>this.quang()).catch(()=>{});return}this.oVung=t,this.xepLai();let r=this.canV=[t,...e,...n?[]:this.canV,...sf[t]||[]].filter((o,c,h)=>i(o)&&h.indexOf(o)==c&&(o==t||o=="thang"||t=="thang"&&o=="t3"||e.includes(o)||!n&&this.canV.includes(o)||i(o).tam.length));if(n&&(this.dt||this.tamMB>210))for(let o in this.vung)r.includes(o)||this.boVung(o);if(n&&this.anh.forEach((o,c)=>{o.hang0&&this.be[o.hang0].trong.length&&this.anhVung[t].has(c)&&this.boAnh(c)}),n&&this.dt)for(let o in this.vung){let c=this.vung[o],h=Po.includes(t+o);if(!(o==t||h||c.canDep||!c.thuNho||!c.tam.some(f=>f&&!f.nho))){c.canDep=c.thuNho.map(f=>f.dep);for(let f of c.thuNho)f.nho().catch(()=>{})}}let a=this.luotDen=(this.luotDen||0)+1,l=async(o,c,h)=>{this.luotDen==a&&(await this.napVung(o,c,h),this.quang())};(async()=>{await l(t,2,0);for(let o of r)(e.includes(o)||t=="mt"&&o=="quan")&&await l(o,2,0);await l(t);for(let o of r)await l(o,2,0);for(let o of r)(!this.dt||e.includes(o)||Po.includes(t+o))&&await l(o)})().catch(o=>console.warn(o))}quang(){let t=Object.keys(this.vung).join();if(t==this.khQ&&this.mQ)return;this.khQ=t,this.mQ&&(this.canh.remove(this.mQ),this.mQ.geometry.dispose(),this.mQ=null);let e=Object.values(this.vung).flatMap(c=>{let h=this.DL.vung[c.ten].qg;return h?(c.qg_||=Float32Array.from(new Int16Array(Uint8Array.from(atob(h),f=>f.charCodeAt(0)).buffer),(f,u)=>u%7<3?f/1e3:f/1e4),[c.qg_]):[]}),n=0;for(let c of e)n+=c.length/7;if(!n)return;let i=new Float32Array(n*4),r=new Float32Array(n*3),a=0;for(let c of e)for(let h=0;h<c.length;h+=7,a++)i.set(c.slice(h,h+4),a*4),r.set(c.slice(h+4,h+7),a*3);let l=new Si;l.setAttribute("aP",new se(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("aO",new xi(i,4)),l.setAttribute("aM",new xi(r,3)),l.instanceCount=n,this.uQ||={value:new ee(4.5,.004,.5,26)},this.quangLogo();let o=this.mQ=new Me(l,this.vQ||=new bn({glslVersion:Gn,vertexShader:qu,fragmentShader:Yu,uniforms:{uQ:this.uQ},transparent:!0,depthWrite:!1,blending:Ki,blendEquation:hn,blendSrc:zn,blendDst:zn}));o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.xa=-1,o.san=1,this.canh.add(o),this.ban=!0}quangLogo(){for(let t in this.vung){let e=this.vung[t],n=this.DL.vung[t].lg;!n||e.lg||(e.lg=n.map(({g:i,b:r})=>{let{gl:a}=this,l=Uint8Array.from(atob(r),f=>f.charCodeAt(0)),o=a.createTexture();this.gan(a.TEXTURE_2D,o),a.texStorage2D(a.TEXTURE_2D,1,a.RGB8,128,48);for(let[f,u]of[[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR],[a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE]])a.texParameteri(a.TEXTURE_2D,f,u);a.texSubImage2D(a.TEXTURE_2D,0,0,0,128,48,a.RGB,a.UNSIGNED_BYTE,l);let c=new Ne;c.setAttribute("aP",new se(new Float32Array(i),3)),c.setAttribute("aU",new se(new Float32Array([0,0,1,0,0,1,1,1]),2)),c.setIndex([0,2,1,1,2,3]);let h=new Me(c,new bn({glslVersion:Gn,vertexShader:Qu,fragmentShader:ju,uniforms:{tL:{value:this.boGl(xe,a.TEXTURE_2D,o)},uM:{value:.62}},transparent:!0,depthWrite:!1,side:We,blending:Ki,blendEquation:hn,blendSrc:zn,blendDst:zn}));return h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.xa=-.5,h.laAnh=1,this.canh.add(h),h}))}}async napKhuat(){let t=this.DL.khuat;if(!t)return;let e=await this.viec({v:"bin",f:t.f,n:t.n}),n=t.d.B+4,i=this.oK=new Map;for(let r=0;r<e.length;r+=n){let a=e[r]*4096+e[r+1];(i.get(a)||i.set(a,[]).get(a)).push({y:(e[r+2]|e[r+3]<<8)/100-2,b:e.subarray(r+4,r+n)})}this.ban=!0}locO(t){let e=this.oK,n=this.DL.khuat;if(!e||this.khuatTinh||this.boKhuat)return null;let i=Math.floor((t.x+5-n.d.x0)/n.d.o)*4096+Math.floor((10-t.z-n.d.z0)/n.d.o),r=t.y-1.35,a=e.get(i),l=null,o=1.5;for(let c of a||[]){let h=Math.abs(c.y-r);h<o&&(o=h,l=c)}return l?l.b:null}sangTai(t,e,n){let i=this.moc.map(o=>({m:o,d:Math.hypot(o.vt[0]-t,(o.vt[1]-e)*2.5,o.vt[2]-n)})).sort((o,c)=>o.d-c.d).slice(0,4),r=0,a=0,l=new Float64Array(9);for(let{m:o,d:c}of i){let h=1/(c*c+.04)**2,f=this.DL.lut?this.DL.lut.ma_tran[o.wb]:[1,0,0,0,1,0,0,0,1];r+=h,a+=o.ev*h;for(let u=0;u<9;u++)l[u]+=f[u]*h}return{ev:a/r,W:l.map(o=>o/r)}}datSang(t,e){let n=this.sangTai(t.x,t.y,t.z),i=this.sang_;if(!i||e<=0)this.sang_=n;else{let l=1-Math.exp(-e/.45),o=Math.abs(n.ev-i.ev);i.ev+=(n.ev-i.ev)*l;for(let c=0;c<9;c++)o+=Math.abs(n.W[c]-i.W[c]),i.W[c]+=(n.W[c]-i.W[c])*l;o>.002&&(this.ban=!0)}let r=2**this.sang_.ev,a=this.sang_.W;this.u.uWB.value.set(a[0]*r,a[1]*r,a[2]*r,a[3]*r,a[4]*r,a[5]*r,a[6]*r,a[7]*r,a[8]*r)}co(t,e,n){this.r.setPixelRatio(1),this.W=Math.max(1,Math.round(t*n)),this.H=Math.max(1,Math.round(e*n)),this.r.setSize(this.W,this.H,!1),this.w=t,this.h=e,this.ban=!0}can(){return this.ban||this.hang.length>0}ve(t,e,n=0,i=3){if(this.mat)return;let{gl:r,r:a,mayAnh:l}=this;this.ban=!1,this.dayBot(i),this.bangDoi&&(this.bangDoi=!1,this.gan(r.TEXTURE_2D,this.bangG),r.texSubImage2D(r.TEXTURE_2D,0,0,0,9,this.DL.vl.length,r.RGBA,r.HALF_FLOAT,this.bangD)),this.datSang(t,n),this.u.uXem.value=this.xem;let o=l.near,c=l.far;l.projectionMatrix.makePerspective(-e[0]*o,e[0]*o,e[1]*o,-e[1]*o,o,c),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l.position.set(t.x,t.y,t.z),l.quaternion.set(...t.q),l.updateMatrixWorld(),this.mT&&this.mT.material.uniforms.uK.value.set(e[0],e[1]);let h=l.matrixWorld.elements,f=[h[0],h[1],h[2]],u=[h[4],h[5],h[6]],p=[-h[8],-h[9],-h[10]],_=[t.x,t.y,t.z],x=[p,...[[e[0],f,-1],[e[0],f,1],[e[1],u,-1],[e[1],u,1]].map(([g,T,D])=>[g*p[0]+D*T[0],g*p[1]+D*T[1],g*p[2]+D*T[2]])],d=(this.xaNhe??1)*3384*e[1]/this.H,m=this.locO(t),v=(this.oVung=="mt"||!this.oVung)&&t.y<3.4&&t.z>7,w=this.gocCua||{},y=Math.max(Math.abs(w.trai||0),Math.abs(w.phai||0)),E=0,b=0;this.veGuong(l,e,m);for(let g of this.canh.children){if(g==this.mQ||g==this.mT||g.laAnh)continue;let T=g.h,D=!!g.san&&!g.anTam&&(!this.chiVe||this.chiVe(g))&&(g.d.vang?v||!this.vung[g.d.vang]?.vo:(g.V.vo||!this.coVang?.has(g.V.ten))&&!(v&&/^t[234]$/.test(g.V.ten)))&&(!m||m[g.d.i>>3]>>(g.d.i&7)&1||!!g.d.cua||g.d.k=="T"&&T[3]-T[0]<50&&(this.oVung!="mt"||g.V.ten=="mt"))&&(!g.d.tt||this.khuatTinh||g.d.tt.endsWith("khep")==y<.05),C=0;for(let P=0;P<3;P++){let R=Math.max(T[P]-_[P],0,_[P]-T[P+3]);C+=R*R}if(g.xa=Math.sqrt(C)+(g.d.k=="T"?0:.3),D&&!g.d.cua)for(let P of x){let R=0;for(let I=0;I<3;I++)R+=P[I]*(T[I+(P[I]>0?3:0)]-_[I]);if(R<0){D=!1;break}}if(g.moi&&g.san){if(!D){g.geometry.setDrawRange(0,3),g.visible=!0,g.moi--,this.ban=!0;continue}g.moi=0}let U=Math.sqrt(C)*d;if(g.mX){let P=this.u.uXn.value.y,R=g.material==g.mX?Math.sqrt(C)>P-.3?g.mX:g.mG:Math.sqrt(C)>P?g.mX:g.mG;R!=g.material&&(g.material=R,g.ct=R.ct)}if(g.d.be&&U>2.6&&this.mQ&&(D=!1),g.visible=!!D,D){let P=g.d,R=0;if(P.n1||P.n2){let I=g.muc,k=this.dt?P.dx?2.6:4:P.dx?3.5:5,G=P.dx?9:this.dt?7.5:18,F=I==null||n==0?0:.3;R=C<9.6?0:U>G+(I==2?-F:F)?2:U>k+(I>=1?-F:F)?1:0,I!=null&&R!=I&&n>0&&P.co==1&&g.daVe&&this.phai(g,I),g.muc=R}E+=this.nacHinh(g.geometry,P,R)/3*(P.lap||1),b++}g.daVe=g.visible,g.tr&&(g.tr.visible=g.visible)}if(this.mo?.length){for(let g of this.mo)g.t=Math.min(1,g.t+n/.32),g.o.material.uniforms.uMo.value=g.t,g.b.material.uniforms.uMo.value=1-g.t,g.b.visible=g.o.visible&&g.t<1,g.b.tr&&(g.b.tr.visible=g.b.visible);this.mo=this.mo.filter(g=>(g.t>=1&&g.bo?.(),g.t<1)),this.ban=!0}this.tg=E,this.sl=b,this.veKhung(l)}veGuong(t,e,n){let i=null,r=.0012,a=null,l=this.gV||=Array.from({length:9},()=>new W),o=(B,Z)=>{let ot=1,gt=1,rt=-1,Mt=-1,Zt=B.h;for(let Rt=0;Rt<8;Rt++){let Wt=l[8].set(Zt[Rt&1?3:0],Zt[Rt&2?4:1],Zt[Rt&4?5:2]).applyMatrix4(Z.matrixWorldInverse);if(Wt.z>-.05)return[-1,-1,1,1];Wt.applyMatrix4(Z.projectionMatrix),ot=Math.min(ot,Wt.x),gt=Math.min(gt,Wt.y),rt=Math.max(rt,Wt.x),Mt=Math.max(Mt,Wt.y)}return ot=Math.max(ot,-1),gt=Math.max(gt,-1),rt=Math.min(rt,1),Mt=Math.min(Mt,1),rt>ot&&Mt>gt?[ot,gt,rt,Mt]:null};for(let B of this.canh.children)if(B.d?.k=="G"){let Z=B.d.mg,ot=t.position;if((ot.x-Z[3])*Z[0]+(ot.y-Z[4])*Z[1]+(ot.z-Z[5])*Z[2]<.03||Math.hypot(ot.x-Z[3],ot.y-Z[4],ot.z-Z[5])>9||n&&!(n[B.d.i>>3]>>(B.d.i&7)&1))continue;let rt=o(B,t),Mt=rt?(rt[2]-rt[0])*(rt[3]-rt[1])/4:0;Mt>r&&(r=Mt,i=B)}if(!i)return;let[c,h,f,u,p]=l,_=this.mG||=new De(60,1,.06,60);c.set(i.d.mg[0],i.d.mg[1],i.d.mg[2]),h.set(i.d.mg[3],i.d.mg[4],i.d.mg[5]),f.copy(h).sub(t.position).reflect(c).negate().add(h),u.set(0,0,-1).applyQuaternion(t.quaternion).add(t.position),u.subVectors(h,u).reflect(c).negate().add(h),_.position.copy(f),_.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(c),_.lookAt(u),_.updateMatrixWorld(),_.projectionMatrix.copy(t.projectionMatrix);let x=i.material.uniforms;x.uGm.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),a=o(i,_)||[-1,-1,1,1];let d=(this.gP||=new $e).setFromNormalAndCoplanarPoint(c,h).applyMatrix4(_.matrixWorldInverse),m=l[5].copy(d.normal),v=_.projectionMatrix.elements,w=(Math.sign(m.x)+v[8])/v[0],y=(Math.sign(m.y)+v[9])/v[5],E=(1+v[10])/v[14],b=2/(m.x*w+m.y*y-m.z+d.constant*E);v[2]=m.x*b,v[6]=m.y*b,v[10]=m.z*b+1-.003,v[14]=d.constant*b,_.projectionMatrixInverse.copy(_.projectionMatrix).invert();let g=_.matrixWorld.elements,T=[g[0],g[1],g[2]],D=[g[4],g[5],g[6]],C=[-g[8],-g[9],-g[10]],U=[f.x,f.y,f.z],P=[[-a[0]*e[0],T,1],[a[2]*e[0],T,-1],[-a[1]*e[1],D,1],[a[3]*e[1],D,-1]].map(([B,Z,ot])=>[0,1,2].map(gt=>B*C[gt]+ot*Z[gt]));P.push([c.x,c.y,c.z]);for(let B of this.canh.children)B.laAnh&&(B.visible=!1);for(let B of this.canh.children){if(B==this.mQ||B==this.mT||B.laAnh)continue;let Z=B.h,ot=B.san&&!B.moi&&B.d.k!="G"&&(B.V==i.V||B.V.ten=="mt")&&!B.d.vang&&!B.d.tt;if(ot&&!B.d.cua)for(let gt=0;gt<5;gt++){let rt=P[gt],Mt=0;for(let Zt=0;Zt<3;Zt++)Mt+=rt[Zt]*(Z[Zt+(rt[Zt]>0?3:0)]-(gt<4?U[Zt]:i.d.mg[3+Zt]));if(Mt<0){ot=!1;break}}if(B.visible=!!ot,B.tr&&(B.tr.visible=B.visible),ot){let gt=0;for(let Mt=0;Mt<3;Mt++){let Zt=Math.max(Z[Mt]-U[Mt],0,U[Mt]-Z[Mt+3]);gt+=Zt*Zt}gt=Math.sqrt(gt),B.xa=gt;let rt=B.d;this.nacHinh(B.geometry,rt,gt>(rt.dx?9:16)?2:gt>(rt.dx?3.5:7)?1:0)}}let{gl:R,r:I}=this,k=Math.round(this.W*this.tl*.7),G=Math.round(this.H*this.tl*.7),F=this.khungG(k,G),K=this.rtG||=new Re(1,1,{depthBuffer:!1}),O=B=>Math.round((a[B]*.5+.5)*(B&1?G:k)),q=Math.max(0,O(0)-2),tt=Math.max(0,O(1)-2),at=Math.min(k,O(2)+2)-q,St=Math.min(G,O(3)+2)-tt;K.viewport.set(0,0,k,G),K.scissor.set(q,tt,at,St),K.scissorTest=!0,I.setRenderTargetFramebuffer(K,F.f),I.setRenderTarget(K),I.render(this.canh,_),I.state.setScissorTest(!1),R.bindFramebuffer(R.DRAW_FRAMEBUFFER,F.f2),R.blitFramebuffer(q,tt,q+at,tt+St,q,tt,q+at,tt+St,R.COLOR_BUFFER_BIT,R.NEAREST),I.state.bindFramebuffer(R.FRAMEBUFFER,F.f),I.setRenderTarget(null),x.tG.value=F.e,x.uCoG.value=1}khungG(t,e){let{gl:n}=this,i=this.kG;if(i&&i.W==t&&i.H==e)return i;i&&(this.boKhung(i),n.deleteFramebuffer(i.f2),this.r.properties.remove(i.e)),i=this.kG={W:t,H:e,b:[],f:n.createFramebuffer(),f2:n.createFramebuffer()},n.bindFramebuffer(n.FRAMEBUFFER,i.f);for(let[a,l]of[[n.RGBA8,n.COLOR_ATTACHMENT0],[n.DEPTH_COMPONENT24,n.DEPTH_ATTACHMENT]]){let o=n.createRenderbuffer();i.b.push(o),n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.mau4,a,t,e),n.framebufferRenderbuffer(n.FRAMEBUFFER,l,n.RENDERBUFFER,o)}let r=i.t=n.createTexture();this.gan(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,e);for(let[a,l]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,a,l);return n.bindFramebuffer(n.FRAMEBUFFER,i.f2),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),i.e=this.boGl(xe,n.TEXTURE_2D,r),n.bindFramebuffer(n.FRAMEBUFFER,null),i}khungMs(t){let{gl:e,W:n,H:i}=this,r=this.khungCo[t];if(r&&r.W==n&&r.H==i)return r;r&&this.boKhung(r),r=this.khungCo[t]={W:n,H:i,f:e.createFramebuffer(),b:[]},e.bindFramebuffer(e.FRAMEBUFFER,r.f);for(let[a,l]of[[this.kieuMau,e.COLOR_ATTACHMENT0],[e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT]]){let o=e.createRenderbuffer();r.b.push(o),e.bindRenderbuffer(e.RENDERBUFFER,o),t>1?e.renderbufferStorageMultisample(e.RENDERBUFFER,t,a,n,i):e.renderbufferStorage(e.RENDERBUFFER,a,n,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,l,e.RENDERBUFFER,o)}return r}boKhung(t){let{gl:e}=this;e.deleteFramebuffer(t.f);for(let n of t.b)e.deleteRenderbuffer(n);t.t&&e.deleteTexture(t.t)}khungThu(){let{gl:t,W:e,H:n}=this,i=this.khungCo.thu;if(i&&i.W==e&&i.H==n)return i;i&&(this.boKhung(i),this.r.properties.remove(i.e));let r=t.createTexture();i=this.khungCo.thu={W:e,H:n,b:[],t:r,f:t.createFramebuffer()},this.gan(t.TEXTURE_2D,r),t.texStorage2D(t.TEXTURE_2D,1,this.kieuMau,e,n);for(let[a,l]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,a,l);return t.bindFramebuffer(t.FRAMEBUFFER,i.f),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),i.e=this.boGl(xe,t.TEXTURE_2D,r),i}veKhung(t){let{r:e,gl:n,W:i,H:r}=this,a=this.tl,l=Math.round(i*a),o=Math.round(r*a),c=a<1||!this.thang?this.khungThu():null,h=this.khungMs(Math.min(this.mau,this.mau4)),f=this.rt||=new Re(1,1,{depthBuffer:!1});if(f.viewport.set(0,0,l,o),f.scissor.set(0,0,l,o),f.scissorTest=a<1,e.setRenderTargetFramebuffer(f,h.f),e.setRenderTarget(f),e.render(this.canh,t),this.lenh=e.info.render.calls,this.tgT=e.info.render.triangles,e.state.setScissorTest(!1),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c?c.f:null),n.blitFramebuffer(0,0,l,o,0,0,l,o,n.COLOR_BUFFER_BIT,n.NEAREST),e.state.bindFramebuffer(n.FRAMEBUFFER,h.f),e.setRenderTarget(null),c){if(!this.cPh){let u=new Ne;u.setAttribute("aP",new se(new Float32Array([-1,-1,3,-1,-1,3]),2)),u.setIndex([0,1,2]);let p=new Me(u,new bn({glslVersion:Gn,vertexShader:tf,fragmentShader:ef,uniforms:{tA:{value:null},uC:{value:new ee},uS:{value:new Vt}},depthTest:!1,depthWrite:!1}));p.frustumCulled=!1,p.matrixAutoUpdate=!1,this.cPh=new Wi,this.cPh.matrixWorldAutoUpdate=!1,this.cPh.add(p),this.vPh=p.material.uniforms}this.vPh.tA.value=c.e,this.vPh.uC.value.set(l,o,1/i,1/r),this.vPh.uS.value.set(l/i,o/r),e.render(this.cPh,t)}}nacHinh(t,e,n){let[i,r]=n==2&&e.n2?[e.ni+(e.n1||0),e.n2]:n&&e.n1?[e.ni,e.n1]:[0,e.ni];return t.setDrawRange(i,r),r}phai(t,e){let n=t.anh;if(!n){let i=t.geometry,r=t.d.lap?new Si:new Ne;for(let l in i.attributes)r.setAttribute(l,i.attributes[l]);r.setIndex(i.index),t.d.lap&&(r.instanceCount=t.d.lap);let a=this.vatLieu(t.V,t.d);a.uniforms={...t.material.uniforms,uMo:{value:0}},n=t.anh=new Me(r,a),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorld.copy(t.matrixWorld),n.laAnh=1,this.canh.add(n),this.lamLa(t.V,t.d,n)}n.mX&&(n.material=t.material==t.mX?n.mX:n.mG,n.ct=n.material.ct),n.xa=t.xa,this.nacHinh(n.geometry,t.d,e),this.mo||=[],this.mo=this.mo.filter(i=>(i.o==t&&i.bo?.(),i.o!=t)),this.mo.push({o:t,b:n,t:0})}doGio(t,e=5){let{gl:n}=this,i=new Uint8Array(4),r=()=>n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,i);t(),r();let a=performance.now();for(let l=0;l<e;l++)t();return r(),(performance.now()-a)/e}datNet([t,e,n,i=3,r=4]){this.tl=t,this.mau=e,this.xaNhe=n,this.u.uXn.value.set(i,i*1.5);let a=Math.min(this.an,r);if(a&&a!=this.anCu){this.anCu=a;let{gl:l}=this;for(let o in this.be){let c=this.be[o];!c?.g||o[0]=="n"||(this.gan(l.TEXTURE_2D_ARRAY,c.g),l.texParameterf(l.TEXTURE_2D_ARRAY,this.AN.TEXTURE_MAX_ANISOTROPY_EXT,a))}}}soLieu(){let t=this.r.info;return{W:this.W,H:this.H,msaa:this.mau4,tamGiac:Math.round(this.tg),lo:this.sl,lenhVe:this.lenh,tgThat:this.tgT,tl:this.tl,mau:this.mau,thang:this.thang,kieuMau:this.kieuMau,anhMB:Math.round(this.anhMB),tamMB:Math.round(this.tamMB),hinhMB:+this.hinhMB.toFixed(1),lop:this.demLop,thieuLop:this.thieuLop||0,hang:this.hang.length,vung:Object.fromEntries(Object.entries(this.vung).map(([e,n])=>[e,n.lo.length])),chuongTrinh:t.programs?.length}}};var Ge=(s,t,e)=>s<t?t:s>e?e:s,Wn=s=>Math.atan2(Math.sin(s),Math.cos(s)),ts=(s,t,e)=>(e=Ge((e-s)/(t-s),0,1),e*e*(3-2*e));var af=35*Math.PI/180,of=[[1.3,.85],[1.5,.95],[1.8,1.05],[2.15,1.2],[2.5,1.35]],yr=.5,M_=10,lf=5.4,S_=1.2;function b_(s,t){let e=new Uint8Array(t),n=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],i=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],r=[],a=[];for(let d=0,m=1;d<30;d++)a[d]=d<2?0:(d>>1)-1,r[d]=m,m+=1<<a[d];let l=0,o=0,c=0,h=0,f=d=>{for(;o<d;)c|=s[l++]<<o,o+=8;let m=c&(1<<d)-1;return c>>>=d,o-=d,m},u=d=>{let m=new Uint16Array(16),v=new Uint16Array(16),w=new Uint16Array(d.length);for(let y of d)m[y]++;m[0]=0;for(let y=1;y<16;y++)v[y]=v[y-1]+m[y-1];for(let y=0;y<d.length;y++)d[y]&&(w[v[d[y]]++]=y);return[m,w]},p=([d,m])=>{let v=0,w=0,y=0;for(let E=1;E<16;E++){v|=f(1);let b=d[E];if(v-b<w)return m[y+v-w];y+=b,w=w+b<<1,v<<=1}throw Error("di.bin h\u1ECFng")},_=u([...Array(144).fill(8),...Array(112).fill(9),...Array(24).fill(7),...Array(8).fill(8)]),x=u(Array(30).fill(5));for(let d=0;!d;){d=f(1);let m=f(2),v=_,w=x;if(!m){c=o=0;let y=s[l]|s[l+1]<<8;l+=4,e.set(s.subarray(l,l+y),h),l+=y,h+=y;continue}if(m==2){let y=f(5)+257,E=f(5)+1,b=f(4)+4,g=Array(19).fill(0);for(let C=0;C<b;C++)g[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][C]]=f(3);let T=u(g),D=[];for(;D.length<y+E;){let C=p(T);if(C<16)D.push(C);else{let U=C==16?D[D.length-1]:0;for(let P=C==16?3+f(2):C==17?3+f(3):11+f(7);P--;)D.push(U)}}v=u(D.slice(0,y)),w=u(D.slice(y))}for(let y;(y=p(v))!=256;)if(y<256)e[h++]=y;else{let E=n[y-257]+f(i[y-257]),b=p(w),g=r[b]+f(a[b]);for(;E--;h++)e[h]=e[h-g]}}return e}function Ns(s,t,e,n,i,r){let a=Ge(n*n*Ge(t,-2*i/n,2*i/n)-2*n*s.v,-r,r);return s.v+=a*e,s.v*e}var Lo=class{constructor(t,e,{cuaT2:n=!1}={}){let i=this.dl=t,r=a=>[a[0]-5,a[2],10-a[1]];this._T=r,this.noi_=i.noi,this.menu=i.menu,this.cho_=Object.fromEntries(i.cho.map(a=>[a.ma,a])),this.choNgoi=i.cho.map(a=>({ma:a.ma,nut:a.nut,ten:a.ten,phu:a.phu,goc:a.goc,kieu:a.kieu,dau:r(a.dau)})),this.cua=i.cua.map(a=>({ten:a.ten,ban_le:r([...a.ban_le,0]),goc:0,mo:0,rong:a.rong,cao:a.cao,huong:[a.huong[0],-a.huong[1]],toiDa:a.do*Math.PI/180})),this._nhom=i.nhom.map(a=>({...a,mo:0,l:{v:0},dich:0,canh:a.canh.map(l=>this.cua.find(o=>o.ten==l))}));for(let a of this._nhom){let l=i.cua.filter(o=>o.ten==a.canh[0].ten||o.ten==a.canh[a.canh.length-1].ten);a.a=l[0].ban_le,a.b=l[1]?l[1].ban_le:l[0].ban_le.map((o,c)=>o+l[0].huong[c]*l[0].rong)}this.nhom=this._nhom.filter(a=>!a.them),this.cuaT2=!1,this.cua_=this.cua,this.cua=this.cua.filter(a=>a.ten!="l"),this._moLuoi(new Uint8Array(e)),this.cam={x:0,y:1.5,z:14,yaw:0,pitch:0,q:[0,0,0,1]},this.bao=null,this.v=0,this.luot=0,this.tt="dung",this.cho=null,this.noi="pho",this.vung="mt",this.sapQua=[],this.dich=null,this.duong=[],this.conMet=0,this.chop=0,this.giuToi=!1,this.nhay=null,this.viec=null,this.nganSach=S_,this.kho_={},this.am=null,this.x=this.z=this.h=0,this.vx=this.vz=0,this.mx=this.mz=this.mh=this.ux=this.uz=this.uh=0,this.ly={v:0},this.lp={v:0},this.nga=null,this.keoLuc=99,this.keoDi=0,this.qx=this.qy=0,this.P=null,this.hen=null,this.den=null,this.u=0,this.lu={v:0},this.quayV=0,this.a_=0,this._m={h:0,c:0,gx:0,gz:0},this.t1_=[0,0,0],this.t2_=[0,0,0],this.khoa=!1,this.t3_=[0,0,0],n&&this.batCuaT2(!0),this.datTai(i.menu[0].ma)}get nhan(){return this.cho_[this.cho]||this.noi_[this.noi]}_moLuoi(t){let{lop:e,khoi:n,goc:i,co:r,dai:a}=this.dl.luoi,l=b_(t,a),o=0;[this.NX,this.NZ]=r,[this.X0,this.Z0,this.H0]=i;let c=this.N=r[0]*r[1],h=this.NL=e.length;this.CO=new Float32Array(h*c),this.KC=new Uint8Array(h*c),e.forEach(({o:[d,m,v,w],h0:y},E)=>{let b=v*w,g=o,T=o+b,D=T+b;o=D+b;let C=0;for(let U=0,P=0;U<v;U++)for(let R=0;R<w;R++,P++){let I=l[T+P]|l[D+P]<<8;C+=I&1?-(I+1>>1):I>>1;let k=E*c+(d+U)*r[1]+m+R;(this.KC[k]=l[g+P])&&(this.CO[k]=y+C/1e3)}});let[f,u,p]=n;this.KN=n,this.KB=l.subarray(o,o+Math.ceil(f*u*p/8)),o+=Math.ceil(f*u*p/8);let _=this.dl.cuaT2;if(_){let d=_.o[2]*_.o[3];_.c=l.subarray(o,o+d),_.h=l.subarray(o+d,o+2*d),o+=2*d}this.tuyen_=[new Map,new Map];let x=this.dl.tuyen;if(x)for(let[d,m]of[x.thuong,x.cuaT2||[]].entries())for(let[v,w,y]of m){let E=[[(l[o]|l[o+1]<<8)/250-4,(l[o+2]|l[o+3]<<8)/250-11]],b=E[0][0],g=E[0][1];o+=4;for(let T=1;T<y;T++,o+=2)E.push([b+=(l[o]<<24>>24)/250,g+=(l[o+1]<<24>>24)/250]);this.tuyen_[d].set(v+">"+w,E)}this.lg=0,this.G=new Float32Array(h*c),this.TR=new Int32Array(h*c),this.DAU=new Uint32Array(h*c),this.LAN=0,this.KIN=new Uint32Array(h*c);for(let d of[this.G,this.TR,this.DAU,this.KIN])d.fill(0)}_o(t,e,n,i=.45){if(t<0||e<0||t>=this.NX||e>=this.NZ)return-1;let r=t*this.NZ+e,{N:a,NL:l,KC:o,CO:c}=this,h=this.lg*a+r,f=-1;if(o[h]){let u=Math.abs(c[h]-n);if(u<.17&&u<i)return h}for(let u=0;u<l;u++)if(h=u*a+r,o[h]){let p=Math.abs(c[h]-n);if(p<i){if(f=h,p<.17)return this.lg=u,h;i=p}}return f}_mau(t,e,n){let i=(t-this.X0)/.05-.5,r=(e-this.Z0)/.05-.5,a=Math.floor(i),l=Math.floor(r),o=i-a,c=r-l,h=this._m,f=this._o(a,l,n),u=this._o(a+1,l,n),p=this._o(a,l+1,n),_=this._o(a+1,l+1,n),x=D=>D<0?0:this.KC[D]*.005,d=x(f),m=x(u),v=x(p),w=x(_),y=f<0?0:(1-o)*(1-c),E=u<0?0:o*(1-c),b=p<0?0:(1-o)*c,g=_<0?0:o*c,T=y+E+b+g;return h.c=d*(1-o)*(1-c)+m*o*(1-c)+v*(1-o)*c+w*o*c,h.gx=((m-d)*(1-c)+(w-v)*c)/.05,h.gz=((v-d)*(1-o)+(w-m)*o)/.05,h.h=T>1e-6?((f<0?0:this.CO[f]*y)+(u<0?0:this.CO[u]*E)+(p<0?0:this.CO[p]*b)+(_<0?0:this.CO[_]*g))/T:n,h}_tam(t){let e=t%this.N,n=Math.floor(e/this.NZ);return[this.X0+(n+.5)*.05,this.Z0+(e-n*this.NZ+.5)*.05,this.CO[t]]}_ganNhat(t,e,n,i=1.2,r=.24,a=.45){let l=Math.floor((t-this.X0)/.05),o=Math.floor((e-this.Z0)/.05),c=Math.ceil(i/.05),h=-1,f=1e9;for(let u=-c;u<=c;u++)for(let p=-c;p<=c;p++){let _=u*u+p*p;if(_<f&&_<=c*c){let x=this._o(l+u,o+p,n,a);x>=0&&this.KC[x]*.005>=r&&(f=_,h=x)}}return h<0&&r>.21+.005?this._ganNhat(t,e,n,i,.21+.005,a):h}*_loang(t,e,n=null,i=2){let{NZ:r,N:a,KC:l,CO:o,G:c,TR:h,DAU:f}=this,u=++this.LAN,p=[],_=[],x=this.KIN,[d,m,v]=e>=0?this._tam(e):[0,0,0],w=e%a,y=Math.floor(w/r),E=w-y*r,b=Math.ceil((.21+.004)/.005),g=[1,-1,0,0,1,1,-1,-1],T=[0,0,1,-1,1,-1,1,-1],D=new Int32Array(4),C=i*.05,U=(O,q)=>{let tt=p.length;for(p.push(O),_.push(q);tt;){let at=tt-1>>1;if(_[at]<=q)break;p[tt]=p[at],_[tt]=_[at],tt=at}p[tt]=O,_[tt]=q},P=()=>{let O=p[0],q=p.pop(),tt=_.pop(),at=p.length;if(at){let St=0;for(;;){let B=2*St+1;if(B>=at||(B+1<at&&_[B+1]<_[B]&&B++,_[B]>=tt))break;p[St]=p[B],_[St]=_[B],St=B}p[St]=q,_[St]=tt}return O},R=O=>{if(n)return 0;let q=O%a,tt=Math.floor(q/r);return Math.hypot(this.X0+(tt+.5)*.05-d,this.Z0+(q-tt*r+.5)*.05-m)},I=-1,k=null,G=0,F=1e9;for(c[t]=0,h[t]=-1,f[t]=u,U(t,R(t));p.length;){let O=P();if(x[O]==u)continue;x[O]=u,++G%40==0&&(yield);let q=O%a,tt=Math.floor(q/r),at=q-tt*r,St=o[O];if(n){let B=n.get(Math.floor((this.X0+tt*.05)/.2)*1e3+Math.floor((this.Z0+at*.05)/.2));if(B){for(let Z of B)if(Math.abs(Z[3]-St)<.3){let ot=c[O]+Z[2];(!k||ot<k[0])&&(k=[ot,O,Z],F=Math.min(F,c[O]))}}if(k&&(c[O]>F+1||c[O]>k[0]))break}else if(Math.abs(tt-y)<i&&Math.abs(at-E)<i&&Math.abs(St-v)<.2){I=O;break}for(let B=0;B<8;B++){if(B>3&&(D[g[B]>0?0:1]<0||D[T[B]>0?2:3]<0))continue;let Z=this._o(tt+g[B]*i,at+T[B]*i,St,.1+.06*i);if(Z>=0&&l[Z]<b&&(Z=-1),Z>=0&&i>1){let Mt=this._o(tt+g[B],at+T[B],St,.16);(Mt<0||l[Mt]<b)&&(Z=-1)}if(B<4&&(D[B]=Z),Z<0||x[Z]==u)continue;let ot=l[Z]*.005,gt=ot<yr+.1?(yr+.1-ot)/.36:0,rt=c[O]+C*(B>3?Math.SQRT2:1)*(1+1.7*gt*gt+(this.TAM&&this.TAM[Z]<100?.0015*(100-this.TAM[Z])**2:0));(f[Z]!=u||rt<c[Z])&&(f[Z]=u,c[Z]=rt,h[Z]=O,U(Z,rt+R(Z)))}}if(k&&(I=k[1]),I<0)return i>1?yield*this._loang(t,e,n,1):null;let K=n||I==e?[]:[e];for(let O=I;O>=0;O=h[O])K.push(O);return[K.reverse(),k&&k[2]]}_thang(t,e,n){let i=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(1,Math.ceil(i/.04)),a=t[2];for(let l=1;l<=r;l++){let o=this._mau(t[0]+(e[0]-t[0])*l/r,t[1]+(e[1]-t[1])*l/r,a);if(o.c<n||Math.abs(o.h-a)>.09)return!1;a=o.h}return Math.abs(a-e[2])<.2}*_duong(t,e,n=null,i=!1){let r=e.p,a=this._ganNhat(t[0],t[1],t[2],.5,.21+.005);if(a<0)return null;let l=i||!e.ma?null:yield*this._moc(e.ma),o=l?-1:this._ganNhat(r[0],r[1],r[2],.6,.21+.005);if(!l&&o<0)return null;let c=yield*this._loang(a,o,l);if(!c)return i||!l?null:yield*this._duong(t,e,n,!0);let[h,f]=c,u=h.map(P=>this._tam(P)),p=h.map(P=>this.KC[P]*.005);u[0]=t;let _=[];if(f){_=f[0].slice(Math.min(f[0].length-1,f[1]+2));let P=_[0];u.push([P[0],P[1],P[2]]),p.push(p[p.length-1]),_=_.slice(1)}else u.length>1?u[u.length-1]=[r[0],r[1],u[u.length-1][2]]:u.push([r[0],r[1],t[2]]);let x=0,d=[t];for(yield;x<u.length-1;){let P=x+1,R=1,I=p[x],k=[];for(let F=x;F<u.length;F++)I=Math.min(I,p[F]),k.push(I);let G=x+1;for(let F=x+2;F<u.length&&F<x+400;F+=Math.max(1,R)){if(this._thang(u[x],u[F],Math.max(.21,Math.min(yr,k[F-x]-.012))))P=F,R=Math.min(8,R+1),G=F;else if(R>1)F-=R,R=1,F<G&&(F=G);else if(F>G+12)break;F%3==0&&(yield)}d.push(u[P]),x=P,yield}let m=!1;if(n){let P=d[1];_.length&&Math.hypot(P[0]-t[0],P[1]-t[1])<.3&&(P=_[0]);let R=Math.hypot(P[0]-t[0],P[1]-t[1])||1,I=((P[0]-t[0])*n[0]+(P[1]-t[1])*n[1])/R;if(m=I<.3,!m&&I<.995){let k=Math.min(.35,R*.4),G=[t[0]+n[0]*k,t[1]+n[1]*k,0];G[2]=this._mau(G[0],G[1],t[2]).h,this._thang(t,G,.21+.008)&&this._thang(G,P,.21)?d.splice(1,0,G):m=I<.8}}let v=d.length,w=d.concat(_),y=[[t[0],t[1],t[2]]],E=0,b=t[2];for(let P=1;P<w.length;P++){let R=w[P-1],I=w[P],k=w[P-2]||R,G=w[P+1]||I,F=Math.hypot(I[0]-R[0],I[1]-R[1]),K=Math.max(1,Math.round(F/.08)),O=P>v;for(let q=1;q<=K;q++){let tt=q/K,at=Z=>O?R[Z]+.5*tt*(I[Z]-k[Z]+tt*(2*k[Z]-5*R[Z]+4*I[Z]-G[Z]+tt*(3*(R[Z]-I[Z])+G[Z]-k[Z]))):R[Z]+(I[Z]-R[Z])*tt,St=[at(0),at(1),0],B=this._mau(St[0],St[1],b);b=St[2]=B.h,y.push(St)}P==v-1&&(E=y.length),P%8==0&&(yield)}let g=_.length?Math.min(y.length-1,E+19):y.length-1;yield;for(let P=0;P<70;P++){for(let R=1;R<g;R++){let I=y[R],k=y[R-1],G=y[R+1];if(P&&P%6&&Math.abs(k[0]+G[0]-2*I[0])+Math.abs(k[1]+G[1]-2*I[1])<4e-5)continue;R%60==0&&(yield);let F=I[0]+((k[0]+G[0])/2-I[0])*.7,K=I[1]+((k[1]+G[1])/2-I[1])*.7,O=this._mau(F,K,I[2]);if(O.c<yr){let q=Math.hypot(O.gx,O.gz),tt=O.c,at=O.h;if(q>.2){let St=Math.min(.02,(yr-tt)*.3)/q,B=F+O.gx*St,Z=K+O.gz*St;O=this._mau(B,Z,I[2]),O.c>tt?(F=B,K=Z):(O.c=tt,O.h=at)}}O.c>=.21+.008&&Math.abs(O.h-I[2])<.12&&(I[0]=F,I[1]=K,I[2]=O.h)}yield}for(let P=0;P<5;P++){let R=y.slice(0,g+1).map(I=>I.slice());for(let I=1;I<g;I++){let k=(R[I-1][0]+2*R[I][0]+R[I+1][0])/4,G=(R[I-1][1]+2*R[I][1]+R[I+1][1])/4;this._mau(k,G,R[I][2]).c>=.21+.003&&(y[I][0]=k,y[I][1]=G)}yield}y.length<2&&y.push(y[0].slice());let T=[0];for(let P=1;P<y.length;P++)T.push(T[P-1]+Math.hypot(y[P][0]-y[P-1][0],y[P][1]-y[P-1][1]));let D=T[T.length-1],C=Math.max(1,Math.round(D/.08)),U=[[...y[0].slice(0,3),.5]];yield;for(let P=1,R=1,I=t[2];P<=C;P++){let k=D*P/C;for(;R<y.length-1&&T[R]<k;)R++;let G=(k-T[R-1])/(T[R]-T[R-1]||1),F=y[R-1][0]+(y[R][0]-y[R-1][0])*G,K=y[R-1][1]+(y[R][1]-y[R-1][1])*G,O=[F,K,I,0],q;for(let tt=0;tt<4;tt++){q=this._mau(O[0],O[1],I);let at=Math.hypot(q.gx,q.gz);if(q.c>=.21+.003||at<.1||P==C)break;let St=Math.min(.03,(.21+.006-q.c)/Math.max(.6,at))/at;O[0]+=q.gx*St,O[1]+=q.gz*St}q=this._mau(O[0],O[1],I),O[2]=I=q.h,O[3]=q.c,U.push(O),P%80==0&&(yield)}return U.gat=m,U}*_moc(t){let e=this.cuaT2?1:0,n=this.kho_,i=t+e;if(n[i])return n[i];let r=new Map;for(let o=0;o<=e;o++)for(let[c,h]of this.tuyen_[o]){let[f,u]=c.split(">");u==t?r.set(f,[h,0]):f==t&&r.set(u,[h,1])}if(!r.size)return null;let a=this.cho_[t]?this.cho_[t].vao:this.noi_[t].v,l=new Map;for(let[o,c]of r.values()){let h=o.map(_=>_.slice());c&&h.reverse(),yield;let f=0,u=a[2],p=h.length;for(let _=p-1;_>=0;_--){let x=h[_];_<p-1&&(f+=Math.hypot(x[0]-h[_+1][0],x[1]-h[_+1][1])),u=x[2]=this._mau(x[0],x[1],u).h;for(let d=0;d<(_?2:1);d++){let m=x[0]+(d?(h[_-1][0]-x[0])/2:0),v=x[1]+(d?(h[_-1][1]-x[1])/2:0),w=Math.floor(m/.2)*1e3+Math.floor(v/.2),y=l.get(w),E=[h,_,f,u];y?y.push(E):l.set(w,[E])}_%60==0&&(yield)}}return n[i]=l}*_nong(){let t=[...this.menu.map(e=>e.ma),...this.choNgoi.map(e=>e.ma)];for(let e of t)yield*this._moc(e),yield;for(let e of t.slice(0,6)){let n=this.noi_[e];yield*this._duong([this.x,this.z,this.h],{ma:e,p:n.v});let i=yield*this._duong([this.x,this.z,this.h],{ma:null,p:this.noi_[this.noi].v});i&&this._nhip(i,1),yield}this.am=0}_lamHet(t){let e;do e=t.next();while(!e.done);return e.value}_nhip(t,e){let n=t.length,i=new Float32Array(n),r=new Float32Array(n);for(let _=1;_<n;_++)i[_]=i[_-1]+Math.hypot(t[_][0]-t[_-1][0],t[_][1]-t[_-1][1]);let a=new Float32Array(n),l=new Float32Array(n),o=new Uint8Array(n),c=0,h=0;for(let _=0;_<n;_++){for(;i[_]-i[c]>.7;)c++;for(;h<n-1&&i[h]-i[_]<.7;)h++;let x=t[_],d=t[c],m=t[h];i[_]-i[c]>.15&&i[h]-i[_]>.15&&(a[_]=Math.abs(Wn(Math.atan2(m[0]-x[0],m[1]-x[1])-Math.atan2(x[0]-d[0],x[1]-d[1])))/Math.max(.6,(i[h]-i[c])/2));let v=t[Math.max(0,_-2)],w=t[Math.min(n-1,_+2)];_>1&&_<n-2&&(l[_]=Math.abs(Wn(Math.atan2(w[0]-x[0],w[1]-x[1])-Math.atan2(x[0]-v[0],x[1]-v[1])))/.16),o[_]=Math.abs(m[2]-d[2])/Math.max(.3,i[h]-i[c])>.18?1:0}let f=0,u=0;for(let[_,x]of e?of:of.slice(0,2)){this.muc_=u;let d=.8;for(let m=0;m<n;m++)r[m]=Math.min(o[m]?x:_>1.5?1.5+(_-1.5)*ts(.42,.72,t[m][3]):_,Math.max(.45,d/Math.max(.01,a[m])),Math.max(.4,Math.sqrt(2/Math.max(.01,l[m]))));r[n-1]=0;for(let m=n-2;m>=0;m--)r[m]=Math.min(r[m],Math.sqrt(r[m+1]*r[m+1]+2*.85*(i[m+1]-i[m])));f=0;for(let m=1;m<n;m++)f+=(i[m]-i[m-1])/Math.max(.15,(r[m]+r[m-1])/2);if(f<=(e?15:9))break;u++}let p=new Float32Array(n);for(let _=n-2;_>=0;_--)p[_]=p[_+1]+(i[_+1]-i[_])/Math.max(.15,(r[_]+r[_+1])/2);return{S:t,s:i,bang:r,doc:o,con:p,L:i[n-1],T:f,muc:this.muc_}}datTai(t){this.khoa=!1;let e=this.cho_[t],n=this.noi_[e?e.goc:t];if(!n)return!1;let i=e?e.vao:n.v;return this.x=i[0],this.z=i[1],this.h=this._mau(i[0],i[1],i[2]).h,this.vx=this.vz=this.v=0,this._thoi(),this.cho=e?t:null,this.ngoi=e||null,this.u=e?1:0,this.lu.v=0,this.tt=e?"ngoi":"dung",this.nga=null,this.ly.v=this.lp.v=this.qx=this.qy=this.quayV=0,this.cam.yaw=(e||n).yaw,this.cam.pitch=(e||n).pitch,this._dich3(),[this.mx,this.mz,this.mh]=this.t3_,this.ux=this.uz=this.uh=0,this._cam(),this._noi(),!0}_thoi(){this.P=this.hen=this.den=this.viec=null,this.dich=null,this.duong=[],this.sapQua=[],this.conMet=0}diToi(t){let e=this.cho_[t],n=e||this.noi_[t];return!n||e&&this.cho==t&&this.tt=="ngoi"?!1:this._di({ma:t,p:e?e.vao:n.v,ngoi:e||null,nhin:[n.yaw,n.pitch],menu:1})}_di(t){if(this.khoa=!1,this.nhay=this.nhay&&this.nhay.xong?this.nhay:null,this.keoLuc=99,this.keoDi=this.qx=this.qy=0,this.ngoi)return t.ngoi==this.ngoi?(this.hen=this.viec=null,this.tt="ngoixuong",this.nga=t.nhin,!0):(this.hen=t,this.dich=this._T([t.p[0],t.p[1],t.p[2]]),this._viec(t,[this.x,this.z,this.h]),this._dungDay(),!0);this.dich=this._T([t.p[0],t.p[1],t.p[2]]);let e=Math.hypot(this.vx,this.vz),n=this.P;if(n){let i=n.at+n.v*n.v/1.6+n.v*.2+.1,r=1;for(;r<n.S.length-1&&n.s[r]<i;)r++;for(n.cat=Math.min(n.cat??1e9,n.s[r]);r>1&&n.s[r]>n.cat+1e-4;)r--;this.den=n.y={ma:null,ngoi:null,nhin:null,menu:0};let a=n.S[Math.max(0,r-2)],l=n.S[r],o=Math.hypot(l[0]-a[0],l[1]-a[1])||1;return this.hen=null,this._viec(t,l.slice(0,3),[(l[0]-a[0])/o,(l[1]-a[1])/o],n,r),!0}return e>.06?(this.hen=t,this.viec=null,this.tt="tay",!0):(this.hen=null,this.nga=null,this.tt="di",this._viec(t,[this.x,this.z,this.h]),!0)}_viec(t,e,n=null,i=null,r=0){this.viec={y:t,g:this._duong(e,t,n),cu:i,ic:r,S:null,xong:!1},this.am&&(this.am=null)}_lam(){let t=this.viec;if(!t.xong){let e=performance.now(),n;do n=t.g.next();while(!n.done&&performance.now()-e<this.nganSach);if(!n.done||(t.xong=!0,t.S=n.value,t.S&&!t.cu&&!this.ngoi))return}if(!t.S){this.viec=this.hen=null,this.dich=null,this.tt=="di"&&!this.P&&(this.tt="dung");return}if(!this.ngoi){if(t.cu){let e=this.P;if(e!=t.cu){this.viec=null;return}if(t.S.gat){if(e.at<e.cat-.004&&e.v>.03)return;this._batDau(t.S,t.y,0);return}let n=Math.max(0,(e.i_||0)-2),i=e.S.slice(n,t.ic).concat(t.S),r=e.at-e.s[n];this._batDau(i,t.y,e.v,r,e.a);return}this._batDau(t.S,t.y,0)}}_batDau(t,e,n,i=0,r=0){let a=this.P=this._nhip(t,e.menu);this.viec=this.hen=null,a.at=i,a.y=e,a.v=n,a.a=r,a.cua=this._cuaTren(a),this.tt="di",this.den=e,this.nga=null;let l=t[t.length-1];this.dich=this._T(l),this.duong=t.filter((o,c)=>c%3==0||c==t.length-1).map(this._T),this.sapQua=[];for(let o=0;o<t.length;o+=8){let c=this._vung(t[o][0],t[o][1],t[o][2]);c!=this.vung&&!this.sapQua.includes(c)&&this.sapQua.push(c)}}conLai(){let t=this.P;if(!t||t.cat!=null)return 0;let e=t.i_||0;return t.con[e]?Math.max(0,t.con[e]-(t.at-t.s[e])/Math.max(.15,t.bang[e])):0}get coToiNgay(){return!!(this.P&&this.den&&this.den.ma&&!this.nhay&&this.conLai()>15)}toiNgay(){return this.coToiNgay?(this.nhay={ma:this.den.ma,t:0,xong:!1},!0):!1}_buocNhay(t){let e=this.nhay;if(!e.xong){if(e.t+=t,this.chop=ts(0,.25,e.t),e.t>=.25){let n=this.cho_[e.ma];e.xong=!0,e.t=0,this.datTai(e.ma),this.chop=1,this.doiCho=!0,this.bao&&(this.bao("ngay",e.ma),this.bao(n?"ngoi":"toi",e.ma))}return}this.giuToi||(e.t+=t,this.chop=1-ts(0,.35,e.t),e.t>=.35&&(this.chop=0,this.nhay=null))}batCuaT2(t){let e=this.dl.cuaT2;if(!e||t==this.cuaT2)return!1;this.am=null;let[n,i,r,a]=e.o,{NZ:l,N:o,KC:c,CO:h}=this;if(!e.goc_){e.goc_=[new Uint8Array(r*a),new Float32Array(r*a)];for(let f=0,u=0;f<r;f++)for(let p=0;p<a;p++,u++){let _=o*e.lop+(n+f)*l+i+p;e.goc_[0][u]=c[_],e.goc_[1][u]=h[_]}e.kb=this.KB.slice()}for(let f=0,u=0;f<r;f++)for(let p=0;p<a;p++,u++){let _=o*e.lop+(n+f)*l+i+p;c[_]=t?e.c[u]:e.goc_[0][u],h[_]=t?e.san+(e.h[u]-128)/1e3:e.goc_[1][u]}if(t){let[f,u,p]=this.KN;for(let[_,x,d,m,v,w]of e.trong)for(let y=Math.floor((_-this.X0)/.1);y<(x-this.X0)/.1;y++)for(let E=Math.floor((d-this.Z0)/.1);E<(m-this.Z0)/.1;E++)for(let b=Math.floor((v-this.H0)/.1);b<(w-this.H0)/.1;b++){let g=(y*u+E)*p+b;this.KB[g>>3]&=~(1<<7-(g&7))}}else this.KB.set(e.kb);return this.cuaT2=t,this.nhom=this._nhom.filter(f=>t||!f.them),this.cua=this.cua_.filter(f=>t||f.ten!="l"),!0}_cuaTren(t){let e=[],n=t.S,i=(a,l)=>{let o=a.b[0]-a.a[0],c=a.b[1]-a.a[1],h=Ge(((l[0]-a.a[0])*o+(l[1]-a.a[1])*c)/(o*o+c*c),0,1);return Math.hypot(l[0]-a.a[0]-o*h,l[1]-a.a[1]-c*h)<.26},r=(a,l,o)=>(l[0]-a[0])*(o[1]-a[1])-(l[1]-a[1])*(o[0]-a[0]);for(let a of this.nhom)for(let l=1;l<n.length;l++){let o=n[l-1],c=n[l];Math.abs(o[2]-a.tam[2])<1&&(r(a.a,a.b,o)*r(a.a,a.b,c)<=0&&r(o,c,a.a)*r(o,c,a.b)<0||(l==1||l==n.length-1)&&i(a,c))&&e.push({g:a,s:t.s[l]})}return e}dung(){this.hen=this.viec=null;let t=this.P;if(!t){this.dich=null,this.tt=="di"&&(this.tt="dung");return}let e=t.at+t.v*t.v/1.6+.08;if(e>(t.cat??t.L)-.1)return;let n=1;for(;n<t.S.length-1&&t.s[n]<e;)n++;t.cat=t.s[n],t.y={...t.y,ma:null,ngoi:null,nhin:null},this.den=t.y,this.dich=this._T(t.S[n])}dungDay(){this.hen=this.viec=null,this.dich=null,this.ngoi&&this._dungDay()}_dungDay(){if(this.tt=="dungday")return;this.tt="dungday";let t=this.ngoi;this.nga=null,this.bao&&this.bao("dungday",t.ma)}_dac(t,e,n){let[i,r,a]=this.KN,l=Math.floor((t-this.X0)/.1),o=Math.floor((e-this.Z0)/.1),c=Math.floor((n-this.H0)/.1);if(l<0||o<0||c<0||l>=i||o>=r||c>=a)return 0;let h=(l*r+o)*a+c;return this.KB[h>>3]>>7-(h&7)&1}ngam(t,e){let n=Math.hypot(...e)||1,i=e[0]/n,r=e[1]/n,a=-e[2]/n,l=t[0]+5,o=t[1],c=10-t[2],h=.3,f=0,u=Math.abs(r)>1e-4;for(;h<34;h+=.035){let m=l+i*h,v=c+a*h,w=o+r*h;if(r<-.01){let y=this._o(Math.floor((m-this.X0)/.05),Math.floor((v-this.Z0)/.05),w,.14);if(y>=0&&w<=this.CO[y]+.02){f=2;break}}if(this._dac(m,v,w)){f=1;break}}if(!f)return null;let p=[l+i*h,c+a*h,o+r*h],_=null,x=1;for(let m of this.dl.cho){let v=Math.hypot(p[0]-m.dau[0],p[1]-m.dau[1],(p[2]-m.dau[2])*.8)/m.rong;v<x&&(x=v,_=m)}if(_&&f==1)return{...this._xyz(_.vao),cho:_.ma};let d=-1;if(f==2)d=this._ganNhat(p[0],p[1],p[2],.6,.27,.3);else{let m=Math.hypot(i,a)||1,v=i/m,w=a/m;for(let y=.1;y<1.7&&d<0;y+=.1)for(let E of[0,-.25,.25]){let b=p[0]-v*y-w*E,g=p[1]-w*y+v*E;for(let T of[.2,.8,1.4,2]){let D=this._o(Math.floor((b-this.X0)/.05),Math.floor((g-this.Z0)/.05),p[2]-T,.4);if(D>=0&&this.KC[D]*.005>=.24){d=D;break}}if(d>=0)break}if(d<0){for(let y of[.3,1,1.7])if((d=this._ganNhat(p[0],p[1],p[2]-y,1.3,.24,.4))>=0)break}}return d<0?null:this._xyz(f==2&&this.KC[d]&&Math.hypot(this._tam(d)[0]-p[0],this._tam(d)[1]-p[1])<.05?[p[0],p[1],this.CO[d]]:this._tam(d))}_xyz(t){return{x:t[0]-5,y:t[2],z:10-t[1]}}cham(t,e){let n=this.ngam(t,e);return n?n.cho?this.diToi(n.cho)?n:null:this._di({ma:null,p:[n.x+5,10-n.z,n.y],ngoi:null,nhin:null,menu:0})?n:null:null}update(t,e={}){if(this.khoa)return!1;t=Ge(t,0,.1);let n=this.cam,i=n.x,r=n.y,a=n.z,l=n.yaw,o=n.pitch,c=0;for(let d of this.cua)c+=Math.abs(d.goc);let h=e.xoay||0,f=e.cui||0;h||f?this.keoDi+=Math.abs(h)+Math.abs(f):e.keo||(this.keoDi=0);let u=this.keoDi>.022;if(e.keo&&!u&&(e={...e,keo:!1}),(h||f)&&!u)n.yaw+=h,n.pitch+=f;else if(h||f){n.yaw+=h,n.pitch+=f,this.keoLuc=0,this.ly.v=this.lp.v=0;let d=1-Math.exp(-t/.05);this.qx+=((e.xoay||0)/(t||.016)-this.qx)*d,this.qy+=((e.cui||0)/(t||.016)-this.qy)*d}else if(e.keo){let d=Math.exp(-t/.05);this.qx*=d,this.qy*=d,this.keoLuc=0}if(this.viec)this._lam();else if(this.am!==0&&!this.P&&this.tt!="tay"){this.am||=this._nong();let d=performance.now();for(;this.am&&performance.now()-d<this.nganSach*.6;)this.am.next()}this.nhay&&this._buocNhay(t);let p=Math.max(1,Math.ceil(t*120-1e-6));for(let d=0;d<p&&t>0;d++)this._buoc(t/p,e);n.pitch=Ge(n.pitch,-1.35,1.35),n.yaw=Wn(n.yaw),this._cam(),this._noi();let _=0;for(let d of this.cua)_+=Math.abs(d.goc);let x=this.nhay||this.doiCho;return this.doiCho=!1,!!x||Math.abs(n.x-i)+Math.abs(n.y-r)+Math.abs(n.z-a)>2e-5||Math.abs(Wn(n.yaw-l))+Math.abs(n.pitch-o)>2e-5||Math.abs(_-c)>1e-4}_buoc(t,e){let n=this.cam,i=!!this.P;this.keoLuc+=t;let r=e.keo,a=e.tien||0,l=e.ngang||0,o=Math.hypot(a,l)>.05;if(!r&&this.keoLuc>0)if(Math.abs(this.qx)+Math.abs(this.qy)>.004){let m=Math.exp(-t/.22);n.yaw+=this.qx*t,n.pitch+=this.qy*t,this.qx*=m,this.qy*=m}else this.qx=this.qy=0;let c=Ge(e.quay||0,-1,1)*1.05;if(c||Math.abs(this.quayV)>.002?(this.quayV+=(c-this.quayV)*(1-Math.exp(-t/.16)),n.yaw+=this.quayV*t,this.keoLuc=0):this.quayV=0,this.ngoi?this._buocNgoi(t,o):this.P&&!o?this._buocDuong(t,r):this._buocTay(t,a,l,e.nhanh),this.nga&&!r&&this.keoLuc>.25&&!(i&&this.keoLuc>1.6)){let m=Wn(this.nga[0]-n.yaw),v=this.nga[1]-n.pitch;n.yaw+=Ns(this.ly,m,t,2.4,af,1.4),n.pitch+=Ns(this.lp,v,t,2.2,.3,.8),Math.abs(m)+Math.abs(v)<.002&&Math.abs(this.ly.v)+Math.abs(this.lp.v)<.004&&(this.nga=null,this.ly.v=this.lp.v=0)}else if(!this.nga&&!i){let m=Math.exp(-t/.2);this.ly.v*=m,this.lp.v*=m,n.yaw+=this.ly.v*t,n.pitch+=this.lp.v*t}r&&this.nga&&(this.nga=null),this._dich3();let h=this.t3_,f=M_,u=f*f*(h[0]-this.mx)-2*f*this.ux,p=f*f*(h[1]-this.mz)-2*f*this.uz,_=f*f*(h[2]-this.mh)-2*f*this.uh,x=Math.hypot(u,p,_);if(x>lf){let m=lf/x;u*=m,p*=m,_*=m}this.ux+=u*t,this.uz+=p*t,this.uh+=_*t,this.mx+=this.ux*t,this.mz+=this.uz*t,this.mh+=this.uh*t,this._cuaMo(t),this.v=this.ngoi?0:Math.hypot(this.vx,this.vz);let d=this.P?ts(1.6,2.5,this.v):0;this.luot+=(d-this.luot)*(1-Math.exp(-t/.4))}_buocTay(t,e,n,i){let r=this.cam,a=Math.hypot(e,n)>.05;a&&((this.P||this.hen||this.viec)&&this._thoi(),this.nga=null,this.tt="tay");let l=this._mau(this.x,this.z,this.h),o=Math.sin(r.yaw),c=Math.cos(r.yaw),h=Math.max(1,Math.hypot(e,n)),f=i?2.1:1.35,u=Math.hypot(this.vx,this.vz);if(u>.1){let D=this._mau(this.x+this.vx/u*.3,this.z+this.vz/u*.3,this.h);D.c>.05&&Math.abs(D.h-this.h)>.06&&(f=Math.min(f,i?1.2:.9))}e<0&&(f*=.75);let p=a?(o*e+c*n)/h*f:0,_=a?(c*e-o*n)/h*f:0;for(let D of this.nhom)if(D.dich&&D.mo<.6){let C=D.tam[0]-this.x,U=D.tam[1]-this.z,P=Math.hypot(C,U);if(P<1.1&&Math.abs(D.tam[2]-this.h)<1){let R=(p*C+_*U)/(P||1);if(R>0){let I=R*(1-Ge((P-.5)/.5,0,1))/(P||1);p-=C*I,_-=U*I}}}let x=4*t,d=(D,C,U)=>{let P=p*D+_*C,R=-Math.min(5*Math.max(0,U),Math.sqrt(7*Math.max(0,U)));P<R&&(p-=D*(P-R),_-=C*(P-R),x=9*t)},m=Math.hypot(l.gx,l.gz),v=l.c,w=l.gx/m,y=l.gz/m;if(u>.15)for(let D=.08;D<.3+u*.3;D+=.09){let C=this._mau(this.x+this.vx/u*D,this.z+this.vz/u*D,this.h);if(C.c<.21+.01){let U=Math.hypot(C.gx,C.gz);U>.3&&d(C.gx/U,C.gz/U,D-.07);break}}m>.3&&v<.7&&d(w,y,v-.21);let E=1-Math.exp(-t/(x>5*t?.06:.12)),b=(p-this.vx)*E,g=(_-this.vz)*E,T=Math.hypot(b,g);if(T>x&&(b*=x/T,g*=x/T),this.vx+=b,this.vz+=g,Math.hypot(this.vx,this.vz)<.004&&!a?(this.vx=this.vz=0,this.tt=="tay"&&(this.tt="dung")):this._dich(this.vx*t,this.vz*t),this.hen&&!a&&Math.hypot(this.vx,this.vz)<.06){let D=this.hen;this.hen=null,this._di(D)}}_dich(t,e){let n=this.x,i=this.z,r=n+t,a=i+e,l=this._mau(r,a,this.h);for(let o=0;o<4&&l.c<.21;o++){let c=Math.hypot(l.gx,l.gz);if(c<.05)break;let h=Math.min(.03,(.21-l.c)/Math.max(.6,c))/c;r+=l.gx*h,a+=l.gz*h;let f=l.gx/c,u=l.gz/c,p=this.vx*f+this.vz*u;p<0&&(this.vx-=f*p,this.vz-=u*p),l=this._mau(r,a,this.h)}if(l.c<.21-.012&&l.c<this._mau(n,i,this.h).c){this.vx*=.5,this.vz*=.5;return}if(l=this._mau(r,a,this.h),Math.abs(l.h-this.h)>.2){this.vx=this.vz=0;return}this.x=r,this.z=a,this.h=l.h}_tai(t,e,n){let i=t.S,r=i.length-1,a=t.i_||0;for(t.s[a]>e&&(a=0);a<r-1&&t.s[a+1]<e;)a++;t.i_=a;let l=r?Ge((e-t.s[a])/(t.s[a+1]-t.s[a]||1),0,1):0,o=i[a],c=i[Math.min(r,a+1)],h=a?i[a-1]:[2*o[0]-c[0],2*o[1]-c[1],o[2]],f=a<r-1?i[a+2]:[2*c[0]-o[0],2*c[1]-o[1],c[2]];for(let u=0;u<3;u++)n[u]=o[u]+.5*l*(c[u]-h[u]+l*(2*h[u]-5*o[u]+4*c[u]-f[u]+l*(3*(o[u]-c[u])+f[u]-h[u])));return n}_buocDuong(t,e){let n=this.P,i=this.cam,r=n.cat??n.L,a=this.t1_,l=this.t2_,o=r-n.at,c=n.i_||0;for(;c<n.S.length-2&&n.s[c+1]<n.at;)c++;let h=Ge((n.at-n.s[c])/(n.s[c+1]-n.s[c]||1),0,1),f=n.bang[c]+(n.bang[Math.min(n.S.length-1,c+1)]-n.bang[c])*h;f=Math.min(f,Math.sqrt(2*.85*Math.max(0,o)),2.2*o+.012);for(let k of n.cua){let G=k.s-n.at;G>-.2&&k.g.mo<.85&&(f=Math.min(f,Math.max(0,(G-.75)*1.3)))}let u=n.doc[c],p=u?1.7:1.5+.45*Math.max(1,n.v);this._tai(n,Math.min(r,n.at+p),l),n.i_=c;let _=l[0]-this.x,x=l[1]-this.z,d=Math.hypot(_,x),m=this.den,v=m&&m.nhin?1-ts(.5,2.6,o):0,w=d>.25,y=w?Math.atan2(_,x):n.h0??i.yaw;w&&(n.h0=y);let E=(k,G)=>Math.sign(k)*Math.max(0,Math.abs(k)-G),b=(v?Wn(m.nhin[0]-i.yaw)*v:0)+E(Wn(y-i.yaw),.04)*(1-v),g=l[2]-this.h,T=w&&Math.abs(g)>.2?Ge(Math.atan2(g,d)*(g<0?.7:.35),-.4,.2):-.04,D=v?(m.nhin[1]-i.pitch)*v+E(T-i.pitch,.06)*(1-v):E(T-i.pitch,.06),C=this.keoLuc>1.6||this.keoLuc>98;if(C&&!e?(n.tu=Math.min(1,(n.tu??1)+t/1.2),i.yaw+=Ns(this.ly,b*n.tu,t,2.4,af,1.4),i.pitch+=Ns(this.lp,D*n.tu,t,1.7,.28,.7)):(n.tu=0,this.ly.v=this.lp.v=0),C&&this.keoLuc>3){let k=Math.abs(Wn(y-i.yaw));f*=1-.8*ts(.75,1.7,k)*(1-v)}let U=Ge((f-n.v)*5,-2.2,1);n.a+=Ge(U-n.a,-9*t,5*t),n.v>f+.02&&n.a>0&&(n.a=0),n.v=Math.max(0,n.v+n.a*t),n.v>3*o+.012&&(n.v=3*o+.012,n.a=Math.min(0,n.a)),n.at=Math.min(r,n.at+n.v*t);let P=this.x,R=this.z;this._tai(n,n.at,a),this.x=a[0],this.z=a[1],this.h=this._mau(a[0],a[1],this.h).h,this.vx=(this.x-P)/t,this.vz=(this.z-R)/t,this.conMet=o;let I=m&&m.ngoi;(I&&o<.02&&Math.abs(Wn(m.nhin[0]-i.yaw))<1.2||o<.003&&!(this.viec&&this.viec.cu==n))&&(this._thoi(),this.vx=this.vz=0,this.tt="dung",m&&m.nhin&&this.keoLuc>1.6&&(this.nga=m.nhin),I?(this.ngoi=I,this.tt="ngoixuong",this.u=0,this.lu.v=0,this.nga=m.nhin):this.bao&&this.bao("toi",m&&m.ma))}_buocNgoi(t,e){let n=this.tt=="dungday";e&&!n&&(this.hen=null,this._dungDay());let i=n||this.tt=="dungday"?0:1,r=1;if(i&&this.nga&&this.keoLuc>.25&&(r=1-.85*ts(.9,1.7,Math.abs(Wn(this.nga[0]-this.cam.yaw)))),this.u=Ge(this.u+Ns(this.lu,(i?1.012:-.012)-this.u,t,2.5,.62*r,1.5),0,1),i&&this.tt=="ngoixuong"&&this.u>=1&&(this.tt="ngoi",this.cho=this.ngoi.ma,this.bao&&this.bao("ngoi",this.cho)),!i&&this.u<=0){let a=this.hen;this.u=0,this.lu.v=0,this.ngoi=this.cho=null,this.tt="dung",this.hen=null,a&&(this.viec&&this.viec.y==a?this.tt="di":this._di(a))}}_cuaMo(t){let e=Math.hypot(this.vx,this.vz),n=this.cam;for(let i of this.nhom){let r=i.tam[0]-this.x,a=i.tam[1]-this.z,l=Math.hypot(r,a),o=Math.abs(i.tam[2]-this.h)<1,c=i.dich,h=this.P&&this.P.cua.find(p=>p.g==i&&p.s>this.P.at-.7),f=h?h.s-this.P.at:1e9;h&&f>-.6&&f<Math.max(2.2,this.P.v*1.9)||o&&!this.P&&!this.ngoi&&(l<.8||l<1.7&&(e>.2&&(this.vx*r+this.vz*a)/(e*l)>.5||Math.sin(n.yaw)*r/l+Math.cos(n.yaw)*a/l>.75))?c=1:(!o||l>(this.P?2:2.7))&&(c=0),o&&l<1.15&&(c=i.mo>.05||c?1:c),i.dich=c;let u=c-i.mo;if(Math.abs(u)>1e-4||Math.abs(i.l.v)>1e-4){i.mo=Ge(i.mo+Ns(i.l,u,t,c?4.2:2.2,c?1.15:.5,5),0,1);for(let p of i.canh)p.goc=p.toiDa*i.mo}}}_vung(t,e,n){for(let[i,r,a,l,o,c,h]of this.dl.vung)if(n>=r&&n<a&&t>=l&&t<o&&e>=c&&e<h)return i;return"mt"}_noi(){let t=this._vung(this.x,this.z,this.h);if(t!=this.vung){this.vung=t;let n=this.sapQua.indexOf(t);n>=0&&(this.sapQua=this.sapQua.slice(n+1)),this.bao&&this.bao("vung",t)}let e=null;for(let[n,i,r,a,l,o,c]of this.dl.khu)if(this.h>=i&&this.h<r&&this.x>=a&&this.x<l&&this.z>=o&&this.z<c){e=n;break}e&&e!=this.noi&&(this.noi=e,this.bao&&this.bao("noi",e))}_q(){this.khoa=!0,this._cam()}_dich3(){let t=this.t3_,e=this.h+1.5;if(this.ngoi){let n=this.ngoi.v,i=this.ngoi.cong,r=this.u,a=(1-r)*(1-r),l=2*r*(1-r),o=r*r;t[0]=this.x*a+i[0]*l+n[0]*o,t[1]=this.z*a+i[1]*l+n[1]*o,t[2]=e*a+i[2]*l+n[2]*o}else t[0]=this.x,t[1]=this.z,t[2]=e}_cam(){let t=this.cam;this.khoa||(t.x=this.mx-5,t.y=this.mh,t.z=10-this.mz);let e=-t.yaw/2,n=t.pitch/2,i=Math.cos(e),r=Math.sin(e),a=Math.cos(n),l=Math.sin(n);t.q[0]=i*l,t.q[1]=r*a,t.q[2]=-r*l,t.q[3]=i*a}};var Ei=window.DL,Ot=s=>document.getElementById(s),ci=Ot("c"),qe=Ot("canh"),ns=(s,t,e)=>Math.max(t,Math.min(e,s));var Zo=new URLSearchParams(location.search),Bc=matchMedia("(pointer:coarse)").matches,An=Zo.has("dt")||Bc&&Math.min(screen.width,screen.height)<700,Cc=matchMedia("(prefers-reduced-motion:reduce)"),en=Cc.matches;Cc.addEventListener?.("change",()=>en=Cc.matches);var zc=[qe,...document.querySelectorAll(".phai,.duoi")],Fe=document.body.classList,Jo=(s,t,e,n)=>{Ot("mot").textContent=s,Ot("mop").textContent=t;let i=Ot("vao");i.hidden=!e,i.disabled=!1,i.textContent=e||"",i.onclick=n,Ot("mo").classList.remove("het"),Fe.add("bia");for(let r of zc)r.inert=!0;e&&i.focus({preventScroll:!0})},Dt;try{Dt=new Io(ci,Ei,{dt:An,xem:+(Zo.get("xem")||0)})}catch(s){throw Jo("Ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c nh\xE0","Tr\xECnh duy\u1EC7t n\xE0y ch\u01B0a xem \u0111\u01B0\u1EE3c c\u1EA3nh 3D. B\u1EA1n m\u1EDF b\u1EB1ng Chrome, Edge ho\u1EB7c Safari b\u1EA3n m\u1EDBi gi\xFAp nh\xE9."),s}var Pc=s=>s*Math.PI/180,T_=()=>{let s={pho:["Ngo\xE0i ph\u1ED1","Shophouse 10B, Xu\xE2n H\xF2a \u2013 Tu L\u1EC5",-12,9],cua:["Tr\u01B0\u1EDBc c\u1EEDa qu\xE1n","Lillian Coffee",-13,-1],quan:["Trong qu\xE1n Lillian","Lillian Coffee, t\u1EA7ng 1",-20,-4],goc:["G\xF3c Noel","T\u1EA7ng 1",-32,-5],quay:["Qu\u1EA7y pha ch\u1EBF","T\u1EA7ng 1",17,-3],t2:["Ph\xF2ng kh\xE1ch chung","Homestay, t\u1EA7ng 2",-104,-6],t2b:["Ph\xF2ng tr\xE0","Homestay, t\u1EA7ng 2",-58,-6],ngu1:["Ph\xF2ng ng\u1EE7 \u0110\u1EA5t Nung","Homestay, t\u1EA7ng 3",-92,-8],ngu2:["Ph\xF2ng ng\u1EE7 L\xE1 Th\xF4ng","Homestay, t\u1EA7ng 3",92,-8],khach:["Ph\xF2ng kh\xE1ch v\xE0 b\u1EBFp","Homestay, t\u1EA7ng 3",-114,-7],tum:["Ph\xF2ng \xE1p m\xE1i","Homestay, t\u1EA7ng tum",50,-8],san:["S\xE2n th\u01B0\u1EE3ng","Nh\xECn ra m\xE1i ng\xF3i",-158,-6]},t={pho:"Ngo\xE0i ph\u1ED1",cua:"C\u1EEDa qu\xE1n",quan:"Qu\xE1n",goc:"G\xF3c Noel",quay:"Qu\u1EA7y",t2:"Ph\xF2ng kh\xE1ch",t2b:"Ph\xF2ng tr\xE0",ngu1:"Ph\xF2ng \u0110\u1EA5t Nung",ngu2:"Ph\xF2ng L\xE1 Th\xF4ng",khach:"Kh\xE1ch v\xE0 b\u1EBFp",tum:"\xC1p m\xE1i",san:"S\xE2n th\u01B0\u1EE3ng"},e={};for(let n in s){let i=Ei.lut?.noi[n]?.vt||[0,1.5,12];e[n]={ten:s[n][0],phu:s[n][1],v:i,yaw:Pc(s[n][2]),pitch:Pc(s[n][3])}}return{noi:e,menu:Object.entries(t).map(([n,i])=>({ma:n,nhan:i})),cho:[],cua:[]}},Er=class{constructor(t){this.noi_=t.noi,this.menu=t.menu,this.choNgoi=[],this.cua=[],this.cam={},this.tt="dung",this.cho=null,this.vung="mt",this.sapQua=[],this.dich=null}get nhan(){return this.noi_[this.noi]}_q(){let t=this.cam;t.q=Vc(t.yaw,t.pitch)}datTai(t){let e=this.noi_[t];return Object.assign(this.cam,{x:e.v[0],y:e.v[1],z:e.v[2],yaw:e.yaw,pitch:e.pitch}),this.noi=t,this.vung=t=="pho"||t=="cua"?"mt":/^t2/.test(t)?"t2":/^(ngu|khach)/.test(t)?"t3":/^(tum|san)/.test(t)?"t4":"quan",this._q(),!0}update(t,e){let n=this.cam,i=Math.sin(n.yaw+e.xoay),r=Math.cos(n.yaw+e.xoay);return!e.xoay&&!e.cui&&!e.tien&&!e.ngang?!1:(n.yaw+=e.xoay,n.pitch=ns(n.pitch+e.cui,-1.4,1.4),n.x+=(i*e.tien+r*e.ngang)*1.4*t,n.z+=(i*e.ngang-r*e.tien)*1.4*t,this._q(),!0)}diToi(t){return this.datTai(t)}cham(){return null}ngam(){return null}dungDay(){}},st=null,Ai=78,hi=78,tn=1,pn=1,$o=1,He=!1,Te=!0,kc=!1,_f=()=>tn<pn?.6494:.7265,xf=Math.tan(39*Math.PI/180),vf=()=>360/Math.PI*Math.atan(.8391/_f()*xf),Li=(s=Ai)=>{let t=Math.min(.8391,_f()*Math.tan(s*Math.PI/360)/xf);return tn<pn?[t*tn/pn,t]:[t,t*pn/tn]},Yn=An?[[1,4,1,3],[.9,4,1,3],[.8,4,1.15,3],[.8,2,1.3,1.6]]:[[1,4,1,3],[.9,4,1,3],[.8,4,1,3],[.77,2,1.2,1.6]],ko=An?14:11,Go=0,Vo=0,Oo=0,ai=0,bc=[],Ve=An?0:1,es=[],Do=0,si=-1,Tc=0,Ar=0,Ic=0,w_=()=>Math.min(devicePixelRatio||1,An?2.5:2,Math.sqrt((An?34e5:83e5)/(tn*pn)));function yf(){$o=0,tn=ci.clientWidth||innerWidth,pn=ci.clientHeight||innerHeight,Dt.co(tn,pn,w_()),Te=!0}var oi=()=>Dt.hang.length+(Dt.xep||[]).length+(Dt.dangLam||0),Ri=s=>{Ve=s,Dt.datNet(Yn[s]),Te=!0};function wr(s,t=3){let e=Dt.vung.mt?.xong?{x:.9,y:1.4,z:14.75,q:Vc(-.2,0)}:Hc(!1),n=Li(),i=1e9;Dt.datNet(Yn[s]);for(let r=0;r<t;r++)i=Math.min(i,Dt.doGio(()=>Dt.ve(e,n,0,0),t));return Dt.datNet(Yn[Ve]),Te=!0,i}var Ci=16.7,me=1,qn=[],Mr=[],Rr=s=>Math.max(1,Math.ceil((s-.1)/Ci-.12)),Pi=()=>Rr(16.6),Ii=()=>Rr(33.3),Mf=An?25:23,Lc=15;function Sf(s){let t=s.findIndex(e=>e<=ko);return t>=0?[t,Pi()]:s[s.length-1]<=Lc?[s.findIndex(e=>e<=Lc&&e<=s[s.length-1]*1.04),Pi()]:(t=s.findIndex(e=>e<=Mf),t>=0?[t,Ii()]:[Yn.length-1,ns(Rr(s[s.length-1]*.78*1.1),Ii(),Rr(66.6))])}function Gc(){try{return E_()}catch(s){return console.warn("\u0111o s\u1EE9c m\xE1y h\u1ECFng",s),Ri(Yn.length-1),me=Ii(),99}}function E_(){let s=[];for(let n=0;n<Yn.length-1&&(s.push(wr(n)),!(s[n]<=ko));n++);let[t,e]=Sf(s);return Ri(t),me=e,qn=[],s[t]??s[s.length-1]}function A_(s,t){let e=performance.now();if(t){Do=e,si=-1,!oi()&&s<.1&&es.push(s*1e3);return}if(!(!He||e-Do<350||oi())){if(!Ar){if(si<0&&(si=0,Tc=e),e>=Tc)if(si||(bc=[]),(bc[si]=wr(si))<=ko||si==Yn.length-2){Ar=1;let[i,r]=Sf(bc);i!=Ve&&Ri(i),me=r,qn=[],si=-1}else si++,Tc=e+90;es=[];return}if(!An&&!Ic&&st.vung=="mt"&&Ei.vung.t2&&e-Do>3e3&&(Ic=1,Dt.napVung("t2").then(()=>Dt.quang()).catch(()=>{})),Go<2&&Vo<6&&(Ve>0||me>Pi())&&e-Do>2e3&&e>Oo){es=[];let n=0;if(me>Ii())wr(Ve,2)<=Mf*.93&&(me=Ii(),n=1);else if(me>Pi()){if(ai<Ve&&(ai=Ve),wr(ai,2)<=Lc)ai!=Ve&&Ri(ai),me=Pi(),Qo=0,n=1;else if(ai<Yn.length-2){ai++,Oo=e+150;return}}else wr(Ve-1,2)<=ko*.93&&(Ri(Ve-1),n=1);Vo++,ai=0,n&&(Go++,qn=[]),Oo=e+(n?2500:4e3);return}if(es.length>90){let n=me*Ci;es.filter(r=>r>n+7).length/es.length>.08&&me>=Ii()&&Ve<Yn.length-1&&Ri(Ve+1),es=[]}}}var wc=Zo.has("do")&&(()=>{let s=document.createElement("div"),t=Dt.gl,e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)).replace(/^ANGLE \(|\)$|Unspecified Version|Renderer: /g,"").slice(0,48);s.id="do_",s.style.cssText="position:fixed;left:8px;top:calc(env(safe-area-inset-top) + 74px);z-index:9;padding:6px 9px;border-radius:8px;background:rgba(0,0,0,.72);color:#fff;font:11px/1.45 ui-monospace,Menlo,monospace;white-space:pre-wrap;max-width:calc(100vw - 34px);pointer-events:none",document.body.append(s);let i=[],r=0,a=0;return(l,o)=>{let c=performance.now();for(i.push([c,l*1e3,o]);i[0][0]<c-5e3;)i.shift();if(l>.034&&a++,c-r<500)return;r=c;let h=Dt.soLieu(),f=i.filter(p=>p[0]>c-1e3),u=i.reduce((p,_)=>_[1]>p[1]?_:p);s.textContent=`${Math.round(1e3/(f.reduce((p,_)=>p+_[1],0)/f.length))} h\xECnh/gi\xE2y, ch\u1EADm nh\u1EA5t 5s: ${Math.round(u[1])} ms (m\xE1y t\xEDnh ${Math.round(u[2])})
khung tr\u1EC5 t\u1EEB \u0111\u1EA7u: ${a}   \u0111o \u1EDF c\u1EEDa: ${Xn.khung??"-"} ms
${h.W}x${h.H}  m\xE0n ${tn}x${pn} x${devicePixelRatio}  m\u1EE9c ${Ve}  nh\u1ECBp ${Math.round(1e3/(me*Ci))}${Qo?"*":""}  kh\u1EED r\u0103ng c\u01B0a ${h.msaa}
${(h.tamGiac/1e3).toFixed(0)} ngh\xECn tam gi\xE1c  ${h.lenhVe} l\u1EC7nh  \u1EA3nh ${h.anhMB+h.tamMB} MB  ch\u1EDD ${oi()}
${n}
${st?.noi||""} ${st?[st.cam.x,st.cam.y,st.cam.z].map(p=>p.toFixed(1)).join(" "):""}  b\u1EA3n ${window.BAN||""}`}})(),Ho=0,Wo=0,mn=new Set,Xe={tien:0,ngang:0,xoay:0,cui:0,keo:!1,nhanh:!1};function R_(){if(!Dt)return;if(Dt.trangCu){He&&(He=!1,Jo("Nh\xE0 v\u1EEBa c\xF3 b\u1EA3n m\u1EDBi","B\u1EA1n t\u1EA3i l\u1EA1i trang \u0111\u1EC3 xem ti\u1EBFp nh\xE9.","T\u1EA3i l\u1EA1i",()=>location.reload()));return}let s=Ot("goiY");if(!Dt.hong?.size){Rc=0,Uo&&(Uo=0,s.classList.remove("co"));return}Rc||=Ho,!Uo&&Ho-Rc>2500&&!s.classList.contains("co")&&(Uo=1,s.textContent="M\u1EA1ng \u0111ang y\u1EBFu, ph\u1EA7n c\xF2n thi\u1EBFu s\u1EBD hi\u1EC7n d\u1EA7n",s.classList.add("co"))}var Qo=0,Dc=1/60,cf=0;function bf(s){requestAnimationFrame(bf);let t=s-cf;cf=s,t>3&&t<40&&Mr.length<60&&(Mr.push(t),Mr.length>20&&(Ci=ns([...Mr].sort((r,a)=>r-a)[Mr.length>>1],6,17)));let e=s-Ho;if(e<(me-.5)*Ci)return;let n=ns(e/1e3,0,.1),i=wc?performance.now():0;Ho=s,Dc+=(Math.min(n,.045)-Dc)*.3,Wo||Tf(n),wc&&wc(n,performance.now()-i),He&&st&&(st.tt=="di"||st.tt=="tay")&&(qn.push(e>(me+.6)*Ci?1:0),qn.length>80&&qn.shift(),qn.length==80&&me<Rr(66.6)&&qn.reduce((r,a)=>r+a)>(oi()?26:10)&&(me=me<Ii()?Ii():me+Math.max(1,Pi()),qn=[],Qo=1))}function Tf(s){if(kc||!st)return;$o&&yf();let t=(...h)=>h.some(f=>mn.has(f))?1:0,e=Fe.contains("nham")||Fe.contains("he");Xe.tien=e?0:t("ArrowUp","KeyW")-t("ArrowDown","KeyS"),Xe.ngang=e?0:t("KeyD")-t("KeyA");let n=t("ArrowRight","KeyE")-t("ArrowLeft","KeyQ"),i=t("PageUp")-t("PageDown");Sr+=(n*1.35*Ai/78-Sr)*(1-Math.exp(-s/.09)),br+=(i*.9-br)*(1-Math.exp(-s/.09)),!n&&Math.abs(Sr)<.002&&(Sr=0),!i&&Math.abs(br)<.002&&(br=0),Xe.quay=st instanceof Er?0:n,st instanceof Er&&(Xe.xoay+=Sr*s),Xe.cui+=br*s,Xe.keo=!!li,Xe.nhanh=mn.has("ShiftLeft")||mn.has("ShiftRight"),Xe.tien&&st.tt=="ngoi"&&st.dungDay(),He&&Ei.vung[st.vung]&&!Dt.vung[st.vung]?.vo?(Ec||(Ec=1,Dt.den(st.vung,st.sapQua),Ot("toi_").classList.add("cho")),ri=Math.min(1,ri+s/.2)):ri>0&&(ri=Math.max(0,ri-s/.35),ri||(Ec=0,Ot("toi_").classList.remove("cho")));let a=ri>=1?!1:st.update(Wo?s:Dc,Xe);ri>0&&(a=!0),Xe.xoay=Xe.cui=0,Math.abs(hi-Ai)>.02&&(Ai+=(hi-Ai)*(1-Math.exp(-s/.07)),a=!0);for(let h of st.cua)h.goc!==h._g&&(h._g=h.goc,Dt.gocMo(h.ten,h.goc),a=!0);!He&&!en&&Fe.contains("coanh")&&(Us+=s,a=!0);let l=He&&!en&&st.tt=="ngoi"&&C_()=="nam";l&&(Us+=s);let o=Math.max(st.chop||0,ri);o!==uf&&(uf=o,Ot("toi_").style.opacity=o);let c=!!st.coToiNgay&&!st.chop;if(c!=Nc&&(Nc=c,Cf()),A_(s,a||l),st.luot!==hf&&(hf=st.luot,Ot("goc").style.opacity=(st.luot||0)*.55),(st.noi!=Uc||st.tt!=wf||st.cho!=Ef)&&tl(),(st.vung!=Bo||st.sapQua!=Ac)&&(Bo=st.vung,Ac=st.sapQua,He&&Dt.den(Bo,Ac)),R_(),!a&&!l&&!Te&&!Dt.can()){mf();return}Te=!1,a&&Dt.hang.length&&(No=s>me*Ci/1e3+.005?Math.max(.05,No*.5):Math.min(me>Pi()?.8:An?.5:1,No+.015)),Dt.ve(Hc(l),Li(),s,!He||o>.97||st.giuToi?24:a?No:5),mf()}var No=.4,ri=0,Ec=0,hf=0,uf=0,Nc=!1,Sr=0,br=0,Us=0,Uc=null,wf=null,Ef=null,Bo=null,Ac=null,Rc=0,Uo=0,te={x:0,y:0,z:0,q:[0,0,0,1]},Vc=(s,t)=>{let e=-s/2,n=t/2,i=Math.cos(e),r=Math.sin(e),a=Math.cos(n),l=Math.sin(n);return[i*l,r*a,-r*l,i*a]};function Hc(s){let t=st.cam;return te.x=t.x,te.y=t.y,te.z=t.z,te.yaw=t.yaw,te.pitch=t.pitch,!He&&!en&&(te.yaw+=.1*Math.sin(Us/7),te.x+=.14*Math.sin(Us/7)*Math.cos(t.yaw)),s&&(te.yaw+=.0022*Math.sin(Us/3.1),te.pitch+=.0042*Math.sin(Us/1.5)),te.q=Vc(te.yaw,te.pitch),te}var Af=()=>{let{yaw:s,pitch:t}=te,e=Math.cos(t),n=Math.sin(t),i=Math.sin(s),r=Math.cos(s);return{r:[r,0,i],u:[-i*n,e,r*n],f:[i*e,n,-r*e]}},C_=()=>st.choNgoi.find(s=>s.ma==st.cho)?.kieu,Xo=()=>st.tt=="ngoi"||st.tt=="ngoixuong",Tr=s=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s}"/></svg>`,Rf={ngoi:Tr("M7 12V5.5A1.5 1.5 0 0 1 8.500 4h7A1.500 1.500 0 0 1 17 5.500V12M5 12h14v4H5zM7 16v4M17 16v4"),nam:Tr("M3 6v13M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M7 13.200a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z"),dung:Tr("M12 20V5M6 11l6-6 6 6"),toi:Tr("M5 5l7 7-7 7M13 5l7 7-7 7"),mat:Tr("M3 10c2.500 3.300 5.500 5 9 5s6.500-1.700 9-5M6 13.500 4.500 16M12 15v3M18 13.500l1.500 2.500")},jo=s=>{Os(),Ot("goiY").classList.remove("co"),Fc(st.choNgoi.find(t=>t.ma==s)?.goc||s),st.diToi(s)===!1&&Fc(st.noi),Te=!0,en&&tl()},Wc=()=>{Os(),st.dungDay(),Te=!0},qo=[];function P_(){Fe.contains("nham")||(qo.forEach(clearTimeout),Fe.add("he"),qo=[setTimeout(()=>Fe.replace("he","nham"),en?0:900),setTimeout(Os,en?4e3:9e3)],Ot("momat").tabIndex=0)}function Os(){!Fe.contains("nham")&&!Fe.contains("he")||(qo.forEach(clearTimeout),Fe.remove("nham"),Fe.add("he"),qo=[setTimeout(()=>Fe.remove("he"),en?0:1100)],Ot("momat").tabIndex=-1,Te=!0)}var ff="";function Cf(){let s=Xo()&&st.choNgoi.find(i=>i.ma==st.cho),t=s?[["dung","\u0110\u1EE9ng d\u1EADy",Wc],...s.kieu=="nam"?[["mat","Ch\u1EE3p m\u1EAFt",P_,1]]:[]]:Nc?[["toi","T\u1EDBi ngay",()=>{st.toiNgay(),Te=!0}]]:st.tt=="dung"||st.tt=="tay"?st.choNgoi.filter(i=>i.goc==st.noi).map(i=>[i.kieu,i.nut,()=>jo(i.ma)]):[],e=JSON.stringify(t.map(i=>i[1])),n=Ot("viec");if(n.classList.toggle("an",!t.length),!(e==ff||!t.length)){ff=e,n.textContent="";for(let[i,r,a,l]of t){let o=document.createElement("button");o.innerHTML=Rf[i],o.append(r),o.onclick=a,l&&(o.className="phu"),n.append(o)}}}function Fc(s){for(let t of Ot("day").children){let e=t.dataset.id==s;e!=t.hasAttribute("aria-current")&&(e?(t.setAttribute("aria-current","location"),Pf(t)):t.removeAttribute("aria-current"))}}var Pf=s=>{let t=Ot("day");t.scrollTo({left:s.offsetLeft+s.offsetWidth/2-t.clientWidth/2,behavior:en?"auto":"smooth"})};function tl(){let s=st.noi!=Uc;Uc=st.noi,wf=st.tt,Ef=st.cho;let t=Xo()&&st.choNgoi.find(n=>n.ma==st.cho),e=t?{ten:t.ten,phu:t.phu||st.nhan?.ten||""}:st.nhan||{ten:"",phu:""};if(Ot("ten").textContent!=e.ten&&(Ot("ten").textContent=e.ten,Ot("phu").textContent=e.phu),(s&&!st.dich||!st.dich&&st.tt=="dung")&&Fc(st.noi),ci.setAttribute("aria-label",`C\u0103n nh\xE0 3D, ${e.ten}. Ph\xEDm tr\xE1i ph\u1EA3i \u0111\u1EC3 nh\xECn quanh, ${t?"ph\xEDm l\xEAn \u0111\u1EC3 \u0111\u1EE9ng d\u1EADy":"ph\xEDm l\xEAn \u0111\u1EC3 \u0111i t\u1EDBi"}.`),Cf(),Fe.toggle("coDi",Bc&&!en),s)try{history.replaceState(null,"","#"+st.noi)}catch{}Xc()}var If=[],Oc=[],Lf=0,Yo=null,df=0,pf=null;function I_(){Ot("diem").textContent="",If=st.choNgoi.map(s=>{let t=document.createElement("div");t.className="diem lam",t.innerHTML=`<button><i class="vong">${Rf[s.kieu]}</i><span class="nhan"></span></button>`,t.querySelector(".nhan").textContent=s.nut;let e=t.firstChild;e.setAttribute("aria-label",s.nut+", "+s.ten),e.onclick=()=>{Fs||jo(s.ma)},Ot("diem").append(t);let n=t.querySelector(".nhan");return n.style.transform="translate(-50%,-50%) translate(0,-34px)",t.querySelector(".vong").style.transform="scale(.5)",{c:s,d:t}})}function Fo(s,t,e){let n=[s[0]-te.x,s[1]-te.y,s[2]-te.z],i=n[0]*t.f[0]+n[1]*t.f[1]+n[2]*t.f[2];return[((n[0]*t.r[0]+n[1]*t.r[1]+n[2]*t.r[2])/i/e[0]*.5+.5)*tn,(.5-(n[0]*t.u[0]+n[1]*t.u[1]+n[2]*t.u[2])/i/e[1]*.5)*pn,i]}function mf(){let s=Af(),t=Li();for(let{c:f,d:u}of If){let p=f.dau,_=Math.hypot(p[0]-te.x,p[1]-te.y,p[2]-te.z),x=Fo(p,s,t),d=He&&!Xo()&&st.tt!="dungday"&&!st.dich&&f.goc==st.noi&&_<7&&_>.7&&x[2]>.3&&x[0]>30&&x[0]<tn-30&&x[1]>60&&x[1]+24<Lf&&!Oc.slice(0,2).some(m=>x[0]>m[0]&&x[0]<m[2]&&x[1]>m[1]-30&&x[1]<m[3]+40);d&&(u.style.transform=`translate(${x[0].toFixed(1)}px,${x[1].toFixed(1)}px)`),u.classList.toggle("co",d)}let e=Ot("vsan"),n=null;if(st.dich)n=st.dich;else if(Yo&&He&&!li&&!Xo()){if(performance.now()-df>60){df=performance.now();let f=st.ngam([te.x,te.y,te.z],Nf(...Yo));pf=f&&!f.cho?[f.x,f.y,f.z]:null}n=pf}if(qe.style.cursor=n&&!st.dich?"pointer":"",!n){e.classList.remove("co");return}let i=[n[0],n[1]+.01,n[2]],r=i[0]-te.x,a=i[2]-te.z,l=Math.hypot(r,a)||1e-6,o=Fo(i,s,t);if(o[2]<.35||l<.6){e.classList.remove("co");return}let c=Fo([i[0]-a/l*.28,i[1],i[2]+r/l*.28],s,t),h=Fo([i[0]+r/l*.28,i[1],i[2]+a/l*.28],s,t);e.style.transform=`translate(${o[0].toFixed(1)}px,${o[1].toFixed(1)}px) matrix(${[c[0]-o[0],c[1]-o[1],h[0]-o[0],h[1]-o[1]].map(f=>(f/37).toFixed(4)).join()},0,0)`,e.classList.add("co")}function Xc(){Ot("tenk").style.maxWidth=Math.max(120,document.querySelector(".phai").getBoundingClientRect().left-32)+"px",Oc=[".ten",".phai",".duoi"].map(s=>{let t=document.querySelector(s).getBoundingClientRect();return[t.left-6,t.top-6,t.right+6,t.bottom+6]}),Lf=Oc[2][1]+6,Df()}function Df(){let s=Ot("day"),t=s.scrollLeft,e=s.scrollWidth-s.clientWidth,n=t>6,i=t<e-6;s.style.setProperty("--t",n?"56px":"0px"),s.style.setProperty("--p",i?"56px":"0px"),Ot("mt").classList.toggle("co",n),Ot("mp").classList.toggle("co",i)}var li=null,Fs=!1,dn=new Map,Ko=s=>{hi=ns(hi*s,38,vf()),Te=!0};qe.addEventListener("pointerdown",s=>{s.button>0||(dn.size||(Fs=!1,li={di:0,t0:performance.now()}),dn.set(s.pointerId,[s.clientX,s.clientY]))});qe.addEventListener("pointermove",s=>{s.pointerType=="mouse"&&(Yo=s.target.closest?.("button")?null:[s.clientX,s.clientY]);let t=dn.get(s.pointerId);if(!t)return;let e=[s.clientX,s.clientY];if(dn.size>=2){let[a,l]=[...dn.values()],o=Math.hypot(a[0]-l[0],a[1]-l[1]);dn.set(s.pointerId,e);let[c,h]=[...dn.values()],f=Math.hypot(c[0]-h[0],c[1]-h[1]);o>8&&f>8&&(Ko(o/f),Ai=hi),Fs=!0;return}dn.set(s.pointerId,e);let n=e[0]-t[0],i=e[1]-t[1];if(li.di+=Math.abs(n)+Math.abs(i),li.di>7&&!Fs){Fs=!0,qe.classList.add("keo");try{qe.setPointerCapture(s.pointerId)}catch{}}let r=Li()[1]*2/pn;Xe.xoay-=n*r,Xe.cui+=i*r});var Nf=(s,t)=>{let{r:e,u:n,f:i}=Af(),r=Li(),a=(s/tn*2-1)*r[0],l=(1-t/pn*2)*r[1],o=[0,1,2].map(h=>i[h]+e[h]*a+n[h]*l),c=Math.hypot(...o);return o.map(h=>h/c)},Uf=s=>{s.type=="lostpointercapture"&&s.target!=qe||!dn.delete(s.pointerId)||dn.size||(He&&s.type=="pointerup"&&!Fs&&li&&performance.now()-li.t0<450&&!s.target.closest?.("button")&&(st.tt=="ngoi"?Wc():st.cham([te.x,te.y,te.z],Nf(s.clientX,s.clientY))&&Ot("goiY").classList.remove("co"),Te=!0),li=null,qe.classList.remove("keo"))};for(let s of["pointerup","pointercancel","lostpointercapture"])qe.addEventListener(s,Uf);addEventListener("pointerup",Uf);addEventListener("blur",()=>{mn.clear(),dn.clear(),li=null,qe.classList.remove("keo")});qe.addEventListener("pointerleave",()=>{Yo=null});qe.addEventListener("contextmenu",s=>s.preventDefault());qe.addEventListener("dragstart",s=>s.preventDefault());qe.addEventListener("wheel",s=>{s.preventDefault();let t=s.deltaMode==1?18:s.deltaMode==2?300:1,e=s.deltaX*t,n=s.deltaY*t;!s.ctrlKey&&Math.abs(e)>Math.abs(n)?Xe.xoay+=e*Li()[1]*2/pn:Ko(Math.exp(ns(n,-120,120)*(s.ctrlKey?.01:.0014)))},{passive:!1});addEventListener("wheel",s=>{s.ctrlKey&&s.preventDefault()},{passive:!1});Ot("day").addEventListener("wheel",s=>{!s.ctrlKey&&Math.abs(s.deltaY)>Math.abs(s.deltaX)&&(s.preventDefault(),Ot("day").scrollLeft+=s.deltaY*(s.deltaMode?18:1))},{passive:!1});{let s=78;addEventListener("gesturestart",t=>{t.preventDefault(),s=hi},{passive:!1}),addEventListener("gesturechange",t=>{t.preventDefault(),dn.size||(hi=ns(s/t.scale,38,vf()),Te=!0)},{passive:!1})}var L_=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown","KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);addEventListener("keydown",s=>{if(!He||s.metaKey||s.ctrlKey||s.altKey)return;let t=s.key.startsWith("Arrow")||s.key.startsWith("Page")?s.key:s.code;L_.has(t)?(t.startsWith("Shift")||s.preventDefault(),mn.add(t),/Up$|Down$|KeyW|KeyS/.test(t)&&Ot("goiY").classList.remove("co"),(t=="ArrowUp"||t=="KeyW")&&Os()):s.key=="+"||s.key=="="?Ko(.86):s.key=="-"?Ko(1.16):s.key=="Escape"&&!document.fullscreenElement&&(Fe.contains("nham")?Os():st.tt=="ngoi"&&Wc())});addEventListener("keyup",s=>{mn.delete(s.key),mn.delete(s.code)});{let s=Ot("diNut"),t=()=>{mn.delete("ArrowUp"),s.classList.remove("giu")};s.addEventListener("pointerdown",e=>{e.preventDefault();try{s.setPointerCapture(e.pointerId)}catch{}s.classList.add("giu"),Ot("goiY").classList.remove("co"),mn.add("ArrowUp")});for(let e of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(e,t);s.addEventListener("contextmenu",e=>e.preventDefault()),s.addEventListener("keydown",e=>{(e.key==" "||e.key=="Enter")&&(e.preventDefault(),mn.add("ArrowUp"))}),s.addEventListener("keyup",t)}Ot("momat").onclick=Os;{let s=document,t=Ot("full"),e=s.documentElement,n=()=>s.fullscreenElement||s.webkitFullscreenElement,i=()=>{let r=n()?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh";t.title=r,t.setAttribute("aria-label",r),Ot("fullv").setAttribute("d",n()?"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5":"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")};t.hidden=!(s.fullscreenEnabled||s.webkitFullscreenEnabled),t.onclick=()=>{(n()?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(e.requestFullscreen||e.webkitRequestFullscreen).call(e))?.catch?.(()=>{})};for(let r of["fullscreenchange","webkitfullscreenchange"])s.addEventListener(r,i);i()}Ot("day").addEventListener("scroll",Df,{passive:!0});Ot("mt").onclick=()=>Ot("day").scrollBy({left:-tn*.6,behavior:en?"auto":"smooth"});Ot("mp").onclick=()=>Ot("day").scrollBy({left:tn*.6,behavior:en?"auto":"smooth"});addEventListener("resize",()=>{$o=1});new ResizeObserver(()=>{$o=1,st&&Xc()}).observe(ci);var D_=()=>{let s=new URL(location.href);s.searchParams.set("vao",""),s.hash=st?.noi||"",s.href==location.href?location.reload():location.replace(s)};ci.addEventListener("webglcontextlost",s=>{s.preventDefault(),kc=Dt.mat=!0;let t=()=>{document.hidden||(document.removeEventListener("visibilitychange",t),ci.style.visibility="hidden",Jo("H\xECnh b\u1ECB ng\u1EAFt gi\u1EEFa ch\u1EEBng","M\xE1y v\u1EEBa thu l\u1EA1i b\u1ED9 nh\u1EDB \u0111\u1ED3 ho\u1EA1. B\u1EA1n b\u1EA5m \u0111\u1EC3 v\xE0o ti\u1EBFp ch\u1ED7 \u0111ang xem.","V\xE0o ti\u1EBFp",D_))};document.addEventListener("visibilitychange",t),setTimeout(t,1200)});document.addEventListener("visibilitychange",()=>{mn.clear(),Te=!0});var gf=()=>{!Ar&&!oi()&&(Gc(),Ar=1),He=!0,te.yaw=st.cam.yaw,Ot("mo").classList.add("het"),Fe.remove("bia");for(let s of zc)s.inert=!1;if(Te=!0,ci.focus({preventScroll:!0}),Bo=st.vung,Dt.den(st.vung,st.sapQua),!en){let s=Ot("goiY");s.textContent=Bc?"Gi\u1EEF n\xFAt m\u0169i t\xEAn \u0111\u1EC3 \u0111i, vu\u1ED1t \u0111\u1EC3 ng\xF3 quanh":"Gi\u1EEF ph\xEDm W \u0111\u1EC3 \u0111i, k\xE9o chu\u1ED9t \u0111\u1EC3 ng\xF3 quanh",setTimeout(()=>s.classList.add("co"),900),setTimeout(()=>s.classList.remove("co"),8e3)}tl()},zo=performance.now(),Xn={};(async()=>{for(let n of zc)n.inert=!0;if(Ei.di){let n=async a=>window.MOT?Uint8Array.from(atob(Ot(a).textContent),l=>l.charCodeAt(0)).buffer:(await fetch(a)).arrayBuffer(),[i,r]=await Promise.all(Ei.di.map(n));{let a=JSON.parse(new TextDecoder().decode(i));if(innerWidth<innerHeight)for(let[l,o]of[["t2",-110],["goc",-28],["tum",45]])a.noi[l]&&(a.noi[l].yaw=Pc(o));st=new Lo(a,r)}}else st=new Er(T_());for(let{ma:n,nhan:i}of st.menu){let r=document.createElement("button");r.textContent=i,r.dataset.id=n,r.onclick=()=>jo(n),r.onfocus=()=>r.matches(":focus-visible")&&Pf(r),Ot("day").append(r)}let s=location.hash.slice(1);st.datTai(st.menu.some(n=>n.ma==s)||st.choNgoi.some(n=>n.ma==s)?s:"pho"),st.bao=(n,i)=>{if(n!="ngay")return;let r=st.vung;if(Dt.vung[r]?.xong>1||!Ei.vung[r])return;st.giuToi=!0;let a=setTimeout(()=>Ot("toi_").classList.add("cho"),700);Dt.den(r,st.sapQua),Dt.napVung(r,2,12e5).catch(()=>{}).then(()=>{clearTimeout(a),Ot("toi_").classList.remove("cho"),st.giuToi=!1,Te=!0})},I_(),yf(),requestAnimationFrame(bf),Xn.di=performance.now()-zo,await Dt.moDau(st.vung||"mt"),Xn.nap=performance.now()-zo,Te=!0,tl(),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),Fe.add("coanh"),Xn.xong=performance.now()-zo,Xn.tung=Dt.gioMo;let t=(Dt.byXong||0)/Xn.nap>1300;if(t){Dt.xaHoan(),Dt.den(st.vung,st.sapQua);let n=performance.now(),i=Dt.byXong||0,r=An?2200:4e3;for(;oi();){await new Promise(l=>setTimeout(l,50));let a=performance.now()-n;if(a>r||a>800&&(Dt.byXep-Dt.byXong)/Math.max(1,Dt.byXong-i)*a>r*1.8)break}if(!An&&!oi()&&st.vung=="mt"&&Ei.vung.t2&&performance.now()-n<4200)for(Ic=1,Dt.napVung("t2").then(()=>Dt.quang()).catch(()=>{});oi()&&performance.now()-n<5600;)await new Promise(a=>setTimeout(a,50));Xn.cho=performance.now()-n}Xn.khung=+Gc().toFixed(1),Ar=1,Xn.con=oi();let e=Ot("vao");e.disabled=!1,e.textContent="B\u01B0\u1EDBc v\xE0o",e.onclick=gf,e.focus({preventScroll:!0}),t||(Dt.xaHoan(),Dt.den(st.vung,st.sapQua)),Zo.has("vao")&&gf(),document.fonts?.ready.then(Xc)})().catch(s=>{throw kc||Jo("Ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c nh\xE0",/fetch|network|load|mạng|^\d{3}$/i.test(String(s?.message))?"M\u1EA1ng ch\u1EADp ch\u1EDDn n\xEAn ch\u01B0a t\u1EA3i xong. B\u1EA1n th\u1EED t\u1EA3i l\u1EA1i trang gi\xFAp nh\xE9.":"C\xF3 tr\u1EE5c tr\u1EB7c l\xFAc m\u1EDF nh\xE0. B\u1EA1n th\u1EED t\u1EA3i l\u1EA1i trang gi\xFAp nh\xE9.","T\u1EA3i l\u1EA1i",()=>location.reload()),s});window.__nha={may:Dt,T0:zo,get di(){return st},MOC:Xn,phim:mn,dat:(s,t,e,n,i=0,r)=>{Object.assign(st.cam,{x:s,y:t,z:e,yaw:n,pitch:i}),r&&(Ai=hi=r),st._q?.();let a=st._vung?.(s+5,10-e,t-1.45);a&&a!=Dt.oVung&&Dt.den(a),Te=!0},toi:jo,tk:Li,fov:s=>{Ai=hi=s,Te=!0},so:()=>Dt.soLieu(),nac:()=>[Ve,Ve],datNhip:(s,t)=>{Ri(s),me=t*Pi(),Go=Vo=Oo=ai=0,qn=[]},nhip:()=>[me,+Ci.toFixed(2),Qo,Go,Vo],doSuc:Gc,datCh:Ri,CH:Yn,khung:s=>{Wo=1,Tf(s)},tha:()=>{Wo=0},anh:(s="image/png",t)=>(Dt.ve(Hc(!1),Li(),0,0),ci.toDataURL(s,t)),xem:s=>{Dt.xem=s,Te=!0}};
