var ih=0,ul=1,sh=2;var Zs=1,rh=2,gs=3,Dn=0,ze=1,Ze=2,Fi=0,_s=1,fl=2,dl=3,pl=4,xs=5;var xn=100,ah=101,oh=102,lh=103,ch=104,hh=200,qn=201,uh=202,fh=203,ml=204,vs=205,dh=206,ph=207,mh=208,gh=209,_h=210,xh=211,vh=212,yh=213,Mh=214,Yr=0,Kr=1,Zr=2,as=3,os=4,Jr=5,$r=6,Qr=7,gl=0,Sh=1,bh=2,an=0,_l=1,xl=2,vl=3,yl=4,Ml=5,Sl=6,bl=7;var Tl=300,Yn=301,pi=302,Js=303,$s=304,jr=1e3,wn=1001,ta=1002,he=1003,Ta=1004;var wl=1005;var Be=1006,Th=1007;var Oi=1008;var Je=1009,Al=1010,El=1011,ys=1012,wa=1013,vn=1014,on=1015,yn=1016,Aa=1017,Ea=1018,Bi=1020,Rl=35902,Cl=35899,Pl=1021,Il=1022,Mn=1023,En=1026,Nn=1027,Ll=1028,Ra=1029,mi=1030,Ca=1031;var Pa=1033,Qs=33776,js=33777,tr=33778,er=33779,Ia=35840,La=35841,Da=35842,Na=35843,Ua=36196,Fa=37492,Oa=37496,Ba=37488,za=37489,nr=37490,ka=37491,Va=37808,Ga=37809,Ha=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Ka=37815,Za=37816,Ja=37817,$a=37818,Qa=37819,ja=37820,to=37821,eo=36492,no=36494,io=36495,so=36283,ro=36284,ir=36285,ao=36286;var Ns=2300,ea=2301,Xr=2302,rl=2303,al=2400,ol=2401,ll=2402;var wh=3200;var Dl=0,Ah=1,Kn="",Ye="srgb",Ii="srgb-linear",Us="linear",$t="srgb";var qr=7680;var Eh=519,Rh=512,Ch=513,Ph=514,Nl=515,Ih=516,Lh=517,Ul=518,Fl=519,Ol=35044;var Zn="300 es",sn=2e3,Fs=2001;function mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gf.Float16Array=Float16Array);function _f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dh(){let i=Os("canvas");return i.style.display="block",i}var Lc={},ls=null;function Bs(...i){let t="THREE."+i.shift();ls?ls("log",t,...i):console.log(t,...i)}function Nh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=Nh(i);let t="THREE."+i.shift();if(ls)ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=Nh(i);let t="THREE."+i.shift();if(ls)ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function An(...i){let t=i.join(" ");t in Lc||(Lc[t]=!0,Dt(...i))}function Uh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fh={[Yr]:Yr,[Zr]:$r,[os]:os,[as]:Jr,[Kr]:Kr,[$r]:Zr,[Qr]:Qr,[Jr]:as},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,na=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function oo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function lo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],x=r[a+3];if(f!==x||o!==u||c!==m||h!==_){let d=o*u+c*m+h*_+f*x;d<0&&(u=-u,m=-m,_=-_,x=-x,d=-d);let p=1-l;if(d<.9995){let y=Math.acos(d),w=Math.sin(y);p=Math.sin(p*y)/w,l=Math.sin(l*y)/w,o=o*p+u*l,c=c*p+m*l,h=h*p+_*l,f=f*p+x*l}else{o=o*p+u*l,c=c*p+m*l,h=h*p+_*l,f=f*p+x*l;let y=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=y,c*=y,h*=y,f*=y}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return t[e]=l*_+h*f+o*m-c*u,t[e+1]=o*_+h*u+c*f-l*m,t[e+2]=c*_+h*m+l*u-o*f,t[e+3]=h*_-l*f-o*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=o(n/2),m=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f-u*m*_;break;case"YXZ":this._x=u*h*f+c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f+u*m*_;break;case"ZXY":this._x=u*h*f-c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f-u*m*_;break;case"ZYX":this._x=u*h*f-c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f+u*m*_;break;case"YZX":this._x=u*h*f+c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f-u*m*_;break;case"XZY":this._x=u*h*f-c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f+u*m*_;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-o)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>l&&n>f){let m=2*Math.sqrt(1+n-l-f);this._w=(h-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(l>f){let m=2*Math.sqrt(1+l-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+h)/m}else{let m=2*Math.sqrt(1+f-n-l);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(o+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),f=2*(r*n-a*e);return this.x=e+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new H,Dc=new Cn,Nt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],_=n[8],x=s[0],d=s[3],p=s[6],y=s[1],w=s[4],v=s[7],A=s[2],b=s[5],g=s[8];return r[0]=a*x+l*y+o*A,r[3]=a*d+l*w+o*b,r[6]=a*p+l*v+o*g,r[1]=c*x+h*y+f*A,r[4]=c*d+h*w+f*b,r[7]=c*p+h*v+f*g,r[2]=u*x+m*y+_*A,r[5]=u*d+m*w+_*b,r[8]=u*p+m*v+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,m=c*r-a*o,_=e*f+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=m*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zo.makeScale(t,e)),this}rotate(t){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zo=new Nt,Nc=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:Nc,fromXYZ:Uc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:$t,toXYZ:Nc,fromXYZ:Uc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var qt=vf();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qi===void 0&&(qi=Os("canvas")),qi.width=t.width,qi.height=t.height;let s=qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yf=0,cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ko(s[a].image)):r.push(ko(s[a]))}else r=ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Mf=0,Vo=new H,ve=class i extends Rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wn,s=wn,r=Be,a=Oi,l=Mn,o=Je,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=zi(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ve.DEFAULT_IMAGE=null;ve.DEFAULT_MAPPING=Tl;ve.DEFAULT_ANISOTROPY=1;var te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],m=o[5],_=o[9],x=o[2],d=o[6],p=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(m+1)/2,A=(p+1)/2,b=(h+u)/4,g=(f+x)/4,T=(_+d)/4;return w>v&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=g/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=T/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-_)*(d-_)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-_)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends Rn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Li=class extends ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=he,this.minFilter=he,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wn=class extends ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=he,this.minFilter=he,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,f,u,m,_,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,f,u,m,_,x,d)}set(t,e,n,s,r,a,l,o,c,h,f,u,m,_,x,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=_,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,_=l*h,x=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=m+_*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=_+m*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,m=o*f,_=c*h,x=c*f;e[0]=u+x*l,e[4]=_*l-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=m*l-_,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,m=o*f,_=c*h,x=c*f;e[0]=u-x*l,e[4]=-a*f,e[8]=_+m*l,e[1]=m+_*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,m=a*f,_=l*h,x=l*f;e[0]=o*h,e[4]=_*c-m,e[8]=u*c+x,e[1]=o*f,e[5]=x*c+u,e[9]=m*c-_,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,m=a*c,_=l*o,x=l*c;e[0]=o*h,e[4]=x-u*f,e[8]=_*f+m,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=m*f+_,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*o,m=a*c,_=l*o,x=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=m*f-_,e[2]=_*f-m,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sf,t,bf)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),ii.crossVectors(n,Xe),ii.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),ii.crossVectors(n,Xe)),ii.normalize(),yr.crossVectors(Xe,ii),s[0]=ii.x,s[4]=yr.x,s[8]=Xe.x,s[1]=ii.y,s[5]=yr.y,s[9]=Xe.y,s[2]=ii.z,s[6]=yr.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],_=n[2],x=n[6],d=n[10],p=n[14],y=n[3],w=n[7],v=n[11],A=n[15],b=s[0],g=s[4],T=s[8],D=s[12],C=s[1],U=s[5],P=s[9],R=s[13],L=s[2],z=s[6],G=s[10],F=s[14],K=s[3],B=s[7],Y=s[11],tt=s[15];return r[0]=a*b+l*C+o*L+c*K,r[4]=a*g+l*U+o*z+c*B,r[8]=a*T+l*P+o*G+c*Y,r[12]=a*D+l*R+o*F+c*tt,r[1]=h*b+f*C+u*L+m*K,r[5]=h*g+f*U+u*z+m*B,r[9]=h*T+f*P+u*G+m*Y,r[13]=h*D+f*R+u*F+m*tt,r[2]=_*b+x*C+d*L+p*K,r[6]=_*g+x*U+d*z+p*B,r[10]=_*T+x*P+d*G+p*Y,r[14]=_*D+x*R+d*F+p*tt,r[3]=y*b+w*C+v*L+A*K,r[7]=y*g+w*U+v*z+A*B,r[11]=y*T+w*P+v*G+A*Y,r[15]=y*D+w*R+v*F+A*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],_=t[3],x=t[7],d=t[11],p=t[15],y=o*m-c*u,w=l*m-c*f,v=l*u-o*f,A=a*m-c*h,b=a*u-o*h,g=a*f-l*h;return e*(x*y-d*w+p*v)-n*(_*y-d*A+p*b)+s*(_*w-x*A+p*g)-r*(_*v-x*b+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],_=t[12],x=t[13],d=t[14],p=t[15],y=e*l-n*a,w=e*o-s*a,v=e*c-r*a,A=n*o-s*l,b=n*c-r*l,g=s*c-r*o,T=h*x-f*_,D=h*d-u*_,C=h*p-m*_,U=f*d-u*x,P=f*p-m*x,R=u*p-m*d,L=y*R-w*P+v*U+A*C-b*D+g*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(l*R-o*P+c*U)*z,t[1]=(s*P-n*R-r*U)*z,t[2]=(x*g-d*b+p*A)*z,t[3]=(u*b-f*g-m*A)*z,t[4]=(o*C-a*R-c*D)*z,t[5]=(e*R-s*C+r*D)*z,t[6]=(d*v-_*g-p*w)*z,t[7]=(h*g-u*v+m*w)*z,t[8]=(a*P-l*C+c*T)*z,t[9]=(n*C-e*P-r*T)*z,t[10]=(_*b-x*v+p*y)*z,t[11]=(f*v-h*b-m*y)*z,t[12]=(l*D-a*U-o*T)*z,t[13]=(e*U-n*D+s*T)*z,t[14]=(x*w-_*A-d*y)*z,t[15]=(h*A-f*w+u*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,m=r*h,_=r*f,x=a*h,d=a*f,p=l*f,y=o*c,w=o*h,v=o*f,A=n.x,b=n.y,g=n.z;return s[0]=(1-(x+p))*A,s[1]=(m+v)*A,s[2]=(_-w)*A,s[3]=0,s[4]=(m-v)*b,s[5]=(1-(u+p))*b,s[6]=(d+y)*b,s[7]=0,s[8]=(_+w)*g,s[9]=(d-y)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),l=Yi.set(s[4],s[5],s[6]).length(),o=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);let c=1/a,h=1/l,f=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,e.setFromRotationMatrix(dn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=sn,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),_,x;if(o)_=r/(a-r),x=a*r/(a-r);else if(l===sn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Fs)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=sn,o=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),_,x;if(o)_=1/(a-r),x=a/(a-r);else if(l===sn)_=-2/(a-r),x=-(a+r)/(a-r);else if(l===Fs)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Yi=new H,dn=new de,Sf=new H(0,0,0),bf=new H(1,1,1),ii=new H,yr=new H,Xe=new H,Fc=new de,Oc=new Cn,oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tf=0,Bc=new H,Ki=new Cn,Bn=new de,Mr=new H,Ps=new H,wf=new H,Af=new Cn,zc=new H(1,0,0),kc=new H(0,1,0),Vc=new H(0,0,1),Gc={type:"added"},Ef={type:"removed"},Zi={type:"childadded",child:null},Go={type:"childremoved",child:null},Ho=!0,Wo=!0,Pn=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new oi,n=new Cn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Nt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Ho,this.matrixWorldAutoUpdate=Wo,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(kc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(kc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ps,Mr,this.up):Bn.lookAt(Mr,Ps,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ef),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho}static set DEFAULT_MATRIX_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo=t}};Pn.DEFAULT_UP=new H(0,1,0);var Pi=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rf={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Rf)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=xf(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xo(a,r,t+1/3),this.g=Xo(a,r,t),this.b=Xo(a,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return qt.workingToColorSpace(Pe.copy(this),t),Math.round(Yt(Pe.r*255,0,255))*65536+Math.round(Yt(Pe.g*255,0,255))*256+Math.round(Yt(Pe.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Pe.copy(this),e);let n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Ye){qt.workingToColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,s=Pe.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(wi),pn.s===0&&(pn.h=wi.h),wi.s===0&&(wi.h=pn.h);let n=Oo(pn.h,wi.h,e),s=Oo(pn.s,wi.s,e),r=Oo(pn.l,wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new Zt;Zt.NAMES=zh;var Di=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mn=new H,zn=new H,qo=new H,kn=new H,Ji=new H,$i=new H,Hc=new H,Yo=new H,Ko=new H,Zo=new H,Jo=new te,$o=new te,Qo=new te,ks=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),zn.subVectors(n,e),qo.subVectors(t,e);let a=mn.dot(mn),l=mn.dot(zn),o=mn.dot(qo),c=zn.dot(zn),h=zn.dot(qo),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*o-l*h)*u,_=(a*h-l*o)*u;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,kn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,kn.x),o.addScaledVector(a,kn.y),o.addScaledVector(l,kn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Jo.setScalar(0),$o.setScalar(0),Qo.setScalar(0),Jo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jo,r.x),a.addScaledVector($o,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),zn.subVectors(t,e),mn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),mn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Ji.subVectors(s,n),$i.subVectors(r,n),Yo.subVectors(t,n);let o=Ji.dot(Yo),c=$i.dot(Yo);if(o<=0&&c<=0)return e.copy(n);Ko.subVectors(t,s);let h=Ji.dot(Ko),f=$i.dot(Ko);if(h>=0&&f<=h)return e.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(Ji,a);Zo.subVectors(t,r);let m=Ji.dot(Zo),_=$i.dot(Zo);if(_>=0&&m<=_)return e.copy(r);let x=m*c-o*_;if(x<=0&&c>=0&&_<=0)return l=c/(c-_),e.copy(n).addScaledVector($i,l);let d=h*_-m*f;if(d<=0&&f-h>=0&&m-_>=0)return Hc.subVectors(r,s),l=(f-h)/(f-h+(m-_)),e.copy(s).addScaledVector(Hc,l);let p=1/(d+x+u);return a=x*p,l=u*p,e.copy(n).addScaledVector(Ji,a).addScaledVector($i,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Is),br.subVectors(this.max,Is),Qi.subVectors(t.a,Is),ji.subVectors(t.b,Is),ts.subVectors(t.c,Is),!jo(Cf,Qi,ji,ts,br)))return!1;si.subVectors(ji,Qi),ri.subVectors(ts,ji),Ai.subVectors(Qi,ts);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ai.z,Ai.y,si.z,0,-si.x,ri.z,0,-ri.x,Ai.z,0,-Ai.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ai.y,Ai.x,0];return jo(e,Qi,ji,ts,br)?(Tr.crossVectors(si,ri),e=[Tr.x,Tr.y,Tr.z],jo(e,Qi,ji,ts,br)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new H,new H,new H,new H,new H,new H,new H,new H],gn=new H,Sr=new li,Qi=new H,ji=new H,ts=new H,si=new H,ri=new H,Ai=new H,Is=new H,br=new H,Tr=new H,Ei=new H,Cf=[1,0,0,0,1,0,0,0,1];function jo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let l=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),o=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var ge=new H,wr=new Gt,Pf=0,ie=class extends Rn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=t!==void 0?lo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Oh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bh(t,this.array)}};var Vs=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gs=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var rn=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},If=new li,Ls=new H,tl=new H,us=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):If.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(tl)),this.expandByPoint(Ls.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lf=0,nn=new de,el=new Pn,es=new H,qe=new li,Ds=new li,bn=new H,Ar=new H,Er=new H,Le=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?Gs:Vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,qe.min),Er.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ar),this.boundingBox.expandByPoint(Er)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ds.setFromBufferAttribute(l),this.morphTargetsRelative?(Ar.addVectors(qe.min,Ds.min),Er.addVectors(qe.max,Ds.max),qe.expandByPoint(Ar),qe.expandByPoint(Er)):(qe.expandByPoint(Ds.min),qe.expandByPoint(Ds.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)bn.fromBufferAttribute(l,c),o&&(es.fromBufferAttribute(t,c),bn.add(es)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new H,o[D]=new H;let h=new H,f=new H,u=new H,m=new Gt,_=new Gt,x=new Gt,d=new H,p=new H;function y(D,C,U){c[D]=c[C]=c[U]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,U),m.fromBufferAttribute(r,D),_.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),f.sub(h),u.sub(h),_.sub(m),x.sub(m);let P=1/(_.x*x.y-x.x*_.y);isFinite(P)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-_.y).multiplyScalar(P),p.copy(u).multiplyScalar(_.x).addScaledVector(f,-x.x).multiplyScalar(P),l[D].add(d),l[C].add(d),l[U].add(d),o[D].add(p),o[C].add(p),o[U].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,C=w.length;D<C;++D){let U=w[D],P=U.start,R=U.count;for(let L=P,z=Math.min(t.count,P+R);L<z;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new H,A=new H,b=new H,g=new H;function T(D){b.fromBufferAttribute(s,D),g.copy(b);let C=l[D];v.copy(C),v.sub(b.multiplyScalar(b.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),A.crossVectors(g,C);let P=A.dot(o[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,P)}for(let D=0,C=n.count;D<C;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,l=new H,o=new H,c=new H,h=new H,f=new H;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),l.add(h),o.add(h),c.add(h),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),m=0,_=0;for(let x=0,d=o.length;x<d;x++){l.isInterleavedBufferAttribute?m=o[x]*l.data.stride+l.offset:m=o[x]*h;for(let p=0;p<h;p++)u[_++]=c[m++]}return new ie(u,h,f)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);o.push(m)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fe=new H,fs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?lo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Bs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Bs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Oh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bh(t,this.data.array)}},nl=new H,Df=new H,Nf=new Nt,_n=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nl.subVectors(n,e).cross(Df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nf.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Uf=0,Ni=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=_s,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=vs,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gn=new H,il=new H,Rr=new H,Cr=new H,aa=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){il.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),Cr.copy(this.origin).sub(il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rr),l=Cr.dot(this.direction),o=-Cr.dot(Rr),c=Cr.lengthSq(),h=Math.abs(1-a*a),f,u,m,_;if(h>0)if(f=a*o-l,u=a*l-o,_=r*h,f>=0)if(u>=-_)if(u<=_){let x=1/h;f*=x,u*=x,m=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*o)+c;else u<=-_?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),m=-f*f+u*(u+2*o)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-o),r),m=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),m=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(il).addScaledVector(Rr,u),m}intersectSphere(t,e){if(t.radius<0)return null;Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,_=e.x-a.x,x=e.y-a.y,d=e.z-a.z,p=n.x-a.x,y=n.y-a.y,w=n.z-a.z,v=Math.abs(o),A=Math.abs(c),b=Math.abs(h),g,T,D,C,U,P,R,L,z,G,F,K;if(v>=A&&v>=b?(D=o,P=f,z=_,K=p,o>=0?(g=c,T=h,C=u,U=m,R=x,L=d,G=y,F=w):(g=h,T=c,C=m,U=u,R=d,L=x,G=w,F=y)):A>=b?(D=c,P=u,z=x,K=y,c>=0?(g=h,T=o,C=m,U=f,R=d,L=_,G=w,F=p):(g=o,T=h,C=f,U=m,R=_,L=d,G=p,F=w)):(D=h,P=m,z=d,K=w,h>=0?(g=o,T=c,C=f,U=u,R=_,L=x,G=p,F=y):(g=c,T=o,C=u,U=f,R=x,L=_,G=y,F=p)),D===0)return null;let B=g/D,Y=T/D,tt=1/D,at=C-B*P,wt=U-Y*P,X=R-B*z,j=L-Y*z,vt=G-B*K,At=F-Y*K,pt=vt*j-At*X,Ft=at*At-wt*vt,pe=X*wt-j*at;if(s){if(pt<0||Ft<0||pe<0)return null}else if((pt<0||Ft<0||pe<0)&&(pt>0||Ft>0||pe>0))return null;let Rt=pt+Ft+pe;if(Rt===0)return null;let Qt=tt*(pt*P+Ft*z+pe*K);return(Rt>0?Qt<0:Qt>0)?null:this.at(Qt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oa=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xc=new de,Ri=new aa,Pr=new us,qc=new H,Ir=new H,Lr=new H,Dr=new H,Yc=new H,Kc=new H,Zc=new H,Nr=new Gt,Ur=new Gt,Fr=new Gt,sl=new te,Or=new te,Jc=new H,Br=new H,ye=class extends Pn{constructor(t=new Le,e=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Or.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(sl.fromBufferAttribute(a[c],e),l?Or.addScaledVector(sl,f):Or.addScaledVector(sl.sub(n),f))}n.add(Or)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Pr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Pr,qc)===null||Ri.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){let d=u[_],p=a[d.materialIndex],y=Math.max(d.start,m.start),w=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let v=y,A=w;v<A;v+=3){let b=l.getX(v),g=l.getX(v+1),T=l.getX(v+2);s=zr(this,p,t,n,c,h,f,b,g,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=_,p=x;d<p;d+=3){let y=l.getX(d),w=l.getX(d+1),v=l.getX(d+2);s=zr(this,a,t,n,c,h,f,y,w,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){let d=u[_],p=a[d.materialIndex],y=Math.max(d.start,m.start),w=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let v=y,A=w;v<A;v+=3){let b=v,g=v+1,T=v+2;s=zr(this,p,t,n,c,h,f,b,g,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=_,p=x;d<p;d+=3){let y=d,w=d+1,v=d+2;s=zr(this,a,t,n,c,h,f,y,w,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Ff(i,t,e,n,s,r,a,l){let o;if(t.side===ze?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Dn,l),o===null)return null;Br.copy(l),Br.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:i}}function zr(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Ir),i.getVertexAttribute("position",o,Lr),i.getVertexAttribute("position",c,Dr);let h=Ff(i,t,e,n,Ir,Lr,Dr,Jc);if(h){let f=new H;ks.getBarycoord(Jc,Ir,Lr,Dr,f),s&&(i.getVertexAttribute("uv",l,Nr),i.getVertexAttribute("uv",o,Ur),i.getVertexAttribute("uv",c,Fr),h.uv=new Gt().addScaledVector(Nr,f.x).addScaledVector(Ur,f.y).addScaledVector(Fr,f.z)),r&&(i.getVertexAttribute("uv1",l,Nr),i.getVertexAttribute("uv1",o,Ur),i.getVertexAttribute("uv1",c,Fr),h.uv1=new Gt().addScaledVector(Nr,f.x).addScaledVector(Ur,f.y).addScaledVector(Fr,f.z)),a&&(i.getVertexAttribute("normal",l,Yc),i.getVertexAttribute("normal",o,Kc),i.getVertexAttribute("normal",c,Zc),h.normal=new H().addScaledVector(Yc,f.x).addScaledVector(Kc,f.y).addScaledVector(Zc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new H,materialIndex:0};ks.getNormal(Ir,Lr,Dr,u.normal),h.face=u,h.barycoord=f}return h}var la=class extends ve{constructor(t=null,e=1,n=1,s,r,a,l,o,c=he,h=he,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class extends ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ci=new us,Of=new Gt(.5,.5),kr=new H,Ui=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=sn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],_=r[8],x=r[9],d=r[10],p=r[11],y=r[12],w=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,p-_,A-y).normalize(),s[1].setComponents(c+a,m+h,p+_,A+y).normalize(),s[2].setComponents(c+l,m+f,p+x,A+w).normalize(),s[3].setComponents(c-l,m-f,p-x,A-w).normalize(),n)s[4].setComponents(o,u,d,v).normalize(),s[5].setComponents(c-o,m-u,p-d,A-v).normalize();else if(s[4].setComponents(c-o,m-u,p-d,A-v).normalize(),e===sn)s[5].setComponents(c+o,m+u,p+d,A+v).normalize();else if(e===Fs)s[5].setComponents(o,u,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=Of.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$c=new de,ca=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hs=class extends ve{constructor(t=[],e=Yn,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Xn=class extends ve{constructor(t,e,n=vn,s,r,a,l=he,o=he,c,h=En,f=1){if(h!==En&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ws=class extends Xn{constructor(t,e=vn,n=Yn,s,r,a=he,l=he,o,c=En){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xs=class extends ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ds=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(f,2));function _(x,d,p,y,w,v,A,b,g,T,D){let C=v/g,U=A/T,P=v/2,R=A/2,L=b/2,z=g+1,G=T+1,F=0,K=0,B=new H;for(let Y=0;Y<G;Y++){let tt=Y*U-R;for(let at=0;at<z;at++){let wt=at*C-P;B[x]=wt*y,B[d]=tt*w,B[p]=L,c.push(B.x,B.y,B.z),B[x]=0,B[d]=0,B[p]=b>0?1:-1,h.push(B.x,B.y,B.z),f.push(at/g),f.push(1-Y/T),F+=1}}for(let Y=0;Y<T;Y++)for(let tt=0;tt<g;tt++){let at=u+tt+z*Y,wt=u+tt+z*(Y+1),X=u+(tt+1)+z*(Y+1),j=u+(tt+1)+z*Y;o.push(at,wt,j),o.push(wt,X,j),K+=6}l.addGroup(m,K,D),m+=K,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,f=t/l,u=e/o,m=[],_=[],x=[],d=[];for(let p=0;p<h;p++){let y=p*u-a;for(let w=0;w<c;w++){let v=w*f-r;_.push(v,-y,0),x.push(0,0,1),d.push(w/l),d.push(1-p/o)}}for(let p=0;p<o;p++)for(let y=0;y<l;y++){let w=y+c*p,v=y+c*(p+1),A=y+1+c*(p+1),b=y+1+c*p;m.push(w,v,b),m.push(v,A,b)}this.setIndex(m),this.setAttribute("position",new rn(_,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qc(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var kh={clone:ki,merge:De},zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=Bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ln=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ha=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fa=class extends hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ol:r=t,l=2*e-n;break;case ll:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case ol:a=t,o=2*n-e;break;case ll:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),x=_*_,d=x*_,p=-u*d+2*u*x-u*_,y=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*_+1,w=(-1-m)*d+(1.5+m)*x+.5*_,v=m*d-m*x;for(let A=0;A!==l;++A)r[A]=p*a[h+A]+y*a[c+A]+w*a[o+A]+v*a[f+A];return r}},da=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},pa=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ma=class extends hi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),x=1-_;for(let d=0;d!==l;++d)r[d]=a[c+d]*x+a[o+d]*_;return r}let u=l*2,m=t-1;for(let _=0;_!==l;++_){let x=a[c+_],d=a[o+_],p=m*u+_*2,y=f[p],w=f[p+1],v=t*u+_*2,A=h[v],b=h[v+1],g=Gf(n,e,y,A,s);r[_]=Vh(g,x,w,b,d)}return r}};function Vh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Vh(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Vf(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ns(e,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ns(t.times,Array),values:ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vr(t.settings)&&(n.settings={inTangents:ns(t.settings.inTangents,Array),outTangents:ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ns:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break;case rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Xr;case this.InterpolantFactoryMethodBezier:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vr(this.settings)&&(jc(this.settings.inTangents,t),jc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vr(this.settings)&&(th(this.settings.inTangents,t),th(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){It("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){It("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&_f(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let f=l*n,u=f-n,m=f+n;for(let _=0;_!==n;++_){let x=e[f+_];if(x!==e[u+_]||x!==e[m+_]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function th(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=ea;var ui=class extends Ke{constructor(t,e,n){super(t,e,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Ns;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="color";var _a=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="number";var xa=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ys=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends Ke{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ns;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="vector";var ya=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gh=new ya,Ma=class{constructor(t){this.manager=t!==void 0?t:Gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=new H,Hr=new Cn,Tn=new H,Ks=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gr,Hr,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,Tn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Gr,Hr,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,Tn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ai=new H,eh=new Gt,nh=new Gt,Oe=class extends Ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,eh,nh),e.subVectors(nh,eh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sa=class extends Ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var di=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ps=class extends ra{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var is=-90,ss=1,ms=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new Oe(is,ss,t,e);r.layers=this.layers,this.add(r);let a=new Oe(is,ss,t,e);a.layers=this.layers,this.add(a);let l=new Oe(is,ss,t,e);l.layers=this.layers,this.add(l);let o=new Oe(is,ss,t,e);o.layers=this.layers,this.add(o);let c=new Oe(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ba=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zl="\\[\\]\\.:\\/",Hf=new RegExp("["+zl+"]","g"),kl="[^"+zl+"]",Wf="[^"+zl.replace("\\.","")+"]",Xf=/((?:WC+[\/:])*)/.source.replace("WC",kl),qf=/(WCOD+)?/.source.replace("WCOD",Wf),Yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),Kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),Zf=new RegExp("^"+Xf+qf+Yf+Kf+"$"),Jf=["material","materials","bones","map"],Wr=["__proto__","constructor","prototype"],cl=class{constructor(t,e,n){let s=n||re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(t){let e=Zf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wr.includes(n)||Wr.includes(e.objectIndex)||Wr.includes(s)||Wr.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};re.Composite=cl;re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};re.prototype.GetterByBindingType=[re.prototype._getValue_direct,re.prototype._getValue_array,re.prototype._getValue_arrayElement,re.prototype._getValue_toArray];re.prototype.SetterByBindingTypeAndVersioning=[[re.prototype._setValue_direct,re.prototype._setValue_direct_setNeedsUpdate,re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[re.prototype._setValue_array,re.prototype._setValue_array_setNeedsUpdate,re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[re.prototype._setValue_arrayElement,re.prototype._setValue_arrayElement_setNeedsUpdate,re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[re.prototype._setValue_fromArray,re.prototype._setValue_fromArray_setNeedsUpdate,re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var hl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Vl(i,t,e,n){let s=$f(n);switch(e){case Pl:return i*t;case Ll:return i*t/s.components*s.byteLength;case Ra:return i*t/s.components*s.byteLength;case mi:return i*t*2/s.components*s.byteLength;case Ca:return i*t*2/s.components*s.byteLength;case Il:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case Pa:return i*t*4/s.components*s.byteLength;case Qs:case js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:case Na:return Math.max(i,16)*Math.max(t,8)/4;case Ia:case Da:return Math.max(i,8)*Math.max(t,8)/2;case Ua:case Fa:case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case nr:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case eo:case no:case io:return Math.ceil(i/4)*Math.ceil(t/4)*16;case so:case ro:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ir:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $f(i){switch(i){case Je:case Al:return{byteLength:1,components:1};case ys:case El:case yn:return{byteLength:2,components:1};case Aa:case Ea:return{byteLength:2,components:4};case vn:case wa:case on:return{byteLength:4,components:1};case Rl:case Cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jf(i){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),o.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let _=1;_<u.length;_++){let x=u[m],d=u[_];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++m,u[m]=d)}u.length=m+1;for(let _=0,x=u.length;_<x;_++){let d=u[_];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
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
#endif`,nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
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
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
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
#endif`,cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,pd=`#ifdef USE_BUMPMAP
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bd=`#define PI 3.141592653589793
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
} // validated`,Td=`vec3 transformedNormal = objectNormal;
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
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,Vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xd=`#ifdef USE_ANISOTROPY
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jd=`PhysicalMaterial material;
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
#endif`,$d=`uniform sampler2D dfgLUT;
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
}`,Qd=`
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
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
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform float backgroundBlurriness;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,bm=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:td,alphahash_pars_fragment:ed,alphamap_fragment:nd,alphamap_pars_fragment:id,alphatest_fragment:sd,alphatest_pars_fragment:rd,aomap_fragment:ad,aomap_pars_fragment:od,batching_pars_vertex:ld,batching_vertex:cd,begin_vertex:hd,beginnormal_vertex:ud,bsdfs:fd,iridescence_fragment:dd,bumpmap_pars_fragment:pd,clipping_planes_fragment:md,clipping_planes_pars_fragment:gd,clipping_planes_pars_vertex:_d,clipping_planes_vertex:xd,color_fragment:vd,color_pars_fragment:yd,color_pars_vertex:Md,color_vertex:Sd,common:bd,defaultnormal_vertex:Td,displacementmap_pars_vertex:wd,displacementmap_vertex:Ad,emissivemap_fragment:Ed,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Pd,envmap_fragment:Id,envmap_common_pars_fragment:Ld,envmap_pars_fragment:Dd,envmap_pars_vertex:Nd,envmap_physical_pars_fragment:Xd,envmap_vertex:Ud,fog_vertex:Fd,fog_pars_vertex:Od,fog_fragment:Bd,fog_pars_fragment:zd,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Vd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Hd,lights_pars_begin:Wd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:Kd,lights_phong_pars_fragment:Zd,lights_physical_fragment:Jd,lights_physical_pars_fragment:$d,lights_fragment_begin:Qd,lights_fragment_maps:jd,lights_fragment_end:tp,lightprobes_pars_fragment:ep,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:ap,map_pars_fragment:op,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:fp,morphcolor_vertex:dp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:_p,normal_fragment_maps:xp,normal_pars_fragment:vp,normal_pars_vertex:yp,normal_vertex:Mp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Ap,opaque_fragment:Ep,packing:Rp,premultiplied_alpha_fragment:Cp,project_vertex:Pp,dithering_fragment:Ip,dithering_pars_fragment:Lp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:kp,skinning_vertex:Vp,skinnormal_vertex:Gp,specularmap_fragment:Hp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:Yp,transmission_pars_fragment:Kp,uv_pars_fragment:Zp,uv_pars_vertex:Jp,uv_vertex:$p,worldpos_vertex:Qp,background_vert:jp,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:am,distance_vert:om,distance_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:dm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:_m,meshmatcap_frag:xm,meshnormal_vert:vm,meshnormal_frag:ym,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:bm,meshphysical_frag:Tm,meshtoon_vert:wm,meshtoon_frag:Am,points_vert:Em,points_frag:Rm,shadow_vert:Cm,shadow_frag:Pm,sprite_vert:Im,sprite_frag:Lm},ar=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Fi});r.uniforms.tEquirect.value=e;let a=new ye(s,r),l=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Be),new ms(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},uo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ms(1,10,null),this._boxMesh=new ye(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yn||t.mapping===pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fo(i,t,e){return new ar(i,{minFilter:Oi,generateMipmaps:t,type:yn,colorSpace:Ii,depthBuffer:e})}function Ss(i,t,e){return new In({name:i,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:ze,blending:Fi,depthTest:!1,depthWrite:!1})}function Hh(i){return Ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wh(i){return Ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dm=256,Xh=256,Nm=512,Wl=class{constructor(t){this._cubeMapGenerator=new uo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oo(6/r),16),Dm),l=Math.min(2*a,Xh),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fo(a,!1,!1),n.texture.minFilter=Be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Um());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yn||t.mapping===pi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oo(s),Xh),Nm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Um(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Fn={basic:{uniforms:De([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:De([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:De([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:De([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:De([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:De([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:De([_t.points,_t.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:De([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:De([_t.common,_t.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:De([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:De([_t.sprite,_t.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:De([_t.common,_t.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:De([_t.lights,_t.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Fn.physical={uniforms:De([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var co={r:0,b:0,g:0},Fm=new de,uu=new Nt;uu.set(-1,0,0,0,1,0,0,0,1);function Om(i,t,e,n,s,r){let a=new Zt(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,m=new WeakMap,_=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Yn||g===pi||g===Js||g===$s)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(A):b=t.get(b)}return b}function d(A){let b=A.background,g=m.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(A,g));let T=A.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==T){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new Wl(i)),g.renderTarget=_.fromTexture(b,T,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function p(A){let b=!1,g=x(A);g===null?w(a,l):g&&g.isColor&&(w(g,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,b){let g=x(b);g&&g.isCubeTexture?(c===void 0&&(c=new ye(new ds(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ki(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uu),c.material.toneMapped=qt.getTransfer(g.colorSpace)!==$t,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new ye(new qs(2,2),new In({name:"BackgroundMaterial",uniforms:ki(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=qt.getTransfer(g.colorSpace)!==$t,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function w(A,b){A.getRGB(co,Bl(i)),e.buffers.color.setClear(co.r,co.g,co.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),l=b,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,w(a,l)},render:p,addToRenderList:y,dispose:v}}function Bm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(U,P,R,L,z){let G=!1,F=f(U,L,R,P);r!==F&&(r=F,c(r.object)),G=m(U,L,R,z),G&&_(U,L,R,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(U,P,R,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,P,R,L){let z=L.wireframe===!0,G=n[P.id];G===void 0&&(G={},n[P.id]=G);let F=U.isInstancedMesh===!0?U.id:0,K=G[F];K===void 0&&(K={},G[F]=K);let B=K[R.id];B===void 0&&(B={},K[R.id]=B);let Y=B[z];return Y===void 0&&(Y=u(o()),B[z]=Y),Y}function u(U){let P=[],R=[],L=[];for(let z=0;z<e;z++)P[z]=0,R[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:L,object:U,attributes:{},index:null}}function m(U,P,R,L){let z=r.attributes,G=P.attributes,F=0,K=R.getAttributes();for(let B in K)if(K[B].location>=0){let tt=z[B],at=G[B];if(at===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(at=U.instanceColor)),tt===void 0||tt.attribute!==at||at&&tt.data!==at.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function _(U,P,R,L){let z={},G=P.attributes,F=0,K=R.getAttributes();for(let B in K)if(K[B].location>=0){let tt=G[B];tt===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor));let at={};at.attribute=tt,tt&&tt.data&&(at.data=tt.data),z[B]=at,F++}r.attributes=z,r.attributesNum=F,r.index=L}function x(){let U=r.newAttributes;for(let P=0,R=U.length;P<R;P++)U[P]=0}function d(U){p(U,0)}function p(U,P){let R=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;R[U]=1,L[U]===0&&(i.enableVertexAttribArray(U),L[U]=1),z[U]!==P&&(i.vertexAttribDivisor(U,P),z[U]=P)}function y(){let U=r.newAttributes,P=r.enabledAttributes;for(let R=0,L=P.length;R<L;R++)P[R]!==U[R]&&(i.disableVertexAttribArray(R),P[R]=0)}function w(U,P,R,L,z,G,F){F===!0?i.vertexAttribIPointer(U,P,R,z,G):i.vertexAttribPointer(U,P,R,L,z,G)}function v(U,P,R,L){x();let z=L.attributes,G=R.getAttributes(),F=P.defaultAttributeValues;for(let K in G){let B=G[K];if(B.location>=0){let Y=z[K];if(Y===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){let tt=Y.normalized,at=Y.itemSize,wt=t.get(Y);if(wt===void 0)continue;let X=wt.buffer,j=wt.type,vt=wt.bytesPerElement,At=j===i.INT||j===i.UNSIGNED_INT||Y.gpuType===wa;if(Y.isInterleavedBufferAttribute){let pt=Y.data,Ft=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,pe=Y.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Rt=0;Rt<B.locationSize;Rt++)p(B.location+Rt,pt.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Rt=0;Rt<B.locationSize;Rt++)d(B.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Rt=0;Rt<B.locationSize;Rt++)w(B.location+Rt,at/B.locationSize,j,tt,Ft*vt,(pe+at/B.locationSize*Rt)*vt,At)}else{if(Y.isInstancedBufferAttribute){for(let pt=0;pt<B.locationSize;pt++)p(B.location+pt,Y.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pt=0;pt<B.locationSize;pt++)d(B.location+pt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pt=0;pt<B.locationSize;pt++)w(B.location+pt,at/B.locationSize,j,tt,at*vt,at/B.locationSize*pt*vt,At)}}else if(F!==void 0){let tt=F[K];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(B.location,tt);break;case 3:i.vertexAttrib3fv(B.location,tt);break;case 4:i.vertexAttrib4fv(B.location,tt);break;default:i.vertexAttrib1fv(B.location,tt)}}}}y()}function A(){D();for(let U in n){let P=n[U];for(let R in P){let L=P[R];for(let z in L){let G=L[z];for(let F in G)h(G[F].object),delete G[F];delete L[z]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let P=n[U.id];for(let R in P){let L=P[R];for(let z in L){let G=L[z];for(let F in G)h(G[F].object),delete G[F];delete L[z]}}delete n[U.id]}function g(U){for(let P in n){let R=n[P];for(let L in R){let z=R[L];if(z[U.id]===void 0)continue;let G=z[U.id];for(let F in G)h(G[F].object),delete G[F];delete z[U.id]}}}function T(U){for(let P in n){let R=n[P],L=U.isInstancedMesh===!0?U.id:0,z=R[L];if(z!==void 0){for(let G in z){let F=z[G];for(let K in F)h(F[K].object),delete F[K];delete z[G]}delete R[L],Object.keys(R).length===0&&delete n[P]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:d,disableUnusedAttributes:y}}function zm(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function km(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Mn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let T=g===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Je&&g!==on&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:A,samples:b}}function Vm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _n,l=new Nt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let _=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?h(null):c();else{let y=r?0:n,w=y*4,v=p.clippingState||null;o.value=v,v=h(_,u,w,m);for(let A=0;A!==w;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,_){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=o.value,_!==!0||d===null){let p=m+x*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(d===null||d.length<p)&&(d=new Float32Array(p));for(let w=0,v=m;w!==x;++w,v+=4)a.copy(f[w]).applyMatrix4(y,l),a.normal.toArray(d,v),d[v+3]=a.constant}o.value=d,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var qh=256,Gm=3,Hm=20,fu=256,du=16,Wm=3,Xm=new H,qm=new Zt,po=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Xm}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,m=o.autoClearDepth,_=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(qm));let d=new ms(n,s,h);return d.position.copy(l),d.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=m,o.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qh,oo(t))}_fromTexture(t,e){t.mapping===Yn||t.mapping===pi?this._setSize(t.image.length===0?qh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fo(t,!1,!1),n=Math.log2(t)-Gm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ym(),this._integrationMaterial=Km());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/du);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Wm)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(fu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ym(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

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
	`)}function Km(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:du}},`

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
	`)}function Zm(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hm}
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
	`)}function Jm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Js||m===$s)if(t.has(u)){let _=t.get(u).texture;return l(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let x=new ar(_.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===Js||m===$s,x=m===Yn||m===pi;if(_||x){let d=e.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new po(i)),d=_?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let y=u.image;return _&&y&&y.height>0||x&&y&&o(y)?(n===null&&(n=new po(i)),d=_?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,m){return m===Js?u.mapping=Yn:m===$s&&(u.mapping=pi),u}function o(u){let m=0,_=6;for(let x=0;x<_;x++)u[x]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function $m(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function Qm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(let d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(_){let x=_.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function f(_){let x=_.index,d=_.attributes.position,p=0;if(d===void 0)return;let y=x!==null?x.count:d.count-1,w=d.count>=65535?Gs:Vs,v=new w(Math.ceil(y/3)*6,1),A=v.array;if(x!==null){let g=x.array;p=x.version;for(let T=0,D=0;T<y;T+=3){let C=g[T+0],U=g[T+1],P=g[T+2];A[D++]=C,A[D++]=U,A[D++]=U,A[D++]=P,A[D++]=P,A[D++]=C}}else{p=d.version;for(let g=0,T=0;g<y;g+=3){let D=g+0,C=g+1,U=g+2;A[T++]=D,A[T++]=C,A[T++]=C,A[T++]=U,A[T++]=U,A[T++]=D}}v.version=p;let b=r.get(_);b&&t.remove(b),r.set(_,v)}function u(_){let x=r.get(_);if(x){let d=_.index;d!==null&&x.version<d.version&&f(_)}else f(_);return r.get(_)}function m(){for(let _ in s){let x=s[_].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function jm(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let x=0;for(let d=0;d<m;d++)x+=u[d];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function tg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function eg(i,t,e){let n=new WeakMap,s=new te;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let D=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let m=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],w=0;m===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let v=l.attributes.position.count*w,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*A*4*f),g=new Li(b,v,A,f);g.type=on,g.needsUpdate=!0;let T=w*4;for(let C=0;C<f;C++){let U=d[C],P=p[C],R=y[C],L=v*A*4*C;for(let z=0;z<U.count;z++){let G=z*T;m===!0&&(s.fromBufferAttribute(U,z),b[L+G+0]=s.x,b[L+G+1]=s.y,b[L+G+2]=s.z,b[L+G+3]=0),_===!0&&(s.fromBufferAttribute(P,z),b[L+G+4]=s.x,b[L+G+5]=s.y,b[L+G+6]=s.z,b[L+G+7]=0),x===!0&&(s.fromBufferAttribute(R,z),b[L+G+8]=s.x,b[L+G+9]=s.y,b[L+G+10]=s.z,b[L+G+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Gt(v,A)},n.set(l,u),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let _=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",_),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ng(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var ig={[_l]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[vl]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[Sl]:"AGX_TONE_MAPPING",[bl]:"NEUTRAL_TONE_MAPPING",[Ml]:"CUSTOM_TONE_MAPPING"};function sg(i,t,e,n,s,r){let a=new Ie(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Le;h.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rn([0,2,0,0,2,0],2));let f=new Ln({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ye(h,f),m=new Sa(-1,1,1,-1,0,1),_=null,x=null,d=!1,p,y=null,w=[],v=!1,A=performance.now();this.setSize=function(b,g){a.setSize(b,g),l!==null&&l.setSize(b,g),o!==null&&o.setSize(b,g);for(let T=0;T<w.length;T++){let D=w[T];D.setSize&&D.setSize(b,g)}},this.setEffects=function(b){w=b,v=w.length>0&&w[0].isRenderPass===!0;let g=a.width,T=a.height;w.length>0&&l===null&&(l=new Ie(g,T,{type:yn,depthBuffer:!1,stencilBuffer:!1}),o=new Ie(g,T,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Xn(g,T),r===!0&&(c.format=Nn,c.type=Bi)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<w.length;C++){let U=w[C];U.setSize&&U.setSize(g,T),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,g){if(d||b.toneMapping===an&&w.length===0)return!1;if(y=g,g!==null){let T=g.width,D=g.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return v===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=an,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=p,d=!0;let g=performance.now(),T=(g-A)/1e3;A=g;let D=a,C=l;for(let U=0;U<w.length;U++){let P=w[U];P.enabled!==!1&&(P.render(b,C,D,T),P.needsSwap!==!1&&(D=C,C=C===l?o:l))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,f.defines={},qt.getTransfer(_)===$t&&(f.defines.SRGB_TRANSFER="");let U=ig[x];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(y),b.render(u,m),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var pu=new ve,mu=new Xn(1,1),gu=new Ws(1),_u=new Li,xu=new Wn,vu=new Hs,Yh=[],Kh=[],Zh=new Float32Array(16),Jh=new Float32Array(9),$h=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function go(i,t){let e=Kh[t];e===void 0&&(e=new Int32Array(t),Kh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;$h.set(n),i.uniformMatrix2fv(this.addr,!1,$h),Se(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),Se(e,n)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),Se(e,n)}}function fg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function _o(i){return i.version===0&&(i.compareFunction=Fl,i.needsUpdate=!0),i}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_o(mu):r=pu,e.setTexture2D(t||r,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xu,s)}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_o(gu):r=vu,e.setTextureCube(t||r,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_u,s)}function Tg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return _g;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return bg}}function wg(i,t){i.uniform1fv(this.addr,t)}function Ag(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Eg(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Rg(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Cg(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pg(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ig(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lg(i,t){i.uniform1iv(this.addr,t)}function Dg(i,t){i.uniform2iv(this.addr,t)}function Ng(i,t){i.uniform3iv(this.addr,t)}function Ug(i,t){i.uniform4iv(this.addr,t)}function Fg(i,t){i.uniform1uiv(this.addr,t)}function Og(i,t){i.uniform2uiv(this.addr,t)}function Bg(i,t){i.uniform3uiv(this.addr,t)}function zg(i,t){i.uniform4uiv(this.addr,t)}function kg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_o(mu):a=pu;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Vg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xu,r[a])}function Gg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_o(gu):a=vu;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Hg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_u,r[a])}function Wg(i){switch(i){case 5126:return wg;case 35664:return Ag;case 35665:return Eg;case 35666:return Rg;case 35674:return Cg;case 35675:return Pg;case 35676:return Ig;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Hg}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tg(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function Qh(i,t){i.seq.push(t),i.map[t.id]=t}function Xg(i,t,e){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),a=Gl.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Qh(e,c===void 0?new Xl(l,i,t):new ql(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Yl(l),Qh(e,f)),e=f}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);Xg(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function jh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qg=37297,Yg=0;function Kg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var tu=new Nt;function Zg(i){qt._getMatrix(tu,qt.workingColorSpace,i);let t=`mat3( ${tu.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case Us:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Kg(i.getShaderSource(t),l)}else return r}function Jg(i,t){let e=Zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $g={[_l]:"Linear",[xl]:"Reinhard",[vl]:"Cineon",[yl]:"ACESFilmic",[Sl]:"AgX",[bl]:"Neutral",[Ml]:"Custom"};function Qg(i,t){let e=$g[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ho=new H;function jg(){qt.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),t=ho.y.toFixed(4),e=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function e0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function rr(i){return i!==""}function nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(i){return i.replace(i0,s0)}function s0(i,t){let e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kl(e)}var r0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(i){return i.replace(r0,a0)}function a0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var o0={[Zs]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function l0(i){return o0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c0={[pi]:"ENVMAP_MODE_REFRACTION"};function h0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u0={[gl]:"ENVMAP_BLENDING_MULTIPLY",[Sh]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function f0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u0[i.combine]||"ENVMAP_BLENDING_NONE"}function d0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=l0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h0(e),f=f0(e),u=t0(e),m=e0(r),_=s.createProgram(),x,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),d.length>0&&(d+=`
`)):(x=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),d=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==an?"#define TONE_MAPPING":"",e.toneMapping!==an?kt.tonemapping_pars_fragment:"",e.toneMapping!==an?Qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Jg("linearToOutputTexel",e.outputColorSpace),jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=Kl(a),a=nu(a,e),a=iu(a,e),l=Kl(l),l=nu(l,e),l=iu(l,e),a=su(a),l=su(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Zn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=p+x+a,w=p+d+l,v=jh(s,s.VERTEX_SHADER,y),A=jh(s,s.FRAGMENT_SHADER,w);s.attachShader(_,v),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(A)||"",L=U.trim(),z=P.trim(),G=R.trim(),F=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,A);else{let B=eu(s,v,"vertex"),Y=eu(s,A,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+B+`
`+Y)}else L!==""?Dt("WebGLProgram: Program Info Log:",L):(z===""||G==="")&&(K=!1);K&&(C.diagnostics={runnable:F,programLog:L,vertexShader:{log:z,prefix:x},fragmentShader:{log:G,prefix:d}})}s.deleteShader(v),s.deleteShader(A),g=new Ms(s,_),T=n0(s,_)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,qg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=A,this}var p0=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jl(t),e.set(t,n)),n}},Jl=class{constructor(t){this.id=p0++,this.code=t,this.usedTimes=0}};function m0(i){return i===mi||i===nr||i===ir}function g0(i,t,e,n,s,r){let a=new zs,l=new Zl,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return o.add(g),g===0?"uv":`uv${g}`}function _(g,T,D,C,U,P){let R=C.fog,L=U.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||z,G),K=u[g.type],B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&Dt("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=Y!==void 0?Y.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let wt,X,j,vt;if(K){let gt=Fn[K];wt=gt.vertexShader,X=gt.fragmentShader}else{wt=g.vertexShader,X=g.fragmentShader;let gt=l.getVertexShaderStage(g),zt=l.getFragmentShaderStage(g);l.update(g,gt,zt),j=gt.id,vt=zt.id}let At=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,pe=U.isBatchedMesh===!0,Rt=!!g.map,Qt=!!g.matcap,ae=!!F,Wt=ae&&F.isPMREMTexture===!0,we=!!g.aoMap,ue=!!g.lightMap,Qe=!!g.bumpMap&&g.wireframe===!1,oe=!!g.normalMap,hn=!!g.displacementMap,Ae=!!g.emissiveMap,We=!!g.metalnessMap,je=!!g.roughnessMap,tn=g.anisotropy>0,O=g.clearcoat>0,en=g.diffuseRoughness>0,le=g.dispersion>0,ce=g.retroreflectivity>0,ct=g.iridescence>0,_e=g.sheen>0,Ct=g.transmission>0,Ot=tn&&!!g.anisotropyMap,E=O&&!!g.clearcoatMap,M=O&&!!g.clearcoatNormalMap,k=O&&!!g.clearcoatRoughnessMap,et=en&&!!g.diffuseRoughnessMap,Q=ct&&!!g.iridescenceMap,ot=ct&&!!g.iridescenceThicknessMap,ht=_e&&!!g.sheenColorMap,J=_e&&!!g.sheenRoughnessMap,$=!!g.specularMap,lt=!!g.specularColorMap,yt=!!g.specularIntensityMap,I=Ct&&!!g.transmissionMap,Z=Ct&&!!g.thicknessMap,nt=!!g.gradientMap,rt=!!g.alphaMap,dt=g.alphaTest>0,mt=!!g.alphaHash,Pt=!!g.extensions,it=an;g.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(it=i.toneMapping);let Bt=Wt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Tt={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:wt,fragmentShader:X,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:vt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:pe,batchingColor:pe&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:Qt,envMap:ae,envMapMode:ae&&F.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Bt.length-1:null,envMapSize:Wt?Bt[0].width:null,aoMap:we,lightMap:ue,bumpMap:Qe,normalMap:oe,displacementMap:hn,emissiveMap:Ae,normalMapObjectSpace:oe&&g.normalMapType===Ah,normalMapTangentSpace:oe&&g.normalMapType===Dl,packedNormalMap:oe&&g.normalMapType===Dl&&m0(g.normalMap.format),metalnessMap:We,roughnessMap:je,anisotropy:tn,anisotropyMap:Ot,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:en,diffuseRoughnessMap:et,dispersion:le,retroreflection:ce,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:_e,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:$,specularColorMap:lt,specularIntensityMap:yt,transmission:Ct,transmissionMap:I,thicknessMap:Z,gradientMap:nt,opaque:g.transparent===!1&&g.blending===_s&&g.alphaToCoverage===!1,alphaMap:rt,alphaTest:dt,alphaHash:mt,combine:g.combine,mapUv:Rt&&m(g.map.channel),aoMapUv:we&&m(g.aoMap.channel),lightMapUv:ue&&m(g.lightMap.channel),bumpMapUv:Qe&&m(g.bumpMap.channel),normalMapUv:oe&&m(g.normalMap.channel),displacementMapUv:hn&&m(g.displacementMap.channel),emissiveMapUv:Ae&&m(g.emissiveMap.channel),metalnessMapUv:We&&m(g.metalnessMap.channel),roughnessMapUv:je&&m(g.roughnessMap.channel),anisotropyMapUv:Ot&&m(g.anisotropyMap.channel),clearcoatMapUv:E&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(g.sheenRoughnessMap.channel),specularMapUv:$&&m(g.specularMap.channel),specularColorMapUv:lt&&m(g.specularColorMap.channel),specularIntensityMapUv:yt&&m(g.specularIntensityMap.channel),transmissionMapUv:I&&m(g.transmissionMap.channel),thicknessMapUv:Z&&m(g.thicknessMap.channel),alphaMapUv:rt&&m(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(oe||tn),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Rt||rt),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:at,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&qt.getTransfer(g.map.colorSpace)===$t,decodeVideoTextureEmissive:Ae&&g.emissiveMap.isVideoTexture===!0&&qt.getTransfer(g.emissiveMap.colorSpace)===$t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ze,flipSided:g.side===ze,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Pt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&g.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Tt.vertexUv1s=o.has(1),Tt.vertexUv2s=o.has(2),Tt.vertexUv3s=o.has(3),o.clear(),Tt}function x(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)T.push(D),T.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(d(T,g),p(T,g)),T.push(g.customProgramCacheKey),T.join()}function d(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function p(g,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let T=u[g.type],D;if(T){let C=Fn[T];D=kh.clone(C.uniforms)}else D=g.uniforms;return D}function w(g,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new d0(i,T,g,s),c.push(D),h.set(T,D)),D}function v(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){l.remove(g)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:b}}function _0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function x0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function l(u,m,_,x,d,p){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:p},i[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=_,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=d,y.group=p),t++,y}function o(u,m,_,x,d,p,y){y.reversedDepth===!0&&(d=-d);let w=l(u,m,_,x,d,p);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(u,m,_,x,d,p){let y=l(u,m,_,x,d,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||x0),n.length>1&&n.sort(m||au),s.length>1&&s.sort(m||au)}function f(){for(let u=t,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function v0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ou,i.set(n,[a])):s>=r.length?(a=new ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Zt};break;case"SpotLight":e={position:new H,direction:new H,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function M0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var S0=0;function b0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T0(i){let t=new y0,e=M0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new de,a=new de;function l(c){let h=0,f=0,u=0,m=0,_=0,x=0,d=0,p=0,y=0,w=0,v=0,A=0,b=0,g=0,T=0,D=0;c.sort(b0);for(let U=0,P=c.length;U<P;U++){let R=c[U],L=R.color,z=R.intensity,G=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===mi?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*z,f+=L.g*z,u+=L.b*z;else if(R.isSunLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,Y=e.get(R);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[_]=Y,n.sunShadowMap[_]=F;let tt=B.getViewportCount();for(let at=0;at<tt;at++)n.sunShadowMatrix[x+at]=B.getMatrix(at),n.sunShadowCascade[x+at]=B._cascadeData[at];x+=tt,_++}n.sun[m]=K,m++}else if(R.isDirectionalLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,Y=e.get(R);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=R.shadow.matrix,A++}n.directional[d]=K,d++}else if(R.isSpotLight){let K=t.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(L).multiplyScalar(z),K.distance=G,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,n.spot[y]=K;let B=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,B.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[y]=B.matrix,R.castShadow){let Y=e.get(R);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=F,g++}y++}else if(R.isRectAreaLight){let K=t.get(R);K.color.copy(L).multiplyScalar(z),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=K,w++}else if(R.isPointLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){let B=R.shadow,Y=e.get(R);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,Y.shadowCameraNear=B.camera.near,Y.shadowCameraFar=B.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=R.shadow.matrix,b++}n.point[p]=K,p++}else if(R.isHemisphereLight){let K=t.get(R);K.skyColor.copy(R.color).multiplyScalar(z),K.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[v]=K,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==m||C.directionalLength!==d||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==w||C.hemiLength!==v||C.numSunShadows!==_||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==T)&&(n.sun.length=m,n.directional.length=d,n.spot.length=y,n.rectArea.length=w,n.point.length=p,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,C.sunLength=m,C.directionalLength=d,C.pointLength=p,C.spotLength=y,C.rectAreaLength=w,C.hemiLength=v,C.numSunShadows=_,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=T,n.version=S0++)}function o(c,h){let f=0,u=0,m=0,_=0,x=0,d=0,p=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(p),f++}else if(v.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(v.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(v.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),m++}else if(v.isHemisphereLight){let A=n.hemi[d];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(p),d++}}}return{setup:l,setupView:o,state:n}}function lu(i){let t=new T0(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function w0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new lu(i),t.set(s,[l])):r>=a.length?(l=new lu(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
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
}`,R0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],C0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],cu=new de,sr=new H,Hl=new H;function P0(i,t,e){let n=new Ui,s=new Gt,r=new Gt,a=new te,l=new ha,o=new ua,c={},h=e.maxTextureSize,f={[Dn]:ze,[ze]:Dn,[Ze]:Ze},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:A0,fragmentShader:E0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new Le;_.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(_,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let p=this.type;this.render=function(b,g,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===rh&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Fi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=p!==this.type;R&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=b.length;L<z;L++){let G=b[L],F=G.shadow;if(F===void 0){Dt("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=B,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===gs){if(G.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ie(s.x,s.y,{format:mi,type:yn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new Xn(s.x,s.y,on),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=En,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=he,F.map.depthTexture.magFilter=he}else G.isPointLight?(F.map=new ar(s.x),F.map.depthTexture=new Ws(s.x,vn)):(F.map=new Ie(s.x,s.y),F.map.depthTexture=new Xn(s.x,s.y,vn)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=En,this.type===Zs?(F.map.depthTexture.compareFunction=B?Ul:Nl,F.map.depthTexture.minFilter=Be,F.map.depthTexture.magFilter=Be):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=he,F.map.depthTexture.magFilter=he);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,T);let tt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:T.layers;for(let at=0;at<Y;at++){let wt=F.getCamera(at);if(G.isPointLight){let X=F.camera,j=F.matrix,vt=G.distance||X.far;vt!==X.far&&(X.far=vt,X.updateProjectionMatrix()),sr.setFromMatrixPosition(G.matrixWorld),X.position.copy(sr),Hl.copy(X.position),Hl.add(R0[at]),X.up.copy(C0[at]),X.lookAt(Hl),X.updateMatrixWorld(),j.makeTranslation(-sr.x,-sr.y,-sr.z),cu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),F._frustum.setFromProjectionMatrix(cu,X.coordinateSystem,X.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,at),i.clear();else{at===0&&(i.setRenderTarget(F.map),i.clear());let X=F.getViewport(at);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),P.viewport(a)}n=F.getFrustum(at),v(g,T,wt,G,tt,this.type)}F.isPointLightShadow!==!0&&this.type===gs&&y(F,T),F.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(D,C,U)};function y(b,g){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ie(s.x,s.y,{format:mi,type:yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,T,u,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,T,m,x,null)}function w(b,g,T,D){let C=null,U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=T.isPointLight===!0?o:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=C.uuid,R=g.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let z=L[R];z===void 0&&(z=C.clone(),L[R]=z,g.addEventListener("dispose",A)),C=z}if(C.visible=g.visible,C.wireframe=g.wireframe,D===gs?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:f[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=i.properties.get(C);P.light=T}return C}function v(b,g,T,D,C,U){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===gs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let L=t.update(b),z=b.material;if(Array.isArray(z)){let G=L.groups;for(let F=0,K=G.length;F<K;F++){let B=G[F],Y=z[B.materialIndex];if(Y&&Y.visible){let tt=w(b,Y,D,U);b.onBeforeShadow(i,b,g,T,L,tt,B),i.renderBufferDirect(T,null,L,tt,b,B),b.onAfterShadow(i,b,g,T,L,tt,B)}}}else if(z.visible){let G=w(b,z,D,U);b.onBeforeShadow(i,b,g,T,L,G,null),i.renderBufferDirect(T,null,L,G,b,null),b.onAfterShadow(i,b,g,T,L,G,null)}}let R=b.children;for(let L=0,z=R.length;L<z;L++)v(R[L],g,T,D,C,U)}function A(b){b.target.removeEventListener("dispose",A);for(let T in c){let D=c[T],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function I0(i,t){function e(){let I=!1,Z=new te,nt=null,rt=new te(0,0,0,0);return{setMask:function(dt){nt!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),nt=dt)},setLocked:function(dt){I=dt},setClear:function(dt,mt,Pt,it,Bt){Bt===!0&&(dt*=it,mt*=it,Pt*=it),Z.set(dt,mt,Pt,it),rt.equals(Z)===!1&&(i.clearColor(dt,mt,Pt,it),rt.copy(Z))},reset:function(){I=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,nt=null,rt=null,dt=null;return{setReversed:function(mt){if(Z!==mt){let Pt=t.get("EXT_clip_control");mt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Z=mt;let it=dt;dt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(mt){mt?pt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!I&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if(Z&&(mt=Fh[mt]),rt!==mt){switch(mt){case Yr:i.depthFunc(i.NEVER);break;case Kr:i.depthFunc(i.ALWAYS);break;case Zr:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case os:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case Qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){I=mt},setClear:function(mt){dt!==mt&&(dt=mt,Z&&(mt=1-mt),i.clearDepth(mt))},reset:function(){I=!1,nt=null,rt=null,dt=null,Z=!1}}}function s(){let I=!1,Z=null,nt=null,rt=null,dt=null,mt=null,Pt=null,it=null,Bt=null;return{setTest:function(Tt){I||(Tt?pt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Tt){Z!==Tt&&!I&&(i.stencilMask(Tt),Z=Tt)},setFunc:function(Tt,gt,zt){(nt!==Tt||rt!==gt||dt!==zt)&&(i.stencilFunc(Tt,gt,zt),nt=Tt,rt=gt,dt=zt)},setOp:function(Tt,gt,zt){(mt!==Tt||Pt!==gt||it!==zt)&&(i.stencilOp(Tt,gt,zt),mt=Tt,Pt=gt,it=zt)},setLocked:function(Tt){I=Tt},setClear:function(Tt){Bt!==Tt&&(i.clearStencil(Tt),Bt=Tt)},reset:function(){I=!1,Z=null,nt=null,rt=null,dt=null,mt=null,Pt=null,it=null,Bt=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},f={},u={},m=new WeakMap,_=[],x=null,d=!1,p=null,y=null,w=null,v=null,A=null,b=null,g=null,T=new Zt(0,0,0),D=0,C=!1,U=null,P=null,R=null,L=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=K>=2);let Y=null,tt={},at=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),X=new te().fromArray(at),j=new te().fromArray(wt);function vt(I,Z,nt,rt){let dt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(I,mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<nt;Pt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Z+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return mt}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),pt(i.DEPTH_TEST),a.setFunc(as),oe(!1),hn(ul),pt(i.CULL_FACE),ue(Fi);function pt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ft(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function pe(I,Z){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[I]===Z?!1:(i.bindFramebuffer(I,Z),u[I]=Z,!0)}function Rt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function Qt(I,Z){let nt=_,rt=!1;if(I){nt=m.get(Z),nt===void 0&&(nt=[],m.set(Z,nt));let dt=I.textures;if(nt.length!==dt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Pt=dt.length;mt<Pt;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=dt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function ae(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let Wt={[xn]:i.FUNC_ADD,[ah]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};Wt[lh]=i.MIN,Wt[ch]=i.MAX;let we={[hh]:i.ZERO,[qn]:i.ONE,[uh]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[mh]:i.DST_COLOR,[dh]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[vs]:i.ONE_MINUS_SRC_ALPHA,[gh]:i.ONE_MINUS_DST_COLOR,[ph]:i.ONE_MINUS_DST_ALPHA,[xh]:i.CONSTANT_COLOR,[vh]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[Mh]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(I,Z,nt,rt,dt,mt,Pt,it,Bt,Tt){if(I===Fi){d===!0&&(Ft(i.BLEND),d=!1);return}if(d===!1&&(pt(i.BLEND),d=!0),I!==xs){if(I!==p||Tt!==C){if((y!==xn||A!==xn)&&(i.blendEquation(i.FUNC_ADD),y=xn,A=xn),Tt)switch(I){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",I);break}else switch(I){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",I);break}w=null,v=null,b=null,g=null,T.set(0,0,0),D=0,p=I,C=Tt}return}dt=dt||Z,mt=mt||nt,Pt=Pt||rt,(Z!==y||dt!==A)&&(i.blendEquationSeparate(Wt[Z],Wt[dt]),y=Z,A=dt),(nt!==w||rt!==v||mt!==b||Pt!==g)&&(i.blendFuncSeparate(we[nt],we[rt],we[mt],we[Pt]),w=nt,v=rt,b=mt,g=Pt),(it.equals(T)===!1||Bt!==D)&&(i.blendColor(it.r,it.g,it.b,Bt),T.copy(it),D=Bt),p=I,C=!1}function Qe(I,Z){I.side===Ze?Ft(i.CULL_FACE):pt(i.CULL_FACE);let nt=I.side===ze;Z&&(nt=!nt),oe(nt),I.blending===_s&&I.transparent===!1?ue(Fi):ue(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;l.setTest(rt),rt&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),We(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function hn(I){I!==ih?(pt(i.CULL_FACE),I!==P&&(I===ul?i.cullFace(i.BACK):I===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),P=I}function Ae(I){I!==R&&(F&&i.lineWidth(I),R=I)}function We(I,Z,nt){I?(pt(i.POLYGON_OFFSET_FILL),(L!==Z||z!==nt)&&(L=Z,z=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Ft(i.POLYGON_OFFSET_FILL)}function je(I){I?pt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function tn(I){I===void 0&&(I=i.TEXTURE0+G-1),Y!==I&&(i.activeTexture(I),Y=I)}function O(I,Z,nt){nt===void 0&&(Y===null?nt=i.TEXTURE0+G-1:nt=Y);let rt=tt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},tt[nt]=rt),(rt.type!==I||rt.texture!==Z)&&(Y!==nt&&(i.activeTexture(nt),Y=nt),i.bindTexture(I,Z||At[I]),rt.type=I,rt.texture=Z)}function en(){let I=tt[Y];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function ct(){try{i.texSubImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function _e(){try{i.texSubImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function E(){try{i.texStorage2D(...arguments)}catch(I){It("WebGLState:",I)}}function M(){try{i.texStorage3D(...arguments)}catch(I){It("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function et(){try{i.texImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function Q(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function ot(I,Z){f[I]!==Z&&(i.pixelStorei(I,Z),f[I]=Z)}function ht(I){X.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function J(I){j.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),j.copy(I))}function $(I,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let rt=nt.get(I);rt===void 0&&(rt=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,rt,rt),nt.set(I,rt))}function lt(I,Z,nt){let dt=c.get(Z).get(I);o[dt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,nt),o[dt]=nt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,tt={},u={},o={},m=new WeakMap,_=[],x=null,d=!1,p=null,y=null,w=null,v=null,A=null,b=null,g=null,T=new Zt(0,0,0),D=0,C=!1,U=null,P=null,R=null,L=null,z=null,X.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:pt,disable:Ft,bindFramebuffer:pe,getBoundFramebuffer:Rt,drawBuffers:Qt,useProgram:ae,setBlending:ue,setMaterial:Qe,setFlipSided:oe,setCullFace:hn,setLineWidth:Ae,setPolygonOffset:We,setScissorTest:je,activeTexture:tn,bindTexture:O,unbindTexture:en,compressedTexImage2D:le,compressedTexImage3D:ce,texImage2D:k,texImage3D:et,pixelStorei:ot,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:lt,texStorage2D:E,texStorage3D:M,texSubImage2D:ct,texSubImage3D:_e,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ot,scissor:ht,viewport:J,reset:yt}}function L0(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,f=new Set,u,m=new WeakMap,_=new Set,x=new FinalizationRegistry(E=>_.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,M){return d?new OffscreenCanvas(E,M):Os("canvas")}function y(E,M,k){let et=1,Q=Ot(E);if((Q.width>k||Q.height>k)&&(et=k/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ot=Math.floor(et*Q.width),ht=Math.floor(et*Q.height);u===void 0&&(u=p(ot,ht));let J=M?p(ot,ht):u;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(E,0,0,ot,ht),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ht+")."),J}else return"data"in E&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function w(E){return E.type===on&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function v(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,M,k,et,Q,ot=!1){if(E!==null){if(i[E]!==void 0)return i[E];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),k===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),M===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),k===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),k===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let $=ot?Us:qt.getTransfer(Q);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=$===$t?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),k===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(E,M){let k;return E?M===null||M===vn||M===Bi?k=i.DEPTH24_STENCIL8:M===on?k=i.DEPTH32F_STENCIL8:M===ys&&(k=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vn||M===Bi?k=i.DEPTH_COMPONENT24:M===on?k=i.DEPTH_COMPONENT32F:M===ys&&(k=i.DEPTH_COMPONENT16),k}function T(E,M){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==he&&E.minFilter!==Be?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function D(E){let M=new WeakRef(E);n.get(E).__ref=M,_.add(M),x.register(E,M,M)}function C(E){let M=n.get(E).__ref;M!==void 0&&(_.delete(M),x.unregister(M))}function U(E){R(E.target)}function P(E){L(E.target)}function R(E){E.removeEventListener("dispose",U),C(E),G(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function L(E){E.removeEventListener("dispose",P),C(E),K(E)}function z(){for(let E of _){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):R(M))}_.clear(),f.clear()}function G(E){let M=n.get(E);if(M.__webglInit===void 0)return;let k=E.source,et=m.get(k);if(et){let Q=et[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(E),Object.keys(et).length===0&&m.delete(k)}n.remove(E)}function F(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let k=E.source,et=m.get(k);delete et[M.__cacheKey],a.memory.textures--}function K(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&R(k),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ot=0;ot<M.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(M.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=E.textures;for(let Q=0,ot=et.length;Q<ot;Q++){let ht=n.get(et[Q]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(E)}let B=0;function Y(){B=0}function tt(){return B}function at(E){B=E}function wt(){let E=B;return E>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,E}function X(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function j(E,M){let k=n.get(E);if(E.isVideoTexture&&_e(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let et=E.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(k,E,M);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function vt(E,M){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ue(k,E,M);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function At(E,M){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ue(k,E,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function pt(E,M){let k=n.get(E);if(E.version>0&&k.__version!==E.version){Qe(k,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let Ft={[jr]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},pe={[he]:i.NEAREST,[Ta]:i.NEAREST_MIPMAP_NEAREST,[wl]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[Th]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Rt={[Rh]:i.NEVER,[Fl]:i.ALWAYS,[Ch]:i.LESS,[Nl]:i.LEQUAL,[Ph]:i.EQUAL,[Ul]:i.GEQUAL,[Ih]:i.GREATER,[Lh]:i.NOTEQUAL};function Qt(E,M){let k=M.magFilter,et=M.minFilter;if(M.type===on&&M.format!==En&&M.format!==Nn&&t.has("OES_texture_float_linear")===!1&&((k!==he||et!==he&&et!==Ta)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=he,et=et!==he&&et!==Be&&M.mipmaps.length>0?Ta:he),i.texParameteri(E,i.TEXTURE_WRAP_S,Ft[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ft[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ft[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,pe[k]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,pe[et]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===he||M.minFilter!==wl&&M.minFilter!==Oi||M.type===on&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ae(E,M){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",U),D(M));let et=M.source,Q=m.get(et);Q===void 0&&(Q={},m.set(et,Q));let ot=X(M);if(ot!==E.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ot].usedTimes++;let ht=Q[E.__cacheKey];ht!==void 0&&(Q[E.__cacheKey].usedTimes--,ht.usedTimes===0&&F(M)),E.__cacheKey=ot,E.__webglTexture=Q[ot].texture}return k}function Wt(E,M,k){return Math.floor(Math.floor(E/k)/M)}function we(E,M,k,et){let ot=E.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,et,M.data);else{ot.sort((yt,I)=>yt.start-I.start);let ht=0;for(let yt=1;yt<ot.length;yt++){let I=ot[ht],Z=ot[yt],nt=I.start+I.count,rt=Wt(Z.start,M.width,4),dt=Wt(I.start,M.width,4);Z.start<=nt+1&&rt===dt&&Wt(Z.start+Z.count-1,M.width,4)===rt?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++ht,ot[ht]=Z)}ot.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let yt=0,I=ot.length;yt<I;yt++){let Z=ot[yt],nt=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),dt=nt%M.width,mt=Math.floor(nt/M.width),Pt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,dt,mt,Pt,it,k,et,M.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function ue(E,M,k){let et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=i.TEXTURE_3D);let Q=ae(E,M),ot=M.source;e.bindTexture(et,E.__webglTexture,i.TEXTURE0+k);let ht=n.get(ot);if(ot.version!==ht.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=qt.getPrimaries(qt.workingColorSpace),Bt=M.colorSpace===Kn?null:qt.getPrimaries(M.colorSpace),Tt=M.colorSpace===Kn||it===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let $=y(M.image,!1,s.maxTextureSize);$=Ct(M,$);let lt=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),I=b(M.internalFormat,lt,yt,M.normalized,M.colorSpace,M.isVideoTexture);Qt(et,M);let Z,nt=M.mipmaps,rt=M.isVideoTexture!==!0,dt=ht.__version===void 0||Q===!0,mt=ot.dataReady,Pt=T(M,$);if(M.isDepthTexture)I=g(M.format===Nn,M.type),dt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,lt,yt,null));else if(M.isDataTexture)if(nt.length>0){rt&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,I,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,yt,Z.data):e.texImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,lt,yt,Z.data);M.generateMipmaps=!1}else rt?(dt&&e.texStorage2D(i.TEXTURE_2D,Pt,I,$.width,$.height),mt&&we(M,$,lt,yt)):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,lt,yt,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,I,nt[0].width,nt[0].height,$.depth);for(let it=0,Bt=nt.length;it<Bt;it++)if(Z=nt[it],M.format!==Mn)if(lt!==null)if(rt){if(mt)if(M.layerUpdates.size>0){let Tt=Vl(Z.width,Z.height,M.format,M.type);for(let gt of M.layerUpdates){let zt=Z.data.subarray(gt*Tt/Z.data.BYTES_PER_ELEMENT,(gt+1)*Tt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,Z.width,Z.height,1,lt,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,$.depth,lt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,I,Z.width,Z.height,$.depth,0,Z.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,$.depth,lt,yt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,I,Z.width,Z.height,$.depth,0,lt,yt,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,I,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],M.format!==Mn?lt!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,Z.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,yt,Z.data):e.texImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,lt,yt,Z.data)}else if(M.isDataArrayTexture)if(rt){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,I,$.width,$.height,$.depth),mt)if(M.layerUpdates.size>0){let it=Vl($.width,$.height,M.format,M.type);for(let Bt of M.layerUpdates){let Tt=$.data.subarray(Bt*it/$.data.BYTES_PER_ELEMENT,(Bt+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,$.width,$.height,1,lt,yt,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,lt,yt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,lt,yt,$.data);else if(M.isData3DTexture)rt?(dt&&e.texStorage3D(i.TEXTURE_3D,Pt,I,$.width,$.height,$.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,lt,yt,$.data)):e.texImage3D(i.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,lt,yt,$.data);else if(M.isFramebufferTexture){if(dt)if(rt)e.texStorage2D(i.TEXTURE_2D,Pt,I,$.width,$.height);else{let it=$.width,Bt=$.height;for(let Tt=0;Tt<Pt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,I,it,Bt,0,lt,yt,null),it>>=1,Bt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==it){it.appendChild($),f.add(M),it.onpaint=zt=>{let me=zt.changedElements;for(let un of f)me.includes(un.image)&&(un.needsUpdate=!0)},it.requestPaint();return}let Bt;try{Bt=it.getElementImageDefaultSize($)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;it.requestPaint();return}let Tt=Math.ceil(Bt.width),gt=Math.ceil(Bt.height);if(Tt===0||gt===0)return;(dt||E.__width!==Tt||E.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Tt,E.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Tt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&dt){let it=Ot(nt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,I,it.width,it.height)}for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,yt,Z):e.texImage2D(i.TEXTURE_2D,it,I,lt,yt,Z);M.generateMipmaps=!1}else if(rt){if(dt){let it=Ot($);e.texStorage2D(i.TEXTURE_2D,Pt,I,it.width,it.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,yt,$)}else e.texImage2D(i.TEXTURE_2D,0,I,lt,yt,$);w(M)&&M.mipmapsAutoUpdate===!0&&v(et),ht.__version=ot.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Qe(E,M,k){if(M.image.length!==6)return;let et=ae(E,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let ot=n.get(Q);if(Q.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let ht=qt.getPrimaries(qt.workingColorSpace),J=M.colorSpace===Kn?null:qt.getPrimaries(M.colorSpace),$=M.colorSpace===Kn||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,yt=M.image[0]&&M.image[0].isDataTexture,I=[];for(let gt=0;gt<6;gt++)!lt&&!yt?I[gt]=y(M.image[gt],!0,s.maxCubemapSize):I[gt]=yt?M.image[gt].image:M.image[gt],I[gt]=Ct(M,I[gt]);let Z=I[0],nt=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),dt=b(M.internalFormat,nt,rt,M.normalized,M.colorSpace),mt=M.isVideoTexture!==!0,Pt=ot.__version===void 0||et===!0,it=Q.dataReady,Bt=T(M,Z);Qt(i.TEXTURE_CUBE_MAP,M);let Tt;if(M.isDepthTexture){if(dt=g(M.format===Nn,M.type),Pt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,Z.width,Z.height,0,nt,rt,null)}else if(lt){mt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,dt,Z.width,Z.height);for(let gt=0;gt<6;gt++){Tt=I[gt].mipmaps;for(let zt=0;zt<Tt.length;zt++){let me=Tt[zt];M.format!==Mn?nt!==null?mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,0,0,me.width,me.height,nt,me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,dt,me.width,me.height,0,me.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,0,0,me.width,me.height,nt,rt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,dt,me.width,me.height,0,nt,rt,me.data)}}}else{if(Tt=M.mipmaps,mt&&Pt){Tt.length>0&&Bt++;let gt=Ot(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(yt){mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,I[gt].width,I[gt].height,nt,rt,I[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,I[gt].width,I[gt].height,0,nt,rt,I[gt].data);for(let zt=0;zt<Tt.length;zt++){let un=Tt[zt].image[gt].image;mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,0,0,un.width,un.height,nt,rt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,dt,un.width,un.height,0,nt,rt,un.data)}}else{mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,rt,I[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,nt,rt,I[gt]);for(let zt=0;zt<Tt.length;zt++){let me=Tt[zt];mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,0,0,nt,rt,me.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,dt,nt,rt,me.image[gt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ot.__version=Q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function oe(E,M,k,et,Q,ot){let ht=r.convert(k.format,k.colorSpace),J=r.convert(k.type),$=b(k.internalFormat,ht,J,k.normalized,k.colorSpace),lt=n.get(M),yt=n.get(k);if(yt.__renderTarget=M,!lt.__hasExternalTextures){let I=Math.max(1,M.width>>ot),Z=Math.max(1,M.height>>ot);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,$,I,Z,M.depth,0,ht,J,null):e.texImage2D(Q,ot,$,I,Z,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,yt.__webglTexture,0,ce(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,yt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(E,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let et=M.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ot=g(M.stencilBuffer,Q),ht=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(M),ot,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(M),ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,E)}else{let et=M.textures;for(let Q=0;Q<et.length;Q++){let ot=et[Q],ht=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),$=b(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);ct(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(M),$,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(M),$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(E,M,k){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(M.depthTexture);Q.__renderTarget=M;let ot=et?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),et?pt(M.depthTexture,0):j(M.depthTexture,0);let ht=Q.__webglTexture,J=ce(M),$=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,lt=M.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===En)ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,$,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,$,ht,0);else if(M.depthTexture.format===Nn)ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,$,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,$,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(E){let M=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=et}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)Ae(M.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?Ae(M.__webglFramebuffer[0],E,0):Ae(M.__webglFramebuffer,E,0);else if(k){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=i.createRenderbuffer(),hn(M.__webglDepthbuffer[et],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),hn(M.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(E,M,k){let et=n.get(E);M!==void 0&&oe(et.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&We(E)}function tn(E){let M=E.texture,k=n.get(E),et=n.get(M);E.addEventListener("dispose",P),D(E);let Q=E.textures,ot=E.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=M.version,a.memory.textures++),ot){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let $=0;$<M.mipmaps.length;$++)k.__webglFramebuffer[J][$]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,$=Q.length;J<$;J++){let lt=n.get(Q[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ct(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let $=Q[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let lt=r.convert($.format,$.colorSpace),yt=r.convert($.type),I=b($.internalFormat,lt,yt,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),Z=ce(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)oe(k.__webglFramebuffer[J][$],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else oe(k.__webglFramebuffer[J],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,$=Q.length;J<$;J++){let lt=Q[J],yt=n.get(lt),I=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,yt.__webglTexture),Qt(I,lt),oe(k.__webglFramebuffer,E,lt,i.COLOR_ATTACHMENT0+J,I,0),w(lt)&&v(I)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Qt(J,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)oe(k.__webglFramebuffer[$],E,M,i.COLOR_ATTACHMENT0,J,$);else oe(k.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,J,0);w(M)?v(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&We(E)}function O(E){let M=E.textures;for(let k=0,et=M.length;k<et;k++){let Q=M[k];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let ot=A(E),ht=n.get(Q).__webglTexture;e.bindTexture(ot,ht),v(ot),e.unbindTexture()}}}let en=[];function le(E){if(E.samples>0){if(ct(E)===!1){let M=E.textures,k=E.width,et=E.height,Q=i.COLOR_BUFFER_BIT,ot=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(E),J=M.length>1;if(J)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let yt=n.get(M[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,Q,i.NEAREST),o===!0&&(en.length=0,en.push(i.COLOR_ATTACHMENT0+lt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&en.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,en))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let yt=n.get(M[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ce(E){return Math.min(s.maxSamples,E.samples)}function ct(E){let M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _e(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Ct(E,M){let k=E.colorSpace,et=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Ii&&k!==Kn&&(qt.getTransfer(k)===$t?(et!==Mn||Q!==Je)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",k)),M}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=Y,this.getTextureUnits=tt,this.setTextureUnits=at,this.setTexture2D=j,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=je,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ct,this.dispose=z}function D0(i,t){function e(n,s=Kn){let r,a=qt.getTransfer(s);if(n===Je)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Al)return i.BYTE;if(n===El)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===wa)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Il)return i.RGB;if(n===Mn)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===mi)return i.RG;if(n===Ca)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===Qs||n===js||n===tr||n===er)if(a===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===La||n===Da||n===Na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===nr||n===ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Fa)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nr)return r.COMPRESSED_RG11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===Za||n===Ja||n===$a||n===Qa||n===ja||n===to)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Va)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===no||n===io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===so||n===ro||n===ir||n===ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U0=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:N0,fragmentShader:U0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new qs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends Rn{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,m=null,_=null,x=typeof XRWebGLBinding<"u",d=new $l,p={},y=e.getContextAttributes(),w=null,v=null,A=[],b=[],g=new Gt,T=null,D=null,C=new Oe;C.viewport=new te;let U=new Oe;U.viewport=new te;let P=[C,U],R=new ba,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=A[X];return j===void 0&&(j=new hs,A[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=A[X];return j===void 0&&(j=new hs,A[X]=j),j.getGripSpace()},this.getHand=function(X){let j=A[X];return j===void 0&&(j=new hs,A[X]=j),j.getHandSpace()};function G(X){let j=b.indexOf(X.inputSource);if(j===-1)return;let vt=A[j];vt!==void 0&&(vt.update(X.inputSource,X.frame,c||a),vt.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",K);for(let X=0;X<A.length;X++){let j=b[X];j!==null&&(b[X]=null,A[X].disconnect(j))}L=null,z=null,d.reset();for(let X in p)delete p[X];if(t.setRenderTarget(w),m=null,u=null,f=null,s=null,v=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",F),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?Nn:En,At=y.stencil?Bi:vn);let Ft={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Ie(u.textureWidth,u.textureHeight,{format:Mn,type:Je,depthTexture:new Xn(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Ie(m.framebufferWidth,m.framebufferHeight,{format:Mn,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(X){for(let j=0;j<X.removed.length;j++){let vt=X.removed[j],At=b.indexOf(vt);At>=0&&(b[At]=null,A[At].disconnect(vt))}for(let j=0;j<X.added.length;j++){let vt=X.added[j],At=b.indexOf(vt);if(At===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=b.length){b.push(vt),At=Ft;break}else if(b[Ft]===null){b[Ft]=vt,At=Ft;break}if(At===-1)break}let pt=A[At];pt&&pt.connect(vt)}}function B(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,vt=X.far;d.texture!==null&&(d.depthNear>0&&(j=d.depthNear),d.depthFar>0&&(vt=d.depthFar)),R.near=U.near=C.near=j,R.far=U.far=C.far=vt,(L!==R.near||z!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,z=R.far),R.layers.mask=X.layers.mask|6,C.layers.mask=R.layers.mask&-5,U.layers.mask=R.layers.mask&-3;let At=X.parent,pt=R.cameras;B(R,At);for(let Ft=0;Ft<pt.length;Ft++)B(pt[Ft],At);R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),Y(X,R,At)};function Y(X,j,vt){vt===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(vt.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=na*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&m===null))return o},this.setFoveation=function(X){o=X,u!==null&&(u.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(R)},this.getCameraTexture=function(X){return p[X]};let tt=null;function at(X,j){if(h=j.getViewerPose(c||a),_=j,h!==null){let vt=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let At=!1;vt.length!==R.cameras.length&&(R.cameras.length=0,At=!0);for(let Rt=0;Rt<vt.length;Rt++){let Qt=vt[Rt],ae=null;if(m!==null)ae=m.getViewport(Qt);else{let we=f.getViewSubImage(u,Qt);ae=we.viewport,Rt===0&&(t.setRenderTargetTextures(v,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(v))}let Wt=P[Rt];Wt===void 0&&(Wt=new Oe,Wt.layers.enable(Rt),Wt.viewport=new te,P[Rt]=Wt),Wt.matrix.fromArray(Qt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Qt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ae.x,ae.y,ae.width,ae.height),Rt===0&&(R.matrix.copy(Wt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),At===!0&&R.cameras.push(Wt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Rt=f.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&d.init(Rt,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Rt=0;Rt<vt.length;Rt++){let Qt=vt[Rt].camera;if(Qt){let ae=p[Qt];ae||(ae=new Xs,p[Qt]=ae);let Wt=f.getCameraImage(Qt);ae.sourceTexture=Wt}}}}for(let vt=0;vt<A.length;vt++){let At=b[vt],pt=A[vt];At!==null&&pt!==void 0&&pt.update(At,j,c||a)}tt&&tt(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}let wt=new hu;wt.setAnimationLoop(at),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},F0=new de,yu=new Nt;yu.set(-1,0,0,0,1,0,0,0,1);function O0(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Bl(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,y,w,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,v)):p.isMeshMatcapMaterial?(r(d,p),_(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&l(d,p)):p.isPointsMaterial?o(d,p,y,w):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===ze&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===ze&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let y=t.get(p),w=y.envMap,v=y.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(yu),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function l(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function o(d,p,y,w){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*y,d.scale.value=w*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,y){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let y=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B0(i,t,e,n){let s={},r={};function a(y,w){let v=w.program;n.uniformBlockBinding(y,v,s[y.id])}function l(y,w){let v=s[y.id];v===void 0&&(_(y),v=o(y),s[y.id]=v,y.addEventListener("dispose",d));let A=w.program;n.updateUBOMapping(y,A);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function o(y){let w=i.createBuffer(),v=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,g=v.length;b<g;b++){let T=v[b];if(Array.isArray(T))for(let D=0,C=T.length;D<C;D++)h(T[D],b,D,A);else h(T,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,v,A){if(u(y,w,v,A)===!0){let b=y.__offset,g=y.value;if(Array.isArray(g)){let T=0;for(let D=0;D<g.length;D++){let C=g[D],U=x(C,!0);f(C,y.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function u(y,w,v,A){let b=y.value,g=w+"_"+v;if(Array.isArray(b)){A[g]===void 0&&(A[g]=[]);let T=A[g],D=!1;for(let C=0;C<b.length;C++)m(b[C],T,C)===!0&&(D=!0);return D}return m(b,A,g)}function m(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let A=w[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function _(y){let w=y.uniforms,v=0,A=16;for(let g=0,T=w.length;g<T;g++){let D=Array.isArray(w[g])?w[g]:[w[g]];for(let C=0,U=D.length;C<U;C++){let P=D[C],R=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(w[g])||Array.isArray(P.value),z=v;for(let F=0,K=R.length;F<K;F++){let B=R[F],Y=x(B,L),tt=v%A,at=tt%Y.boundary,wt=tt+at;v+=at,wt!==0&&A-wt<Y.storage&&(v+=A-wt),F===0&&(z=v),v+=Y.storage}let G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((v-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let b=v%A;return b>0&&(v+=A-b),y.__size=v,y.__cache={},this}function x(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(y){let w=y.target;w.removeEventListener("dispose",d),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:p}}var z0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function k0(){return Un===null&&(Un=new la(z0,16,16,mi,yn),Un.name="DFG_LUT",Un.minFilter=Be,Un.magFilter=Be,Un.wrapS=wn,Un.wrapT=wn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var mo=class{constructor(t={}){let{canvas:e=Dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Je}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=m,d=new Set([Pa,Ca,Ra]),p=new Set([Je,vn,ys,Bi,Aa,Ea]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,g=[],T=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=an,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,P=null,R=null,L=null,z=null;this._outputColorSpace=Ye;let G=0,F=0,K=null,B=-1,Y=null,tt=new te,at=new te,wt=null,X=new Zt(0),j=0,vt=e.width,At=e.height,pt=1,Ft=null,pe=null,Rt=new te(0,0,vt,At),Qt=new te(0,0,vt,At),ae=!1,Wt=new Ui,we=new ca,ue=!1,Qe=!1,oe=new de,hn=new H,Ae=new te,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function tn(){return K===null?pt:1}let O=n;function en(S,N){return e.getContext(S,N)}let le,ce,ct,_e,Ct,Ot,E,M,k,et,Q,ot,ht,J,$,lt,yt,I,Z,nt,rt,dt,mt;try{let S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){let N="webgl2";if(O=en(N,S),O===null)throw en(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(S){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),It("WebGLRenderer: "+S.message),S}function Pt(){le=new $m(O),le.init(),rt=new D0(O,le),ce=new km(O,le,t,rt),ct=new I0(O,le),ce.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),R=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),_e=new tg(O),Ct=new _0,Ot=new L0(O,le,ct,Ct,ce,rt,_e),E=new Jm(C),M=new jf(O),dt=new Bm(O,M),k=new Qm(O,M,_e,dt),et=new ng(O,k,M,dt,_e),I=new eg(O,ce,Ot),$=new Vm(Ct),Q=new g0(C,E,le,ce,dt,$),ot=new O0(C,Ct),ht=new v0,J=new w0(le),yt=new Om(C,E,ct,et,_,o),lt=new P0(C,et,ce),mt=new B0(O,_e,ce,ct),Z=new zm(O,le,_e),nt=new jm(O,le,_e),_e.programs=Q.programs,C.capabilities=ce,C.extensions=le,C.properties=Ct,C.renderLists=ht,C.shadowMap=lt,C.state=ct,C.info=_e}x!==Je&&(D=new sg(x,e.width,e.height,l,s,r));let it=new Ql(C,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=le.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=le.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(S){S===void 0||S===pt||(pt=S,this.setSize(vt,At,!1))},this.getSize=function(S){return S.set(vt,At)},this.setSize=function(S,N,q=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=S,At=N,e.width=Math.floor(S*pt),e.height=Math.floor(N*pt),q===!0&&(e.style.width=S+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(vt*pt,At*pt).floor()},this.setDrawingBufferSize=function(S,N,q){vt=S,At=N,pt=q,e.width=Math.floor(S*q),e.height=Math.floor(N*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===Je){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(tt)},this.getViewport=function(S){return S.copy(Rt)},this.setViewport=function(S,N,q,V){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,N,q,V),ct.viewport(tt.copy(Rt).multiplyScalar(tn()).round())},this.getScissor=function(S){return S.copy(Qt)},this.setScissor=function(S,N,q,V){S.isVector4?Qt.set(S.x,S.y,S.z,S.w):Qt.set(S,N,q,V),ct.scissor(at.copy(Qt).multiplyScalar(tn()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){ct.setScissorTest(ae=S)},this.setOpaqueSort=function(S){Ft=S},this.setTransparentSort=function(S){pe=S},this.getClearColor=function(S){return S.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,q=!0){let V=0;if(S){let W=!1;if(K!==null){let ut=K.texture.format;W=d.has(ut)}if(W){let ut=K.texture.type,Mt=p.has(ut),ft=yt.getClearColor(),xt=yt.getClearAlpha(),Et=ft.r,Lt=ft.g,Xt=ft.b;Mt?(y[0]=Et,y[1]=Lt,y[2]=Xt,y[3]=xt,O.clearBufferuiv(O.COLOR,0,y)):(w[0]=Et,w[1]=Lt,w[2]=Xt,w[3]=xt,O.clearBufferiv(O.COLOR,0,w))}else V|=O.COLOR_BUFFER_BIT}N&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),D!==null&&D.dispose(),yt.dispose(),ht.dispose(),J.dispose(),Ot.dispose(),Ct.dispose(),E.dispose(),et.dispose(),k.dispose(),dt.dispose(),mt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Sc),it.removeEventListener("sessionend",bc),Si.stop()};function Bt(S){S.preventDefault(),Bs("WebGLRenderer: Context Lost."),U=!0}function Tt(){Bs("WebGLRenderer: Context Restored."),U=!1;let S=_e.autoReset,N=lt.enabled,q=lt.autoUpdate,V=lt.needsUpdate,W=lt.type;Pt(),_e.autoReset=S,lt.enabled=N,lt.autoUpdate=q,lt.needsUpdate=V,lt.type=W}function gt(S){It("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function zt(S){let N=S.target;N.removeEventListener("dispose",zt),me(N)}function me(S){un(S),Ct.remove(S)}function un(S){let N=Ct.get(S).programs;N!==void 0&&(N.forEach(function(q){Q.releaseProgram(q)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,q,V,W,ut){N===null&&(N=We);let Mt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=ff(S,N,q,V,W);ct.setMaterial(V,Mt);let xt=q.index,Et=1;if(V.wireframe===!0){if(xt=k.getWireframeAttribute(q),xt===void 0)return;Et=2}let Lt=q.drawRange,Xt=q.attributes.position,bt=Lt.start*Et,Ht=(Lt.start+Lt.count)*Et;ut!==null&&(bt=Math.max(bt,ut.start*Et),Ht=Math.min(Ht,(ut.start+ut.count)*Et)),xt!==null?(bt=Math.max(bt,0),Ht=Math.min(Ht,xt.count)):Xt!=null&&(bt=Math.max(bt,0),Ht=Math.min(Ht,Xt.count));let fe=Ht-bt;if(fe<0||fe===1/0)return;dt.setup(W,V,ft,q,xt);let ne,ee=Z;if(xt!==null&&(ne=M.get(xt),ee=nt,ee.setIndex(ne)),W.isMesh)V.wireframe===!0?(ct.setLineWidth(V.wireframeLinewidth*tn()),ee.setMode(O.LINES)):ee.setMode(O.TRIANGLES);else if(W.isLine){let Ee=V.linewidth;Ee===void 0&&(Ee=1),ct.setLineWidth(Ee*tn()),W.isLineSegments?ee.setMode(O.LINES):W.isLineLoop?ee.setMode(O.LINE_LOOP):ee.setMode(O.LINE_STRIP)}else W.isPoints?ee.setMode(O.POINTS):W.isSprite&&ee.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ee=W._multiDrawStarts,St=W._multiDrawCounts,Ue=W._multiDrawCount,Jt=xt?M.get(xt).bytesPerElement:1,bi=Ct.get(V).currentProgram.getUniforms();for(let Re=0;Re<Ue;Re++)bi.setValue(O,"_gl_DrawID",Re),ee.render(Ee[Re]/Jt,St[Re])}else if(W.isInstancedMesh)ee.renderInstances(bt,fe,W.count);else if(q.isInstancedBufferGeometry){let Ee=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,St=Math.min(q.instanceCount,Ee);ee.renderInstances(bt,fe,St)}else ee.render(bt,fe)};function Mc(S,N,q,V){P!==null&&S.isNodeMaterial&&P.setObject(V,S),ue===!0&&$.setState(S,q,!1),S.transparent===!0&&S.side===Ze&&S.forceSinglePass===!1?(S.side=ze,S.needsUpdate=!0,Cs(S,N,V),S.side=Dn,S.needsUpdate=!0,Cs(S,N,V),S.side=Ze):Cs(S,N,V)}this.compile=function(S,N,q=null){q===null&&(q=S),P!==null&&P.renderStart(S,N,q),b=J.get(q),b.init(N),T.push(b),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),S!==q&&S.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),Qe=this.localClippingEnabled,ue=$.init(this.clippingPlanes,Qe),ue===!0&&$.setGlobalState(this.clippingPlanes,N),P!==null&&lt.render(b.state.shadowsArray,q,N);let V=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){let ft=ut[Mt];Mc(ft,q,N,W),V.add(ft)}else Mc(ut,q,N,W),V.add(ut)}),b=T.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(S,N,q=null){let V=this.compile(S,N,q);return new Promise(W=>{function ut(){if(V.forEach(function(Mt){let xt=Ct.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&V.delete(Mt)}),V.size===0){W(S);return}setTimeout(ut,10)}le.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let No=null;function hf(S){No&&No(S)}function Sc(){Si.stop()}function bc(){Si.start()}let Si=new hu;Si.setAnimationLoop(hf),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(S){No=S,it.setAnimationLoop(S),S===null?Si.stop():Si.start()},it.addEventListener("sessionstart",Sc),it.addEventListener("sessionend",bc),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;P!==null&&P.renderStart(S,N);let q=it.enabled===!0&&it.isPresenting===!0,V=D!==null&&(K===null||q)&&D.begin(C,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,K),b=J.get(S,T.length),b.init(N),b.state.textureUnits=Ot.getTextureUnits(),T.push(b),oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?we.setFromArrayCamera(N):Wt.setFromProjectionMatrix(oe,sn,N.reversedDepth),Qe=this.localClippingEnabled,ue=$.init(this.clippingPlanes,Qe),A=ht.get(S,g.length),A.init(),g.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Mt=C.xr.getDepthSensingMesh();Mt!==null&&Uo(Mt,N,-1/0,C.sortObjects)}Uo(S,N,0,C.sortObjects),A.finish(),P!==null&&P.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Ft,pe),je=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,je&&yt.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),ue===!0&&$.beginShadows();let W=b.state.shadowsArray;if(lt.render(W,S,N),ue===!0&&$.endShadows(),(V&&D.hasRenderPass())===!1){let Mt=A.opaque,ft=A.transmissive;if(b.setupLights(),N.isArrayCamera){let xt=N.cameras;if(ft.length>0)for(let Et=0,Lt=xt.length;Et<Lt;Et++){let Xt=xt[Et];wc(Mt,ft,S,Xt)}je&&yt.render(S);for(let Et=0,Lt=xt.length;Et<Lt;Et++){let Xt=xt[Et];Tc(A,S,Xt,Xt.viewport)}}else ft.length>0&&wc(Mt,ft,S,N),je&&yt.render(S),Tc(A,S,N)}K!==null&&F===0&&(Ot.updateMultisampleRenderTarget(K),Ot.updateRenderTargetMipmap(K)),V&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),dt.resetDefaultState(),B=-1,Y=null,T.pop(),T.length>0?(b=T[T.length-1],Ot.setTextureUnits(b.state.textureUnits),ue===!0&&$.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,P!==null&&P.renderEnd()};function Uo(S,N,q,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Mt=N.isArrayCamera?we:Wt;if(!S.frustumCulled||S.intersectsFrustum(Mt)){V&&Ae.setFromMatrixPosition(S.matrixWorld).applyMatrix4(oe);let ft=et.update(S),xt=S.material;xt.visible&&A.push(S,ft,xt,q,Ae.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Mt=N.isArrayCamera?we:Wt;if(!S.frustumCulled||S.intersectsFrustum(Mt)){let ft=et.update(S),xt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ae.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ae.copy(ft.boundingSphere.center)),Ae.applyMatrix4(S.matrixWorld).applyMatrix4(oe)),Array.isArray(xt)){let Et=ft.groups;for(let Lt=0,Xt=Et.length;Lt<Xt;Lt++){let bt=Et[Lt],Ht=xt[bt.materialIndex];Ht&&Ht.visible&&A.push(S,ft,Ht,q,Ae.z,bt,N)}}else xt.visible&&A.push(S,ft,xt,q,Ae.z,null,N)}}}let ut=S.children;for(let Mt=0,ft=ut.length;Mt<ft;Mt++)Uo(ut[Mt],N,q,V)}function Tc(S,N,q,V){let{opaque:W,transmissive:ut,transparent:Mt}=S;b.setupLightsView(q),ue===!0&&$.setGlobalState(C.clippingPlanes,q),V&&ct.viewport(tt.copy(V)),W.length>0&&xr(W,N,q),ut.length>0&&xr(ut,N,q),Mt.length>0&&xr(Mt,N,q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function wc(S,N,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let bt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Ie(1,1,{generateMipmaps:!0,type:bt?yn:Je,minFilter:Oi,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let ut=b.state.transmissionRenderTarget[V.id],Mt=V.viewport||tt;ut.setSize(Mt.z*C.transmissionResolutionScale,Mt.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),xt=C.getActiveCubeFace(),Et=C.getActiveMipmapLevel();C.setRenderTarget(ut),C.getClearColor(X),j=C.getClearAlpha(),j<1&&C.setClearColor(16777215,.5),C.clear(),je&&yt.render(q);let Lt=C.toneMapping;C.toneMapping=an;let Xt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),ue===!0&&$.setGlobalState(C.clippingPlanes,V),xr(S,q,V),Ot.updateMultisampleRenderTarget(ut),Ot.updateRenderTargetMipmap(ut),le.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Ht=0,fe=N.length;Ht<fe;Ht++){let ne=N[Ht],{object:ee,geometry:Ee,material:St,group:Ue}=ne;if(St.side===Ze&&ee.layers.test(V.layers)){let Jt=St.side;St.side=ze,St.needsUpdate=!0,Ac(ee,q,V,Ee,St,Ue),St.side=Jt,St.needsUpdate=!0,bt=!0}}bt===!0&&(Ot.updateMultisampleRenderTarget(ut),Ot.updateRenderTargetMipmap(ut))}C.setRenderTarget(ft,xt,Et),C.setClearColor(X,j),Xt!==void 0&&(V.viewport=Xt),C.toneMapping=Lt}function xr(S,N,q){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ut=S.length;W<ut;W++){let Mt=S[W],{object:ft,geometry:xt,group:Et}=Mt,Lt=Mt.material;Lt.allowOverride===!0&&V!==null&&(Lt=V),ft.layers.test(q.layers)&&Ac(ft,N,q,xt,Lt,Et)}}function Ac(S,N,q,V,W,ut){P!==null&&W.isNodeMaterial&&P.setObject(S,W),S.onBeforeRender(C,N,q,V,W,ut),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(C,N,q,V,S,ut),W.transparent===!0&&W.side===Ze&&W.forceSinglePass===!1?(W.side=ze,W.needsUpdate=!0,C.renderBufferDirect(q,N,V,W,S,ut),W.side=Dn,W.needsUpdate=!0,C.renderBufferDirect(q,N,V,W,S,ut),W.side=Ze):C.renderBufferDirect(q,N,V,W,S,ut),S.onAfterRender(C,N,q,V,W,ut)}function Ec(S){let N=0;for(let q of S)q.texture!==null&&N++;return N}function Cs(S,N,q){N.isScene!==!0&&(N=We);let V=Ct.get(S),W=b.state.lights,ut=b.state.shadowsArray,Mt=W.state.version,ft=Q.getParameters(S,W.state,ut,N,q,b.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ft),Et=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Lt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=E.get(S.envMap||V.environment,Lt),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",zt),Et=new Map,V.programs=Et,V.programVariants=new Map);let Xt=Et.get(xt);if(Xt!==void 0){if(V.currentProgram===Xt&&V.lightsStateVersion===Mt)return Cc(S,ft),Xt}else ft.uniforms=Q.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,q,ft),S.onBeforeCompile(ft,C),Xt=Q.acquireProgram(ft,xt),Et.set(xt,Xt),V.uniforms=ft.uniforms;let bt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=$.uniform),Cc(S,ft),V.needsLights=pf(S),V.lightsStateVersion=Mt,V.needsLights&&(bt.ambientLightColor.value=W.state.ambient,bt.sunLights.value=W.state.sun,bt.sunLightShadows.value=W.state.sunShadow,bt.directionalLights.value=W.state.directional,bt.directionalLightShadows.value=W.state.directionalShadow,bt.spotLights.value=W.state.spot,bt.spotLightShadows.value=W.state.spotShadow,bt.rectAreaLights.value=W.state.rectArea,bt.ltc_1.value=W.state.rectAreaLTC1,bt.ltc_2.value=W.state.rectAreaLTC2,bt.pointLights.value=W.state.point,bt.pointLightShadows.value=W.state.pointShadow,bt.hemisphereLights.value=W.state.hemi,bt.sunShadowMatrix.value=W.state.sunShadowMatrix,bt.sunShadowCascade.value=W.state.sunShadowCascade,bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,bt.spotLightMatrix.value=W.state.spotLightMatrix,bt.spotLightMap.value=W.state.spotLightMap,bt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Ec(b.state.lightProbeGridArray),V.currentProgram=Xt,V.uniformsList=null,Xt}function uf(S,N,q,V,W){let ut=Ct.get(S),Mt=ut.currentProgram.id+","+V+","+W,ft=ut.programVariants.get(Mt);return ft===void 0?(ft=Cs(S,N,q),ut.programVariants.set(Mt,ft)):(ut.currentProgram=ft,ut.uniformsList=null,ut.outputColorSpace=V,ut.toneMapping=W),ft}function Rc(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ms.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Cc(S,N){let q=Ct.get(S);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function ff(S,N,q,V,W){N.isScene!==!0&&(N=We),Ot.resetTextureUnits();let ut=N.fog,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ft=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:qt.workingColorSpace,xt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Et=E.get(V.envMap||Mt,xt),Lt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),bt=!!q.morphAttributes.position,Ht=!!q.morphAttributes.normal,fe=!!q.morphAttributes.color,ne=an;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ne=C.toneMapping);let ee=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ee=ee!==void 0?ee.length:0,St=Ct.get(V),Ue=b.state.lights;if(ue===!0&&(Qe===!0||S!==Y)){let se=S===Y&&V.id===B;$.setState(V,S,se)}let Jt=!1,bi=!1;V.version===St.__version?St.needsLights&&St.lightsStateVersion!==Ue.state.version||W.isBatchedMesh&&St.batching===!1||!W.isBatchedMesh&&St.batching===!0||W.isBatchedMesh&&St.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&St.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&St.instancing===!1||!W.isInstancedMesh&&St.instancing===!0||W.isSkinnedMesh&&St.skinning===!1||!W.isSkinnedMesh&&St.skinning===!0||W.isInstancedMesh&&St.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&St.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&St.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&St.instancingMorph===!1&&W.morphTexture!==null||St.envMap!==Et||V.fog===!0&&St.fog!==ut||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==$.numPlanes||St.numIntersection!==$.numIntersection)||St.vertexAlphas!==Lt||St.vertexTangents!==Xt||St.morphTargets!==bt||St.morphNormals!==Ht||St.morphColors!==fe||St.morphTargetsCount!==Ee||St.numLightProbeGrids!==Ec(b.state.lightProbeGridArray)?Jt=!0:(St.outputColorSpace!==ft||St.toneMapping!==ne)&&(bi=!0):(Jt=!0,St.__version=V.version);let Re=St.currentProgram;(Jt===!0||bi===!0)&&(Re=bi===!0?uf(V,N,W,ft,ne):Cs(V,N,W),P&&V.isNodeMaterial&&P.onUpdateProgram(V,Re,St));let vr=!1,ni=!1,Ti=!1,Kt=Re.getUniforms(),Te=St.uniforms;if(ct.useProgram(Re.program)&&(vr=!0,ni=!0,Ti=!0),V.id!==B&&(B=V.id,ni=!0),vr||Y!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Kt.setValue(O,"projectionMatrix",S.projectionMatrix),Kt.setValue(O,"viewMatrix",S.matrixWorldInverse);let xe=Kt.map.cameraPosition;xe!==void 0&&xe.setValue(O,hn.setFromMatrixPosition(S.matrixWorld)),ce.logarithmicDepthBuffer&&Kt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Kt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),Y!==S&&(Y=S,ni=!0,Ti=!0)}if(St.needsLights&&(Ue.state.sunShadowMap.length>0&&Kt.setValue(O,"sunShadowMap",Ue.state.sunShadowMap,Ot),Ue.state.directionalShadowMap.length>0&&Kt.setValue(O,"directionalShadowMap",Ue.state.directionalShadowMap,Ot),Ue.state.spotShadowMap.length>0&&Kt.setValue(O,"spotShadowMap",Ue.state.spotShadowMap,Ot),Ue.state.pointShadowMap.length>0&&Kt.setValue(O,"pointShadowMap",Ue.state.pointShadowMap,Ot)),W.isSkinnedMesh){Kt.setOptional(O,W,"bindMatrix"),Kt.setOptional(O,W,"bindMatrixInverse");let se=W.skeleton;se&&(se.boneTexture===null&&se.computeBoneTexture(),Kt.setValue(O,"boneTexture",se.boneTexture,Ot))}W.isBatchedMesh&&(Kt.setOptional(O,W,"batchingTexture"),Kt.setValue(O,"batchingTexture",W._matricesTexture,Ot),Kt.setOptional(O,W,"batchingIdTexture"),Kt.setValue(O,"batchingIdTexture",W._indirectTexture,Ot),Kt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Kt.setValue(O,"batchingColorTexture",W._colorsTexture,Ot));let fn=q.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&I.update(W,q,Re),(ni||St.receiveShadow!==W.receiveShadow)&&(St.receiveShadow=W.receiveShadow,Kt.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Te.envMapIntensity.value=N.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=k0()),ni){if(Kt.setValue(O,"toneMappingExposure",C.toneMappingExposure),St.needsLights&&df(Te,Ti),ut&&V.fog===!0&&ot.refreshFogUniforms(Te,ut),ot.refreshMaterialUniforms(Te,V,pt,At,b.state.transmissionRenderTarget[S.id]),St.needsLights&&St.numLightProbeGrids>0){let se=v,xe=0;for(let Sn of b.state.lightProbeGridArray)Sn.texture!==null&&(se.textures[xe]=Sn.texture,se.min[xe]=Sn.boundingBox.min,se.max[xe]=Sn.boundingBox.max,se.resolution[xe]=Sn.resolution,se.intensity[xe]=Sn.intensity,xe++);for(let Sn in se)se[Sn].length=xe;Te.probesSH.value=se.textures,Te.probesMin.value=se.min,Te.probesMax.value=se.max,Te.probesResolution.value=se.resolution,Te.probesIntensity.value=se.intensity}Ms.upload(O,Rc(St),Te,Ot)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ms.upload(O,Rc(St),Te,Ot),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Kt.setValue(O,"center",W.center),Kt.setValue(O,"modelViewMatrix",W.modelViewMatrix),Kt.setValue(O,"normalMatrix",W.normalMatrix),Kt.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let se=V.uniformsGroups;for(let xe=0,Sn=se.length;xe<Sn;xe++){let Ic=se[xe];mt.update(Ic,Re),mt.bind(Ic,Re)}}return Re}function df(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function pf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,N,q){let V=Ct.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ct.get(S.texture).__webglTexture=N,Ct.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let q=Ct.get(S);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,q=0){K=S,G=N,F=q;let V=null,W=!1,ut=!1;if(S){let ft=Ct.get(S);if(ft.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(O.FRAMEBUFFER,ft.__webglFramebuffer),tt.copy(S.viewport),at.copy(S.scissor),wt=S.scissorTest,ct.viewport(tt),ct.scissor(at),ct.setScissorTest(wt),B=-1;return}else if(ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(S);else if(ft.__hasExternalTextures)Ot.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Lt=S.depthTexture;if(ft.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(S.width!==Lt.image.width||S.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(S)}}let xt=S.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let Et=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[N])?V=Et[N][q]:V=Et[N],W=!0):S.samples>0&&Ot.useMultisampledRTT(S)===!1?V=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?V=Et[q]:V=Et,tt.copy(S.viewport),at.copy(S.scissor),wt=S.scissorTest}else tt.copy(Rt).multiplyScalar(pt).round(),at.copy(Qt).multiplyScalar(pt).round(),wt=ae;if(q!==0&&(V=R),ct.bindFramebuffer(O.FRAMEBUFFER,V)&&ct.drawBuffers(S,V),ct.viewport(tt),ct.scissor(at),ct.setScissorTest(wt),W){let ft=Ct.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,q)}else if(ut){let ft=N;for(let xt=0;xt<S.textures.length;xt++){let Et=Ct.get(S.textures[xt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+xt,Et.__webglTexture,q,ft)}}else if(S!==null&&q!==0){let ft=Ct.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,q)}B=-1};function Pc(S){let N=Ct.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=ce.textureFormatReadable(S.format),N.__typeReadable=ce.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,q,V,W,ut,Mt,ft=0){if(!(S&&S.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Et=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,xt);try{let Lt=S.textures[ft],Xt=Lt.format,bt=Lt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let Ht=Pc(Lt);if(Ht.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&q>=0&&q<=S.height-W&&O.readPixels(N,q,V,W,rt.convert(Xt),rt.convert(bt),ut)}finally{ct.bindFramebuffer(O.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,N,q,V,W,ut,Mt,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(N>=0&&N<=S.width-V&&q>=0&&q<=S.height-W){let Et=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,xt);let Lt=S.textures[ft],Xt=Lt.format,bt=Lt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let Ht=Pc(Lt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,fe),O.bufferData(O.PIXEL_PACK_BUFFER,ut.byteLength,O.STREAM_READ),O.readPixels(N,q,V,W,rt.convert(Xt),rt.convert(bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(O.READ_FRAMEBUFFER,Et);let ne=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Uh(O,ne,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ut),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(fe),O.deleteSync(ne),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,q=0){let V=Math.pow(2,-q),W=Math.floor(S.image.width*V),ut=Math.floor(S.image.height*V),Mt=N!==null?N.x:0,ft=N!==null?N.y:0;Ot.setTexture2D(S,0),ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Mt,ft,W,ut),ct.unbindTexture()},this.copyTextureToTexture=function(S,N,q=null,V=null,W=0,ut=0){let Mt,ft,xt,Et,Lt,Xt,bt,Ht,fe,ne=S.isCompressedTexture?S.mipmaps[ut]:S.image;if(q!==null)Mt=q.max.x-q.min.x,ft=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Et=q.min.x,Lt=q.min.y,Xt=q.isBox3?q.min.z:0;else{let Kt=Math.pow(2,-W);Mt=Math.floor(S.width*Kt),ft=Math.floor(S.height*Kt),S.isDataArrayTexture?xt=ne.depth:S.isData3DTexture?xt=Math.floor(ne.depth*Kt):xt=1,Et=0,Lt=0,Xt=0}V!==null?(bt=V.x,Ht=V.y,fe=V.z):(bt=0,Ht=0,fe=0);let ee=rt.convert(N.format),Ee=rt.convert(N.type),St;N.isData3DTexture?(Ot.setTexture3D(N,0),St=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ot.setTexture2DArray(N,0),St=O.TEXTURE_2D_ARRAY):(Ot.setTexture2D(N,0),St=O.TEXTURE_2D),ct.activeTexture(O.TEXTURE0),ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Ue=ct.getParameter(O.UNPACK_ROW_LENGTH),Jt=ct.getParameter(O.UNPACK_IMAGE_HEIGHT),bi=ct.getParameter(O.UNPACK_SKIP_PIXELS),Re=ct.getParameter(O.UNPACK_SKIP_ROWS),vr=ct.getParameter(O.UNPACK_SKIP_IMAGES);ct.pixelStorei(O.UNPACK_ROW_LENGTH,ne.width),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ne.height),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Et),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Lt),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);let ni=S.isDataArrayTexture||S.isData3DTexture,Ti=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let Kt=Ct.get(S),Te=Ct.get(N),fn=Ct.get(Kt.__renderTarget),se=Ct.get(Te.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,fn.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let xe=0;xe<xt;xe++)ni&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(S).__webglTexture,W,Xt+xe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(N).__webglTexture,ut,fe+xe)),O.blitFramebuffer(Et,Lt,Et+Mt,Lt+ft,bt,Ht,bt+Mt,Ht+ft,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Ct.has(S)){let Kt=Ct.get(S),Te=Ct.get(N);ct.bindFramebuffer(O.READ_FRAMEBUFFER,L),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let fn=0;fn<xt;fn++)ni?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,W,Xt+fn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,W),Ti?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.__webglTexture,ut,fe+fn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Te.__webglTexture,ut),W!==0?O.blitFramebuffer(Et,Lt,Et+Mt,Lt+ft,bt,Ht,bt+Mt,Ht+ft,O.COLOR_BUFFER_BIT,O.NEAREST):Ti?O.copyTexSubImage3D(St,ut,bt,Ht,fe+fn,Et,Lt,Mt,ft):O.copyTexSubImage2D(St,ut,bt,Ht,Et,Lt,Mt,ft);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ti?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(St,ut,bt,Ht,fe,Mt,ft,xt,ee,Ee,ne.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(St,ut,bt,Ht,fe,ne.width,ne.height,xt,ee,ne.data):O.texSubImage3D(St,ut,bt,Ht,fe,Mt,ft,xt,ee,Ee,ne):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ut,bt,Ht,Mt,ft,ee,Ee,ne.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ut,bt,Ht,ne.width,ne.height,ee,ne.data):O.texSubImage2D(O.TEXTURE_2D,ut,bt,Ht,Mt,ft,ee,Ee,ne);ct.pixelStorei(O.UNPACK_ROW_LENGTH,Ue),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Jt),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,bi),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Re),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,vr),ut===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(St),ct.unbindTexture()},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&Ot.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ot.setTextureCube(S,0):S.isData3DTexture?Ot.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ot.setTexture2DArray(S,0):Ot.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){G=0,F=0,K=null,ct.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var Mu=`precision highp float;precision highp int;precision highp sampler3D;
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
void main(){int w_=int(aP.w)&65535;vec3 p=(aP.xyz+vec3(w_>>10&3,w_>>12&3,w_>>14&3)*.25)*uB+uG,n=aN.xyz;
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
gl_Position=projectionMatrix*(viewMatrix*w);}`,Su=`precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler3D;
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
{float f=min(m2.z+(1.-m2.z)*pow(1.-abs(dot(N,V)),5.),.2);vec3 S=vec3(0.);
#ifdef PC
S=min(pc(reflect(-V,N),max(m2.x,.3)),.09)*f*.8;
#endif
vec3 k=texelFetch(tVL,ivec2(7,vI),0).rgb;float mk=max(max(k.r,k.g),k.b)-min(min(k.r,k.g),k.b),al=1.-(1.-f)*sang(k);
#ifdef PC
if(mk>.12){S+=k*k*pc(-V,1.)*.32;al=max(al,.35+.6*mk);} // k\xEDnh c\xF3 m\xE0u (chai r\u01B0\u1EE3u, c\u1ED1c n\u1EBFn): \xE1nh s\xE1ng xuy\xEAn qua nhu\u1ED9m theo m\xE0u k\xEDnh
#endif
o=vec4(tm(S)*min(1.,.25+al*1.6)+(mua(gl_FragCoord.xy)-.5)/255.,al);return;}
#endif
vec4 A=vec4(1.);if(m0.w>=0.)A=mauA(m0.w,vU);else if(m0.w<-1.5)A=mauM(-m0.w-2.,vU);vec3 mau=A.rgb*m0.rgb+m1.rgb;float a=1.;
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
}`,bu=`precision highp float;in vec2 aP;in vec4 aO;in vec3 aM;uniform mat4 viewMatrix,projectionMatrix;uniform vec4 uQ;out vec2 p;out vec3 c;out float rc;
void main(){vec4 v=viewMatrix*vec4(aO.xyz,1.);float b=abs(aO.w),z=-v.z,r=max(b*uQ.x,uQ.y*z),k=clamp(b*uQ.x/(uQ.y*z),0.,1.);rc=aO.w<0.?-1.:(b+.0008*z)/r;v.xyz*=1.-min(.1,aO.w<0.?1.4*b:.5*b)/max(z,.1); /* b\xE1n k\xEDnh \xE2m: \u0111\xE8n sao, \u0111\xE8n l\u1ED3ng, ch\u1EC9 c\xF3 qu\u1EA7ng, kh\xF4ng c\xF3 l\xF5i */v.xy+=aP*r;p=aP;c=aM*uQ.z*mix(.35,1.,k)*smoothstep(uQ.w,uQ.w*.5,z);gl_Position=z<.15?vec4(2.,2.,2.,1.):projectionMatrix*v;}`,Tu="precision highp float;in vec2 p;in vec3 c;in float rc;out vec4 o;void main(){float d=dot(p,p);if(d>1.)discard;float g=exp(-5.5*d)-.0041,e=sqrt(d);if(rc<0.)g*=smoothstep(.12,.5,e);float l=rc<0.?0.:1.-smoothstep(rc-.5*fwidth(e)-.12*rc,rc+.5*fwidth(e)+.12*rc,e);o=vec4(c*g+l*mix(vec3(1.,.95,.86),vec3(1.),.3)*step(.001,c.r),0.);}",wu="precision highp float;in vec2 aP;uniform mat4 viewMatrix;uniform vec2 uK;out vec3 d;void main(){d=transpose(mat3(viewMatrix))*vec3(aP*uK,-1.);gl_Position=vec4(aP,1.,1.);}",Au=`precision highp float;precision highp sampler3D;in vec3 d;out vec4 o;uniform sampler2D tTroi;uniform float uTr,uTv;uniform sampler3D tLut;uniform mat3 uWB;uniform vec3 uLs;
void main(){vec3 n=normalize(d);vec3 c=textureLod(tTroi,vec2(.5-atan(-n.z,n.x)*.15915494,min((.5-asin(clamp(n.y,-1.,1.))*.31830989)/uTv,.998)),0.).rgb*uTr;c=clamp((log2(max(uWB*c,0.)+uLs.x)-uLs.y)*uLs.z,0.,1.);
o=vec4(textureLod(tLut,c*(32./33.)+.5/33.,0.).rgb+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}`,Eu="precision highp float;in vec3 aP;in vec2 aU;uniform mat4 viewMatrix,projectionMatrix;out vec2 u;void main(){u=aU;gl_Position=projectionMatrix*viewMatrix*vec4(aP,1.);}",Ru="precision highp float;in vec2 u;out vec4 o;uniform sampler2D tL;uniform float uM;void main(){vec3 c=texture(tL,u).rgb;o=vec4(c*c*uM,0.);}",Cu="precision highp float;in vec2 aP;void main(){gl_Position=vec4(aP,0.,1.);}",Pu=`precision highp float;uniform sampler2D tA;uniform vec4 uC;uniform vec2 uS;out vec4 o;
void main(){if(uS.x>=1.){o=vec4(texelFetch(tA,ivec2(gl_FragCoord.xy),0).rgb,1.);return;}vec2 p=gl_FragCoord.xy*uS,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,m=uC.xy-.5,a=clamp((c-1.),vec2(.5),m)*uC.zw,b=clamp(c+w2/w,vec2(.5),m)*uC.zw,d=clamp(c+2.,vec2(.5),m)*uC.zw;
vec3 q=texture(tA,b).rgb,x0=texture(tA,vec2(a.x,b.y)).rgb,x1=texture(tA,vec2(d.x,b.y)).rgb,y0=texture(tA,vec2(b.x,a.y)).rgb,y1=texture(tA,vec2(b.x,d.y)).rgb;
vec3 t=q*w.x*w.y+x0*w0.x*w.y+x1*w3.x*w.y+y0*w.x*w0.y+y1*w.x*w3.y;t/=w.x*w.y+(w0.x+w3.x)*w.y+w.x*(w0.y+w3.y);
o=vec4(clamp(t,min(q,min(min(x0,x1),min(y0,y1))),max(q,max(max(x0,x1),max(y0,y1)))),1.);}`;var Vi=i=>new Uint8Array(i);function V0(i,t){let e=Vi(t),n=0,s=0,r=0,a=0,l,o=u=>{for(;a<u;)r|=(i[n++]|0)<<a,a+=8},c=u=>{o(u);let m=r&(1<<u)-1;return r>>>=u,a-=u,m},h=u=>{let m=Math.max(1,...u),_=new Uint16Array(1<<m);for(let x=1,d=0;x<=m;x++,d<<=1)for(let p=0;p<u.length;p++)if(u[p]==x){let y=0;for(let w=0;w<x;w++)y|=(d>>w&1)<<x-1-w;for(;y<1<<m;y+=1<<x)_[y]=p<<4|x;d++}return{m,T:_}},f=u=>{o(u.m);let m=u.T[r&(1<<u.m)-1];return r>>>=m&15,a-=m&15,m>>4};do{l=c(1);let u=c(2);if(!u){n-=a>>3,r=a=0;let x=i[n]|i[n+1]<<8;e.set(i.subarray(n+4,n+4+x),s),n+=4+x,s+=x;continue}let m,_;if(u==1)m=h(Array.from({length:288},(x,d)=>d<144?8:d<256?9:d<280?7:8)),_=h(Array(30).fill(5));else{let x=c(5)+257,d=c(5)+1,p=c(4)+4,y=Array(19).fill(0);for(let A=0;A<p;A++)y[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][A]]=c(3);let w=h(y),v=[];for(;v.length<x+d;){let A=f(w);if(A<16)v.push(A);else{let b=A==16?v[v.length-1]:0;for(let g=A==16?3+c(2):A==17?3+c(3):11+c(7);g--;)v.push(b)}}m=h(v.slice(0,x)),_=h(v.slice(x))}for(let x;(x=f(m))!=256;){if(x<256){e[s++]=x;continue}x-=257;let d=x<8?x+3:x==28?258:0;if(!d){let w=(x>>2)-1;d=(4+(x&3)<<w)+3+c(w)}let p=f(_),y=p+1;if(p>3){let w=(p>>1)-1;y=(2+(p&1)<<w)+1+c(w)}for(;d--;s++)e[s]=e[s-y]}}while(!l);return e}async function Iu(i,t){try{return Vi(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}catch{return V0(Vi(i),t)}}async function tc(i){if(i.b)return i.b;for(let t=0;;t++)try{let e=await fetch(i.f);if(!e.ok)throw new Error(e.status);return await e.arrayBuffer()}catch(e){if(t||/^4/.test(e.message))throw e;await new Promise(n=>setTimeout(n,600))}}function or(i,t,e,n,s,r){let a=r?65535:255;for(let l=0;l<n;l++){let o=0;if(r)for(let c=0;c<e;c++){let h=i[t+c]|i[t+e+c]<<8;o=o+(h&1?-(h+1>>1):h>>1)&a,s[c*n+l]=o}else for(let c=0;c<e;c++){let h=i[t+c];o=o+(h&1?-(h+1>>1):h>>1)&a,s[c*n+l]=o}t+=e*(r?2:1)}return t}async function G0(i){let t=await Iu(await tc(i),i.n),e=[],n=new Map;for(let s of i.lo){let r=n.get(s.o);if(!r){let l=s.nv,o=s.o;r={P:new Int16Array(l*4),N:new Int8Array(l*4),U:new Int16Array(l*2)},o=or(t,o,l,4,r.P,1);{let u=new Int8Array(l*3);o=or(t,o,l,3,u);for(let m=0;m<l;m++){let _=u[m*3]/127,x=u[m*3+1]/127,d=1-Math.abs(_)-Math.abs(x);if(d<0){let y=_;_=(1-Math.abs(x))*(y>=0?1:-1),x=(1-Math.abs(y))*(x>=0?1:-1)}let p=127/Math.hypot(_,x,d);r.N[m*4]=_*p,r.N[m*4+1]=x*p,r.N[m*4+2]=d*p,r.N[m*4+3]=u[m*3+2]}}o=or(t,o,l,2,r.U,1),s.k=="T"&&(r.L=new Uint16Array(l*2),o=or(t,o,l,2,r.L,1)),(s.k=="V"||s.cm)&&(r.S=Vi(l*4),o=or(t,o,l,4,r.S));let c=s.ni+(s.n1||0)+(s.n2||0),h=r.I=l>65535?new Uint32Array(c):new Uint16Array(c),f=0;for(let u=0;u<c;u++){let m=t[o+u]|t[o+c+u]<<8|t[o+2*c+u]<<16;h[u]=f-m,m||f++}n.set(s.o,r)}let a={...r,o:s.o};s.ow!=null&&(a.W=new Float32Array(t.slice(s.ow,s.ow+s.lap*48).buffer),s.mc&&(a.MC=t.slice(s.ow+s.lap*48,s.ow+s.lap*52))),e.push(a)}return e}var gi=Float32Array.from({length:256},(i,t)=>{let e=t/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),jl=new Uint8Array(4097);for(let i=0;i<=4096;i++){let t=i/4096;jl[i]=Math.round(255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055))}var H0=(i,t)=>self.OffscreenCanvas?new OffscreenCanvas(i,t):Object.assign(document.createElement("canvas"),{width:i,height:t});async function W0(i){let t=new Blob([await tc(i)],{type:"image/webp"}),e;try{e=await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{try{e=await createImageBitmap(t)}catch(c){if(!self.document)throw c;e=new Image;let h=URL.createObjectURL(t);e.src=h,await e.decode(),URL.revokeObjectURL(h)}}let n=e.width,s=e.height,r=H0(n,s),a=r.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("kh\xF4ng c\xF3 khung v\u1EBD");a.drawImage(e,0,0),e.close&&e.close();let l=a.getImageData(0,0,n,s).data;return r.width=1,{w:n,h:s,d:new Uint8Array(l.buffer)}}async function X0(i){let t=await W0(i),{w:e,h:n}=t;if(i.kieu=="tam")return{w:e,h:n,muc:[t.d]};if(i.kieu=="pc"){let c=[],h=0;for(let f=0;f<i.so;f++){let u=Math.max(1,e>>f),m=Math.max(1,e>>f+1),_=Vi(u*m*4);for(let x=0;x<m;x++)_.set(t.d.subarray((h+x)*e*4,(h+x)*e*4+u*4),x*u*4);h+=m,c.push(_)}return{w:e,h:e/2,muc:c}}let s=e,r=t.d;if(i.kieu==1){r=Vi(s*s*4);let c=s*s,h=n/s|0,f=t.d;for(let u=0;u<c;u++)r[u*4]=f[u*4],r[u*4+1]=f[(u+c)*4],r[u*4+2]=h>2?f[(u+2*c)*4]:255,r[u*4+3]=h>3?f[(u+3*c)*4]:255}else if(i.kieu==2){r=t.d.slice(0,s*s*4);for(let c=0,h=s*s;c<h;c++)r[c*4+3]=t.d[(c+h)*4]}let a=[r],l=i.kieu!=1,o=0;if(i.kieu==2){let c=0;for(let h=3;h<r.length;h+=4)c+=r[h]>127;o=c/(s*s)}for(let c=s,h=r;c>1;){let f=c>>1,u=Vi(f*f*4),m=c*4;for(let _=0;_<f;_++)for(let x=0;x<f;x++){let d=(_*2*c+x*2)*4,p=(_*f+x)*4;if(i.kieu==2){let y=h[d+3]+8,w=h[d+7]+8,v=h[d+m+3]+8,A=h[d+m+7]+8,b=y+w+v+A;for(let g=0;g<3;g++)u[p+g]=jl[(gi[h[d+g]]*y+gi[h[d+4+g]]*w+gi[h[d+m+g]]*v+gi[h[d+m+4+g]]*A)/b*4096+.5|0]}else if(l)for(let y=0;y<3;y++)u[p+y]=jl[(gi[h[d+y]]+gi[h[d+4+y]]+gi[h[d+m+y]]+gi[h[d+m+4+y]])*1024+.5|0];else for(let y=0;y<3;y++)u[p+y]=h[d+y]+h[d+4+y]+h[d+m+y]+h[d+m+4+y]+2>>2;u[p+3]=h[d+3]+h[d+7]+h[d+m+3]+h[d+m+7]+2>>2}a.push(u),h=u,c=f}if(i.kieu==2)for(let c=1;c<a.length;c++){let h=a[c],f=h.length/4,u=.25,m=6;for(let x=0;x<9;x++){let d=(u+m)/2,p=0;for(let y=3;y<h.length;y+=4)p+=h[y]*d>127;p/f>o?m=d:u=d}let _=Math.min(4,(u+m)/2);for(let x=3;x<h.length;x+=4)h[x]=Math.min(255,h[x]*_)}return{w:e,h:e,muc:a}}var ec=async i=>i.v=="hinh"?G0(i):i.v=="anh"?X0(i):Iu(await tc(i),i.n||0);var Lu={mt:["quan","thang"],quan:["mt","t2"],t2:["mt","quan","t3"],t3:["mt","t4","t2","thang"],t4:["mt","t3"],thang:["mt","t3"]},q0=(i,t,e)=>i<t?t:i>e?e:i,Y0=()=>new Promise(i=>{let t=setTimeout(i,90);requestAnimationFrame(()=>{clearTimeout(t),i()})}),Du=new Float32Array(1),K0=new Uint32Array(Du.buffer),lr=i=>{Du[0]=i;let t=K0[0],e=t>>>16&32768,n=(t>>>23&255)-112,s=t>>>13&1023;return n<=0?n<-10?e:e|(t&8388607|8388608)>>>14-n:n>=31?e|31743:e|n<<10|s},cr=i=>{let t=i&32768?-1:1,e=i>>10&31,n=i&1023;return t*(e?2**(e-15)*(1+n/1024):2**-14*n/1024)},xo=class{constructor(t,e,{dt:n=!1,xem:s=0}={}){Object.assign(this,{cv:t,DL:e,dt:n,muc:0,vung:{},lo:[],hang:[],tai:0,dem:{},ban:!0,mat:!1,cua:{},tamMB:0,anhMB:0,hinhMB:0});let r=this.r=new mo({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});r.outputColorSpace=Ii,r.toneMapping=an,r.setClearColor(329484,1),r.sortObjects=!0,r.info.autoReset=!0,r.setOpaqueSort((o,c)=>{let h=o.object,f=c.object;return(h.lop||0)-(f.lop||0)||(h.ct||0)-(f.ct||0)||h.xa-f.xa}),r.setTransparentSort((o,c)=>c.object.xa-o.object.xa);let a=this.gl=r.getContext();{let o=+(new URLSearchParams(self.location?.search||"").get("mau")||4),c=a.getInternalformatParameter(a.RENDERBUFFER,a.RGB8,a.SAMPLES)||[];this.mau4=Math.min(o,c[0]||0),this.mauCo=c}this.khungCo={},this.tl=1,this.mau=this.mau4,this.W=t.width,this.H=t.height,this.thang=0,a.getError();for(let o of[a.RGB8,a.RGBA8]){this.kieuMau=o;let c=this.khungMs(this.mau4);a.bindFramebuffer(a.READ_FRAMEBUFFER,c.f),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.blitFramebuffer(0,0,c.W,c.H,0,0,c.W,c.H,a.COLOR_BUFFER_BIT,a.NEAREST);let h=a.getError();if(a.bindFramebuffer(a.FRAMEBUFFER,null),this.boKhung(c),delete this.khungCo[this.mau4],!h){this.thang=1;break}}this.thang||(this.kieuMau=a.RGB8);let l=a.getExtension("EXT_texture_filter_anisotropic");this.an=l?Math.min(a.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT),+(new URLSearchParams(self.location?.search||"").get("an")||0)||(n?6:8)):0,this.AN=l,this.canh=new Di,this.canh.matrixWorldAutoUpdate=!1,this.mayAnh=new Oe(60,1,.06,160),this.xem=s,this.luong(),this.khoiTaoAnh()}luong(){this.cho={},this.so=0;let t=this.dt?2:3;this.tho=[],this.vong=0;try{if(!self.OffscreenCanvas)throw 0;let e=URL.createObjectURL(new Blob([`var I=e=>new Uint8Array(e);function q(e,o){let i=I(o),h=0,c=0,f=0,g=0,y,w=r=>{for(;g<r;)f|=(e[h++]|0)<<g,g+=8},n=r=>{w(r);let s=f&(1<<r)-1;return f>>>=r,g-=r,s},t=r=>{let s=Math.max(1,...r),b=new Uint16Array(1<<s);for(let a=1,l=0;a<=s;a++,l<<=1)for(let p=0;p<r.length;p++)if(r[p]==a){let u=0;for(let A=0;A<a;A++)u|=(l>>A&1)<<a-1-A;for(;u<1<<s;u+=1<<a)b[u]=p<<4|a;l++}return{m:s,T:b}},m=r=>{w(r.m);let s=r.T[f&(1<<r.m)-1];return f>>>=s&15,g-=s&15,s>>4};do{y=n(1);let r=n(2);if(!r){h-=g>>3,f=g=0;let a=e[h]|e[h+1]<<8;i.set(e.subarray(h+4,h+4+a),c),h+=4+a,c+=a;continue}let s,b;if(r==1)s=t(Array.from({length:288},(a,l)=>l<144?8:l<256?9:l<280?7:8)),b=t(Array(30).fill(5));else{let a=n(5)+257,l=n(5)+1,p=n(4)+4,u=Array(19).fill(0);for(let M=0;M<p;M++)u[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][M]]=n(3);let A=t(u),k=[];for(;k.length<a+l;){let M=m(A);if(M<16)k.push(M);else{let x=M==16?k[k.length-1]:0;for(let v=M==16?3+n(2):M==17?3+n(3):11+n(7);v--;)k.push(x)}}s=t(k.slice(0,a)),b=t(k.slice(a))}for(let a;(a=m(s))!=256;){if(a<256){i[c++]=a;continue}a-=257;let l=a<8?a+3:a==28?258:0;if(!l){let A=(a>>2)-1;l=(4+(a&3)<<A)+3+n(A)}let p=m(b),u=p+1;if(p>3){let A=(p>>1)-1;u=(2+(p&1)<<A)+1+n(A)}for(;l--;c++)i[c]=i[c-u]}}while(!y);return i}async function S(e,o){try{return I(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())}catch{return q(I(e),o)}}async function L(e){if(e.b)return e.b;for(let o=0;;o++)try{let i=await fetch(e.f);if(!i.ok)throw new Error(i.status);return await i.arrayBuffer()}catch(i){if(o||/^4/.test(i.message))throw i;await new Promise(h=>setTimeout(h,600))}}function d(e,o,i,h,c,f){let g=f?65535:255;for(let y=0;y<h;y++){let w=0;if(f)for(let n=0;n<i;n++){let t=e[o+n]|e[o+i+n]<<8;w=w+(t&1?-(t+1>>1):t>>1)&g,c[n*h+y]=w}else for(let n=0;n<i;n++){let t=e[o+n];w=w+(t&1?-(t+1>>1):t>>1)&g,c[n*h+y]=w}o+=i*(f?2:1)}return o}async function N(e){let o=await S(await L(e),e.n),i=[],h=new Map;for(let c of e.lo){let f=h.get(c.o);if(!f){let y=c.nv,w=c.o;f={P:new Int16Array(y*4),N:new Int8Array(y*4),U:new Int16Array(y*2)},w=d(o,w,y,4,f.P,1);{let r=new Int8Array(y*3);w=d(o,w,y,3,r);for(let s=0;s<y;s++){let b=r[s*3]/127,a=r[s*3+1]/127,l=1-Math.abs(b)-Math.abs(a);if(l<0){let u=b;b=(1-Math.abs(a))*(u>=0?1:-1),a=(1-Math.abs(u))*(a>=0?1:-1)}let p=127/Math.hypot(b,a,l);f.N[s*4]=b*p,f.N[s*4+1]=a*p,f.N[s*4+2]=l*p,f.N[s*4+3]=r[s*3+2]}}w=d(o,w,y,2,f.U,1),c.k=="T"&&(f.L=new Uint16Array(y*2),w=d(o,w,y,2,f.L,1)),(c.k=="V"||c.cm)&&(f.S=I(y*4),w=d(o,w,y,4,f.S));let n=c.ni+(c.n1||0)+(c.n2||0),t=f.I=y>65535?new Uint32Array(n):new Uint16Array(n),m=0;for(let r=0;r<n;r++){let s=o[w+r]|o[w+n+r]<<8|o[w+2*n+r]<<16;t[r]=m-s,s||m++}h.set(c.o,f)}let g={...f,o:c.o};c.ow!=null&&(g.W=new Float32Array(o.slice(c.ow,c.ow+c.lap*48).buffer),c.mc&&(g.MC=o.slice(c.ow+c.lap*48,c.ow+c.lap*52))),i.push(g)}return i}var U=Float32Array.from({length:256},(e,o)=>{let i=o/255;return i<=.04045?i/12.92:((i+.055)/1.055)**2.4}),B=new Uint8Array(4097);for(let e=0;e<=4096;e++){let o=e/4096;B[e]=Math.round(255*(o<=.0031308?o*12.92:1.055*o**(1/2.4)-.055))}var C=(e,o)=>self.OffscreenCanvas?new OffscreenCanvas(e,o):Object.assign(document.createElement("canvas"),{width:e,height:o});async function O(e){let o=new Blob([await L(e)],{type:"image/webp"}),i;try{i=await createImageBitmap(o,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{try{i=await createImageBitmap(o)}catch(n){if(!self.document)throw n;i=new Image;let t=URL.createObjectURL(o);i.src=t,await i.decode(),URL.revokeObjectURL(t)}}let h=i.width,c=i.height,f=C(h,c),g=f.getContext("2d",{willReadFrequently:!0});if(!g)throw new Error("kh\\xF4ng c\\xF3 khung v\\u1EBD");g.drawImage(i,0,0),i.close&&i.close();let y=g.getImageData(0,0,h,c).data;return f.width=1,{w:h,h:c,d:new Uint8Array(y.buffer)}}async function T(e){let o=await O(e),{w:i,h}=o;if(e.kieu=="tam")return{w:i,h,muc:[o.d]};if(e.kieu=="pc"){let n=[],t=0;for(let m=0;m<e.so;m++){let r=Math.max(1,i>>m),s=Math.max(1,i>>m+1),b=I(r*s*4);for(let a=0;a<s;a++)b.set(o.d.subarray((t+a)*i*4,(t+a)*i*4+r*4),a*r*4);t+=s,n.push(b)}return{w:i,h:i/2,muc:n}}let c=i,f=o.d;if(e.kieu==1){f=I(c*c*4);let n=c*c,t=h/c|0,m=o.d;for(let r=0;r<n;r++)f[r*4]=m[r*4],f[r*4+1]=m[(r+n)*4],f[r*4+2]=t>2?m[(r+2*n)*4]:255,f[r*4+3]=t>3?m[(r+3*n)*4]:255}else if(e.kieu==2){f=o.d.slice(0,c*c*4);for(let n=0,t=c*c;n<t;n++)f[n*4+3]=o.d[(n+t)*4]}let g=[f],y=e.kieu!=1,w=0;if(e.kieu==2){let n=0;for(let t=3;t<f.length;t+=4)n+=f[t]>127;w=n/(c*c)}for(let n=c,t=f;n>1;){let m=n>>1,r=I(m*m*4),s=n*4;for(let b=0;b<m;b++)for(let a=0;a<m;a++){let l=(b*2*n+a*2)*4,p=(b*m+a)*4;if(e.kieu==2){let u=t[l+3]+8,A=t[l+7]+8,k=t[l+s+3]+8,M=t[l+s+7]+8,x=u+A+k+M;for(let v=0;v<3;v++)r[p+v]=B[(U[t[l+v]]*u+U[t[l+4+v]]*A+U[t[l+s+v]]*k+U[t[l+s+4+v]]*M)/x*4096+.5|0]}else if(y)for(let u=0;u<3;u++)r[p+u]=B[(U[t[l+u]]+U[t[l+4+u]]+U[t[l+s+u]]+U[t[l+s+4+u]])*1024+.5|0];else for(let u=0;u<3;u++)r[p+u]=t[l+u]+t[l+4+u]+t[l+s+u]+t[l+s+4+u]+2>>2;r[p+3]=t[l+3]+t[l+7]+t[l+s+3]+t[l+s+7]+2>>2}g.push(r),t=r,n=m}if(e.kieu==2)for(let n=1;n<g.length;n++){let t=g[n],m=t.length/4,r=.25,s=6;for(let a=0;a<9;a++){let l=(r+s)/2,p=0;for(let u=3;u<t.length;u+=4)p+=t[u]*l>127;p/m>w?s=l:r=l}let b=Math.min(4,(r+s)/2);for(let a=3;a<t.length;a+=4)t[a]=Math.min(255,t[a]*b)}return{w:i,h:i,muc:g}}var R=async e=>e.v=="hinh"?N(e):e.v=="anh"?T(e):S(await L(e),e.n||0),j=e=>{let o=new Set,i=h=>{if(h){if(ArrayBuffer.isView(h))o.add(h.buffer);else if(typeof h=="object")for(let c in h)i(h[c])}};return i(e),[...o]};onmessage=async({data:e})=>{try{let o=await R(e);postMessage({i:e.i,r:o},j(o))}catch(o){postMessage({i:e.i,e:String(o&&o.message||o)})}};
`],{type:"text/javascript"}));for(let n=0;n<t;n++){let s=new Worker(e,{type:"module"});s.onmessage=({data:{i:r,r:a,e:l}})=>{let o=this.cho[r];delete this.cho[r],o&&(l?o[1](new Error(l)):o[0](a))},s.onerror=()=>{this.tho=[];for(let r in this.cho){let a=this.cho[r];delete this.cho[r],ec(a[2]).then(a[0],a[1])}},this.tho.push(s)}}catch{this.tho=[]}}viec(t){return new Promise((e,n)=>{this.xep||=[],this.hong||=new Set;let s=0,r=t.z||this.DL.co?.[t.f]||2e4;this.byXep=(this.byXep||0)+r;let a=()=>{let o=this.xep.length;for(;o&&this.xep[o-1].uu>(t.uu||0);)o--;this.xep.splice(o,0,{uu:t.uu||0,chay:()=>this.viec1({...t}).then(c=>{this.hong.delete(t),this.nghiMang=0,this.byXong=(this.byXong||0)+r,e(c)},l)}),this.chayViec()},l=o=>{s++;let c=String(o.message);if(/^4\d\d$/.test(c)&&(this.trangCu=1),this.trangCu||self.MOT||this.oVung==null&&s>3||s>2&&!/^5\d\d$|fetch|network|load|mạng/i.test(c))return this.hong.delete(t),n(o);this.hong.add(t),performance.now()>=(this.mangToi||0)&&(this.nghiMang=Math.min(8e3,(this.nghiMang||500)*2),this.mangToi=performance.now()+this.nghiMang,setTimeout(()=>this.chayViec(),this.nghiMang+5)),a()};a()})}chayViec(){if(this.dangLam||=0,!(performance.now()<(this.mangToi||0)))for(;this.xep.length&&this.dangLam<(this.nghiMang?1:this.dt?4:6);){let t=this.xep.shift();this.dangLam++;let e=()=>{this.dangLam--,this.chayViec()};t.chay().then(e,e)}}viec1(t){if(self.MOT){let n=document.getElementById(t.f);t.b=n._b||(n._b=Uint8Array.fromBase64?Uint8Array.fromBase64(n.textContent).buffer:Uint8Array.from(atob(n.textContent),s=>s.charCodeAt(0)).buffer)}else t.f=new URL(t.f,document.baseURI).href;if(!this.tho.length)return ec(t);let e=++this.so;return new Promise((n,s)=>{this.cho[e]=[n,s,t],this.tho[this.vong++%this.tho.length].postMessage({i:e,...t})})}day(t,e,n=2){return new Promise(s=>{let r=this.hang,a=r.length;for(;a&&r[a-1][2]>n;)a--;r.splice(a,0,[t,()=>{e(),s()},n])})}dayBot(t){let e=Math.max(t,1);this.quy=Math.min((this.quy||0)+t,e);let n=0,s=performance.now();for(;this.hang.length&&Math.min(this.hang[0][0],e)<=this.quy&&performance.now()-s<(t>8?30:2.5);){let[r,a]=this.hang.shift();a(),n+=r,this.quy-=r}return n}boGl(t,e,n){let s=new t;return this.r.properties.get(s).__webglTexture=n,s.loai=e,s}gan(t,e){this.r.state.activeTexture(this.gl.TEXTURE0),this.r.state.bindTexture(t,e);let n=this.gl;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ALIGNMENT,1)}chong(t,e,n){let s=this.gl,r=Math.log2(t)+1;e||(t=1,e=1);let a=s.createTexture();this.gan(s.TEXTURE_2D_ARRAY,a),s.texStorage3D(s.TEXTURE_2D_ARRAY,t==1?1:r,n?s.SRGB8_ALPHA8:s.RGBA8,t,t,e);let l=(o,c)=>s.texParameteri(s.TEXTURE_2D_ARRAY,o,c);return l(s.TEXTURE_MIN_FILTER,t==1?s.LINEAR:s.LINEAR_MIPMAP_LINEAR),l(s.TEXTURE_MAG_FILTER,s.LINEAR),l(s.TEXTURE_WRAP_S,s.REPEAT),l(s.TEXTURE_WRAP_T,s.REPEAT),this.an>1&&t>1&&s.texParameterf(s.TEXTURE_2D_ARRAY,this.AN.TEXTURE_MAX_ANISOTROPY_EXT,n?this.an:Math.min(2,this.an)),t>1&&(this.anhMB+=t*t*4*e*1.333/1e6),{co:t,sl:e,trong:Array.from({length:e},(o,c)=>e-1-c),t:this.boGl(Li,s.TEXTURE_2D_ARRAY,a),g:a}}khoiTaoAnh(){let{DL:t,dt:e,gl:n}=this,s=e?0:1,r={q:0,s:0,l:0,x:0,ns:0,nl:0};this.anh=t.anh.map(d=>({...d,hang:d.k==1?["ns","nl","nl"][d.c[s]]:["s","l","x","q"][d.c[s]],lop:-1}));let a=d=>new Set((t.vung[d]?.vl||t.vl.map((p,y)=>y)).flatMap(p=>[t.vl[p].a,t.vl[p].n]).filter(p=>p>=0));this.anhVung={};for(let d in t.vung)this.anhVung[d]=a(d);for(let d in t.vung){let p=new Set;for(let w of[d,...Lu[d]])for(let v of this.anhVung[w]||[])p.add(v);let y={};for(let w of p){if(e&&this.anh[w].b)continue;let v=this.anh[w].hang;y[v]=(y[v]||0)+1}for(let w in y)r[w]=Math.max(r[w],y[w])}let l=e?{q:110,s:44,l:13,x:0,ns:28,nl:0}:{q:0,s:150,l:60,x:6,ns:90,nl:40};for(let d in r)r[d]=Math.min(r[d],l[d]);this.demLop=r,this.be={q:this.chong(256,r.q,1),s:this.chong(512,r.s,1),l:this.chong(1024,r.l,1),x:this.chong(2048,r.x,1),ns:this.chong(512,r.ns,0),nl:this.chong(1024,r.nl,0)};let o=t.vl.length||1,c=this.bangD=new Uint16Array(o*36),h=(d,p,y)=>y.forEach((w,v)=>c[d*36+p*4+v]=lr(w));this.Z=h,t.vl.forEach((d,p)=>{let y=(d.mk==1?1:0)|(d.mk==2?2:0)|(d.vien?4:0)|(d.bong?8:0)|(d.dich?32:0)|(d.rm?64:0)|(/^(gau|lacda|bong)_bui/.test(d.ten)?128:0)|(/^mat_cafe/.test(d.ten)?1024:0)|(d.pa?256:0)|(/^tham_x|tham_bui/.test(d.ten)&&d.cat?512:0);h(p,0,[...d.mau,-1]),h(p,1,[0,0,0,-1]),h(p,2,[d.r,d.kl,d.f0,d.vai||0]),h(p,3,[...d.phat||[0,0,0],y]),h(p,4,[...d.vien?d.vien[0]:[0,0,0],d.vien?d.vien[2]:1]),h(p,5,[...d.vien?d.vien[1]:[0,0,0],d.bong?d.bong[0]:0]),h(p,6,[...d.vaim||[1,1,1],d.bong?d.bong[1]:0]),h(p,7,d.kinh?[...d.kinh,0]:[...d.dich?d.dich.slice(1,4).map(w=>w*d.dich[0]):[0,0,0],d.mo??1]),h(p,8,[d.nk??1,0,0,0])});let f=this.bangG=n.createTexture();this.gan(n.TEXTURE_2D,f),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,9,o);for(let d of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,d,n.NEAREST);n.texSubImage2D(n.TEXTURE_2D,0,0,0,9,o,n.RGBA,n.HALF_FLOAT,c);let u=n.createTexture(),m=n.createTexture();for(let[d,p,y,w,v,A]of[[u,33,n.RGB8,n.RGB,n.UNSIGNED_BYTE,null],[m,1,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array([128,150,128,255])]])this.khoi3(d,[p,p,p],y,w,v,A);let _=this.u={tVL:{value:this.boGl(ve,n.TEXTURE_2D,f)},tQ:{value:this.be.q.t},tS:{value:this.be.s.t},tL:{value:this.be.l.t},tX:{value:this.be.x.t},nS:{value:this.be.ns.t},nL:{value:this.be.nl.t},tLut:{value:this.boGl(Wn,n.TEXTURE_3D,u)},uWB:{value:new Nt},uLs:{value:new H(2**-8,-8,1/12.026)},uXem:{value:this.xem},uXn:{value:new Gt(3,4.5)}};this.hgMac=this.boGl(Wn,n.TEXTURE_3D,m);let x=t.lut;if(x)_.uLs.value.set(x.toe,x.lo,1/(x.hi-x.lo)),this.sangXong=this.viec({v:"bin",f:x.f,n:33**3*3}).then(d=>{this.gan(n.TEXTURE_3D,u),n.texSubImage3D(n.TEXTURE_3D,0,0,0,0,33,33,33,n.RGB,n.UNSIGNED_BYTE,d),this.ban=!0}),this.moc=Object.values(x.noi);else{let d=new Uint8Array(107811);for(let p=0,y=0;p<33;p++)for(let w=0;w<33;w++)for(let v=0;v<33;v++)for(let A of[v,w,p]){let b=2**(-8+A/32*12.026)-.00390625;d[y++]=255*q0(b/(b+.6)*1.15,0,1)**.4545}this.gan(n.TEXTURE_3D,u),n.texSubImage3D(n.TEXTURE_3D,0,0,0,0,33,33,33,n.RGB,n.UNSIGNED_BYTE,d),this.moc=[{vt:[0,1.5,0],ev:2,wb:0}]}this.phong=t.phong.map(()=>null),this.sang_=null}khoi3(t,e,n,s,r,a){let l=this.gl;this.gan(l.TEXTURE_3D,t),l.texStorage3D(l.TEXTURE_3D,1,n,...e);for(let[o,c]of[[l.TEXTURE_MIN_FILTER,l.LINEAR],[l.TEXTURE_MAG_FILTER,l.LINEAR],[l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE],[l.TEXTURE_WRAP_R,l.CLAMP_TO_EDGE]])l.texParameteri(l.TEXTURE_3D,o,c);a&&l.texSubImage3D(l.TEXTURE_3D,0,0,0,0,...e,s,r,a)}lopCho(t){if(t.lop>=0)return!0;let e=this.be[t.hang];if(!e.trong.length){let n=this.be.q;return t.k==0&&t.f0&&n.trong.length?(t.hang0=t.hang,t.hang="q",t.lop=n.trong.pop(),!0):(this.thieuLop=(this.thieuLop||0)+1,!1)}return t.lop=e.trong.pop(),!0}maLop(t){return{s:0,l:512,x:1024,q:1536,ns:0,nl:512}[t.hang]+t.lop}async dayLop(t,e,n){let{gl:s}=this,r=this.be[t.hang];for(let a=0,l=e.w;a<e.muc.length;a++,l=Math.max(1,l>>1)){let o=Math.min(l,Math.max(1,65536/l|0));for(let c=0;c<l;c+=o)await this.day(l*o*4/1e6,()=>{t.lop<0||!n&&t.p===null||(this.gan(s.TEXTURE_2D_ARRAY,r.g),s.texSubImage3D(s.TEXTURE_2D_ARRAY,a+n,0,c,t.lop,l,o,1,s.RGBA,s.UNSIGNED_BYTE,e.muc[a].subarray(c*l*4,(c+o)*l*4)))})}}napNho(t){let e=this.anh[t];if(!e||!e.f0||e.p||e.p0)return e?.p0||e?.p;if(this.lopCho(e))return e.p0=(async()=>{let n=await this.viec({v:"anh",f:e.f0,kieu:e.k,uu:1});if(e.p||(await this.dayLop(e,n,Math.log2(this.be[e.hang].co/n.w)),e.ok||e.lop<0))return;let s=this.maLop(e);this.DL.vl.forEach((r,a)=>{r.a==t&&(this.Z(a,0,[...r.nhan,-2-s]),this.Z(a,1,r.cong))}),this.bangDoi=!0,this.ban=!0})().catch(()=>{})}napAnh(t,e=2){let n=this.anh[t];if(!n||n.p||this.dt&&n.b)return n?.p;if(this.lopCho(n))return n.hang0?this.napNho(t):n.p=(async()=>{let s;n.p0&&await n.p0;try{s=await this.viec({v:"anh",f:n.f[this.dt?0:1],kieu:n.k,uu:e})}catch(a){console.warn("\u1EA3nh h\u1ECFng",n.f,a.message),n.p=null;return}if(s.w!=this.be[n.hang].co){console.warn("\u1EA3nh sai c\u1EE1",n.f,s.w);return}if(await this.dayLop(n,s,0),n.lop<0)return;let r=this.maLop(n);this.DL.vl.forEach((a,l)=>{a.a==t&&(this.Z(l,0,[...a.nhan,r]),this.Z(l,1,a.cong)),a.n==t&&(this.bangD[l*36+7]=lr(r),this.bangD[l*36+33]=lr(s.muc[s.muc.length-1][2]/255))}),this.bangDoi=!0,n.ok=1,this.ban=!0})()}boAnh(t){let e=this.anh[t];if(e.lop<0)return;this.be[e.hang].trong.push(e.lop),e.lop=-1,e.ok=0,e.p=e.p0=null,e.hang0&&(e.hang=e.hang0,e.hang0=null),this.DL.vl.forEach((s,r)=>{s.a==t&&(this.Z(r,0,[...s.mau,-1]),this.Z(r,1,[0,0,0])),s.n==t&&(this.bangD[r*36+7]=lr(-1))}),this.bangDoi=!0}async napTam2(t,e,n=!0){let{gl:s}=this,r=await this.viec(t),a=s.createTexture(),l=r.muc.length,o=e.mip?3:l;this.gan(s.TEXTURE_2D,a),s.texStorage2D(s.TEXTURE_2D,o,n?s.SRGB8_ALPHA8:s.RGBA8,r.w,r.h);for(let[h,f]of[[s.TEXTURE_MIN_FILTER,o>1?s.LINEAR_MIPMAP_LINEAR:s.LINEAR],[s.TEXTURE_MAG_FILTER,s.LINEAR],[s.TEXTURE_WRAP_S,e.lap?s.REPEAT:s.CLAMP_TO_EDGE],[s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE]])s.texParameteri(s.TEXTURE_2D,h,f);for(let h=0,f=r.w,u=r.h;h<l;h++,f=Math.max(1,f>>1),u=Math.max(1,u>>1)){let m=Math.max(1,65536/f|0);for(let _=0;_<u;_+=m){let x=Math.min(m,u-_);await this.day(f*x*4/1e6,()=>{this.gan(s.TEXTURE_2D,a),s.texSubImage2D(s.TEXTURE_2D,h,0,_,f,x,s.RGBA,s.UNSIGNED_BYTE,r.muc[h].subarray(_*f*4,(_+x)*f*4))},1)}}e.mip&&await this.day(4,()=>{this.gan(s.TEXTURE_2D,a),s.generateMipmap(s.TEXTURE_2D)},1);let c=this.boGl(ve,s.TEXTURE_2D,a);return c.mb=r.w*r.h*4*(o>1?1.33:1)/1e6,this.tamMB+=c.mb,c.g=a,c}bo2(t){t?.g&&(this.gl.deleteTexture(t.g),this.r.properties.remove(t),this.tamMB-=t.mb||0,t.g=null)}napVung(t,e=3,n=1/0){let s=this.DL.vung[t];if(!s)return Promise.resolve();let r=this.vung[t];r||(r=this.vung[t]={ten:t,lo:[],tam:[],manh:s.manh.map(()=>null),hien:!0},r.nen=this.napNen(t,r,s));let a=[r.nen];if(s.manh.forEach((o,c)=>{o.dot<=e&&!r.manh[c]&&(r.manh[c]=this.napManh(t,r,s,o).catch(h=>{r.manh[c]=null,console.warn(t,c,h.message)})),r.manh[c]&&a.push(r.manh[c])}),r.choVo||=Promise.all([r.nen,...s.manh.map((o,c)=>!o.dot&&r.manh[c])]).then(()=>{r.vo=1,this.ban=!0}),r.canDep&&this.oVung==t){let o=r.canDep;r.canDep=null,r.nen.then(()=>{for(let c of o)c()})}let l=[...this.anhVung[t]];if(n<1/0){for(let c of l)a.push(this.napNho(c));let o=0;for(let c of l){let h=this.DL.co[this.anh[c].f[this.dt?0:1]]||0;this.anh[c].k==1||o+h>n||(o+=h,a.push(this.napAnh(c)))}}else for(let o of l)a.push(this.napAnh(o,this.oVung==t?2:3));return Promise.all(a).then(o=>(r.xong=Math.max(r.xong||0,e),this.ban=!0,o))}async napNen(t,e,n){let{gl:s}=this,r=[],a=this.dt?0:1;e.uR=n.R,n.tam.forEach((l,o)=>{let c=f=>{if(this.vung[t]!=e){this.bo2(f);return}let u=e.tam[o];e.tam[o]=f,this.ganTam(e),u&&this.bo2(u)},h=f=>this.napTam2({v:"anh",f:l.f[a],kieu:"tam",uu:f},{mip:1}).then(c);this.dt&&this.oVung&&this.oVung!=t&&l.f0?(r.push(this.napTam2({v:"anh",f:l.f0,kieu:"tam"},{mip:1}).then(c)),(e.canDep||=[]).push(()=>h(1).catch(()=>{}))):this.oVung||!l.f0?r.push(h(0)):r.push(this.napTam2({v:"anh",f:l.f0,kieu:"tam"},{mip:1}).then(c).then(()=>{let f=()=>h(1).catch(()=>{});this.hoan?this.hoan.push(f):f()}))}),n.ls&&r.push(this.viec({v:"bin",f:n.ls.f}).then(l=>{let[o,c,h]=n.ls.n,f=o*c*h,u=new Uint16Array(l.buffer,l.byteOffset,l.length>>1),m=u.length/(f*6),_=new Uint16Array(f*24),x=new Uint8Array(f*4),d=new Float32Array(6);for(let w=0;w<f*6;w++){for(let v=0;v<3;v++)_[w*4+v]=u[w*m+v];_[w*4+3]=15360}{let w=new Float32Array(f);for(let A=0;A<f;A++){let b=0;for(let g=0;g<6;g++)b+=cr(_[(g*f+A)*4+1]);w[A]=b}let v=Float32Array.from({length:31744},(A,b)=>cr(b));for(let A=0;A<2;A++){let b=w.slice(),g=_.slice();for(let T=0;T<h;T++)for(let D=0;D<c;D++)for(let C=0;C<o;C++){let U=(T*c+D)*o+C,P=[],R=0;for(let G=-1;G<=1;G++)for(let F=-1;F<=1;F++)for(let K=-1;K<=1;K++){let B=C+K,Y=D+F,tt=T+G;if((K||F||G)&&B>=0&&Y>=0&&tt>=0&&B<o&&Y<c&&tt<h){let at=(tt*c+Y)*o+B;P.push(at),R+=b[at]}}if(R/=P.length,b[U]>.4*R)continue;let L=P.filter(G=>b[G]>=.7*R);if(!L.length)continue;let z=0;for(let G=0;G<6;G++)for(let F=0;F<3;F++){let K=0;for(let B of L)K+=v[g[(G*f+B)*4+F]&32767]||0;K/=L.length,_[(G*f+U)*4+F]=lr(K),F==1&&(z+=K)}w[U]=z}}}for(let w=0;w<f;w++){for(let v=0;v<6;v++){let A=(v*f+w)*4;d[v]=cr(_[A])*.21+cr(_[A+1])*.72+cr(_[A+2])*.07}for(let v=0;v<3;v++)x[w*4+v]=128+127*(d[v*2]-d[v*2+1])/(d[v*2]+d[v*2+1]+1e-5);x[w*4+3]=255}let p=s.createTexture(),y=s.createTexture();this.khoi3(p,[o,c,h*6],s.RGBA16F,s.RGBA,s.HALF_FLOAT,_),this.khoi3(y,[o,c,h],s.RGBA8,s.RGBA,s.UNSIGNED_BYTE,x),e.khoi=this.boGl(Wn,s.TEXTURE_3D,p),e.hg=this.boGl(Wn,s.TEXTURE_3D,y),e.khoiG=[p,y],this.ganTam(e)})),await Promise.all(r)}napPhong(t){let e=this.DL.phong[t];if(!e||!e.f)return null;if(this.phong[t])return this.phong[t].p;let n=this.phong[t]={};return n.p=this.napTam2({v:"anh",f:e.f,kieu:"pc",so:e.muc},{lap:1}).then(s=>{n.t=s;for(let r in this.vung)this.ganTam(this.vung[r])})}ganTam(t){let e=this.DL.vung[t.ten];for(let n of t.lo){let s=n.material.uniforms,r=n.d;if(r.k=="T"){let l=t.tam[r.tam];s.tTam.value=l||null,s.uR.value=e.R[r.tam]??1}t.khoi&&(s.tHg.value=t.hg,s.tKhoi&&(s.tKhoi.value=t.khoi));let a=this.phong[r.ph];s.tPc&&(s.tPc.value=a?.t||null),s.tPc2&&(s.tPc2.value=this.phong[r.ph2]?.t||a?.t||null),n.san=(r.k!="T"||!!t.tam[r.tam])&&(!s.tPc||!!a?.t||!this.DL.phong[r.ph]?.f)&&(!s.tKhoi||!!t.khoi)}this.ban=!0}vatLieu(t,e,n=null,s=null){let r=this.DL.vung[t.ten],a=this.DL.phong[e.ph],l=!!(a&&a.f),o={},c={...this.u,uG:{value:new H(...e.g)},uB:{value:e.b},uUb:{value:e.ub},uRv:{value:r.Rv??1},tHg:{value:this.hgMac},uHg:{value:new H},uHb:{value:new H},uHn:{value:new H(1,1,1)}};this.dt&&(o.NHE=1),this.xem!=null&&self.location?.search.includes("xem")&&(o.XEM=1);let h=e.k;if(h=="N"&&!r.ls&&(h="X"),h=="T"&&(o.TAM=1,c.tTam={value:null},c.uR={value:1}),h=="V"&&(o.DINH=1),h=="D"&&(o.DEN=1),h=="K"&&(o.KINH=1),e.cm&&(o.CM=1),e.kn&&h!="K"&&h!="D"&&(o.KHONGNR=1),(h=="N"||h=="K"&&r.ls)&&(o.KHOI=1,c.tKhoi={value:null}),e.lap&&(o.LAP=1),e.mc&&(o.MC=1),r.ls){let _=r.ls;c.uHg.value.set(..._.goc),c.uHb.value.set(..._.buoc.map(x=>1/x)),c.uHn.value.set(..._.n),c.uKg=c.uHg,c.uKb=c.uHb,c.uKn=c.uHn}if(l){o.PC=1,c.tPc={value:null},c.uPt={value:new H(...a.tam)},c.uPa={value:new H(...a.hc[0])},c.uPb={value:new H(...a.hc[1])},c.uPr={value:a.R},c.uPs={value:new H(1,a.muc-1,a.tb??.25)},c.uH0={value:new H(...a.hop[0])},c.uH1={value:new H(...a.hop[1])};let _=this.DL.phong[e.ph2],x=_&&_.f?_:a;x!=a&&(o.PC2=1,c.uCo2={value:x==a?0:1},c.tPc2={value:null},c.uPt2={value:new H(...x.tam)},c.uPa2={value:new H(...x.hc[0])},c.uPb2={value:new H(...x.hc[1])},c.uH2={value:new H(...x.hop[0])},c.uH3={value:new H(...x.hop[1])},c.uPr2={value:x.R})}for(let _ of this.thuBot||=(new URLSearchParams(self.location?.search||"").get("bot")||"").split(","))delete o[_];for(let _ of this.thuThem||=(new URLSearchParams(self.location?.search||"").get("them")||"").split(",").filter(Boolean))o[_]=1;e.co==1&&(o.CAT=1,c.uMo={value:1},o.PC&&(delete o.PC,delete o.PC2,o.CATN=1),n&&(o.TRUOC=1,delete o.CATN,c=n.uniforms,this.mau4>1&&(o.ATC=1))),s&&(o.KHONGNR=1,o.XA_=1,c=s.uniforms),e.co==2&&(o.MONG=1);let f=e.co==2||h=="K",u=JSON.stringify(o),m=new Ln({glslVersion:Zn,vertexShader:Mu,fragmentShader:Su,defines:o,uniforms:c,side:h=="K"&&!e.co?Dn:Ze,forceSinglePass:!0,alphaToCoverage:!!n&&this.mau4>1,colorWrite:!n,transparent:f,depthWrite:!f&&(e.co!=1||!!n),...e.co==1&&!n?{depthFunc:os}:{},...f?{blending:xs,blendEquation:xn,blendSrc:qn,blendDst:vs,blendSrcAlpha:qn,blendDstAlpha:vs}:{}});return m.ct=(this.soCt||=new Map).get(u)??(this.soCt.set(u,this.soCt.size),this.soCt.size-1),m}lamLa(t,e,n){if(n.ct=n.material.ct,this.coXa(e)&&(n.mG=n.material,n.mX=this.vatLieu(t,e,null,n.material)),e.co!=1)return n;n.lop=3;let s=n.tr=new ye(n.geometry,this.vatLieu(t,e,n.material));return s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.matrixWorld=n.matrixWorld,s.laAnh=1,s.lop=2,s.ct=s.material.ct,s.xa=0,s.visible=!1,this.canh.add(s),n}coXa(t){return!t.kn&&!t.mk&&t.k!="K"&&t.k!="D"&&!t.cua}boLuoi(t){this.canh.remove(t),t.geometry.dispose(),t.material.dispose(),t.mX&&(t.mX.dispose(),t.mG.dispose()),t.tr&&(this.canh.remove(t.tr),t.tr.material.dispose()),t.anh&&(this.boLuoi(t.anh),t.anh=null)}async napManh(t,e,n,s){let r=await this.viec({v:"hinh",f:s.f,n:s.n,lo:s.lo,z:s.z}),a=new Map;for(let l of s.lo)l.ph>=0&&this.napPhong(l.ph),l.ph2>=0&&this.napPhong(l.ph2);for(let l=0;l<r.length;l++){let o=s.lo[l],c=r[l],h=(c.P.byteLength+c.N.byteLength+c.U.byteLength+(c.L?.byteLength||0)+(c.S?.byteLength||0)+c.I.byteLength+(c.W?.byteLength||0))/1e6;await this.day(h,()=>{if(this.vung[t]!=e)return;let f=o.lap?new di:new Le,u=a.get(c.o);if(u||a.set(c.o,u={P:new ie(c.P,4),N:new ie(c.N,4,!0),U:new ie(c.U,2),L:c.L&&new ie(c.L,2,!0),S:c.S&&new ie(c.S,4,!0),I:new ie(c.I,1)}),f.setAttribute("aP",u.P),f.setAttribute("aN",u.N),f.setAttribute("aU",u.U),u.L&&f.setAttribute("aL",u.L),u.S&&f.setAttribute("aS",u.S),f.setIndex(u.I),o.lap){let _=new ps(c.W,12);for(let x=0;x<3;x++)f.setAttribute("aW"+x,new fs(_,4,x*4));c.MC&&f.setAttribute("aMc",new ci(c.MC,4,!0)),f.instanceCount=o.lap}let m=new ye(f,this.vatLieu(e,o));if(o.nhe&&e.coLo?.has(o.i)){f.dispose();return}if(m.d=o,m.V=e,m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.xa=0,m.moi=2,m.h=o.hop,m.tg=o.ni/3*(o.lap||1),o.cua&&(m.position.set(...o.bl),(this.cua[o.cua]||=[]).push(m),this.gocCua?.[o.cua]&&(m.rotation.y=this.gocCua[o.cua]),m.updateMatrix(),m.matrixWorld.copy(m.matrix)),m.mb=h,this.hinhMB+=h,e.lo.push(m),this.canh.add(m),this.lamLa(e,o,m),o.vang&&(this.coVang||=new Set).add(o.vang),this.ganTam(e),o.nhe)(e.nhe||=new Map).set(o.i,m);else{(e.coLo||=new Set).add(o.i);let _=e.nhe?.get(o.i);if(_){e.nhe.delete(o.i),e.lo.splice(e.lo.indexOf(_),1);let x=()=>{this.boLuoi(_),this.hinhMB-=_.mb};o.co==1&&_.visible?(_.laAnh=1,(this.mo||=[]).push({o:m,b:_,t:0,bo:x})):x()}}},0)}}boVung(t){let e=this.vung[t];if(!e)return;delete this.vung[t],this.mo&&(this.mo=this.mo.filter(s=>(s.o.V==e&&s.bo?.(),s.o.V!=e)));for(let s of e.lo)this.boLuoi(s),this.hinhMB-=s.mb,s.d.cua&&(this.cua[s.d.cua]=this.cua[s.d.cua].filter(r=>r!=s));for(let s of e.tam)this.bo2(s);for(let s of e.khoiG||[])this.gl.deleteTexture(s);for(let s of e.lg||[])this.canh.remove(s),s.geometry.dispose(),s.material.dispose();this.quang();let n=new Set(Object.keys(this.vung).flatMap(s=>[...this.anhVung[s]]));this.anhVung[t].forEach(s=>n.has(s)||this.boAnh(s))}gocMo(t,e){(this.gocCua||={})[t]=e;for(let n of this.cua[t]||[])n.rotation.y=e,n.updateMatrix(),n.matrixWorld.copy(n.matrix);this.ban=!0}async moDau(t){this.hoan=[],this.napKhuat().catch(()=>{}),await this.sangXong;let e=[this.napTroi(),this.napVung(t,1,6e5)];t=="mt"&&e.push(this.napVung("thang",1,0)),t=="mt"&&this.DL.vung.quan&&e.push(this.napVung("quan",1,25e4)),e.push(this.nong());let n=performance.now(),s=this.gioMo=[];e.forEach((r,a)=>r?.then?.(()=>s.push([["tr\u1EDDi",t,"qu\xE1n","m\xE0u"][e.length==3&&a==2?3:a],Math.round(performance.now()-n)]))),await Promise.all(e),this.quang();for(let r of this.hoan)r();this.hoan=null}napTroi(){let t=this.DL.troi;if(!t||this.mT)return;let e=new Le;e.setAttribute("aP",new ie(new Float32Array([-1,-1,3,-1,-1,3]),2)),e.setIndex([0,1,2]);let n={tTroi:{value:null},uTr:{value:t.R},uTv:{value:t.v},uK:{value:new Gt},tLut:this.u.tLut,uWB:this.u.uWB,uLs:this.u.uLs},s=this.mT=new ye(e,new Ln({glslVersion:Zn,vertexShader:wu,fragmentShader:Au,uniforms:n,depthWrite:!1}));return s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.visible=!1,s.xa=1e6,s.lop=1,this.canh.add(s),this.napTam2({v:"anh",f:t.f[this.dt?0:1],kieu:"tam"},{lap:1}).then(r=>{n.tTroi.value=r,s.visible=!0,this.ban=!0})}luoiGia(t){let e=t.lap?new di:new Le,n=(s,r,a,l)=>e.setAttribute(s,new ie(r,a,!!l));if(n("aP",new Int16Array(12),4),n("aN",new Int8Array(12),4,1),n("aU",new Int16Array(6),2),t.k=="T"&&n("aL",new Uint16Array(6),2,1),(t.k=="V"||t.cm)&&n("aS",new Uint8Array(12),4,1),e.setIndex(new ie(new Uint16Array([0,1,2]),1)),t.lap){let s=new ps(new Float32Array(12),12);for(let r=0;r<3;r++)e.setAttribute("aW"+r,new fs(s,4,r*4));t.mc&&e.setAttribute("aMc",new ci(new Uint8Array(4),4,!0)),e.instanceCount=1}return e}async nong(){if(this.daNong)return;this.daNong=1;let t=new Di,e=new Set;t.matrixWorldAutoUpdate=!1,this.giuVL=[];let n=(h,f)=>{let u=new ye(h,f);u.frustumCulled=!1,u.visible=!0,this.giuVL.push(f),t.add(u)};for(let h in this.DL.vung)for(let f of this.DL.vung[h].manh)for(let u of f.lo){let m=[u.k,u.co,u.kn,this.coXa(u),u.cm,!!u.lap,u.mc,!!this.DL.phong[u.ph]?.f,!!this.DL.phong[u.ph2]?.f&&u.ph2!=u.ph,!!this.DL.vung[h].ls].join();if(e.has(m))continue;e.add(m);let _=this.luoiGia(u),x=this.vatLieu({ten:h},u);n(_,x),this.coXa(u)&&n(_,this.vatLieu({ten:h},u,null,x)),u.co==1&&n(_,this.vatLieu({ten:h},u,x))}this.r.compileAsync&&await this.r.compileAsync(t,this.mayAnh).catch(()=>{});let{r:s,gl:r}=this,a=t.children.slice(),l=new Uint8Array(4),o=new Ie(1,1,{depthBuffer:!1}),c=performance.now();for(let h of new Set([this.mau4,Math.min(2,this.mau4)]))for(let f of a){for(let m of a)m.visible=m==f;let u=this.khungMs(h);o.viewport.set(0,0,4,4),s.setRenderTargetFramebuffer(o,u.f),s.setRenderTarget(o),s.render(t,this.mayAnh),s.setRenderTarget(null),performance.now()-c>7&&(r.flush(),await Y0(),c=performance.now())}r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,l);for(let h of a)h.geometry.dispose();this.ban=!0}den(t,e=[]){let n=t!=this.oVung,s=o=>this.DL.vung[o];if(!n&&e.every(o=>!s(o)||this.canV.includes(o)))return;this.oVung=t;let r=this.canV=[t,...e,...n?[]:this.canV,...Lu[t]||[]].filter((o,c,h)=>s(o)&&h.indexOf(o)==c&&(o==t||o=="thang"||t=="thang"&&o=="t3"||e.includes(o)||!n&&this.canV.includes(o)||s(o).tam.length));if(n&&(this.dt||this.tamMB>210))for(let o in this.vung)r.includes(o)||this.boVung(o);n&&this.anh.forEach((o,c)=>{o.hang0&&this.be[o.hang0].trong.length&&this.anhVung[t].has(c)&&this.boAnh(c)});let a=this.luotDen=(this.luotDen||0)+1,l=async(o,c,h)=>{this.luotDen==a&&(await this.napVung(o,c,h),this.quang())};(async()=>{await l(t,2,0),await l(t);for(let o of r)await l(o,2,0);for(let o of r)(!this.dt||e.includes(o)||t+o=="mtquan"||t+o=="quanmt")&&await l(o)})().catch(o=>console.warn(o))}quang(){let t=Object.keys(this.vung).join();if(t==this.khQ&&this.mQ)return;this.khQ=t,this.mQ&&(this.canh.remove(this.mQ),this.mQ.geometry.dispose(),this.mQ=null);let e=Object.values(this.vung).flatMap(c=>{let h=this.DL.vung[c.ten].qg;return h?(c.qg_||=Float32Array.from(new Int16Array(Uint8Array.from(atob(h),f=>f.charCodeAt(0)).buffer),(f,u)=>u%7<3?f/1e3:f/1e4),[c.qg_]):[]}),n=0;for(let c of e)n+=c.length/7;if(!n)return;let s=new Float32Array(n*4),r=new Float32Array(n*3),a=0;for(let c of e)for(let h=0;h<c.length;h+=7,a++)s.set(c.slice(h,h+4),a*4),r.set(c.slice(h+4,h+7),a*3);let l=new di;l.setAttribute("aP",new ie(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("aO",new ci(s,4)),l.setAttribute("aM",new ci(r,3)),l.instanceCount=n,this.uQ||={value:new te(4.5,.004,.5,26)},this.quangLogo();let o=this.mQ=new ye(l,this.vQ||=new Ln({glslVersion:Zn,vertexShader:bu,fragmentShader:Tu,uniforms:{uQ:this.uQ},transparent:!0,depthWrite:!1,blending:xs,blendEquation:xn,blendSrc:qn,blendDst:qn}));o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.xa=-1,o.san=1,this.canh.add(o),this.ban=!0}quangLogo(){for(let t in this.vung){let e=this.vung[t],n=this.DL.vung[t].lg;!n||e.lg||(e.lg=n.map(({g:s,b:r})=>{let{gl:a}=this,l=Uint8Array.from(atob(r),f=>f.charCodeAt(0)),o=a.createTexture();this.gan(a.TEXTURE_2D,o),a.texStorage2D(a.TEXTURE_2D,1,a.RGB8,128,48);for(let[f,u]of[[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR],[a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE]])a.texParameteri(a.TEXTURE_2D,f,u);a.texSubImage2D(a.TEXTURE_2D,0,0,0,128,48,a.RGB,a.UNSIGNED_BYTE,l);let c=new Le;c.setAttribute("aP",new ie(new Float32Array(s),3)),c.setAttribute("aU",new ie(new Float32Array([0,0,1,0,0,1,1,1]),2)),c.setIndex([0,2,1,1,2,3]);let h=new ye(c,new Ln({glslVersion:Zn,vertexShader:Eu,fragmentShader:Ru,uniforms:{tL:{value:this.boGl(ve,a.TEXTURE_2D,o)},uM:{value:.62}},transparent:!0,depthWrite:!1,side:Ze,blending:xs,blendEquation:xn,blendSrc:qn,blendDst:qn}));return h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.xa=-.5,h.laAnh=1,this.canh.add(h),h}))}}async napKhuat(){let t=this.DL.khuat;if(!t)return;let e=await this.viec({v:"bin",f:t.f,n:t.n}),n=t.d.B+4,s=this.oK=new Map;for(let r=0;r<e.length;r+=n){let a=e[r]*4096+e[r+1];(s.get(a)||s.set(a,[]).get(a)).push({y:(e[r+2]|e[r+3]<<8)/100-2,b:e.subarray(r+4,r+n)})}this.ban=!0}locO(t){let e=this.oK,n=this.DL.khuat;if(!e||this.khuatTinh||this.boKhuat)return null;let s=Math.floor((t.x+5-n.d.x0)/n.d.o)*4096+Math.floor((10-t.z-n.d.z0)/n.d.o),r=t.y-1.35,a=e.get(s),l=null,o=1.5;for(let c of a||[]){let h=Math.abs(c.y-r);h<o&&(o=h,l=c)}return l?l.b:null}sangTai(t,e,n){let s=this.moc.map(o=>({m:o,d:Math.hypot(o.vt[0]-t,(o.vt[1]-e)*2.5,o.vt[2]-n)})).sort((o,c)=>o.d-c.d).slice(0,4),r=0,a=0,l=new Float64Array(9);for(let{m:o,d:c}of s){let h=1/(c*c+.04)**2,f=this.DL.lut?this.DL.lut.ma_tran[o.wb]:[1,0,0,0,1,0,0,0,1];r+=h,a+=o.ev*h;for(let u=0;u<9;u++)l[u]+=f[u]*h}return{ev:a/r,W:l.map(o=>o/r)}}datSang(t,e){let n=this.sangTai(t.x,t.y,t.z),s=this.sang_;if(!s||e<=0)this.sang_=n;else{let l=1-Math.exp(-e/.45),o=Math.abs(n.ev-s.ev);s.ev+=(n.ev-s.ev)*l;for(let c=0;c<9;c++)o+=Math.abs(n.W[c]-s.W[c]),s.W[c]+=(n.W[c]-s.W[c])*l;o>.002&&(this.ban=!0)}let r=2**this.sang_.ev,a=this.sang_.W;this.u.uWB.value.set(a[0]*r,a[1]*r,a[2]*r,a[3]*r,a[4]*r,a[5]*r,a[6]*r,a[7]*r,a[8]*r)}co(t,e,n){this.r.setPixelRatio(1),this.W=Math.max(1,Math.round(t*n)),this.H=Math.max(1,Math.round(e*n)),this.r.setSize(this.W,this.H,!1),this.w=t,this.h=e,this.ban=!0}can(){return this.ban||this.hang.length>0}ve(t,e,n=0,s=3){if(this.mat)return;let{gl:r,r:a,mayAnh:l}=this;this.ban=!1,this.dayBot(s),this.bangDoi&&(this.bangDoi=!1,this.gan(r.TEXTURE_2D,this.bangG),r.texSubImage2D(r.TEXTURE_2D,0,0,0,9,this.DL.vl.length,r.RGBA,r.HALF_FLOAT,this.bangD)),this.datSang(t,n),this.u.uXem.value=this.xem;let o=l.near,c=l.far;l.projectionMatrix.makePerspective(-e[0]*o,e[0]*o,e[1]*o,-e[1]*o,o,c),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l.position.set(t.x,t.y,t.z),l.quaternion.set(...t.q),l.updateMatrixWorld(),this.mT&&this.mT.material.uniforms.uK.value.set(e[0],e[1]);let h=l.matrixWorld.elements,f=[h[0],h[1],h[2]],u=[h[4],h[5],h[6]],m=[-h[8],-h[9],-h[10]],_=[t.x,t.y,t.z],x=[m,...[[e[0],f,-1],[e[0],f,1],[e[1],u,-1],[e[1],u,1]].map(([g,T,D])=>[g*m[0]+D*T[0],g*m[1]+D*T[1],g*m[2]+D*T[2]])],d=(this.xaNhe??1)*1,p=this.locO(t),y=(this.oVung=="mt"||!this.oVung)&&t.y<3.4&&t.z>7,w=this.gocCua||{},v=Math.max(Math.abs(w.trai||0),Math.abs(w.phai||0)),A=0,b=0;for(let g of this.canh.children){if(g==this.mQ||g==this.mT||g.laAnh)continue;let T=g.h,D=!!g.san&&!g.anTam&&(!this.chiVe||this.chiVe(g))&&(g.d.vang?y||!this.vung[g.d.vang]?.vo:(g.V.vo||!this.coVang?.has(g.V.ten))&&!(y&&/^t[234]$/.test(g.V.ten)))&&(!p||p[g.d.i>>3]>>(g.d.i&7)&1||!!g.d.cua||g.d.k=="T"&&g.V.ten==this.oVung)&&(!g.d.tt||this.khuatTinh||g.d.tt.endsWith("khep")==v<.05),C=0;for(let P=0;P<3;P++){let R=Math.max(T[P]-_[P],0,_[P]-T[P+3]);C+=R*R}if(g.xa=Math.sqrt(C)+(g.d.k=="T"?0:.3),D&&!g.d.cua)for(let P of x){let R=0;for(let L=0;L<3;L++)R+=P[L]*(T[L+(P[L]>0?3:0)]-_[L]);if(R<0){D=!1;break}}if(g.moi&&g.san){if(!D){g.geometry.setDrawRange(0,3),g.visible=!0,g.moi--,this.ban=!0;continue}g.moi=0}let U=Math.sqrt(C)*d;if(g.mX){let P=this.u.uXn.value.y,R=g.material==g.mX?Math.sqrt(C)>P-.3?g.mX:g.mG:Math.sqrt(C)>P?g.mX:g.mG;R!=g.material&&(g.material=R,g.ct=R.ct)}if(g.d.be&&U>2.6&&this.mQ&&(D=!1),g.visible=!!D,D){let P=g.d,R=0;if(P.n1||P.n2){let L=g.muc,z=P.dx?3.5:5,G=P.dx?9:18,F=L==null||n==0?0:.3;R=U>G+(L==2?-F:F)?2:U>z+(L>=1?-F:F)?1:0,L!=null&&R!=L&&n>0&&P.co==1&&g.daVe&&this.phai(g,L),g.muc=R}A+=this.nacHinh(g.geometry,P,R)/3*(P.lap||1),b++}g.daVe=g.visible,g.tr&&(g.tr.visible=g.visible)}if(this.mo?.length){for(let g of this.mo)g.t=Math.min(1,g.t+n/.32),g.o.material.uniforms.uMo.value=g.t,g.b.material.uniforms.uMo.value=1-g.t,g.b.visible=g.o.visible&&g.t<1,g.b.tr&&(g.b.tr.visible=g.b.visible);this.mo=this.mo.filter(g=>(g.t>=1&&g.bo?.(),g.t<1)),this.ban=!0}this.tg=A,this.sl=b,this.veKhung(l)}khungMs(t){let{gl:e,W:n,H:s}=this,r=this.khungCo[t];if(r&&r.W==n&&r.H==s)return r;r&&this.boKhung(r),r=this.khungCo[t]={W:n,H:s,f:e.createFramebuffer(),b:[]},e.bindFramebuffer(e.FRAMEBUFFER,r.f);for(let[a,l]of[[this.kieuMau,e.COLOR_ATTACHMENT0],[e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT]]){let o=e.createRenderbuffer();r.b.push(o),e.bindRenderbuffer(e.RENDERBUFFER,o),t>1?e.renderbufferStorageMultisample(e.RENDERBUFFER,t,a,n,s):e.renderbufferStorage(e.RENDERBUFFER,a,n,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,l,e.RENDERBUFFER,o)}return r}boKhung(t){let{gl:e}=this;e.deleteFramebuffer(t.f);for(let n of t.b)e.deleteRenderbuffer(n);t.t&&e.deleteTexture(t.t)}khungThu(){let{gl:t,W:e,H:n}=this,s=this.khungCo.thu;if(s&&s.W==e&&s.H==n)return s;s&&(this.boKhung(s),this.r.properties.remove(s.e));let r=t.createTexture();s=this.khungCo.thu={W:e,H:n,b:[],t:r,f:t.createFramebuffer()},this.gan(t.TEXTURE_2D,r),t.texStorage2D(t.TEXTURE_2D,1,this.kieuMau,e,n);for(let[a,l]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,a,l);return t.bindFramebuffer(t.FRAMEBUFFER,s.f),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),s.e=this.boGl(ve,t.TEXTURE_2D,r),s}veKhung(t){let{r:e,gl:n,W:s,H:r}=this,a=this.tl,l=Math.round(s*a),o=Math.round(r*a),c=a<1||!this.thang?this.khungThu():null,h=this.khungMs(Math.min(this.mau,this.mau4)),f=this.rt||=new Ie(1,1,{depthBuffer:!1});if(f.viewport.set(0,0,l,o),f.scissor.set(0,0,l,o),f.scissorTest=a<1,e.setRenderTargetFramebuffer(f,h.f),e.setRenderTarget(f),e.render(this.canh,t),this.lenh=e.info.render.calls,this.tgT=e.info.render.triangles,e.state.setScissorTest(!1),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,c?c.f:null),n.blitFramebuffer(0,0,l,o,0,0,l,o,n.COLOR_BUFFER_BIT,n.NEAREST),e.state.bindFramebuffer(n.FRAMEBUFFER,h.f),e.setRenderTarget(null),c){if(!this.cPh){let u=new Le;u.setAttribute("aP",new ie(new Float32Array([-1,-1,3,-1,-1,3]),2)),u.setIndex([0,1,2]);let m=new ye(u,new Ln({glslVersion:Zn,vertexShader:Cu,fragmentShader:Pu,uniforms:{tA:{value:null},uC:{value:new te},uS:{value:new Gt}},depthTest:!1,depthWrite:!1}));m.frustumCulled=!1,m.matrixAutoUpdate=!1,this.cPh=new Di,this.cPh.matrixWorldAutoUpdate=!1,this.cPh.add(m),this.vPh=m.material.uniforms}this.vPh.tA.value=c.e,this.vPh.uC.value.set(l,o,1/s,1/r),this.vPh.uS.value.set(l/s,o/r),e.render(this.cPh,t)}}nacHinh(t,e,n){let[s,r]=n==2&&e.n2?[e.ni+(e.n1||0),e.n2]:n&&e.n1?[e.ni,e.n1]:[0,e.ni];return t.setDrawRange(s,r),r}phai(t,e){let n=t.anh;if(!n){let s=t.geometry,r=t.d.lap?new di:new Le;for(let l in s.attributes)r.setAttribute(l,s.attributes[l]);r.setIndex(s.index),t.d.lap&&(r.instanceCount=t.d.lap);let a=this.vatLieu(t.V,t.d);a.uniforms={...t.material.uniforms,uMo:{value:0}},n=t.anh=new ye(r,a),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorld.copy(t.matrixWorld),n.laAnh=1,this.canh.add(n),this.lamLa(t.V,t.d,n)}n.mX&&(n.material=t.material==t.mX?n.mX:n.mG,n.ct=n.material.ct),n.xa=t.xa,this.nacHinh(n.geometry,t.d,e),this.mo||=[],this.mo=this.mo.filter(s=>(s.o==t&&s.bo?.(),s.o!=t)),this.mo.push({o:t,b:n,t:0})}doGio(t,e=5){let{gl:n}=this,s=new Uint8Array(4),r=()=>n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,s);t(),r();let a=performance.now();for(let l=0;l<e;l++)t();return r(),(performance.now()-a)/e}datNet([t,e,n,s=3,r=4]){this.tl=t,this.mau=e,this.xaNhe=n,this.u.uXn.value.set(s,s*1.5);let a=Math.min(this.an,r);if(a&&a!=this.anCu){this.anCu=a;let{gl:l}=this;for(let o in this.be){let c=this.be[o];!c?.g||o[0]=="n"||(this.gan(l.TEXTURE_2D_ARRAY,c.g),l.texParameterf(l.TEXTURE_2D_ARRAY,this.AN.TEXTURE_MAX_ANISOTROPY_EXT,a))}}}soLieu(){let t=this.r.info;return{W:this.W,H:this.H,msaa:this.mau4,tamGiac:Math.round(this.tg),lo:this.sl,lenhVe:this.lenh,tgThat:this.tgT,tl:this.tl,mau:this.mau,thang:this.thang,kieuMau:this.kieuMau,anhMB:Math.round(this.anhMB),tamMB:Math.round(this.tamMB),hinhMB:+this.hinhMB.toFixed(1),lop:this.demLop,thieuLop:this.thieuLop||0,hang:this.hang.length,vung:Object.fromEntries(Object.entries(this.vung).map(([e,n])=>[e,n.lo.length])),chuongTrinh:t.programs?.length}}};var ke=(i,t,e)=>i<t?t:i>e?e:i,On=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gi=(i,t,e)=>(e=ke((e-i)/(t-i),0,1),e*e*(3-2*e));var Nu=35*Math.PI/180,Uu=[[1.3,.85],[1.5,.95],[1.8,1.05],[2.15,1.2],[2.5,1.35]],Z0=10,Fu=5.4,J0=1.2;function $0(i,t){let e=new Uint8Array(t),n=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],s=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],r=[],a=[];for(let d=0,p=1;d<30;d++)a[d]=d<2?0:(d>>1)-1,r[d]=p,p+=1<<a[d];let l=0,o=0,c=0,h=0,f=d=>{for(;o<d;)c|=i[l++]<<o,o+=8;let p=c&(1<<d)-1;return c>>>=d,o-=d,p},u=d=>{let p=new Uint16Array(16),y=new Uint16Array(16),w=new Uint16Array(d.length);for(let v of d)p[v]++;p[0]=0;for(let v=1;v<16;v++)y[v]=y[v-1]+p[v-1];for(let v=0;v<d.length;v++)d[v]&&(w[y[d[v]]++]=v);return[p,w]},m=([d,p])=>{let y=0,w=0,v=0;for(let A=1;A<16;A++){y|=f(1);let b=d[A];if(y-b<w)return p[v+y-w];v+=b,w=w+b<<1,y<<=1}throw Error("di.bin h\u1ECFng")},_=u([...Array(144).fill(8),...Array(112).fill(9),...Array(24).fill(7),...Array(8).fill(8)]),x=u(Array(30).fill(5));for(let d=0;!d;){d=f(1);let p=f(2),y=_,w=x;if(!p){c=o=0;let v=i[l]|i[l+1]<<8;l+=4,e.set(i.subarray(l,l+v),h),l+=v,h+=v;continue}if(p==2){let v=f(5)+257,A=f(5)+1,b=f(4)+4,g=Array(19).fill(0);for(let C=0;C<b;C++)g[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][C]]=f(3);let T=u(g),D=[];for(;D.length<v+A;){let C=m(T);if(C<16)D.push(C);else{let U=C==16?D[D.length-1]:0;for(let P=C==16?3+f(2):C==17?3+f(3):11+f(7);P--;)D.push(U)}}y=u(D.slice(0,v)),w=u(D.slice(v))}for(let v;(v=m(y))!=256;)if(v<256)e[h++]=v;else{let A=n[v-257]+f(s[v-257]),b=m(w),g=r[b]+f(a[b]);for(;A--;h++)e[h]=e[h-g]}}return e}function Ts(i,t,e,n,s,r){let a=ke(n*n*ke(t,-2*s/n,2*s/n)-2*n*i.v,-r,r);return i.v+=a*e,i.v*e}var vo=class{constructor(t,e,{cuaT2:n=!1}={}){let s=this.dl=t,r=a=>[a[0]-5,a[2],10-a[1]];this._T=r,this.noi_=s.noi,this.menu=s.menu,this.cho_=Object.fromEntries(s.cho.map(a=>[a.ma,a])),this.choNgoi=s.cho.map(a=>({ma:a.ma,nut:a.nut,ten:a.ten,phu:a.phu,goc:a.goc,kieu:a.kieu,dau:r(a.dau)})),this.cua=s.cua.map(a=>({ten:a.ten,ban_le:r([...a.ban_le,0]),goc:0,mo:0,rong:a.rong,cao:a.cao,huong:[a.huong[0],-a.huong[1]],toiDa:a.do*Math.PI/180})),this._nhom=s.nhom.map(a=>({...a,mo:0,l:{v:0},dich:0,canh:a.canh.map(l=>this.cua.find(o=>o.ten==l))}));for(let a of this._nhom){let l=s.cua.filter(o=>o.ten==a.canh[0].ten||o.ten==a.canh[a.canh.length-1].ten);a.a=l[0].ban_le,a.b=l[1]?l[1].ban_le:l[0].ban_le.map((o,c)=>o+l[0].huong[c]*l[0].rong)}this.nhom=this._nhom.filter(a=>!a.them),this.cuaT2=!1,this.cua_=this.cua,this.cua=this.cua.filter(a=>a.ten!="l"),this._moLuoi(new Uint8Array(e)),this.cam={x:0,y:1.5,z:14,yaw:0,pitch:0,q:[0,0,0,1]},this.bao=null,this.v=0,this.luot=0,this.tt="dung",this.cho=null,this.noi="pho",this.vung="mt",this.sapQua=[],this.dich=null,this.duong=[],this.conMet=0,this.chop=0,this.giuToi=!1,this.nhay=null,this.viec=null,this.nganSach=J0,this.kho_={},this.am=null,this.x=this.z=this.h=0,this.vx=this.vz=0,this.mx=this.mz=this.mh=this.ux=this.uz=this.uh=0,this.ly={v:0},this.lp={v:0},this.nga=null,this.keoLuc=99,this.keoDi=0,this.qx=this.qy=0,this.P=null,this.hen=null,this.den=null,this.u=0,this.lu={v:0},this.quayV=0,this.a_=0,this._m={h:0,c:0,gx:0,gz:0},this.t1_=[0,0,0],this.t2_=[0,0,0],this.khoa=!1,this.t3_=[0,0,0],n&&this.batCuaT2(!0),this.datTai(s.menu[0].ma)}get nhan(){return this.cho_[this.cho]||this.noi_[this.noi]}_moLuoi(t){let{lop:e,khoi:n,goc:s,co:r,dai:a}=this.dl.luoi,l=$0(t,a),o=0;[this.NX,this.NZ]=r,[this.X0,this.Z0,this.H0]=s;let c=this.N=r[0]*r[1],h=this.NL=e.length;this.CO=new Float32Array(h*c),this.KC=new Uint8Array(h*c),e.forEach(({o:[d,p,y,w],h0:v},A)=>{let b=y*w,g=o,T=o+b,D=T+b;o=D+b;let C=0;for(let U=0,P=0;U<y;U++)for(let R=0;R<w;R++,P++){let L=l[T+P]|l[D+P]<<8;C+=L&1?-(L+1>>1):L>>1;let z=A*c+(d+U)*r[1]+p+R;(this.KC[z]=l[g+P])&&(this.CO[z]=v+C/1e3)}});let[f,u,m]=n;this.KN=n,this.KB=l.subarray(o,o+Math.ceil(f*u*m/8)),o+=Math.ceil(f*u*m/8);let _=this.dl.cuaT2;if(_){let d=_.o[2]*_.o[3];_.c=l.subarray(o,o+d),_.h=l.subarray(o+d,o+2*d),o+=2*d}this.tuyen_=[new Map,new Map];let x=this.dl.tuyen;if(x)for(let[d,p]of[x.thuong,x.cuaT2||[]].entries())for(let[y,w,v]of p){let A=[[(l[o]|l[o+1]<<8)/250-4,(l[o+2]|l[o+3]<<8)/250-11]],b=A[0][0],g=A[0][1];o+=4;for(let T=1;T<v;T++,o+=2)A.push([b+=(l[o]<<24>>24)/250,g+=(l[o+1]<<24>>24)/250]);this.tuyen_[d].set(y+">"+w,A)}this.lg=0,this.G=new Float32Array(h*c),this.TR=new Int32Array(h*c),this.DAU=new Uint32Array(h*c),this.LAN=0,this.KIN=new Uint32Array(h*c);for(let d of[this.G,this.TR,this.DAU,this.KIN])d.fill(0)}_o(t,e,n,s=.45){if(t<0||e<0||t>=this.NX||e>=this.NZ)return-1;let r=t*this.NZ+e,{N:a,NL:l,KC:o,CO:c}=this,h=this.lg*a+r,f=-1;if(o[h]){let u=Math.abs(c[h]-n);if(u<.17&&u<s)return h}for(let u=0;u<l;u++)if(h=u*a+r,o[h]){let m=Math.abs(c[h]-n);if(m<s){if(f=h,m<.17)return this.lg=u,h;s=m}}return f}_mau(t,e,n){let s=(t-this.X0)/.05-.5,r=(e-this.Z0)/.05-.5,a=Math.floor(s),l=Math.floor(r),o=s-a,c=r-l,h=this._m,f=this._o(a,l,n),u=this._o(a+1,l,n),m=this._o(a,l+1,n),_=this._o(a+1,l+1,n),x=D=>D<0?0:this.KC[D]*.005,d=x(f),p=x(u),y=x(m),w=x(_),v=f<0?0:(1-o)*(1-c),A=u<0?0:o*(1-c),b=m<0?0:(1-o)*c,g=_<0?0:o*c,T=v+A+b+g;return h.c=d*(1-o)*(1-c)+p*o*(1-c)+y*(1-o)*c+w*o*c,h.gx=((p-d)*(1-c)+(w-y)*c)/.05,h.gz=((y-d)*(1-o)+(w-p)*o)/.05,h.h=T>1e-6?((f<0?0:this.CO[f]*v)+(u<0?0:this.CO[u]*A)+(m<0?0:this.CO[m]*b)+(_<0?0:this.CO[_]*g))/T:n,h}_tam(t){let e=t%this.N,n=Math.floor(e/this.NZ);return[this.X0+(n+.5)*.05,this.Z0+(e-n*this.NZ+.5)*.05,this.CO[t]]}_ganNhat(t,e,n,s=1.2,r=.24,a=.45){let l=Math.floor((t-this.X0)/.05),o=Math.floor((e-this.Z0)/.05),c=Math.ceil(s/.05),h=-1,f=1e9;for(let u=-c;u<=c;u++)for(let m=-c;m<=c;m++){let _=u*u+m*m;if(_<f&&_<=c*c){let x=this._o(l+u,o+m,n,a);x>=0&&this.KC[x]*.005>=r&&(f=_,h=x)}}return h<0&&r>.21+.005?this._ganNhat(t,e,n,s,.21+.005,a):h}*_loang(t,e,n=null,s=2){let{NZ:r,N:a,KC:l,CO:o,G:c,TR:h,DAU:f}=this,u=++this.LAN,m=[],_=[],x=this.KIN,[d,p,y]=e>=0?this._tam(e):[0,0,0],w=e%a,v=Math.floor(w/r),A=w-v*r,b=Math.ceil((.21+.004)/.005),g=[1,-1,0,0,1,1,-1,-1],T=[0,0,1,-1,1,-1,1,-1],D=new Int32Array(4),C=s*.05,U=(B,Y)=>{let tt=m.length;for(m.push(B),_.push(Y);tt;){let at=tt-1>>1;if(_[at]<=Y)break;m[tt]=m[at],_[tt]=_[at],tt=at}m[tt]=B,_[tt]=Y},P=()=>{let B=m[0],Y=m.pop(),tt=_.pop(),at=m.length;if(at){let wt=0;for(;;){let X=2*wt+1;if(X>=at||(X+1<at&&_[X+1]<_[X]&&X++,_[X]>=tt))break;m[wt]=m[X],_[wt]=_[X],wt=X}m[wt]=Y,_[wt]=tt}return B},R=B=>{if(n)return 0;let Y=B%a,tt=Math.floor(Y/r);return Math.hypot(this.X0+(tt+.5)*.05-d,this.Z0+(Y-tt*r+.5)*.05-p)},L=-1,z=null,G=0,F=1e9;for(c[t]=0,h[t]=-1,f[t]=u,U(t,R(t));m.length;){let B=P();if(x[B]==u)continue;x[B]=u,++G%40==0&&(yield);let Y=B%a,tt=Math.floor(Y/r),at=Y-tt*r,wt=o[B];if(n){let X=n.get(Math.floor((this.X0+tt*.05)/.2)*1e3+Math.floor((this.Z0+at*.05)/.2));if(X){for(let j of X)if(Math.abs(j[3]-wt)<.3){let vt=c[B]+j[2];(!z||vt<z[0])&&(z=[vt,B,j],F=Math.min(F,c[B]))}}if(z&&(c[B]>F+1||c[B]>z[0]))break}else if(Math.abs(tt-v)<s&&Math.abs(at-A)<s&&Math.abs(wt-y)<.2){L=B;break}for(let X=0;X<8;X++){if(X>3&&(D[g[X]>0?0:1]<0||D[T[X]>0?2:3]<0))continue;let j=this._o(tt+g[X]*s,at+T[X]*s,wt,.1+.06*s);if(j>=0&&l[j]<b&&(j=-1),j>=0&&s>1){let Ft=this._o(tt+g[X],at+T[X],wt,.16);(Ft<0||l[Ft]<b)&&(j=-1)}if(X<4&&(D[X]=j),j<0||x[j]==u)continue;let vt=l[j]*.005,At=vt<.5?(.5-vt)/.28:0,pt=c[B]+C*(X>3?Math.SQRT2:1)*(1+1.7*At*At);(f[j]!=u||pt<c[j])&&(f[j]=u,c[j]=pt,h[j]=B,U(j,pt+R(j)))}}if(z&&(L=z[1]),L<0)return s>1?yield*this._loang(t,e,n,1):null;let K=n||L==e?[]:[e];for(let B=L;B>=0;B=h[B])K.push(B);return[K.reverse(),z&&z[2]]}_thang(t,e,n){let s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.max(1,Math.ceil(s/.04)),a=t[2];for(let l=1;l<=r;l++){let o=this._mau(t[0]+(e[0]-t[0])*l/r,t[1]+(e[1]-t[1])*l/r,a);if(o.c<n||Math.abs(o.h-a)>.09)return!1;a=o.h}return Math.abs(a-e[2])<.2}*_duong(t,e,n=null,s=!1){let r=e.p,a=this._ganNhat(t[0],t[1],t[2],.5,.21+.005);if(a<0)return null;let l=s||!e.ma?null:yield*this._moc(e.ma),o=l?-1:this._ganNhat(r[0],r[1],r[2],.6,.21+.005);if(!l&&o<0)return null;let c=yield*this._loang(a,o,l);if(!c)return s||!l?null:yield*this._duong(t,e,n,!0);let[h,f]=c,u=h.map(P=>this._tam(P)),m=h.map(P=>this.KC[P]*.005);u[0]=t;let _=[];if(f){_=f[0].slice(Math.min(f[0].length-1,f[1]+2));let P=_[0];u.push([P[0],P[1],P[2]]),m.push(m[m.length-1]),_=_.slice(1)}else u.length>1?u[u.length-1]=[r[0],r[1],u[u.length-1][2]]:u.push([r[0],r[1],t[2]]);let x=0,d=[t];for(yield;x<u.length-1;){let P=x+1,R=1,L=m[x],z=[];for(let F=x;F<u.length;F++)L=Math.min(L,m[F]),z.push(L);let G=x+1;for(let F=x+2;F<u.length&&F<x+400;F+=Math.max(1,R)){if(this._thang(u[x],u[F],Math.max(.21,Math.min(.36,z[F-x]-.012))))P=F,R=Math.min(8,R+1),G=F;else if(R>1)F-=R,R=1,F<G&&(F=G);else if(F>G+12)break;F%3==0&&(yield)}d.push(u[P]),x=P,yield}let p=!1;if(n){let P=d[1];_.length&&Math.hypot(P[0]-t[0],P[1]-t[1])<.3&&(P=_[0]);let R=Math.hypot(P[0]-t[0],P[1]-t[1])||1,L=((P[0]-t[0])*n[0]+(P[1]-t[1])*n[1])/R;if(p=L<.3,!p&&L<.995){let z=Math.min(.35,R*.4),G=[t[0]+n[0]*z,t[1]+n[1]*z,0];G[2]=this._mau(G[0],G[1],t[2]).h,this._thang(t,G,.21+.008)&&this._thang(G,P,.21)?d.splice(1,0,G):p=L<.8}}let y=d.length,w=d.concat(_),v=[[t[0],t[1],t[2]]],A=0,b=t[2];for(let P=1;P<w.length;P++){let R=w[P-1],L=w[P],z=w[P-2]||R,G=w[P+1]||L,F=Math.hypot(L[0]-R[0],L[1]-R[1]),K=Math.max(1,Math.round(F/.08)),B=P>y;for(let Y=1;Y<=K;Y++){let tt=Y/K,at=j=>B?R[j]+.5*tt*(L[j]-z[j]+tt*(2*z[j]-5*R[j]+4*L[j]-G[j]+tt*(3*(R[j]-L[j])+G[j]-z[j]))):R[j]+(L[j]-R[j])*tt,wt=[at(0),at(1),0],X=this._mau(wt[0],wt[1],b);b=wt[2]=X.h,v.push(wt)}P==y-1&&(A=v.length),P%8==0&&(yield)}let g=_.length?Math.min(v.length-1,A+19):v.length-1;yield;for(let P=0;P<70;P++){for(let R=1;R<g;R++){let L=v[R],z=v[R-1],G=v[R+1];if(P&&P%6&&Math.abs(z[0]+G[0]-2*L[0])+Math.abs(z[1]+G[1]-2*L[1])<4e-5)continue;R%60==0&&(yield);let F=L[0]+((z[0]+G[0])/2-L[0])*.7,K=L[1]+((z[1]+G[1])/2-L[1])*.7,B=this._mau(F,K,L[2]);if(B.c<.34){let Y=Math.hypot(B.gx,B.gz);if(Y>.2){let tt=Math.min(.02,(.34-B.c)*.3)/Y;F+=B.gx*tt,K+=B.gz*tt,B=this._mau(F,K,L[2])}}B.c>=.21+.008&&Math.abs(B.h-L[2])<.12&&(L[0]=F,L[1]=K,L[2]=B.h)}yield}for(let P=0;P<5;P++){let R=v.slice(0,g+1).map(L=>L.slice());for(let L=1;L<g;L++){let z=(R[L-1][0]+2*R[L][0]+R[L+1][0])/4,G=(R[L-1][1]+2*R[L][1]+R[L+1][1])/4;this._mau(z,G,R[L][2]).c>=.21+.003&&(v[L][0]=z,v[L][1]=G)}yield}v.length<2&&v.push(v[0].slice());let T=[0];for(let P=1;P<v.length;P++)T.push(T[P-1]+Math.hypot(v[P][0]-v[P-1][0],v[P][1]-v[P-1][1]));let D=T[T.length-1],C=Math.max(1,Math.round(D/.08)),U=[[...v[0].slice(0,3),.5]];yield;for(let P=1,R=1,L=t[2];P<=C;P++){let z=D*P/C;for(;R<v.length-1&&T[R]<z;)R++;let G=(z-T[R-1])/(T[R]-T[R-1]||1),F=v[R-1][0]+(v[R][0]-v[R-1][0])*G,K=v[R-1][1]+(v[R][1]-v[R-1][1])*G,B=[F,K,L,0],Y;for(let tt=0;tt<4;tt++){Y=this._mau(B[0],B[1],L);let at=Math.hypot(Y.gx,Y.gz);if(Y.c>=.21+.003||at<.1||P==C)break;let wt=Math.min(.03,(.21+.006-Y.c)/Math.max(.6,at))/at;B[0]+=Y.gx*wt,B[1]+=Y.gz*wt}Y=this._mau(B[0],B[1],L),B[2]=L=Y.h,B[3]=Y.c,U.push(B),P%80==0&&(yield)}return U.gat=p,U}*_moc(t){let e=this.cuaT2?1:0,n=this.kho_,s=t+e;if(n[s])return n[s];let r=new Map;for(let o=0;o<=e;o++)for(let[c,h]of this.tuyen_[o]){let[f,u]=c.split(">");u==t?r.set(f,[h,0]):f==t&&r.set(u,[h,1])}if(!r.size)return null;let a=this.cho_[t]?this.cho_[t].vao:this.noi_[t].v,l=new Map;for(let[o,c]of r.values()){let h=o.map(_=>_.slice());c&&h.reverse(),yield;let f=0,u=a[2],m=h.length;for(let _=m-1;_>=0;_--){let x=h[_];_<m-1&&(f+=Math.hypot(x[0]-h[_+1][0],x[1]-h[_+1][1])),u=x[2]=this._mau(x[0],x[1],u).h;for(let d=0;d<(_?2:1);d++){let p=x[0]+(d?(h[_-1][0]-x[0])/2:0),y=x[1]+(d?(h[_-1][1]-x[1])/2:0),w=Math.floor(p/.2)*1e3+Math.floor(y/.2),v=l.get(w),A=[h,_,f,u];v?v.push(A):l.set(w,[A])}_%60==0&&(yield)}}return n[s]=l}*_nong(){let t=[...this.menu.map(e=>e.ma),...this.choNgoi.map(e=>e.ma)];for(let e of t)yield*this._moc(e),yield;for(let e of t.slice(0,6)){let n=this.noi_[e];yield*this._duong([this.x,this.z,this.h],{ma:e,p:n.v});let s=yield*this._duong([this.x,this.z,this.h],{ma:null,p:this.noi_[this.noi].v});s&&this._nhip(s,1),yield}this.am=0}_lamHet(t){let e;do e=t.next();while(!e.done);return e.value}_nhip(t,e){let n=t.length,s=new Float32Array(n),r=new Float32Array(n);for(let _=1;_<n;_++)s[_]=s[_-1]+Math.hypot(t[_][0]-t[_-1][0],t[_][1]-t[_-1][1]);let a=new Float32Array(n),l=new Float32Array(n),o=new Uint8Array(n),c=0,h=0;for(let _=0;_<n;_++){for(;s[_]-s[c]>.7;)c++;for(;h<n-1&&s[h]-s[_]<.7;)h++;let x=t[_],d=t[c],p=t[h];s[_]-s[c]>.15&&s[h]-s[_]>.15&&(a[_]=Math.abs(On(Math.atan2(p[0]-x[0],p[1]-x[1])-Math.atan2(x[0]-d[0],x[1]-d[1])))/Math.max(.6,(s[h]-s[c])/2));let y=t[Math.max(0,_-2)],w=t[Math.min(n-1,_+2)];_>1&&_<n-2&&(l[_]=Math.abs(On(Math.atan2(w[0]-x[0],w[1]-x[1])-Math.atan2(x[0]-y[0],x[1]-y[1])))/.16),o[_]=Math.abs(p[2]-d[2])/Math.max(.3,s[h]-s[c])>.18?1:0}let f=0,u=0;for(let[_,x]of e?Uu:Uu.slice(0,2)){this.muc_=u;let d=.8;for(let p=0;p<n;p++)r[p]=Math.min(o[p]?x:_>1.5?1.5+(_-1.5)*Gi(.42,.72,t[p][3]):_,Math.max(.45,d/Math.max(.01,a[p])),Math.max(.4,Math.sqrt(2/Math.max(.01,l[p]))));r[n-1]=0;for(let p=n-2;p>=0;p--)r[p]=Math.min(r[p],Math.sqrt(r[p+1]*r[p+1]+2*.85*(s[p+1]-s[p])));f=0;for(let p=1;p<n;p++)f+=(s[p]-s[p-1])/Math.max(.15,(r[p]+r[p-1])/2);if(f<=(e?15:9))break;u++}let m=new Float32Array(n);for(let _=n-2;_>=0;_--)m[_]=m[_+1]+(s[_+1]-s[_])/Math.max(.15,(r[_]+r[_+1])/2);return{S:t,s,bang:r,doc:o,con:m,L:s[n-1],T:f,muc:this.muc_}}datTai(t){this.khoa=!1;let e=this.cho_[t],n=this.noi_[e?e.goc:t];if(!n)return!1;let s=e?e.vao:n.v;return this.x=s[0],this.z=s[1],this.h=this._mau(s[0],s[1],s[2]).h,this.vx=this.vz=this.v=0,this._thoi(),this.cho=e?t:null,this.ngoi=e||null,this.u=e?1:0,this.lu.v=0,this.tt=e?"ngoi":"dung",this.nga=null,this.ly.v=this.lp.v=this.qx=this.qy=this.quayV=0,this.cam.yaw=(e||n).yaw,this.cam.pitch=(e||n).pitch,this._dich3(),[this.mx,this.mz,this.mh]=this.t3_,this.ux=this.uz=this.uh=0,this._cam(),this._noi(),!0}_thoi(){this.P=this.hen=this.den=this.viec=null,this.dich=null,this.duong=[],this.sapQua=[],this.conMet=0}diToi(t){let e=this.cho_[t],n=e||this.noi_[t];return!n||e&&this.cho==t&&this.tt=="ngoi"?!1:this._di({ma:t,p:e?e.vao:n.v,ngoi:e||null,nhin:[n.yaw,n.pitch],menu:1})}_di(t){if(this.khoa=!1,this.nhay=this.nhay&&this.nhay.xong?this.nhay:null,this.keoLuc=99,this.keoDi=this.qx=this.qy=0,this.ngoi)return t.ngoi==this.ngoi?(this.hen=this.viec=null,this.tt="ngoixuong",this.nga=t.nhin,!0):(this.hen=t,this.dich=this._T([t.p[0],t.p[1],t.p[2]]),this._viec(t,[this.x,this.z,this.h]),this._dungDay(),!0);this.dich=this._T([t.p[0],t.p[1],t.p[2]]);let e=Math.hypot(this.vx,this.vz),n=this.P;if(n){let s=n.at+n.v*n.v/1.6+n.v*.2+.1,r=1;for(;r<n.S.length-1&&n.s[r]<s;)r++;for(n.cat=Math.min(n.cat??1e9,n.s[r]);r>1&&n.s[r]>n.cat+1e-4;)r--;this.den=n.y={ma:null,ngoi:null,nhin:null,menu:0};let a=n.S[Math.max(0,r-2)],l=n.S[r],o=Math.hypot(l[0]-a[0],l[1]-a[1])||1;return this.hen=null,this._viec(t,l.slice(0,3),[(l[0]-a[0])/o,(l[1]-a[1])/o],n,r),!0}return e>.06?(this.hen=t,this.viec=null,this.tt="tay",!0):(this.hen=null,this.nga=null,this.tt="di",this._viec(t,[this.x,this.z,this.h]),!0)}_viec(t,e,n=null,s=null,r=0){this.viec={y:t,g:this._duong(e,t,n),cu:s,ic:r,S:null,xong:!1},this.am&&(this.am=null)}_lam(){let t=this.viec;if(!t.xong){let e=performance.now(),n;do n=t.g.next();while(!n.done&&performance.now()-e<this.nganSach);if(!n.done||(t.xong=!0,t.S=n.value,t.S&&!t.cu&&!this.ngoi))return}if(!t.S){this.viec=this.hen=null,this.dich=null,this.tt=="di"&&!this.P&&(this.tt="dung");return}if(!this.ngoi){if(t.cu){let e=this.P;if(e!=t.cu){this.viec=null;return}if(t.S.gat){if(e.at<e.cat-.004&&e.v>.03)return;this._batDau(t.S,t.y,0);return}let n=Math.max(0,(e.i_||0)-2),s=e.S.slice(n,t.ic).concat(t.S),r=e.at-e.s[n];this._batDau(s,t.y,e.v,r,e.a);return}this._batDau(t.S,t.y,0)}}_batDau(t,e,n,s=0,r=0){let a=this.P=this._nhip(t,e.menu);this.viec=this.hen=null,a.at=s,a.y=e,a.v=n,a.a=r,a.cua=this._cuaTren(a),this.tt="di",this.den=e,this.nga=null;let l=t[t.length-1];this.dich=this._T(l),this.duong=t.filter((o,c)=>c%3==0||c==t.length-1).map(this._T),this.sapQua=[];for(let o=0;o<t.length;o+=8){let c=this._vung(t[o][0],t[o][1],t[o][2]);c!=this.vung&&!this.sapQua.includes(c)&&this.sapQua.push(c)}}conLai(){let t=this.P;if(!t||t.cat!=null)return 0;let e=t.i_||0;return t.con[e]?Math.max(0,t.con[e]-(t.at-t.s[e])/Math.max(.15,t.bang[e])):0}get coToiNgay(){return!!(this.P&&this.den&&this.den.ma&&!this.nhay&&this.conLai()>15)}toiNgay(){return this.coToiNgay?(this.nhay={ma:this.den.ma,t:0,xong:!1},!0):!1}_buocNhay(t){let e=this.nhay;if(!e.xong){if(e.t+=t,this.chop=Gi(0,.25,e.t),e.t>=.25){let n=this.cho_[e.ma];e.xong=!0,e.t=0,this.datTai(e.ma),this.chop=1,this.doiCho=!0,this.bao&&(this.bao("ngay",e.ma),this.bao(n?"ngoi":"toi",e.ma))}return}this.giuToi||(e.t+=t,this.chop=1-Gi(0,.35,e.t),e.t>=.35&&(this.chop=0,this.nhay=null))}batCuaT2(t){let e=this.dl.cuaT2;if(!e||t==this.cuaT2)return!1;this.am=null;let[n,s,r,a]=e.o,{NZ:l,N:o,KC:c,CO:h}=this;if(!e.goc_){e.goc_=[new Uint8Array(r*a),new Float32Array(r*a)];for(let f=0,u=0;f<r;f++)for(let m=0;m<a;m++,u++){let _=o*e.lop+(n+f)*l+s+m;e.goc_[0][u]=c[_],e.goc_[1][u]=h[_]}e.kb=this.KB.slice()}for(let f=0,u=0;f<r;f++)for(let m=0;m<a;m++,u++){let _=o*e.lop+(n+f)*l+s+m;c[_]=t?e.c[u]:e.goc_[0][u],h[_]=t?e.san+(e.h[u]-128)/1e3:e.goc_[1][u]}if(t){let[f,u,m]=this.KN;for(let[_,x,d,p,y,w]of e.trong)for(let v=Math.floor((_-this.X0)/.1);v<(x-this.X0)/.1;v++)for(let A=Math.floor((d-this.Z0)/.1);A<(p-this.Z0)/.1;A++)for(let b=Math.floor((y-this.H0)/.1);b<(w-this.H0)/.1;b++){let g=(v*u+A)*m+b;this.KB[g>>3]&=~(1<<7-(g&7))}}else this.KB.set(e.kb);return this.cuaT2=t,this.nhom=this._nhom.filter(f=>t||!f.them),this.cua=this.cua_.filter(f=>t||f.ten!="l"),!0}_cuaTren(t){let e=[],n=t.S,s=(a,l)=>{let o=a.b[0]-a.a[0],c=a.b[1]-a.a[1],h=ke(((l[0]-a.a[0])*o+(l[1]-a.a[1])*c)/(o*o+c*c),0,1);return Math.hypot(l[0]-a.a[0]-o*h,l[1]-a.a[1]-c*h)<.26},r=(a,l,o)=>(l[0]-a[0])*(o[1]-a[1])-(l[1]-a[1])*(o[0]-a[0]);for(let a of this.nhom)for(let l=1;l<n.length;l++){let o=n[l-1],c=n[l];Math.abs(o[2]-a.tam[2])<1&&(r(a.a,a.b,o)*r(a.a,a.b,c)<=0&&r(o,c,a.a)*r(o,c,a.b)<0||(l==1||l==n.length-1)&&s(a,c))&&e.push({g:a,s:t.s[l]})}return e}dung(){this.hen=this.viec=null;let t=this.P;if(!t){this.dich=null,this.tt=="di"&&(this.tt="dung");return}let e=t.at+t.v*t.v/1.6+.08;if(e>(t.cat??t.L)-.1)return;let n=1;for(;n<t.S.length-1&&t.s[n]<e;)n++;t.cat=t.s[n],t.y={...t.y,ma:null,ngoi:null,nhin:null},this.den=t.y,this.dich=this._T(t.S[n])}dungDay(){this.hen=this.viec=null,this.dich=null,this.ngoi&&this._dungDay()}_dungDay(){if(this.tt=="dungday")return;this.tt="dungday";let t=this.ngoi;this.nga=null,this.bao&&this.bao("dungday",t.ma)}_dac(t,e,n){let[s,r,a]=this.KN,l=Math.floor((t-this.X0)/.1),o=Math.floor((e-this.Z0)/.1),c=Math.floor((n-this.H0)/.1);if(l<0||o<0||c<0||l>=s||o>=r||c>=a)return 0;let h=(l*r+o)*a+c;return this.KB[h>>3]>>7-(h&7)&1}ngam(t,e){let n=Math.hypot(...e)||1,s=e[0]/n,r=e[1]/n,a=-e[2]/n,l=t[0]+5,o=t[1],c=10-t[2],h=.3,f=0,u=Math.abs(r)>1e-4;for(;h<34;h+=.035){let p=l+s*h,y=c+a*h,w=o+r*h;if(r<-.01){let v=this._o(Math.floor((p-this.X0)/.05),Math.floor((y-this.Z0)/.05),w,.14);if(v>=0&&w<=this.CO[v]+.02){f=2;break}}if(this._dac(p,y,w)){f=1;break}}if(!f)return null;let m=[l+s*h,c+a*h,o+r*h],_=null,x=1;for(let p of this.dl.cho){let y=Math.hypot(m[0]-p.dau[0],m[1]-p.dau[1],(m[2]-p.dau[2])*.8)/p.rong;y<x&&(x=y,_=p)}if(_&&f==1)return{...this._xyz(_.vao),cho:_.ma};let d=-1;if(f==2)d=this._ganNhat(m[0],m[1],m[2],.6,.27,.3);else{let p=Math.hypot(s,a)||1,y=s/p,w=a/p;for(let v=.1;v<1.7&&d<0;v+=.1)for(let A of[0,-.25,.25]){let b=m[0]-y*v-w*A,g=m[1]-w*v+y*A;for(let T of[.2,.8,1.4,2]){let D=this._o(Math.floor((b-this.X0)/.05),Math.floor((g-this.Z0)/.05),m[2]-T,.4);if(D>=0&&this.KC[D]*.005>=.24){d=D;break}}if(d>=0)break}if(d<0){for(let v of[.3,1,1.7])if((d=this._ganNhat(m[0],m[1],m[2]-v,1.3,.24,.4))>=0)break}}return d<0?null:this._xyz(f==2&&this.KC[d]&&Math.hypot(this._tam(d)[0]-m[0],this._tam(d)[1]-m[1])<.05?[m[0],m[1],this.CO[d]]:this._tam(d))}_xyz(t){return{x:t[0]-5,y:t[2],z:10-t[1]}}cham(t,e){let n=this.ngam(t,e);return n?n.cho?this.diToi(n.cho)?n:null:this._di({ma:null,p:[n.x+5,10-n.z,n.y],ngoi:null,nhin:null,menu:0})?n:null:null}update(t,e={}){if(this.khoa)return!1;t=ke(t,0,.1);let n=this.cam,s=n.x,r=n.y,a=n.z,l=n.yaw,o=n.pitch,c=0;for(let d of this.cua)c+=Math.abs(d.goc);let h=e.xoay||0,f=e.cui||0;h||f?this.keoDi+=Math.abs(h)+Math.abs(f):e.keo||(this.keoDi=0);let u=this.keoDi>.022;if(e.keo&&!u&&(e={...e,keo:!1}),(h||f)&&!u)n.yaw+=h,n.pitch+=f;else if(h||f){n.yaw+=h,n.pitch+=f,this.keoLuc=0,this.ly.v=this.lp.v=0;let d=1-Math.exp(-t/.05);this.qx+=((e.xoay||0)/(t||.016)-this.qx)*d,this.qy+=((e.cui||0)/(t||.016)-this.qy)*d}else if(e.keo){let d=Math.exp(-t/.05);this.qx*=d,this.qy*=d,this.keoLuc=0}if(this.viec)this._lam();else if(this.am!==0&&!this.P&&this.tt!="tay"){this.am||=this._nong();let d=performance.now();for(;this.am&&performance.now()-d<this.nganSach*.6;)this.am.next()}this.nhay&&this._buocNhay(t);let m=Math.max(1,Math.ceil(t*120-1e-6));for(let d=0;d<m&&t>0;d++)this._buoc(t/m,e);n.pitch=ke(n.pitch,-1.35,1.35),n.yaw=On(n.yaw),this._cam(),this._noi();let _=0;for(let d of this.cua)_+=Math.abs(d.goc);let x=this.nhay||this.doiCho;return this.doiCho=!1,!!x||Math.abs(n.x-s)+Math.abs(n.y-r)+Math.abs(n.z-a)>2e-5||Math.abs(On(n.yaw-l))+Math.abs(n.pitch-o)>2e-5||Math.abs(_-c)>1e-4}_buoc(t,e){let n=this.cam,s=!!this.P;this.keoLuc+=t;let r=e.keo,a=e.tien||0,l=e.ngang||0,o=Math.hypot(a,l)>.05;if(!r&&this.keoLuc>0)if(Math.abs(this.qx)+Math.abs(this.qy)>.004){let p=Math.exp(-t/.22);n.yaw+=this.qx*t,n.pitch+=this.qy*t,this.qx*=p,this.qy*=p}else this.qx=this.qy=0;let c=ke(e.quay||0,-1,1)*1.05;if(c||Math.abs(this.quayV)>.002?(this.quayV+=(c-this.quayV)*(1-Math.exp(-t/.16)),n.yaw+=this.quayV*t,this.keoLuc=0):this.quayV=0,this.ngoi?this._buocNgoi(t,o):this.P&&!o?this._buocDuong(t,r):this._buocTay(t,a,l,e.nhanh),this.nga&&!r&&this.keoLuc>.25&&!(s&&this.keoLuc>1.6)){let p=On(this.nga[0]-n.yaw),y=this.nga[1]-n.pitch;n.yaw+=Ts(this.ly,p,t,2.4,Nu,1.4),n.pitch+=Ts(this.lp,y,t,2.2,.3,.8),Math.abs(p)+Math.abs(y)<.002&&Math.abs(this.ly.v)+Math.abs(this.lp.v)<.004&&(this.nga=null,this.ly.v=this.lp.v=0)}else if(!this.nga&&!s){let p=Math.exp(-t/.2);this.ly.v*=p,this.lp.v*=p,n.yaw+=this.ly.v*t,n.pitch+=this.lp.v*t}r&&this.nga&&(this.nga=null),this._dich3();let h=this.t3_,f=Z0,u=f*f*(h[0]-this.mx)-2*f*this.ux,m=f*f*(h[1]-this.mz)-2*f*this.uz,_=f*f*(h[2]-this.mh)-2*f*this.uh,x=Math.hypot(u,m,_);if(x>Fu){let p=Fu/x;u*=p,m*=p,_*=p}this.ux+=u*t,this.uz+=m*t,this.uh+=_*t,this.mx+=this.ux*t,this.mz+=this.uz*t,this.mh+=this.uh*t,this._cuaMo(t),this.v=this.ngoi?0:Math.hypot(this.vx,this.vz);let d=this.P?Gi(1.6,2.5,this.v):0;this.luot+=(d-this.luot)*(1-Math.exp(-t/.4))}_buocTay(t,e,n,s){let r=this.cam,a=Math.hypot(e,n)>.05;a&&((this.P||this.hen||this.viec)&&this._thoi(),this.nga=null,this.tt="tay");let l=this._mau(this.x,this.z,this.h),o=Math.sin(r.yaw),c=Math.cos(r.yaw),h=Math.max(1,Math.hypot(e,n)),f=s?2.1:1.35,u=Math.hypot(this.vx,this.vz);if(u>.1){let D=this._mau(this.x+this.vx/u*.3,this.z+this.vz/u*.3,this.h);D.c>.05&&Math.abs(D.h-this.h)>.06&&(f=Math.min(f,s?1.2:.9))}e<0&&(f*=.75);let m=a?(o*e+c*n)/h*f:0,_=a?(c*e-o*n)/h*f:0;for(let D of this.nhom)if(D.dich&&D.mo<.6){let C=D.tam[0]-this.x,U=D.tam[1]-this.z,P=Math.hypot(C,U);if(P<1.1&&Math.abs(D.tam[2]-this.h)<1){let R=(m*C+_*U)/(P||1);if(R>0){let L=R*(1-ke((P-.5)/.5,0,1))/(P||1);m-=C*L,_-=U*L}}}let x=4*t,d=(D,C,U)=>{let P=m*D+_*C,R=-Math.min(5*Math.max(0,U),Math.sqrt(7*Math.max(0,U)));P<R&&(m-=D*(P-R),_-=C*(P-R),x=9*t)},p=Math.hypot(l.gx,l.gz),y=l.c,w=l.gx/p,v=l.gz/p;if(u>.15)for(let D=.08;D<.3+u*.3;D+=.09){let C=this._mau(this.x+this.vx/u*D,this.z+this.vz/u*D,this.h);if(C.c<.21+.01){let U=Math.hypot(C.gx,C.gz);U>.3&&d(C.gx/U,C.gz/U,D-.07);break}}p>.3&&y<.7&&d(w,v,y-.21);let A=1-Math.exp(-t/(x>5*t?.06:.12)),b=(m-this.vx)*A,g=(_-this.vz)*A,T=Math.hypot(b,g);if(T>x&&(b*=x/T,g*=x/T),this.vx+=b,this.vz+=g,Math.hypot(this.vx,this.vz)<.004&&!a?(this.vx=this.vz=0,this.tt=="tay"&&(this.tt="dung")):this._dich(this.vx*t,this.vz*t),this.hen&&!a&&Math.hypot(this.vx,this.vz)<.06){let D=this.hen;this.hen=null,this._di(D)}}_dich(t,e){let n=this.x,s=this.z,r=n+t,a=s+e,l=this._mau(r,a,this.h);for(let o=0;o<4&&l.c<.21;o++){let c=Math.hypot(l.gx,l.gz);if(c<.05)break;let h=Math.min(.03,(.21-l.c)/Math.max(.6,c))/c;r+=l.gx*h,a+=l.gz*h;let f=l.gx/c,u=l.gz/c,m=this.vx*f+this.vz*u;m<0&&(this.vx-=f*m,this.vz-=u*m),l=this._mau(r,a,this.h)}if(l.c<.21-.012&&l.c<this._mau(n,s,this.h).c){this.vx*=.5,this.vz*=.5;return}if(l=this._mau(r,a,this.h),Math.abs(l.h-this.h)>.2){this.vx=this.vz=0;return}this.x=r,this.z=a,this.h=l.h}_tai(t,e,n){let s=t.S,r=s.length-1,a=t.i_||0;for(t.s[a]>e&&(a=0);a<r-1&&t.s[a+1]<e;)a++;t.i_=a;let l=r?ke((e-t.s[a])/(t.s[a+1]-t.s[a]||1),0,1):0,o=s[a],c=s[Math.min(r,a+1)],h=a?s[a-1]:[2*o[0]-c[0],2*o[1]-c[1],o[2]],f=a<r-1?s[a+2]:[2*c[0]-o[0],2*c[1]-o[1],c[2]];for(let u=0;u<3;u++)n[u]=o[u]+.5*l*(c[u]-h[u]+l*(2*h[u]-5*o[u]+4*c[u]-f[u]+l*(3*(o[u]-c[u])+f[u]-h[u])));return n}_buocDuong(t,e){let n=this.P,s=this.cam,r=n.cat??n.L,a=this.t1_,l=this.t2_,o=r-n.at,c=n.i_||0;for(;c<n.S.length-2&&n.s[c+1]<n.at;)c++;let h=ke((n.at-n.s[c])/(n.s[c+1]-n.s[c]||1),0,1),f=n.bang[c]+(n.bang[Math.min(n.S.length-1,c+1)]-n.bang[c])*h;f=Math.min(f,Math.sqrt(2*.85*Math.max(0,o)),2.2*o+.012);for(let z of n.cua){let G=z.s-n.at;G>-.2&&z.g.mo<.85&&(f=Math.min(f,Math.max(0,(G-.75)*1.3)))}let u=n.doc[c],m=u?1.7:1.5+.45*Math.max(1,n.v);this._tai(n,Math.min(r,n.at+m),l),n.i_=c;let _=l[0]-this.x,x=l[1]-this.z,d=Math.hypot(_,x),p=this.den,y=p&&p.nhin?1-Gi(.5,2.6,o):0,w=d>.25,v=w?Math.atan2(_,x):n.h0??s.yaw;w&&(n.h0=v);let A=(z,G)=>Math.sign(z)*Math.max(0,Math.abs(z)-G),b=(y?On(p.nhin[0]-s.yaw)*y:0)+A(On(v-s.yaw),.04)*(1-y),g=l[2]-this.h,T=w&&Math.abs(g)>.2?ke(Math.atan2(g,d)*(g<0?.7:.35),-.4,.2):-.04,D=y?(p.nhin[1]-s.pitch)*y+A(T-s.pitch,.06)*(1-y):A(T-s.pitch,.06),C=this.keoLuc>1.6||this.keoLuc>98;if(C&&!e?(n.tu=Math.min(1,(n.tu??1)+t/1.2),s.yaw+=Ts(this.ly,b*n.tu,t,2.4,Nu,1.4),s.pitch+=Ts(this.lp,D*n.tu,t,1.7,.28,.7)):(n.tu=0,this.ly.v=this.lp.v=0),C&&this.keoLuc>3){let z=Math.abs(On(v-s.yaw));f*=1-.8*Gi(.75,1.7,z)*(1-y)}let U=ke((f-n.v)*5,-2.2,1);n.a+=ke(U-n.a,-9*t,5*t),n.v>f+.02&&n.a>0&&(n.a=0),n.v=Math.max(0,n.v+n.a*t),n.v>3*o+.012&&(n.v=3*o+.012,n.a=Math.min(0,n.a)),n.at=Math.min(r,n.at+n.v*t);let P=this.x,R=this.z;this._tai(n,n.at,a),this.x=a[0],this.z=a[1],this.h=this._mau(a[0],a[1],this.h).h,this.vx=(this.x-P)/t,this.vz=(this.z-R)/t,this.conMet=o;let L=p&&p.ngoi;(L&&o<.02&&Math.abs(On(p.nhin[0]-s.yaw))<1.2||o<.003&&!(this.viec&&this.viec.cu==n))&&(this._thoi(),this.vx=this.vz=0,this.tt="dung",p&&p.nhin&&this.keoLuc>1.6&&(this.nga=p.nhin),L?(this.ngoi=L,this.tt="ngoixuong",this.u=0,this.lu.v=0,this.nga=p.nhin):this.bao&&this.bao("toi",p&&p.ma))}_buocNgoi(t,e){let n=this.tt=="dungday";e&&!n&&(this.hen=null,this._dungDay());let s=n||this.tt=="dungday"?0:1,r=1;if(s&&this.nga&&this.keoLuc>.25&&(r=1-.85*Gi(.9,1.7,Math.abs(On(this.nga[0]-this.cam.yaw)))),this.u=ke(this.u+Ts(this.lu,(s?1.012:-.012)-this.u,t,2.5,.62*r,1.5),0,1),s&&this.tt=="ngoixuong"&&this.u>=1&&(this.tt="ngoi",this.cho=this.ngoi.ma,this.bao&&this.bao("ngoi",this.cho)),!s&&this.u<=0){let a=this.hen;this.u=0,this.lu.v=0,this.ngoi=this.cho=null,this.tt="dung",this.hen=null,a&&(this.viec&&this.viec.y==a?this.tt="di":this._di(a))}}_cuaMo(t){let e=Math.hypot(this.vx,this.vz),n=this.cam;for(let s of this.nhom){let r=s.tam[0]-this.x,a=s.tam[1]-this.z,l=Math.hypot(r,a),o=Math.abs(s.tam[2]-this.h)<1,c=s.dich,h=this.P&&this.P.cua.find(m=>m.g==s&&m.s>this.P.at-.7),f=h?h.s-this.P.at:1e9;h&&f>-.6&&f<Math.max(2.2,this.P.v*1.9)||o&&!this.P&&!this.ngoi&&(l<.8||l<1.7&&(e>.2&&(this.vx*r+this.vz*a)/(e*l)>.5||Math.sin(n.yaw)*r/l+Math.cos(n.yaw)*a/l>.75))?c=1:(!o||l>(this.P?2:2.7))&&(c=0),o&&l<1.15&&(c=s.mo>.05||c?1:c),s.dich=c;let u=c-s.mo;if(Math.abs(u)>1e-4||Math.abs(s.l.v)>1e-4){s.mo=ke(s.mo+Ts(s.l,u,t,c?4.2:2.2,c?1.15:.5,5),0,1);for(let m of s.canh)m.goc=m.toiDa*s.mo}}}_vung(t,e,n){for(let[s,r,a,l,o,c,h]of this.dl.vung)if(n>=r&&n<a&&t>=l&&t<o&&e>=c&&e<h)return s;return"mt"}_noi(){let t=this._vung(this.x,this.z,this.h);if(t!=this.vung){this.vung=t;let n=this.sapQua.indexOf(t);n>=0&&(this.sapQua=this.sapQua.slice(n+1)),this.bao&&this.bao("vung",t)}let e=null;for(let[n,s,r,a,l,o,c]of this.dl.khu)if(this.h>=s&&this.h<r&&this.x>=a&&this.x<l&&this.z>=o&&this.z<c){e=n;break}e&&e!=this.noi&&(this.noi=e,this.bao&&this.bao("noi",e))}_q(){this.khoa=!0,this._cam()}_dich3(){let t=this.t3_,e=this.h+1.5;if(this.ngoi){let n=this.ngoi.v,s=this.ngoi.cong,r=this.u,a=(1-r)*(1-r),l=2*r*(1-r),o=r*r;t[0]=this.x*a+s[0]*l+n[0]*o,t[1]=this.z*a+s[1]*l+n[1]*o,t[2]=e*a+s[2]*l+n[2]*o}else t[0]=this.x,t[1]=this.z,t[2]=e}_cam(){let t=this.cam;this.khoa||(t.x=this.mx-5,t.y=this.mh,t.z=10-this.mz);let e=-t.yaw/2,n=t.pitch/2,s=Math.cos(e),r=Math.sin(e),a=Math.cos(n),l=Math.sin(n);t.q[0]=s*l,t.q[1]=r*a,t.q[2]=-r*l,t.q[3]=s*a}};var Wi=window.DL,Ut=i=>document.getElementById(i),jn=Ut("c"),He=Ut("canh"),_r=(i,t,e)=>Math.max(t,Math.min(e,i));var dc=new URLSearchParams(location.search),pc=matchMedia("(pointer:coarse)").matches,vi=dc.has("dt")||pc&&Math.min(screen.width,screen.height)<700,ac=matchMedia("(prefers-reduced-motion:reduce)"),$e=ac.matches;ac.addEventListener?.("change",()=>$e=ac.matches);var mc=[He,...document.querySelectorAll(".phai,.duoi")],Ne=document.body.classList,Po=(i,t,e,n)=>{Ut("mot").textContent=i,Ut("mop").textContent=t;let s=Ut("vao");s.hidden=!e,s.disabled=!1,s.textContent=e||"",s.onclick=n,Ut("mo").classList.remove("het"),Ne.add("bia");for(let r of mc)r.inert=!0;e&&s.focus({preventScroll:!0})},Vt;try{Vt=new xo(jn,Wi,{dt:vi,xem:+(dc.get("xem")||0)})}catch(i){throw Po("Ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c nh\xE0","Tr\xECnh duy\u1EC7t n\xE0y ch\u01B0a xem \u0111\u01B0\u1EE3c c\u1EA3nh 3D. B\u1EA1n m\u1EDF b\u1EB1ng Chrome, Edge ho\u1EB7c Safari b\u1EA3n m\u1EDBi gi\xFAp nh\xE9."),i}var Ou=i=>i*Math.PI/180,Q0=()=>{let i={pho:["Ngo\xE0i ph\u1ED1","Shophouse 10B, Xu\xE2n H\xF2a \u2013 Tu L\u1EC5",-12,9],cua:["Tr\u01B0\u1EDBc c\u1EEDa qu\xE1n","Lillian Coffee",-13,-1],quan:["Trong qu\xE1n Lillian","Lillian Coffee, t\u1EA7ng 1",-20,-4],goc:["G\xF3c Noel","T\u1EA7ng 1",-32,-5],quay:["Qu\u1EA7y pha ch\u1EBF","T\u1EA7ng 1",17,-3],t2:["Ph\xF2ng kh\xE1ch chung","Homestay, t\u1EA7ng 2",-104,-6],t2b:["Ph\xF2ng tr\xE0","Homestay, t\u1EA7ng 2",-58,-6],ngu1:["Ph\xF2ng ng\u1EE7 \u0110\u1EA5t Nung","Homestay, t\u1EA7ng 3",-92,-8],ngu2:["Ph\xF2ng ng\u1EE7 L\xE1 Th\xF4ng","Homestay, t\u1EA7ng 3",92,-8],khach:["Ph\xF2ng kh\xE1ch v\xE0 b\u1EBFp","Homestay, t\u1EA7ng 3",-114,-7],tum:["Ph\xF2ng \xE1p m\xE1i","Homestay, t\u1EA7ng tum",50,-8],san:["S\xE2n th\u01B0\u1EE3ng","Nh\xECn ra m\xE1i ng\xF3i",-158,-6]},t={pho:"Ngo\xE0i ph\u1ED1",cua:"C\u1EEDa qu\xE1n",quan:"Qu\xE1n",goc:"G\xF3c Noel",quay:"Qu\u1EA7y",t2:"Ph\xF2ng kh\xE1ch",t2b:"Ph\xF2ng tr\xE0",ngu1:"Ph\xF2ng \u0110\u1EA5t Nung",ngu2:"Ph\xF2ng L\xE1 Th\xF4ng",khach:"Kh\xE1ch v\xE0 b\u1EBFp",tum:"\xC1p m\xE1i",san:"S\xE2n th\u01B0\u1EE3ng"},e={};for(let n in i){let s=Wi.lut?.noi[n]?.vt||[0,1.5,12];e[n]={ten:i[n][0],phu:i[n][1],v:s,yaw:Ou(i[n][2]),pitch:Ou(i[n][3])}}return{noi:e,menu:Object.entries(t).map(([n,s])=>({ma:n,nhan:s})),cho:[],cua:[]}},dr=class{constructor(t){this.noi_=t.noi,this.menu=t.menu,this.choNgoi=[],this.cua=[],this.cam={},this.tt="dung",this.cho=null,this.vung="mt",this.sapQua=[],this.dich=null}get nhan(){return this.noi_[this.noi]}_q(){let t=this.cam;t.q=ju(t.yaw,t.pitch)}datTai(t){let e=this.noi_[t];return Object.assign(this.cam,{x:e.v[0],y:e.v[1],z:e.v[2],yaw:e.yaw,pitch:e.pitch}),this.noi=t,this.vung=t=="pho"||t=="cua"?"mt":/^t2/.test(t)?"t2":/^(ngu|khach)/.test(t)?"t3":/^(tum|san)/.test(t)?"t4":"quan",this._q(),!0}update(t,e){let n=this.cam,s=Math.sin(n.yaw+e.xoay),r=Math.cos(n.yaw+e.xoay);return!e.xoay&&!e.cui&&!e.tien&&!e.ngang?!1:(n.yaw+=e.xoay,n.pitch=_r(n.pitch+e.cui,-1.4,1.4),n.x+=(s*e.tien+r*e.ngang)*1.4*t,n.z+=(s*e.ngang-r*e.tien)*1.4*t,this._q(),!0)}diToi(t){return this.datTai(t)}cham(){return null}ngam(){return null}dungDay(){}},st=null,_i=78,ti=78,ei=1,yi=1,Io=1,Ge=!1,be=!0,gc=!1,Mi=(i=_i)=>{let t=Math.sqrt(ei/yi),e=Math.tan(i*Math.PI/360)*.79,n=Math.min(1,1.35/(e*Math.max(t,1/t)));return[e*t*n,e/t*n]},Xi=vi?[[1,4,1,3],[.9,4,1,3],[.8,4,1.15,3],[.8,2,1.3,1.6]]:[[1,4,1,3],[.9,4,1,3],[.8,4,1,3],[.77,2,1.2,1.6]],Yu=vi?10:11.5,xi=vi?0:1,ws=[],Bu=0,Jn=-1,nc=0,pr=0,zu=0,j0=()=>Math.min(devicePixelRatio||1,vi?2.5:2,Math.sqrt((vi?34e5:83e5)/(ei*yi)));function Ku(){Io=0,ei=jn.clientWidth||innerWidth,yi=jn.clientHeight||innerHeight,Vt.co(ei,yi,j0()),be=!0}var mr=()=>Vt.hang.length+(Vt.xep||[]).length+(Vt.dangLam||0),gr=i=>{xi=i,Vt.datNet(Xi[i]),be=!0};function oc(i,t=4){let e=xc(!1),n=Mi();Vt.datNet(Xi[i]);let s=Vt.doGio(()=>Vt.ve(e,n,0,0),t);return Vt.datNet(Xi[xi]),be=!0,s}function _c(){let i=0,t;for(;t=Math.min(oc(i),oc(i)),!(t<=Yu||i==Xi.length-1);i++);return gr(i),t}function t_(i,t){let e=performance.now();if(t){Bu=e,Jn=-1,!mr()&&i<.1&&ws.push(i*1e3);return}if(!(!Ge||e-Bu<350||mr())){if(!pr){Jn<0&&(Jn=0,nc=e),e>=nc&&(oc(Jn)<=Yu||Jn==Xi.length-1?(pr=1,Jn!=xi&&gr(Jn),Jn=-1):(Jn++,nc=e+90)),ws=[];return}!vi&&!zu&&st.vung=="mt"&&Wi.vung.t2&&(zu=1,Vt.napVung("t2").then(()=>Vt.quang()).catch(()=>{})),ws.length>90&&(ws.filter(s=>s>24).length/ws.length>.1&&xi<Xi.length-1&&gr(xi+1),ws=[])}}var wo=0,lc=0,cn=new Set,Ve={tien:0,ngang:0,xoay:0,cui:0,keo:!1,nhanh:!1};function e_(){if(!Vt)return;if(Vt.trangCu){Ge&&(Ge=!1,Po("Nh\xE0 v\u1EEBa c\xF3 b\u1EA3n m\u1EDBi","B\u1EA1n t\u1EA3i l\u1EA1i trang \u0111\u1EC3 xem ti\u1EBFp nh\xE9.","T\u1EA3i l\u1EA1i",()=>location.reload()));return}let i=Ut("goiY");if(!Vt.hong?.size){rc=0,Mo&&(Mo=0,i.classList.remove("co"));return}rc||=wo,!Mo&&wo-rc>2500&&!i.classList.contains("co")&&(Mo=1,i.textContent="M\u1EA1ng \u0111ang y\u1EBFu, ph\u1EA7n c\xF2n thi\u1EBFu s\u1EBD hi\u1EC7n d\u1EA7n",i.classList.add("co"))}function Zu(i){requestAnimationFrame(Zu);let t=_r((i-wo)/1e3,0,.1);wo=i,lc||Ju(t)}function Ju(i){if(gc||!st)return;Io&&Ku();let t=(...h)=>h.some(f=>cn.has(f))?1:0,e=Ne.contains("nham")||Ne.contains("he");Ve.tien=e?0:t("ArrowUp","KeyW")-t("ArrowDown","KeyS"),Ve.ngang=e?0:t("KeyD")-t("KeyA");let n=t("ArrowRight","KeyE")-t("ArrowLeft","KeyQ"),s=t("PageUp")-t("PageDown");hr+=(n*1.35*_i/78-hr)*(1-Math.exp(-i/.09)),ur+=(s*.9-ur)*(1-Math.exp(-i/.09)),!n&&Math.abs(hr)<.002&&(hr=0),!s&&Math.abs(ur)<.002&&(ur=0),Ve.quay=st instanceof dr?0:n,st instanceof dr&&(Ve.xoay+=hr*i),Ve.cui+=ur*i,Ve.keo=!!Qn,Ve.nhanh=cn.has("ShiftLeft")||cn.has("ShiftRight"),Ve.tien&&st.tt=="ngoi"&&st.dungDay(),Ge&&Wi.vung[st.vung]&&!Vt.vung[st.vung]?.vo?(ic||(ic=1,Vt.den(st.vung,st.sapQua),Ut("toi_").classList.add("cho")),$n=Math.min(1,$n+i/.2)):$n>0&&($n=Math.max(0,$n-i/.35),$n||(ic=0,Ut("toi_").classList.remove("cho")));let a=$n>=1?!1:st.update(i,Ve);$n>0&&(a=!0),Ve.xoay=Ve.cui=0,Math.abs(ti-_i)>.02&&(_i+=(ti-_i)*(1-Math.exp(-i/.07)),a=!0);for(let h of st.cua)h.goc!==h._g&&(h._g=h.goc,Vt.gocMo(h.ten,h.goc),a=!0);!Ge&&!$e&&Ne.contains("coanh")&&(As+=i,a=!0);let l=Ge&&!$e&&st.tt=="ngoi"&&n_()=="nam";l&&(As+=i);let o=Math.max(st.chop||0,$n);o!==Vu&&(Vu=o,Ut("toi_").style.opacity=o);let c=!!st.coToiNgay&&!st.chop;if(c!=cc&&(cc=c,nf()),t_(i,a||l),st.luot!==ku&&(ku=st.luot,Ut("goc").style.opacity=(st.luot||0)*.55),(st.noi!=hc||st.tt!=$u||st.cho!=Qu)&&Do(),(st.vung!=bo||st.sapQua!=sc)&&(bo=st.vung,sc=st.sapQua,Ge&&Vt.den(bo,sc)),e_(),!a&&!l&&!be&&!Vt.can()){Xu();return}be=!1,a&&Vt.hang.length&&(yo=i>.02?Math.max(.12,yo*.5):Math.min(1.5,yo+.02)),Vt.ve(xc(l),Mi(),i,Ge?a?yo:5:24),Xu()}var yo=.4,$n=0,ic=0,ku=0,Vu=0,cc=!1,hr=0,ur=0,As=0,hc=null,$u=null,Qu=null,bo=null,sc=null,rc=0,Mo=0,jt={x:0,y:0,z:0,q:[0,0,0,1]},ju=(i,t)=>{let e=-i/2,n=t/2,s=Math.cos(e),r=Math.sin(e),a=Math.cos(n),l=Math.sin(n);return[s*l,r*a,-r*l,s*a]};function xc(i){let t=st.cam;return jt.x=t.x,jt.y=t.y,jt.z=t.z,jt.yaw=t.yaw,jt.pitch=t.pitch,!Ge&&!$e&&(jt.yaw+=.1*Math.sin(As/7),jt.x+=.14*Math.sin(As/7)*Math.cos(t.yaw)),i&&(jt.yaw+=.0022*Math.sin(As/3.1),jt.pitch+=.0042*Math.sin(As/1.5)),jt.q=ju(jt.yaw,jt.pitch),jt}var tf=()=>{let{yaw:i,pitch:t}=jt,e=Math.cos(t),n=Math.sin(t),s=Math.sin(i),r=Math.cos(i);return{r:[r,0,s],u:[-s*n,e,r*n],f:[s*e,n,-r*e]}},n_=()=>st.choNgoi.find(i=>i.ma==st.cho)?.kieu,Ao=()=>st.tt=="ngoi"||st.tt=="ngoixuong",fr=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${i}"/></svg>`,ef={ngoi:fr("M7 12V5.5A1.5 1.5 0 0 1 8.500 4h7A1.500 1.500 0 0 1 17 5.500V12M5 12h14v4H5zM7 16v4M17 16v4"),nam:fr("M3 6v13M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M7 13.200a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z"),dung:fr("M12 20V5M6 11l6-6 6 6"),toi:fr("M5 5l7 7-7 7M13 5l7 7-7 7"),mat:fr("M3 10c2.500 3.300 5.500 5 9 5s6.500-1.700 9-5M6 13.500 4.500 16M12 15v3M18 13.500l1.500 2.500")},Lo=i=>{Rs(),Ut("goiY").classList.remove("co"),uc(st.choNgoi.find(t=>t.ma==i)?.goc||i),st.diToi(i)===!1&&uc(st.noi),be=!0,$e&&Do()},vc=()=>{Rs(),st.dungDay(),be=!0},Eo=[];function i_(){Ne.contains("nham")||(Eo.forEach(clearTimeout),Ne.add("he"),Eo=[setTimeout(()=>Ne.replace("he","nham"),$e?0:900),setTimeout(Rs,$e?4e3:9e3)],Ut("momat").tabIndex=0)}function Rs(){!Ne.contains("nham")&&!Ne.contains("he")||(Eo.forEach(clearTimeout),Ne.remove("nham"),Ne.add("he"),Eo=[setTimeout(()=>Ne.remove("he"),$e?0:1100)],Ut("momat").tabIndex=-1,be=!0)}var Gu="";function nf(){let i=Ao()&&st.choNgoi.find(s=>s.ma==st.cho),t=i?[["dung","\u0110\u1EE9ng d\u1EADy",vc],...i.kieu=="nam"?[["mat","Ch\u1EE3p m\u1EAFt",i_,1]]:[]]:cc?[["toi","T\u1EDBi ngay",()=>{st.toiNgay(),be=!0}]]:st.tt=="dung"||st.tt=="tay"?st.choNgoi.filter(s=>s.goc==st.noi).map(s=>[s.kieu,s.nut,()=>Lo(s.ma)]):[],e=JSON.stringify(t.map(s=>s[1])),n=Ut("viec");if(n.classList.toggle("an",!t.length),!(e==Gu||!t.length)){Gu=e,n.textContent="";for(let[s,r,a,l]of t){let o=document.createElement("button");o.innerHTML=ef[s],o.append(r),o.onclick=a,l&&(o.className="phu"),n.append(o)}}}function uc(i){for(let t of Ut("day").children){let e=t.dataset.id==i;e!=t.hasAttribute("aria-current")&&(e?(t.setAttribute("aria-current","location"),sf(t)):t.removeAttribute("aria-current"))}}var sf=i=>{let t=Ut("day");t.scrollTo({left:i.offsetLeft+i.offsetWidth/2-t.clientWidth/2,behavior:$e?"auto":"smooth"})};function Do(){let i=st.noi!=hc;hc=st.noi,$u=st.tt,Qu=st.cho;let t=Ao()&&st.choNgoi.find(n=>n.ma==st.cho),e=t?{ten:t.ten,phu:t.phu||st.nhan?.ten||""}:st.nhan||{ten:"",phu:""};if(Ut("ten").textContent!=e.ten&&(Ut("ten").textContent=e.ten,Ut("phu").textContent=e.phu),(i&&!st.dich||!st.dich&&st.tt=="dung")&&uc(st.noi),jn.setAttribute("aria-label",`C\u0103n nh\xE0 3D, ${e.ten}. Ph\xEDm tr\xE1i ph\u1EA3i \u0111\u1EC3 nh\xECn quanh, ${t?"ph\xEDm l\xEAn \u0111\u1EC3 \u0111\u1EE9ng d\u1EADy":"ph\xEDm l\xEAn \u0111\u1EC3 \u0111i t\u1EDBi"}.`),nf(),Ne.toggle("coDi",pc&&!$e),i)try{history.replaceState(null,"","#"+st.noi)}catch{}yc()}var rf=[],fc=[],af=0,Ro=null,Hu=0,Wu=null;function s_(){Ut("diem").textContent="",rf=st.choNgoi.map(i=>{let t=document.createElement("div");t.className="diem lam",t.innerHTML=`<button><i class="vong">${ef[i.kieu]}</i><span class="nhan"></span></button>`,t.querySelector(".nhan").textContent=i.nut;let e=t.firstChild;e.setAttribute("aria-label",i.nut+", "+i.ten),e.onclick=()=>{Es||Lo(i.ma)},Ut("diem").append(t);let n=t.querySelector(".nhan");return n.style.transform="translate(-50%,-50%) translate(0,-34px)",t.querySelector(".vong").style.transform="scale(.5)",{c:i,d:t}})}function So(i,t,e){let n=[i[0]-jt.x,i[1]-jt.y,i[2]-jt.z],s=n[0]*t.f[0]+n[1]*t.f[1]+n[2]*t.f[2];return[((n[0]*t.r[0]+n[1]*t.r[1]+n[2]*t.r[2])/s/e[0]*.5+.5)*ei,(.5-(n[0]*t.u[0]+n[1]*t.u[1]+n[2]*t.u[2])/s/e[1]*.5)*yi,s]}function Xu(){let i=tf(),t=Mi();for(let{c:f,d:u}of rf){let m=f.dau,_=Math.hypot(m[0]-jt.x,m[1]-jt.y,m[2]-jt.z),x=So(m,i,t),d=Ge&&!Ao()&&st.tt!="dungday"&&!st.dich&&f.goc==st.noi&&_<7&&_>.7&&x[2]>.3&&x[0]>30&&x[0]<ei-30&&x[1]>60&&x[1]+24<af&&!fc.slice(0,2).some(p=>x[0]>p[0]&&x[0]<p[2]&&x[1]>p[1]-30&&x[1]<p[3]+40);d&&(u.style.transform=`translate(${x[0].toFixed(1)}px,${x[1].toFixed(1)}px)`),u.classList.toggle("co",d)}let e=Ut("vsan"),n=null;if(st.dich)n=st.dich;else if(Ro&&Ge&&!Qn&&!Ao()){if(performance.now()-Hu>60){Hu=performance.now();let f=st.ngam([jt.x,jt.y,jt.z],lf(...Ro));Wu=f&&!f.cho?[f.x,f.y,f.z]:null}n=Wu}if(He.style.cursor=n&&!st.dich?"pointer":"",!n){e.classList.remove("co");return}let s=[n[0],n[1]+.01,n[2]],r=s[0]-jt.x,a=s[2]-jt.z,l=Math.hypot(r,a)||1e-6,o=So(s,i,t);if(o[2]<.35||l<.6){e.classList.remove("co");return}let c=So([s[0]-a/l*.28,s[1],s[2]+r/l*.28],i,t),h=So([s[0]+r/l*.28,s[1],s[2]+a/l*.28],i,t);e.style.transform=`translate(${o[0].toFixed(1)}px,${o[1].toFixed(1)}px) matrix(${[c[0]-o[0],c[1]-o[1],h[0]-o[0],h[1]-o[1]].map(f=>(f/37).toFixed(4)).join()},0,0)`,e.classList.add("co")}function yc(){Ut("tenk").style.maxWidth=Math.max(120,document.querySelector(".phai").getBoundingClientRect().left-32)+"px",fc=[".ten",".phai",".duoi"].map(i=>{let t=document.querySelector(i).getBoundingClientRect();return[t.left-6,t.top-6,t.right+6,t.bottom+6]}),af=fc[2][1]+6,of()}function of(){let i=Ut("day"),t=i.scrollLeft,e=i.scrollWidth-i.clientWidth,n=t>6,s=t<e-6;i.style.setProperty("--t",n?"56px":"0px"),i.style.setProperty("--p",s?"56px":"0px"),Ut("mt").classList.toggle("co",n),Ut("mp").classList.toggle("co",s)}var Qn=null,Es=!1,ln=new Map,Co=i=>{ti=_r(ti*i,38,98),be=!0};He.addEventListener("pointerdown",i=>{i.button>0||(ln.size||(Es=!1,Qn={di:0,t0:performance.now()}),ln.set(i.pointerId,[i.clientX,i.clientY]))});He.addEventListener("pointermove",i=>{i.pointerType=="mouse"&&(Ro=i.target.closest?.("button")?null:[i.clientX,i.clientY]);let t=ln.get(i.pointerId);if(!t)return;let e=[i.clientX,i.clientY];if(ln.size>=2){let[a,l]=[...ln.values()],o=Math.hypot(a[0]-l[0],a[1]-l[1]);ln.set(i.pointerId,e);let[c,h]=[...ln.values()],f=Math.hypot(c[0]-h[0],c[1]-h[1]);o>8&&f>8&&(Co(o/f),_i=ti),Es=!0;return}ln.set(i.pointerId,e);let n=e[0]-t[0],s=e[1]-t[1];if(Qn.di+=Math.abs(n)+Math.abs(s),Qn.di>7&&!Es){Es=!0,He.classList.add("keo");try{He.setPointerCapture(i.pointerId)}catch{}}let r=Mi()[1]*2/yi;Ve.xoay-=n*r,Ve.cui+=s*r});var lf=(i,t)=>{let{r:e,u:n,f:s}=tf(),r=Mi(),a=(i/ei*2-1)*r[0],l=(1-t/yi*2)*r[1],o=[0,1,2].map(h=>s[h]+e[h]*a+n[h]*l),c=Math.hypot(...o);return o.map(h=>h/c)},cf=i=>{i.type=="lostpointercapture"&&i.target!=He||!ln.delete(i.pointerId)||ln.size||(Ge&&i.type=="pointerup"&&!Es&&Qn&&performance.now()-Qn.t0<450&&!i.target.closest?.("button")&&(st.tt=="ngoi"?vc():st.cham([jt.x,jt.y,jt.z],lf(i.clientX,i.clientY))&&Ut("goiY").classList.remove("co"),be=!0),Qn=null,He.classList.remove("keo"))};for(let i of["pointerup","pointercancel","lostpointercapture"])He.addEventListener(i,cf);addEventListener("pointerup",cf);addEventListener("blur",()=>{cn.clear(),ln.clear(),Qn=null,He.classList.remove("keo")});He.addEventListener("pointerleave",()=>{Ro=null});He.addEventListener("contextmenu",i=>i.preventDefault());He.addEventListener("dragstart",i=>i.preventDefault());He.addEventListener("wheel",i=>{i.preventDefault();let t=i.deltaMode==1?18:i.deltaMode==2?300:1,e=i.deltaX*t,n=i.deltaY*t;!i.ctrlKey&&Math.abs(e)>Math.abs(n)?Ve.xoay+=e*Mi()[1]*2/yi:Co(Math.exp(_r(n,-120,120)*(i.ctrlKey?.01:.0014)))},{passive:!1});addEventListener("wheel",i=>{i.ctrlKey&&i.preventDefault()},{passive:!1});Ut("day").addEventListener("wheel",i=>{!i.ctrlKey&&Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Ut("day").scrollLeft+=i.deltaY*(i.deltaMode?18:1))},{passive:!1});{let i=78;addEventListener("gesturestart",t=>{t.preventDefault(),i=ti},{passive:!1}),addEventListener("gesturechange",t=>{t.preventDefault(),ln.size||(ti=_r(i/t.scale,38,98),be=!0)},{passive:!1})}var r_=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown","KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);addEventListener("keydown",i=>{if(!Ge||i.metaKey||i.ctrlKey||i.altKey)return;let t=i.key.startsWith("Arrow")||i.key.startsWith("Page")?i.key:i.code;r_.has(t)?(t.startsWith("Shift")||i.preventDefault(),cn.add(t),/Up$|Down$|KeyW|KeyS/.test(t)&&Ut("goiY").classList.remove("co"),(t=="ArrowUp"||t=="KeyW")&&Rs()):i.key=="+"||i.key=="="?Co(.86):i.key=="-"?Co(1.16):i.key=="Escape"&&!document.fullscreenElement&&(Ne.contains("nham")?Rs():st.tt=="ngoi"&&vc())});addEventListener("keyup",i=>{cn.delete(i.key),cn.delete(i.code)});{let i=Ut("diNut"),t=()=>{cn.delete("ArrowUp"),i.classList.remove("giu")};i.addEventListener("pointerdown",e=>{e.preventDefault();try{i.setPointerCapture(e.pointerId)}catch{}i.classList.add("giu"),Ut("goiY").classList.remove("co"),cn.add("ArrowUp")});for(let e of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(e,t);i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("keydown",e=>{(e.key==" "||e.key=="Enter")&&(e.preventDefault(),cn.add("ArrowUp"))}),i.addEventListener("keyup",t)}Ut("momat").onclick=Rs;{let i=document,t=Ut("full"),e=i.documentElement,n=()=>i.fullscreenElement||i.webkitFullscreenElement,s=()=>{let r=n()?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh";t.title=r,t.setAttribute("aria-label",r),Ut("fullv").setAttribute("d",n()?"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5":"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")};t.hidden=!(i.fullscreenEnabled||i.webkitFullscreenEnabled),t.onclick=()=>{(n()?(i.exitFullscreen||i.webkitExitFullscreen).call(i):(e.requestFullscreen||e.webkitRequestFullscreen).call(e))?.catch?.(()=>{})};for(let r of["fullscreenchange","webkitfullscreenchange"])i.addEventListener(r,s);s()}Ut("day").addEventListener("scroll",of,{passive:!0});Ut("mt").onclick=()=>Ut("day").scrollBy({left:-ei*.6,behavior:$e?"auto":"smooth"});Ut("mp").onclick=()=>Ut("day").scrollBy({left:ei*.6,behavior:$e?"auto":"smooth"});addEventListener("resize",()=>{Io=1});new ResizeObserver(()=>{Io=1,st&&yc()}).observe(jn);var a_=()=>{let i=new URL(location.href);i.searchParams.set("vao",""),i.hash=st?.noi||"",i.href==location.href?location.reload():location.replace(i)};jn.addEventListener("webglcontextlost",i=>{i.preventDefault(),gc=Vt.mat=!0;let t=()=>{document.hidden||(document.removeEventListener("visibilitychange",t),jn.style.visibility="hidden",Po("H\xECnh b\u1ECB ng\u1EAFt gi\u1EEFa ch\u1EEBng","M\xE1y v\u1EEBa thu l\u1EA1i b\u1ED9 nh\u1EDB \u0111\u1ED3 ho\u1EA1. B\u1EA1n b\u1EA5m \u0111\u1EC3 v\xE0o ti\u1EBFp ch\u1ED7 \u0111ang xem.","V\xE0o ti\u1EBFp",a_))};document.addEventListener("visibilitychange",t),setTimeout(t,1200)});document.addEventListener("visibilitychange",()=>{cn.clear(),be=!0});var qu=()=>{!pr&&!mr()&&(_c(),pr=1),Ge=!0,jt.yaw=st.cam.yaw,Ut("mo").classList.add("het"),Ne.remove("bia");for(let i of mc)i.inert=!1;if(be=!0,jn.focus({preventScroll:!0}),bo=st.vung,Vt.den(st.vung,st.sapQua),!$e){let i=Ut("goiY");i.textContent=pc?"Gi\u1EEF n\xFAt m\u0169i t\xEAn \u0111\u1EC3 \u0111i, vu\u1ED1t \u0111\u1EC3 ng\xF3 quanh":"Gi\u1EEF ph\xEDm W \u0111\u1EC3 \u0111i, k\xE9o chu\u1ED9t \u0111\u1EC3 ng\xF3 quanh",setTimeout(()=>i.classList.add("co"),900),setTimeout(()=>i.classList.remove("co"),8e3)}Do()},To=performance.now(),Hi={};(async()=>{for(let e of mc)e.inert=!0;if(Wi.di){let e=async r=>window.MOT?Uint8Array.from(atob(Ut(r).textContent),a=>a.charCodeAt(0)).buffer:(await fetch(r)).arrayBuffer(),[n,s]=await Promise.all(Wi.di.map(e));st=new vo(JSON.parse(new TextDecoder().decode(n)),s)}else st=new dr(Q0());for(let{ma:e,nhan:n}of st.menu){let s=document.createElement("button");s.textContent=n,s.dataset.id=e,s.onclick=()=>Lo(e),s.onfocus=()=>s.matches(":focus-visible")&&sf(s),Ut("day").append(s)}let i=location.hash.slice(1);st.datTai(st.menu.some(e=>e.ma==i)||st.choNgoi.some(e=>e.ma==i)?i:"pho"),st.bao=(e,n)=>{if(e!="ngay")return;let s=st.vung;if(Vt.vung[s]?.xong>1||!Wi.vung[s])return;st.giuToi=!0;let r=setTimeout(()=>Ut("toi_").classList.add("cho"),700);Vt.den(s,st.sapQua),Vt.napVung(s,2,12e5).catch(()=>{}).then(()=>{clearTimeout(r),Ut("toi_").classList.remove("cho"),st.giuToi=!1,be=!0})},s_(),Ku(),requestAnimationFrame(Zu),Hi.di=performance.now()-To,await Vt.moDau(st.vung||"mt"),Hi.nap=performance.now()-To,be=!0,Do(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),Ne.add("coanh"),Hi.xong=performance.now()-To,Hi.tung=Vt.gioMo,Vt.den(st.vung,st.sapQua);{let e=performance.now(),n=Vt.byXong||0,s=vi?2200:4e3;for(;mr();){await new Promise(a=>setTimeout(a,50));let r=performance.now()-e;if(r>s||r>800&&(Vt.byXep-Vt.byXong)/Math.max(1,Vt.byXong-n)*r>s*1.8)break}Hi.cho=performance.now()-e}mr()?gr(xi):(Hi.khung=+_c().toFixed(1),pr=1);let t=Ut("vao");t.disabled=!1,t.textContent="B\u01B0\u1EDBc v\xE0o",t.onclick=qu,t.focus({preventScroll:!0}),dc.has("vao")&&qu(),document.fonts?.ready.then(yc)})().catch(i=>{throw gc||Po("Ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c nh\xE0","M\u1EA1ng ch\u1EADp ch\u1EDDn n\xEAn ch\u01B0a t\u1EA3i xong. B\u1EA1n th\u1EED t\u1EA3i l\u1EA1i trang gi\xFAp nh\xE9.","T\u1EA3i l\u1EA1i",()=>location.reload()),i});window.__nha={may:Vt,T0:To,get di(){return st},MOC:Hi,phim:cn,dat:(i,t,e,n,s=0,r)=>{Object.assign(st.cam,{x:i,y:t,z:e,yaw:n,pitch:s}),r&&(_i=ti=r),st._q?.();let a=st._vung?.(i+5,10-e,t-1.45);a&&a!=Vt.oVung&&Vt.den(a),be=!0},toi:Lo,tk:Mi,fov:i=>{_i=ti=i,be=!0},so:()=>Vt.soLieu(),nac:()=>[xi,xi],doSuc:_c,datCh:gr,CH:Xi,khung:i=>{lc=1,Ju(i)},tha:()=>{lc=0},anh:(i="image/png",t)=>(Vt.ve(xc(!1),Mi(),0,0),jn.toDataURL(i,t)),xem:i=>{Vt.xem=i,be=!0}};
