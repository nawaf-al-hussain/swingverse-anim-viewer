(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const qh="180",Qr={ROTATE:0,DOLLY:1,PAN:2},jr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lm=0,Mu=1,hm=2,Rf=1,um=2,Ss=3,Ls=0,bi=1,mi=2,Ys=0,$r=1,Su=2,wu=3,Eu=4,dm=5,pr=100,fm=101,pm=102,mm=103,gm=104,bm=200,_m=201,xm=202,vm=203,Hl=204,Vl=205,ym=206,Mm=207,Sm=208,wm=209,Em=210,Tm=211,Am=212,Rm=213,Cm=214,Gl=0,Wl=1,jl=2,io=3,ql=4,Xl=5,Kl=6,Yl=7,Cf=0,Lm=1,Pm=2,Zs=0,Dm=1,Im=2,km=3,Nm=4,Um=5,Fm=6,Om=7,Tu="attached",Bm="detached",Lf=300,so=301,ro=302,Zl=303,Jl=304,Mc=306,oo=1e3,Ks=1001,fc=1002,ai=1003,Pf=1004,Oo=1005,Mi=1006,ec=1007,Ts=1008,as=1009,Df=1010,If=1011,Ko=1012,Xh=1013,yr=1014,Gi=1015,ca=1016,Kh=1017,Yh=1018,Yo=1020,kf=35902,Nf=35899,Uf=1021,Ff=1022,Ri=1023,Zo=1026,Jo=1027,Zh=1028,Jh=1029,Of=1030,Qh=1031,$h=1033,tc=33776,nc=33777,ic=33778,sc=33779,Ql=35840,$l=35841,eh=35842,th=35843,nh=36196,ih=37492,sh=37496,rh=37808,oh=37809,ah=37810,ch=37811,lh=37812,hh=37813,uh=37814,dh=37815,fh=37816,ph=37817,mh=37818,gh=37819,bh=37820,_h=37821,xh=36492,vh=36494,yh=36495,Mh=36283,Sh=36284,wh=36285,Eh=36286,zm=2200,Bf=2201,Hm=2202,Qo=2300,$o=2301,Ic=2302,qr=2400,Xr=2401,pc=2402,eu=2500,Vm=2501,Gm=0,zf=1,Th=2,Wm=3200,jm=3201,Hf=0,qm=1,ws="",Gn="srgb",li="srgb-linear",mc="linear",un="srgb",wr=7680,Au=519,Xm=512,Km=513,Ym=514,Vf=515,Zm=516,Jm=517,Qm=518,$m=519,Ah=35044,Ru=35048,Cu="300 es",ss=2e3,gc=2001;class tr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lu=1234567;const jo=Math.PI/180,ao=180/Math.PI;function ji(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function tu(i,e){return(i%e+e)%e}function e1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t1(i,e,t){return i!==e?(t-i)/(e-i):0}function qo(i,e,t){return(1-t)*i+t*e}function n1(i,e,t,n){return qo(i,e,1-Math.exp(-t*n))}function i1(i,e=1){return e-Math.abs(tu(i,e*2)-e)}function s1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function a1(i,e){return i+Math.random()*(e-i)}function c1(i){return i*(.5-Math.random())}function l1(i){i!==void 0&&(Lu=i);let e=Lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h1(i){return i*jo}function u1(i){return i*ao}function d1(i){return(i&i-1)===0&&i!==0}function f1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function p1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m1(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const la={DEG2RAD:jo,RAD2DEG:ao,generateUUID:ji,clamp:Ft,euclideanModulo:tu,mapLinear:e1,inverseLerp:t1,lerp:qo,damp:n1,pingpong:i1,smoothstep:s1,smootherstep:r1,randInt:o1,randFloat:a1,randFloatSpread:c1,seededRandom:l1,degToRad:h1,radToDeg:u1,isPowerOfTwo:d1,ceilPowerOfTwo:f1,floorPowerOfTwo:p1,setQuaternionFromProperEuler:m1,normalize:on,denormalize:Hi};class wt{constructor(e=0,t=0){wt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],p=r[o+1],m=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=b;return}if(u!==b||c!==d||l!==p||h!==m){let g=1-a;const f=c*d+l*p+h*m+u*b,w=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const S=Math.sqrt(M),y=Math.atan2(S,f*w);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S}const _=a*w;if(c=c*g+d*_,l=l*g+p*_,h=h*g+m*_,u=u*g+b*_,g===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-a*p,e[t+2]=l*m+h*p+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{constructor(e=0,t=0,n=0){te.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kc=new te,Pu=new yn;class Ut{constructor(e,t,n,s,r,o,a,c,l){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],b=s[0],g=s[3],f=s[6],w=s[1],M=s[4],_=s[7],S=s[2],y=s[5],R=s[8];return r[0]=o*b+a*w+c*S,r[3]=o*g+a*M+c*y,r[6]=o*f+a*_+c*R,r[1]=l*b+h*w+u*S,r[4]=l*g+h*M+u*y,r[7]=l*f+h*_+u*R,r[2]=d*b+p*w+m*S,r[5]=d*g+p*M+m*y,r[8]=d*f+p*_+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,m=t*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/m;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nc=new Ut;function Gf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function g1(){const i=ea("canvas");return i.style.display="block",i}const Du={};function ta(i){i in Du||(Du[i]=!0,console.warn(i))}function b1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Iu=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _1(){const i={enabled:!0,workingColorSpace:li,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===un&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===un&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?mc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ta("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ta("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[li]:{primaries:e,whitePoint:n,transfer:mc,toXYZ:Iu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:n,transfer:un,toXYZ:Iu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),i}const Kt=_1();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Er;class x1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=ea("canvas")),Er.width=e.width,Er.height=e.height;const s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let v1=0;class nu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?x1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let y1=0;const Fc=new te;class In extends tr{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,n=Ks,s=Ks,r=Mi,o=Ts,a=Ri,c=as,l=In.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=ji(),this.name="",this.source=new nu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oo:e.x=e.x-Math.floor(e.x);break;case Ks:e.x=e.x<0?0:1;break;case fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oo:e.y=e.y-Math.floor(e.y);break;case Ks:e.y=e.y<0?0:1;break;case fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Lf;In.DEFAULT_ANISOTROPY=1;class Wt{constructor(e=0,t=0,n=0,s=1){Wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],b=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,_=(p+1)/2,S=(f+1)/2,y=(h+d)/4,R=(u+b)/4,C=(m+g)/4;return M>_&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=y/n,r=R/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=y/s,r=C/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=C/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-b)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class M1 extends tr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new In(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends M1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Wf extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class S1 extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qi{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),xa.subVectors(this.max,Mo),Tr.subVectors(e.a,Mo),Ar.subVectors(e.b,Mo),Rr.subVectors(e.c,Mo),ks.subVectors(Ar,Tr),Ns.subVectors(Rr,Ar),rr.subVectors(Tr,Rr);let t=[0,-ks.z,ks.y,0,-Ns.z,Ns.y,0,-rr.z,rr.y,ks.z,0,-ks.x,Ns.z,0,-Ns.x,rr.z,0,-rr.x,-ks.y,ks.x,0,-Ns.y,Ns.x,0,-rr.y,rr.x,0];return!Oc(t,Tr,Ar,Rr,xa)||(t=[1,0,0,0,1,0,0,0,1],!Oc(t,Tr,Ar,Rr,xa))?!1:(va.crossVectors(ks,Ns),t=[va.x,va.y,va.z],Oc(t,Tr,Ar,Rr,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ps=[new te,new te,new te,new te,new te,new te,new te,new te],ki=new te,_a=new qi,Tr=new te,Ar=new te,Rr=new te,ks=new te,Ns=new te,rr=new te,Mo=new te,xa=new te,va=new te,or=new te;function Oc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){or.fromArray(i,r);const a=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),h=n.dot(or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const w1=new qi,So=new te,Bc=new te;class cs{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):w1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);const t=So.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Bc)),this.expandByPoint(So.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ms=new te,zc=new te,ya=new te,Us=new te,Hc=new te,Ma=new te,Vc=new te;class ha{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zc.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(zc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=Us.dot(this.direction),c=-Us.dot(ya),l=Us.lengthSq(),h=Math.abs(1-o*o);let u,d,p,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const b=1/h;u*=b,d*=b,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(ya,d),p}intersectSphere(e,t){ms.subVectors(e.center,this.origin);const n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,s,r){Hc.subVectors(t,e),Ma.subVectors(n,e),Vc.crossVectors(Hc,Ma);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,e);const c=a*this.direction.dot(Ma.crossVectors(Us,Ma));if(c<0)return null;const l=a*this.direction.dot(Hc.cross(Us));if(l<0||c+l>o)return null;const h=-a*Us.dot(Vc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,n,s,r,o,a,c,l,h,u,d,p,m,b,g){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,p,m,b,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,p,m,b,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=b,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,p=o*u,m=a*h,b=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-b*l,t[9]=-a*c,t[2]=b-d*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,p=c*u,m=l*h,b=l*u;t[0]=d+b*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=b+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,p=c*u,m=l*h,b=l*u;t[0]=d-b*a,t[4]=-o*u,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=b-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,p=o*u,m=a*h,b=a*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,m=a*c,b=a*l;t[0]=c*h,t[4]=b-d*u,t[8]=m*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-b*u}else if(e.order==="XZY"){const d=o*c,p=o*l,m=a*c,b=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=o*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=a*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E1,e,T1)}lookAt(e,t,n){const s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Fs.crossVectors(n,vi),Fs.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Fs.crossVectors(n,vi)),Fs.normalize(),Sa.crossVectors(vi,Fs),s[0]=Fs.x,s[4]=Sa.x,s[8]=vi.x,s[1]=Fs.y,s[5]=Sa.y,s[9]=vi.y,s[2]=Fs.z,s[6]=Sa.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],b=n[6],g=n[10],f=n[14],w=n[3],M=n[7],_=n[11],S=n[15],y=s[0],R=s[4],C=s[8],v=s[12],x=s[1],T=s[5],D=s[9],L=s[13],P=s[2],N=s[6],U=s[10],Y=s[14],F=s[3],Q=s[7],ie=s[11],se=s[15];return r[0]=o*y+a*x+c*P+l*F,r[4]=o*R+a*T+c*N+l*Q,r[8]=o*C+a*D+c*U+l*ie,r[12]=o*v+a*L+c*Y+l*se,r[1]=h*y+u*x+d*P+p*F,r[5]=h*R+u*T+d*N+p*Q,r[9]=h*C+u*D+d*U+p*ie,r[13]=h*v+u*L+d*Y+p*se,r[2]=m*y+b*x+g*P+f*F,r[6]=m*R+b*T+g*N+f*Q,r[10]=m*C+b*D+g*U+f*ie,r[14]=m*v+b*L+g*Y+f*se,r[3]=w*y+M*x+_*P+S*F,r[7]=w*R+M*T+_*N+S*Q,r[11]=w*C+M*D+_*U+S*ie,r[15]=w*v+M*L+_*Y+S*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],b=e[7],g=e[11],f=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+b*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+g*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],b=e[13],g=e[14],f=e[15],w=u*g*l-b*d*l+b*c*p-a*g*p-u*c*f+a*d*f,M=m*d*l-h*g*l-m*c*p+o*g*p+h*c*f-o*d*f,_=h*b*l-m*u*l+m*a*p-o*b*p-h*a*f+o*u*f,S=m*u*c-h*b*c-m*a*d+o*b*d+h*a*g-o*u*g,y=t*w+n*M+s*_+r*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/y;return e[0]=w*R,e[1]=(b*d*r-u*g*r-b*s*p+n*g*p+u*s*f-n*d*f)*R,e[2]=(a*g*r-b*c*r+b*s*l-n*g*l-a*s*f+n*c*f)*R,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*R,e[4]=M*R,e[5]=(h*g*r-m*d*r+m*s*p-t*g*p-h*s*f+t*d*f)*R,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*f-t*c*f)*R,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*p+t*c*p)*R,e[8]=_*R,e[9]=(m*u*r-h*b*r-m*n*p+t*b*p+h*n*f-t*u*f)*R,e[10]=(o*b*r-m*a*r+m*n*l-t*b*l-o*n*f+t*a*f)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*R,e[12]=S*R,e[13]=(h*b*s-m*u*s+m*n*d-t*b*d-h*n*g+t*u*g)*R,e[14]=(m*a*s-o*b*s-m*n*c+t*b*c+o*n*g-t*a*g)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,m=r*u,b=o*h,g=o*u,f=a*u,w=c*l,M=c*h,_=c*u,S=n.x,y=n.y,R=n.z;return s[0]=(1-(b+f))*S,s[1]=(p+_)*S,s[2]=(m-M)*S,s[3]=0,s[4]=(p-_)*y,s[5]=(1-(d+f))*y,s[6]=(g+w)*y,s[7]=0,s[8]=(m+M)*R,s[9]=(g-w)*R,s[10]=(1-(d+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Cr.set(s[0],s[1],s[2]).length();const o=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ni.copy(this);const l=1/r,h=1/o,u=1/a;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,t.setFromRotationMatrix(Ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ss,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s);let m,b;if(c)m=r/(o-r),b=o*r/(o-r);else if(a===ss)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===gc)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ss,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s);let m,b;if(c)m=1/(o-r),b=o/(o-r);else if(a===ss)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===gc)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Cr=new te,Ni=new Mt,E1=new te(0,0,0),T1=new te(1,1,1),Fs=new te,Sa=new te,vi=new te,Nu=new Mt,Uu=new yn;class Ci{constructor(e=0,t=0,n=0,s=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class jf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let A1=0;const Fu=new te,Lr=new yn,gs=new Mt,wa=new te,wo=new te,R1=new te,C1=new yn,Ou=new te(1,0,0),Bu=new te(0,1,0),zu=new te(0,0,1),Hu={type:"added"},L1={type:"removed"},Pr={type:"childadded",child:null},Gc={type:"childremoved",child:null};class Mn extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mn.DEFAULT_UP.clone();const e=new te,t=new Ci,n=new yn,s=new te(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ut}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(wo,wa,this.up):gs.lookAt(wa,wo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(gs),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L1),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,R1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,C1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Mn.DEFAULT_UP=new te(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ui=new te,bs=new te,Wc=new te,_s=new te,Dr=new te,Ir=new te,Vu=new te,jc=new te,qc=new te,Xc=new te,Kc=new Wt,Yc=new Wt,Zc=new Wt;class Vi{constructor(e=new te,t=new te,n=new te){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ui.subVectors(e,t),s.cross(Ui);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ui.subVectors(s,t),bs.subVectors(n,t),Wc.subVectors(e,t);const o=Ui.dot(Ui),a=Ui.dot(bs),c=Ui.dot(Wc),l=bs.dot(bs),h=bs.dot(Wc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,_s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_s.x),c.addScaledVector(o,_s.y),c.addScaledVector(a,_s.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),Kc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(e,t,n,s){return Ui.subVectors(n,t),bs.subVectors(e,t),Ui.cross(bs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Ui.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Vi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Dr.subVectors(s,n),Ir.subVectors(r,n),jc.subVectors(e,n);const c=Dr.dot(jc),l=Ir.dot(jc);if(c<=0&&l<=0)return t.copy(n);qc.subVectors(e,s);const h=Dr.dot(qc),u=Ir.dot(qc);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Dr,o);Xc.subVectors(e,r);const p=Dr.dot(Xc),m=Ir.dot(Xc);if(m>=0&&p<=m)return t.copy(r);const b=p*l-c*m;if(b<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ir,a);const g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Vu.subVectors(r,s),a=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Vu,a);const f=1/(g+b+d);return o=b*f,a=d*f,t.copy(n).addScaledVector(Dr,o).addScaledVector(Ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Kt.workingColorSpace){if(e=tu(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){const n=qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return Kt.workingToColorSpace(Yn.copy(this),e),Math.round(Ft(Yn.r*255,0,255))*65536+Math.round(Ft(Yn.g*255,0,255))*256+Math.round(Ft(Yn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(Yn.copy(this),t);const n=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=Gn){Kt.workingToColorSpace(Yn.copy(this),e);const t=Yn.r,n=Yn.g,s=Yn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+t,Os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Os),e.getHSL(Ea);const n=qo(Os.h,Ea.h,t),s=qo(Os.s,Ea.s,t),r=qo(Os.l,Ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yn=new Et;Et.NAMES=qf;let P1=0;class os extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=$r,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Vl,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(n.blending=this.blending),this.side!==Ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hl&&(n.blendSrc=this.blendSrc),this.blendDst!==Vl&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class br extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rn=new te,Ta=new wt;let D1=0;class kn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ah&&(e.usage=this.usage),e}}class iu extends kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xf extends kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ci extends kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let I1=0;const Ei=new Mt,Qc=new Mn,kr=new te,yi=new qi,Eo=new qi,Bn=new te;class ui extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gf(e)?Xf:iu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ci(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(yi.min,Eo.min),yi.expandByPoint(Bn),Bn.addVectors(yi.max,Eo.max),yi.expandByPoint(Bn)):(yi.expandByPoint(Eo.min),yi.expandByPoint(Eo.max))}yi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Bn.fromBufferAttribute(a,l),c&&(kr.fromBufferAttribute(e,l),Bn.add(kr)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new te,c[C]=new te;const l=new te,h=new te,u=new te,d=new wt,p=new wt,m=new wt,b=new te,g=new te;function f(C,v,x){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,v),m.fromBufferAttribute(r,x),h.sub(l),u.sub(l),p.sub(d),m.sub(d);const T=1/(p.x*m.y-m.x*p.y);isFinite(T)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(T),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(T),a[C].add(b),a[v].add(b),a[x].add(b),c[C].add(g),c[v].add(g),c[x].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,v=w.length;C<v;++C){const x=w[C],T=x.start,D=x.count;for(let L=T,P=T+D;L<P;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new te,_=new te,S=new te,y=new te;function R(C){S.fromBufferAttribute(s,C),y.copy(S);const v=a[C];M.copy(v),M.sub(S.multiplyScalar(S.dot(v))).normalize(),_.crossVectors(y,v);const T=_.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,T)}for(let C=0,v=w.length;C<v;++C){const x=w[C],T=x.start,D=x.count;for(let L=T,P=T+D;L<P;L+=3)R(e.getX(L+0)),R(e.getX(L+1)),R(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new te,r=new te,o=new te,a=new te,c=new te,l=new te,h=new te,u=new te;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let p=0,m=0;for(let b=0,g=c.length;b<g;b++){a.isInterleavedBufferAttribute?p=c[b]*a.data.stride+a.offset:p=c[b]*h;for(let f=0;f<h;f++)d[m++]=l[p++]}return new kn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ui,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gu=new Mt,ar=new ha,Aa=new cs,Wu=new te,Ra=new te,Ca=new te,La=new te,$c=new te,Pa=new te,ju=new te,Da=new te;class gi extends Mn{constructor(e=new ui,t=new br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&($c.fromBufferAttribute(u,e),o?Pa.addScaledVector($c,h):Pa.addScaledVector($c.sub(t),h))}t.add(Pa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(Aa.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Aa,Wu)===null||ar.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Gu.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){const g=d[m],f=o[g.materialIndex],w=Math.max(g.start,p.start),M=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=w,S=M;_<S;_+=3){const y=a.getX(_),R=a.getX(_+1),C=a.getX(_+2);s=Ia(this,f,e,n,l,h,u,y,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let g=m,f=b;g<f;g+=3){const w=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);s=Ia(this,o,e,n,l,h,u,w,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,b=d.length;m<b;m++){const g=d[m],f=o[g.materialIndex],w=Math.max(g.start,p.start),M=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=w,S=M;_<S;_+=3){const y=_,R=_+1,C=_+2;s=Ia(this,f,e,n,l,h,u,y,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let g=m,f=b;g<f;g+=3){const w=g,M=g+1,_=g+2;s=Ia(this,o,e,n,l,h,u,w,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function k1(i,e,t,n,s,r,o,a){let c;if(e.side===bi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ls,a),c===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Da);return l<t.near||l>t.far?null:{distance:l,point:Da.clone(),object:i}}function Ia(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ra),i.getVertexPosition(c,Ca),i.getVertexPosition(l,La);const h=k1(i,e,t,n,Ra,Ca,La,ju);if(h){const u=new te;Vi.getBarycoord(ju,Ra,Ca,La,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,c,l,u,new wt)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,c,l,u,new wt)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,c,l,u,new te),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new te,materialIndex:0};Vi.getNormal(Ra,Ca,La,d.normal),h.face=d,h.barycoord=u}return h}class ua extends ui{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ci(l,3)),this.setAttribute("normal",new ci(h,3)),this.setAttribute("uv",new ci(u,2));function m(b,g,f,w,M,_,S,y,R,C,v){const x=_/R,T=S/C,D=_/2,L=S/2,P=y/2,N=R+1,U=C+1;let Y=0,F=0;const Q=new te;for(let ie=0;ie<U;ie++){const se=ie*T-L;for(let ge=0;ge<N;ge++){const we=ge*x-D;Q[b]=we*w,Q[g]=se*M,Q[f]=P,l.push(Q.x,Q.y,Q.z),Q[b]=0,Q[g]=0,Q[f]=y>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(ge/R),u.push(1-ie/C),Y+=1}}for(let ie=0;ie<C;ie++)for(let se=0;se<R;se++){const ge=d+se+N*ie,we=d+se+N*(ie+1),V=d+(se+1)+N*(ie+1),X=d+(se+1)+N*ie;c.push(ge,we,X),c.push(we,V,X),F+=6}a.addGroup(p,F,v),p+=F,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function co(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ni(i){const e={};for(let t=0;t<i.length;t++){const n=co(i[t]);for(const s in n)e[s]=n[s]}return e}function N1(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Kt.workingColorSpace}const U1={clone:co,merge:ni};var F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=N1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Yf extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ss,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new te,qu=new wt,Xu=new wt;class si extends Yf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Xu),t.subVectors(Xu,qu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Nr=-90,Ur=1;class B1 extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new si(Nr,Ur,e,t);s.layers=this.layers,this.add(s);const r=new si(Nr,Ur,e,t);r.layers=this.layers,this.add(r);const o=new si(Nr,Ur,e,t);o.layers=this.layers,this.add(o);const a=new si(Nr,Ur,e,t);a.layers=this.layers,this.add(a);const c=new si(Nr,Ur,e,t);c.layers=this.layers,this.add(c);const l=new si(Nr,Ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ss)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Zf extends In{constructor(e=[],t=so,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class z1 extends Mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ua(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bi,blending:Ys});r.uniforms.tEquirect.value=t;const o=new gi(s,r),a=t.minFilter;return t.minFilter===Ts&&(t.minFilter=Mi),new B1(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Wi extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const H1={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,n),f=this._getHandJoint(l,b);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class su{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(e),this.near=t,this.far=n}clone(){return new su(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class V1 extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class G1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ah,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ei=new te;class ru{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=on(t,this.array),n=on(n,this.array),s=on(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=on(t,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ru(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ku=new te,Yu=new Wt,Zu=new Wt,W1=new te,Ju=new Mt,ka=new te,tl=new cs,Qu=new Mt,nl=new ha;class Jf extends gi{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new Mt,this.bindMatrixInverse=new Mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cs),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingSphere.expandByPoint(ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(s),e.ray.intersectsSphere(tl)!==!1&&(Qu.copy(s).invert(),nl.copy(e.ray).applyMatrix4(Qu),!(this.boundingBox!==null&&nl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Yu.fromBufferAttribute(s.attributes.skinIndex,e),Zu.fromBufferAttribute(s.attributes.skinWeight,e),Ku.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Zu.getComponent(r);if(o!==0){const a=Yu.getComponent(r);Ju.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(W1.copy(Ku).applyMatrix4(Ju),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Qf extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $f extends In{constructor(e=null,t=1,n=1,s,r,o,a,c,l=ai,h=ai,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $u=new Mt,j1=new Mt;class Sc{constructor(e=[],t=[]){this.uuid=ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:j1;$u.multiplyMatrices(a,t[r]),$u.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Sc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new $f(t,e,e,Ri,Gi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Qf),this.bones.push(o),this.boneInverses.push(new Mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Rh extends kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fr=new Mt,ed=new Mt,Na=[],td=new qi,q1=new Mt,To=new gi,Ao=new cs;class X1 extends gi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),td.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(td)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Ao.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),e.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),ed.multiplyMatrices(n,Fr),To.matrixWorld=ed,To.raycast(e,Na);for(let o=0,a=Na.length;o<a;o++){const c=Na[o];c.instanceId=r,c.object=this,t.push(c)}Na.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $f(new Float32Array(s*this.count),s,this.count,Zh,Gi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const il=new te,K1=new te,Y1=new Ut;class Xs{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=il.subVectors(n,t).cross(K1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Y1.getNormalMatrix(e),s=this.coplanarPoint(il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new cs,Z1=new wt(.5,.5),Ua=new te;class ou{constructor(e=new Xs,t=new Xs,n=new Xs,s=new Xs,r=new Xs,o=new Xs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ss,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],b=r[9],g=r[10],f=r[11],w=r[12],M=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,p-h,f-m,S-w).normalize(),s[1].setComponents(l+o,p+h,f+m,S+w).normalize(),s[2].setComponents(l+a,p+u,f+b,S+M).normalize(),s[3].setComponents(l-a,p-u,f-b,S-M).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,p-d,f-g,S-_).normalize();else if(s[4].setComponents(l-c,p-d,f-g,S-_).normalize(),t===ss)s[5].setComponents(l+c,p+d,f+g,S+_).normalize();else if(t===gc)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);const t=Z1.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wc extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const bc=new te,_c=new te,nd=new Mt,Ro=new ha,Fa=new cs,sl=new te,id=new te;class au extends Mn{constructor(e=new ui,t=new wc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bc.fromBufferAttribute(t,s-1),_c.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bc.distanceTo(_c);e.setAttribute("lineDistance",new ci(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;nd.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(nd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let b=p,g=m-1;b<g;b+=l){const f=h.getX(b),w=h.getX(b+1),M=Oa(this,e,Ro,c,f,w,b);M&&t.push(M)}if(this.isLineLoop){const b=h.getX(m-1),g=h.getX(p),f=Oa(this,e,Ro,c,b,g,m-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let b=p,g=m-1;b<g;b+=l){const f=Oa(this,e,Ro,c,b,b+1,b);f&&t.push(f)}if(this.isLineLoop){const b=Oa(this,e,Ro,c,m-1,p,m-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Oa(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(bc.fromBufferAttribute(a,s),_c.fromBufferAttribute(a,r),t.distanceSqToSegment(bc,_c,sl,id)>n)return;sl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(sl);if(!(l<e.near||l>e.far))return{distance:l,point:id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const sd=new te,rd=new te;class cu extends au{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sd.fromBufferAttribute(t,s),rd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sd.distanceTo(rd);e.setAttribute("lineDistance",new ci(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class J1 extends au{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ep extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const od=new Mt,Ch=new ha,Ba=new cs,za=new te;class Q1 extends Mn{constructor(e=new ui,t=new ep){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;od.copy(s).invert(),Ch.copy(e.ray).applyMatrix4(od);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=d,b=p;m<b;m++){const g=l.getX(m);za.fromBufferAttribute(u,g),ad(za,g,c,s,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,b=p;m<b;m++)za.fromBufferAttribute(u,m),ad(za,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ad(i,e,t,n,s,r,o){const a=Ch.distanceSqToPoint(i);if(a<t){const c=new te;Ch.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class tp extends In{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class np extends In{constructor(e,t,n=yr,s,r,o,a=ai,c=ai,l,h=Zo,u=1){if(h!==Zo&&h!==Jo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ip extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $1{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new wt:new te);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new te,s=[],r=[],o=[],a=new te,c=new Mt;for(let p=0;p<=e;p++){const m=p/e;s[p]=this.getTangentAt(m,new te)}r[0]=new te,o[0]=new te;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ft(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ft(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function lu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Ha=new te,rl=new lu,ol=new lu,al=new lu;class e0 extends $1{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new te){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),l=Ha);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),p),b=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),rl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,b,g),ol.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,b,g),al.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ol.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),al.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(rl.calc(c),ol.calc(c),al.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new te().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function t0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=sp(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=o0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const p=i[d],m=i[d+1];p<a&&(a=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return na(r,o,t,a,c,l,0),o}function sp(i,e,t,n,s){let r;if(s===b0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=cd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=cd(o/n|0,i[o],i[o+1],r);return r&&lo(r,r.next)&&(sa(r),r=r.next),r}function Sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lo(t,t.next)||wn(t.prev,t,t.next)===0)){if(sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function na(i,e,t,n,s,r,o){if(!i)return;!o&&r&&u0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?i0(i,n,s,r):n0(i)){e.push(c.i,i.i,l.i),sa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=s0(Sr(i),e),na(i,e,t,n,s,r,2)):o===2&&r0(i,e,t,n,s,r):na(Sr(i),e,t,n,s,r,1);break}}}function n0(i){const e=i.prev,t=i,n=i.next;if(wn(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Bo(s,a,r,c,o,l,m.x,m.y)&&wn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function i0(i,e,t,n){const s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),m=Math.min(h,u,d),b=Math.max(a,c,l),g=Math.max(h,u,d),f=Lh(p,m,e,t,n),w=Lh(b,g,e,t,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=f&&_&&_.z<=w;){if(M.x>=p&&M.x<=b&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Bo(a,h,c,u,l,d,M.x,M.y)&&wn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Bo(a,h,c,u,l,d,_.x,_.y)&&wn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=b&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Bo(a,h,c,u,l,d,M.x,M.y)&&wn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=w;){if(_.x>=p&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Bo(a,h,c,u,l,d,_.x,_.y)&&wn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function s0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!lo(n,s)&&op(n,t,t.next,s)&&ia(n,s)&&ia(s,n)&&(e.push(n.i,t.i,s.i),sa(t),sa(t.next),t=i=s),t=t.next}while(t!==i);return Sr(t)}function r0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&p0(o,a)){let c=ap(o,a);o=Sr(o,o.next),c=Sr(c,c.next),na(o,e,t,n,s,r,0),na(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function o0(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=sp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(f0(l))}s.sort(a0);for(let r=0;r<s.length;r++)t=c0(s[r],t);return t}function a0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function c0(i,e){const t=l0(i,e);if(!t)return e;const n=ap(t,i);return Sr(n,n.next),Sr(t,t.next)}function l0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(lo(i,t))return t;do{if(lo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&rp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);ia(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&h0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function h0(i,e){return wn(i.prev,i,e.prev)<0&&wn(e.next,i,i.next)<0}function u0(i,e,t,n){let s=i;do s.z===0&&(s.z=Lh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d0(s)}function d0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function f0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Bo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&rp(i,e,t,n,s,r,o,a)}function p0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!m0(i,e)&&(ia(i,e)&&ia(e,i)&&g0(i,e)&&(wn(i.prev,i,e.prev)||wn(i,e.prev,e))||lo(i,e)&&wn(i.prev,i,i.next)>0&&wn(e.prev,e,e.next)>0)}function wn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lo(i,e){return i.x===e.x&&i.y===e.y}function op(i,e,t,n){const s=Ga(wn(i,e,t)),r=Ga(wn(i,e,n)),o=Ga(wn(t,n,i)),a=Ga(wn(t,n,e));return!!(s!==r&&o!==a||s===0&&Va(i,t,e)||r===0&&Va(i,n,e)||o===0&&Va(t,i,n)||a===0&&Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function m0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&op(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ia(i,e){return wn(i.prev,i,i.next)<0?wn(i,e,i.next)>=0&&wn(i,i.prev,e)>=0:wn(i,e,i.prev)<0||wn(i,i.next,e)<0}function g0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ap(i,e){const t=Ph(i.i,i.x,i.y),n=Ph(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cd(i,e,t,n){const s=Ph(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class _0{static triangulate(e,t,n=2){return t0(e,t,n)}}class hu{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return hu.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ld(e),hd(n,e);let o=e.length;t.forEach(ld);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,hd(n,t[c]);const a=_0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function ld(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ec extends ui{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,p=[],m=[],b=[],g=[];for(let f=0;f<h;f++){const w=f*d-o;for(let M=0;M<l;M++){const _=M*u-r;m.push(_,-w,0),b.push(0,0,1),g.push(M/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){const M=w+l*f,_=w+l*(f+1),S=w+1+l*(f+1),y=w+1+l*f;p.push(M,_,y),p.push(_,S,y)}this.setIndex(p),this.setAttribute("position",new ci(m,3)),this.setAttribute("normal",new ci(b,3)),this.setAttribute("uv",new ci(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ec(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tc extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hf,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ls extends Tc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class x0 extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class v0 extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function M0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ud(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function cp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class da{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class S0 extends da{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qr,endingEnd:qr}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xr:r=e,a=2*t-n;break;case pc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xr:o=e,c=2*n-t;break;case pc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),b=m*m,g=b*m,f=-d*g+2*d*b-d*m,w=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,M=(-1-p)*g+(1.5+p)*b+.5*m,_=p*g-p*b;for(let S=0;S!==a;++S)r[S]=f*o[h+S]+w*o[l+S]+M*o[c+S]+_*o[u+S];return r}}class lp extends da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}}class w0 extends da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Xi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new w0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new S0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qo:t=this.InterpolantFactoryMethodDiscrete;break;case $o:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&y0(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ic,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{const u=a*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){const b=t[u+m];if(b!==t[d+m]||b!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Xi.prototype.ValueTypeName="";Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=$o;class mo extends Xi{constructor(e,t,n){super(e,t,n)}}mo.prototype.ValueTypeName="bool";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=Qo;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;class hp extends Xi{constructor(e,t,n,s){super(e,t,n,s)}}hp.prototype.ValueTypeName="color";class ho extends Xi{constructor(e,t,n,s){super(e,t,n,s)}}ho.prototype.ValueTypeName="number";class E0 extends da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let h=l+a;l!==h;l+=4)yn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Js extends Xi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new E0(this.times,this.values,this.getValueSize(),e)}}Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;class go extends Xi{constructor(e,t,n){super(e,t,n)}}go.prototype.ValueTypeName="string";go.prototype.ValueBufferType=Array;go.prototype.DefaultInterpolation=Qo;go.prototype.InterpolantFactoryMethodLinear=void 0;go.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends Xi{constructor(e,t,n,s){super(e,t,n,s)}}Qs.prototype.ValueTypeName="vector";class xc{constructor(e="",t=-1,n=[],s=eu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ji(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(A0(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Xi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=M0(c);c=ud(c,1,h),l=ud(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ho(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,p,m,b){if(p.length!==0){const g=[],f=[];cp(p,g,f,m),g.length!==0&&b.push(new u(d,g,f))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const p={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let b=0;b<d[m].morphTargets.length;b++)p[d[m].morphTargets[b]]=-1;for(const b in p){const g=[],f=[];for(let w=0;w!==d[m].morphTargets.length;++w){const M=d[m];g.push(M.time),f.push(M.morphTarget===b?1:0)}s.push(new ho(".morphTargetInfluence["+b+"]",g,f))}c=p.length*o}else{const p=".bones["+t[u].name+"]";n(Qs,p+".position",d,"pos",s),n(Js,p+".quaternion",d,"rot",s),n(Qs,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function T0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ho;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return hp;case"quaternion":return Js;case"bool":case"boolean":return mo;case"string":return go}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function A0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=T0(i.type);if(i.times===void 0){const t=[],n=[];cp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const As={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class R0{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const C0=new R0;class bo{constructor(e){this.manager=e!==void 0?e:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}bo.DEFAULT_MATERIAL_NAME="__DEFAULT";const xs={};class L0 extends Error{constructor(e,t){super(e),this.response=t}}class up extends bo{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=As.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(xs[e]!==void 0){xs[e].push({onLoad:t,onProgress:n,onError:s});return}xs[e]=[],xs[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=xs[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0;let b=0;const g=new ReadableStream({start(f){w();function w(){u.read().then(({done:M,value:_})=>{if(M)f.close();else{b+=_.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:p});for(let y=0,R=h.length;y<R;y++){const C=h[y];C.onProgress&&C.onProgress(S)}f.enqueue(_),w()}},M=>{f.error(M)})}}});return new Response(g)}else throw new L0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(m=>p.decode(m))}}}).then(l=>{As.add(`file:${e}`,l);const h=xs[e];delete xs[e];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{const h=xs[e];if(h===void 0)throw this.manager.itemError(e),l;delete xs[e];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Or=new WeakMap;class P0 extends bo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=As.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Or.get(o);u===void 0&&(u=[],Or.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=ea("img");function c(){h(),t&&t(this);const u=Or.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),As.remove(`image:${e}`);const d=Or.get(this)||[];for(let p=0;p<d.length;p++){const m=d[p];m.onError&&m.onError(u)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),As.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class D0 extends bo{constructor(e){super(e)}load(e,t,n,s){const r=new In,o=new P0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ac extends Mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class I0 extends Ac{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const cl=new Mt,dd=new te,fd=new te;class uu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=as,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ou,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class k0 extends uu{constructor(){super(new si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ao*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class N0 extends Ac{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new k0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const pd=new Mt,Co=new te,ll=new te;class U0 extends uu{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new te(1,0,0),new te(-1,0,0),new te(0,0,1),new te(0,0,-1),new te(0,1,0),new te(0,-1,0)],this._cubeUps=[new te(0,1,0),new te(0,1,0),new te(0,1,0),new te(0,1,0),new te(0,0,1),new te(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Co.setFromMatrixPosition(e.matrixWorld),n.position.copy(Co),ll.copy(n.position),ll.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ll),n.updateMatrixWorld(),s.makeTranslation(-Co.x,-Co.y,-Co.z),pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd,n.coordinateSystem,n.reversedDepth)}}class F0 extends Ac{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new U0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class du extends Yf{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class O0 extends uu{constructor(){super(new du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dp extends Ac{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new O0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const hl=new WeakMap;class B0 extends bo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=As.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(hl.has(o)===!0)s&&s(hl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return As.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),hl.set(c,l),As.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});As.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class z0 extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class H0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class V0{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){yn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const o=this._workIndex*r;yn.multiplyQuaternionsFlat(e,o,e,t,e,n),yn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*s}}}const fu="\\[\\]\\.:\\/",G0=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",W0="[^"+fu.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",pu),q0=/(WCOD+)?/.source.replace("WCOD",W0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Y0=new RegExp("^"+j0+q0+X0+K0+"$"),Z0=["material","materials","bones","map"];class J0{constructor(e,t,n){const s=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class sn{constructor(e,t,n){this.path=t,this.parsedPath=n||sn.parseTrackName(t),this.node=sn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new sn.Composite(e,t,n):new sn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(e){const t=Y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=sn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}sn.Composite=J0;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Q0{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:qr,endingEnd:qr};for(let l=0;l!==o;++l){const h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Bf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Vm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case eu:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const o=n===Hm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===zm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){const a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Xr,s.endingEnd=Xr):(e?s.endingStart=this.zeroSlopeAtStart?Xr:qr:s.endingStart=pc,t?s.endingEnd=this.zeroSlopeAtEnd?Xr:qr:s.endingEnd=pc)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const $0=new Float32Array(1);class md extends tr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){const d=s[u],p=d.name;let m=h[p];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,p));continue}const b=t&&t._propertyBindings[u].binding.parsedPath;m=new V0(sn.create(n,p,b),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,p),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new lp(new Float32Array(2),new Float32Array(2),1,$0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let o=typeof e=="string"?xc.findByName(s,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=eu),c!==void 0){const u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new Q0(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?xc.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class gd{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const zs=new te,ja=new Mt,ul=new Mt;class bd extends cu{constructor(e){const t=fp(e),n=new ui,s=[],r=[];for(let l=0;l<t.length;l++){const h=t[l];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new ci(s,3)),n.setAttribute("color",new ci(r,3));const o=new wc({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;const a=new Et(255),c=new Et(65280);this.setColors(a,c)}updateMatrixWorld(e){const t=this.bones,n=this.geometry,s=n.getAttribute("position");ul.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){const a=t[r];a.parent&&a.parent.isBone&&(ja.multiplyMatrices(ul,a.matrixWorld),zs.setFromMatrixPosition(ja),s.setXYZ(o,zs.x,zs.y,zs.z),ja.multiplyMatrices(ul,a.parent.matrixWorld),zs.setFromMatrixPosition(ja),s.setXYZ(o+1,zs.x,zs.y,zs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){const s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function fp(i){const e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...fp(i.children[t]));return e}class eg extends cu{constructor(e=10,t=10,n=4473924,s=8947848){n=new Et(n),s=new Et(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,p=0,m=-a;d<=t;d++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);const b=d===r?n:s;b.toArray(l,p),p+=3,b.toArray(l,p),p+=3,b.toArray(l,p),p+=3,b.toArray(l,p),p+=3}const h=new ui;h.setAttribute("position",new ci(c,3)),h.setAttribute("color",new ci(l,3));const u=new wc({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class tg extends tr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function _d(i,e,t,n){const s=ng(n);switch(t){case Uf:return i*e;case Zh:return i*e/s.components*s.byteLength;case Jh:return i*e/s.components*s.byteLength;case Of:return i*e*2/s.components*s.byteLength;case Qh:return i*e*2/s.components*s.byteLength;case Ff:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case $h:return i*e*4/s.components*s.byteLength;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:case th:return Math.max(i,16)*Math.max(e,8)/4;case Ql:case eh:return Math.max(i,8)*Math.max(e,8)/2;case nh:case ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xh:case vh:case yh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wh:case Eh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ng(i){switch(i){case as:case Df:return{byteLength:1,components:1};case Ko:case If:case ca:return{byteLength:2,components:1};case Kh:case Yh:return{byteLength:2,components:4};case yr:case Xh:case Gi:return{byteLength:4,components:1};case kf:case Nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qh);function pp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ig(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){const m=u[d],b=u[p];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,u[d]=b)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){const b=u[p];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ag=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Zg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,nb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ib=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ob=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ub=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fb=`#if defined( USE_POINTS_UV )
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
#endif`,pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xb=`#ifdef USE_MORPHTARGETS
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
#endif`,vb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tb=`#ifdef USE_NORMALMAP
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
#endif`,Ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ub=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ob=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Vb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Gb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wb=`#ifdef USE_SKINNING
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
#endif`,jb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,h_=`#if DEPTH_PACKING == 3200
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
}`,u_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,v_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,y_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,w_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,E_=`#define PHONG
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
}`,T_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,A_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,C_=`#define TOON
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
}`,L_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,P_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,k_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,N_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:og,alphamap_pars_fragment:ag,alphatest_fragment:cg,alphatest_pars_fragment:lg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:bg,bumpmap_pars_fragment:_g,clipping_planes_fragment:xg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:Mg,color_fragment:Sg,color_pars_fragment:wg,color_pars_vertex:Eg,color_vertex:Tg,common:Ag,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Lg,displacementmap_vertex:Pg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ig,colorspace_fragment:kg,colorspace_pars_fragment:Ng,envmap_fragment:Ug,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Zg,envmap_vertex:zg,fog_vertex:Hg,fog_pars_vertex:Vg,fog_fragment:Gg,fog_pars_fragment:Wg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:qg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:Kg,lights_pars_begin:Yg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:$g,lights_phong_pars_fragment:eb,lights_physical_fragment:tb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:sb,lights_fragment_end:rb,logdepthbuf_fragment:ob,logdepthbuf_pars_fragment:ab,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:lb,map_fragment:hb,map_pars_fragment:ub,map_particle_fragment:db,map_particle_pars_fragment:fb,metalnessmap_fragment:pb,metalnessmap_pars_fragment:mb,morphinstance_vertex:gb,morphcolor_vertex:bb,morphnormal_vertex:_b,morphtarget_pars_vertex:xb,morphtarget_vertex:vb,normal_fragment_begin:yb,normal_fragment_maps:Mb,normal_pars_fragment:Sb,normal_pars_vertex:wb,normal_vertex:Eb,normalmap_pars_fragment:Tb,clearcoat_normal_fragment_begin:Ab,clearcoat_normal_fragment_maps:Rb,clearcoat_pars_fragment:Cb,iridescence_pars_fragment:Lb,opaque_fragment:Pb,packing:Db,premultiplied_alpha_fragment:Ib,project_vertex:kb,dithering_fragment:Nb,dithering_pars_fragment:Ub,roughnessmap_fragment:Fb,roughnessmap_pars_fragment:Ob,shadowmap_pars_fragment:Bb,shadowmap_pars_vertex:zb,shadowmap_vertex:Hb,shadowmask_pars_fragment:Vb,skinbase_vertex:Gb,skinning_pars_vertex:Wb,skinning_vertex:jb,skinnormal_vertex:qb,specularmap_fragment:Xb,specularmap_pars_fragment:Kb,tonemapping_fragment:Yb,tonemapping_pars_fragment:Zb,transmission_fragment:Jb,transmission_pars_fragment:Qb,uv_pars_fragment:$b,uv_pars_vertex:e_,uv_vertex:t_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:o_,cube_vert:a_,cube_frag:c_,depth_vert:l_,depth_frag:h_,distanceRGBA_vert:u_,distanceRGBA_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:b_,meshbasic_frag:__,meshlambert_vert:x_,meshlambert_frag:v_,meshmatcap_vert:y_,meshmatcap_frag:M_,meshnormal_vert:S_,meshnormal_frag:w_,meshphong_vert:E_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:L_,points_vert:P_,points_frag:D_,shadow_vert:I_,shadow_frag:k_,sprite_vert:N_,sprite_frag:U_},it={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},ts={basic:{uniforms:ni([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:ni([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:ni([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:ni([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:ni([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:ni([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:ni([it.points,it.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:ni([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:ni([it.common,it.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:ni([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:ni([it.sprite,it.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:ni([it.common,it.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:ni([it.lights,it.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};ts.physical={uniforms:ni([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const qa={r:0,b:0,g:0},lr=new Ci,F_=new Mt;function O_(i,e,t,n,s,r,o){const a=new Et(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function b(M){let _=!1;const S=m(M);S===null?f(a,c):S&&S.isColor&&(f(S,1),_=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,_){const S=m(_);S&&(S.isCubeTexture||S.mapping===Mc)?(h===void 0&&(h=new gi(new ua(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:co(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),lr.copy(_.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(lr)),h.material.toneMapped=Kt.getTransfer(S.colorSpace)!==un,(u!==S||d!==S.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new gi(new Ec(2,2),new Li({name:"BackgroundMaterial",uniforms:co(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(S.colorSpace)!==un,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,_){M.getRGB(qa,Kf(i)),n.buffers.color.setClear(qa.r,qa.g,qa.b,_,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,f(a,c)},render:b,addToRenderList:g,dispose:w}}function B_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(x,T,D,L,P){let N=!1;const U=u(L,D,T);r!==U&&(r=U,l(r.object)),N=p(x,L,D,P),N&&m(x,L,D,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(x,T,D,L),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,T,D){const L=D.wireframe===!0;let P=n[x.id];P===void 0&&(P={},n[x.id]=P);let N=P[T.id];N===void 0&&(N={},P[T.id]=N);let U=N[L];return U===void 0&&(U=d(c()),N[L]=U),U}function d(x){const T=[],D=[],L=[];for(let P=0;P<t;P++)T[P]=0,D[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:L,object:x,attributes:{},index:null}}function p(x,T,D,L){const P=r.attributes,N=T.attributes;let U=0;const Y=D.getAttributes();for(const F in Y)if(Y[F].location>=0){const ie=P[F];let se=N[F];if(se===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(se=x.instanceColor)),ie===void 0||ie.attribute!==se||se&&ie.data!==se.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function m(x,T,D,L){const P={},N=T.attributes;let U=0;const Y=D.getAttributes();for(const F in Y)if(Y[F].location>=0){let ie=N[F];ie===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor));const se={};se.attribute=ie,ie&&ie.data&&(se.data=ie.data),P[F]=se,U++}r.attributes=P,r.attributesNum=U,r.index=L}function b(){const x=r.newAttributes;for(let T=0,D=x.length;T<D;T++)x[T]=0}function g(x){f(x,0)}function f(x,T){const D=r.newAttributes,L=r.enabledAttributes,P=r.attributeDivisors;D[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),P[x]!==T&&(i.vertexAttribDivisor(x,T),P[x]=T)}function w(){const x=r.newAttributes,T=r.enabledAttributes;for(let D=0,L=T.length;D<L;D++)T[D]!==x[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function M(x,T,D,L,P,N,U){U===!0?i.vertexAttribIPointer(x,T,D,P,N):i.vertexAttribPointer(x,T,D,L,P,N)}function _(x,T,D,L){b();const P=L.attributes,N=D.getAttributes(),U=T.defaultAttributeValues;for(const Y in N){const F=N[Y];if(F.location>=0){let Q=P[Y];if(Q===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){const ie=Q.normalized,se=Q.itemSize,ge=e.get(Q);if(ge===void 0)continue;const we=ge.buffer,V=ge.type,X=ge.bytesPerElement,O=V===i.INT||V===i.UNSIGNED_INT||Q.gpuType===Xh;if(Q.isInterleavedBufferAttribute){const W=Q.data,q=W.stride,ae=Q.offset;if(W.isInstancedInterleavedBuffer){for(let re=0;re<F.locationSize;re++)f(F.location+re,W.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let re=0;re<F.locationSize;re++)g(F.location+re);i.bindBuffer(i.ARRAY_BUFFER,we);for(let re=0;re<F.locationSize;re++)M(F.location+re,se/F.locationSize,V,ie,q*X,(ae+se/F.locationSize*re)*X,O)}else{if(Q.isInstancedBufferAttribute){for(let W=0;W<F.locationSize;W++)f(F.location+W,Q.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let W=0;W<F.locationSize;W++)g(F.location+W);i.bindBuffer(i.ARRAY_BUFFER,we);for(let W=0;W<F.locationSize;W++)M(F.location+W,se/F.locationSize,V,ie,se*X,se/F.locationSize*W*X,O)}}else if(U!==void 0){const ie=U[Y];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(F.location,ie);break;case 3:i.vertexAttrib3fv(F.location,ie);break;case 4:i.vertexAttrib4fv(F.location,ie);break;default:i.vertexAttrib1fv(F.location,ie)}}}}w()}function S(){C();for(const x in n){const T=n[x];for(const D in T){const L=T[D];for(const P in L)h(L[P].object),delete L[P];delete T[D]}delete n[x]}}function y(x){if(n[x.id]===void 0)return;const T=n[x.id];for(const D in T){const L=T[D];for(const P in L)h(L[P].object),delete L[P];delete T[D]}delete n[x.id]}function R(x){for(const T in n){const D=n[T];if(D[x.id]===void 0)continue;const L=D[x.id];for(const P in L)h(L[P].object),delete L[P];delete D[x.id]}}function C(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:g,disableUnusedAttributes:w}}function z_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*d[b];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function H_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Ri&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===ca&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==as&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gi&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:S,maxSamples:y}}function V_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Xs,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const w=r?0:n,M=w*4;let _=f.clippingState||null;c.value=_,_=h(m,d,M,p);for(let S=0;S!==M;++S)_[S]=t[S];f.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,m){const b=u!==null?u.length:0;let g=null;if(b!==0){if(g=c.value,m!==!0||g===null){const f=p+b*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,_=p;M!==b;++M,_+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function G_(i){let e=new WeakMap;function t(o,a){return a===Zl?o.mapping=so:a===Jl&&(o.mapping=ro),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zl||a===Jl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new z1(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Kr=4,xd=[.125,.215,.35,.446,.526,.582],mr=20,dl=new du,vd=new Et;let fl=null,pl=0,ml=0,gl=!1;const fr=(1+Math.sqrt(5))/2,Br=1/fr,yd=[new te(-fr,Br,0),new te(fr,Br,0),new te(-Br,0,fr),new te(Br,0,fr),new te(0,fr,-Br),new te(0,fr,Br),new te(-1,1,-1),new te(1,1,-1),new te(-1,1,1),new te(1,1,1)],W_=new te;class Md{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=W_}=r;fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fl,pl,ml),this._renderer.xr.enabled=gl,e.scissorTest=!1,Xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===so||e.mapping===ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:ca,format:Ri,colorSpace:li,depthBuffer:!1},s=Sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j_(r)),this._blurMaterial=q_(r,e,t)}return s}_compileMaterial(e){const t=new gi(this._lodPlanes[0],e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,n,s,r){const c=new si(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(vd),u.toneMapping=Zs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const b=new br({name:"PMREM.Background",side:bi,depthWrite:!1,depthTest:!1}),g=new gi(new ua,b);let f=!1;const w=e.background;w?w.isColor&&(b.color.copy(w),e.background=null,f=!0):(b.color.copy(vd),f=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const S=this._cubeSize;Xa(s,_*S,M>2?S:0,S,S),u.setRenderTarget(s),f&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===so||e.mapping===ro;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new gi(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Xa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,dl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(s-r-1)%yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new gi(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mr-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):mr;g>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mr}`);const f=[];let w=0;for(let R=0;R<mr;++R){const C=R/b,v=Math.exp(-C*C/2);f.push(v),R===0?w+=v:R<g&&(w+=2*v)}for(let R=0;R<f.length;R++)f[R]=f[R]/w;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;const _=this._sizeLods[s],S=3*_*(s>M-Kr?s-M+Kr:0),y=4*(this._cubeSize-_);Xa(t,S,y,3*_,2*_),c.setRenderTarget(t),c.render(u,dl)}}function j_(i){const e=[],t=[],n=[];let s=i;const r=i-Kr+1+xd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Kr?c=xd[o-i+Kr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,b=3,g=2,f=1,w=new Float32Array(b*m*p),M=new Float32Array(g*m*p),_=new Float32Array(f*m*p);for(let y=0;y<p;y++){const R=y%3*2/3-1,C=y>2?0:-1,v=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];w.set(v,b*m*y),M.set(d,g*m*y);const x=[y,y,y,y,y,y];_.set(x,f*m*y)}const S=new ui;S.setAttribute("position",new kn(w,b)),S.setAttribute("uv",new kn(M,g)),S.setAttribute("faceIndex",new kn(_,f)),e.push(S),s>Kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sd(i,e,t){const n=new Mr(i,e,t);return n.texture.mapping=Mc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function q_(i,e,t){const n=new Float32Array(mr),s=new te(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function wd(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function Ed(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function X_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Zl||c===Jl,h=c===so||c===ro;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Md(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Md(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function K_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y_(i,e,t,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,m=u.attributes.position;let b=0;if(p!==null){const w=p.array;b=p.version;for(let M=0,_=w.length;M<_;M+=3){const S=w[M+0],y=w[M+1],R=w[M+2];d.push(S,y,y,R,R,S)}}else if(m!==void 0){const w=m.array;b=m.version;for(let M=0,_=w.length/3-1;M<_;M+=3){const S=M+0,y=M+1,R=M+2;d.push(S,y,y,R,R,S)}}else return;const g=new(Gf(d)?Xf:iu)(d,1);g.version=b;const f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Z_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,d*o,m),t.update(p,n,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,n,1)}function u(d,p,m,b){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],b[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,m);let f=0;for(let w=0;w<m;w++)f+=p[w]*b[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function J_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Q_(i,e,t){const n=new WeakMap,s=new Wt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),m===!0&&(M=2),b===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const y=new Float32Array(_*S*4*u),R=new Wf(y,_,S,u);R.type=Gi,R.needsUpdate=!0;const C=M*4;for(let x=0;x<u;x++){const T=g[x],D=f[x],L=w[x],P=_*S*4*x;for(let N=0;N<T.count;N++){const U=N*C;p===!0&&(s.fromBufferAttribute(T,N),y[P+U+0]=s.x,y[P+U+1]=s.y,y[P+U+2]=s.z,y[P+U+3]=0),m===!0&&(s.fromBufferAttribute(D,N),y[P+U+4]=s.x,y[P+U+5]=s.y,y[P+U+6]=s.z,y[P+U+7]=0),b===!0&&(s.fromBufferAttribute(L,N),y[P+U+8]=s.x,y[P+U+9]=s.y,y[P+U+10]=s.z,y[P+U+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new wt(_,S)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];const m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $_(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const mp=new In,Td=new np(1,1),gp=new Wf,bp=new S1,_p=new Zf,Ad=[],Rd=[],Cd=new Float32Array(16),Ld=new Float32Array(9),Pd=new Float32Array(4);function _o(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rc(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2fv(this.addr,e),Un(t,e)}}function n2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;i.uniform3fv(this.addr,e),Un(t,e)}}function i2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4fv(this.addr,e),Un(t,e)}}function s2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),Un(t,n)}}function r2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),Un(t,n)}}function o2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),Un(t,n)}}function a2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function c2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2iv(this.addr,e),Un(t,e)}}function l2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3iv(this.addr,e),Un(t,e)}}function h2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4iv(this.addr,e),Un(t,e)}}function u2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function d2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2uiv(this.addr,e),Un(t,e)}}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3uiv(this.addr,e),Un(t,e)}}function p2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4uiv(this.addr,e),Un(t,e)}}function m2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Td.compareFunction=Vf,r=Td):r=mp,t.setTexture2D(e||r,s)}function g2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bp,s)}function b2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_p,s)}function _2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gp,s)}function x2(i){switch(i){case 5126:return e2;case 35664:return t2;case 35665:return n2;case 35666:return i2;case 35674:return s2;case 35675:return r2;case 35676:return o2;case 5124:case 35670:return a2;case 35667:case 35671:return c2;case 35668:case 35672:return l2;case 35669:case 35673:return h2;case 5125:return u2;case 36294:return d2;case 36295:return f2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return _2}}function v2(i,e){i.uniform1fv(this.addr,e)}function y2(i,e){const t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function M2(i,e){const t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function S2(i,e){const t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function w2(i,e){const t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E2(i,e){const t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T2(i,e){const t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A2(i,e){i.uniform1iv(this.addr,e)}function R2(i,e){i.uniform2iv(this.addr,e)}function C2(i,e){i.uniform3iv(this.addr,e)}function L2(i,e){i.uniform4iv(this.addr,e)}function P2(i,e){i.uniform1uiv(this.addr,e)}function D2(i,e){i.uniform2uiv(this.addr,e)}function I2(i,e){i.uniform3uiv(this.addr,e)}function k2(i,e){i.uniform4uiv(this.addr,e)}function N2(i,e,t){const n=this.cache,s=e.length,r=Rc(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mp,r[o])}function U2(i,e,t){const n=this.cache,s=e.length,r=Rc(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bp,r[o])}function F2(i,e,t){const n=this.cache,s=e.length,r=Rc(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_p,r[o])}function O2(i,e,t){const n=this.cache,s=e.length,r=Rc(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gp,r[o])}function B2(i){switch(i){case 5126:return v2;case 35664:return y2;case 35665:return M2;case 35666:return S2;case 35674:return w2;case 35675:return E2;case 35676:return T2;case 5124:case 35670:return A2;case 35667:case 35671:return R2;case 35668:case 35672:return C2;case 35669:case 35673:return L2;case 5125:return P2;case 36294:return D2;case 36295:return I2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return O2}}class z2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x2(t.type)}}class H2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B2(t.type)}}class V2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const bl=/(\w+)(\])?(\[|\.)?/g;function Dd(i,e){i.seq.push(e),i.map[e.id]=e}function G2(i,e,t){const n=i.name,s=n.length;for(bl.lastIndex=0;;){const r=bl.exec(n),o=bl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dd(t,l===void 0?new z2(a,i,e):new H2(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new V2(a),Dd(t,u)),t=u}}}class rc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);G2(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Id(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const W2=37297;let j2=0;function q2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const kd=new Ut;function X2(i){Kt._getMatrix(kd,Kt.workingColorSpace,i);const e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(Kt.getTransfer(i)){case mc:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q2(i.getShaderSource(e),a)}else return r}function K2(i,e){const t=X2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y2(i,e){let t;switch(e){case Dm:t="Linear";break;case Im:t="Reinhard";break;case km:t="Cineon";break;case Nm:t="ACESFilmic";break;case Fm:t="AgX";break;case Om:t="Neutral";break;case Um:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ka=new te;function Z2(){Kt.getLuminanceCoefficients(Ka);const i=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Q2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function zo(i){return i!==""}function Ud(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(i){return i.replace(ex,nx)}const tx=new Map;function nx(i,e){let t=Ot[e];if(t===void 0){const n=tx.get(e);if(n!==void 0)t=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dh(t)}const ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(ix,sx)}function sx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===um?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ss&&(e="SHADOWMAP_TYPE_VSM"),e}function ox(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case so:case ro:e="ENVMAP_TYPE_CUBE";break;case Mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ax(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ro&&(e="ENVMAP_MODE_REFRACTION"),e}function cx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cf:e="ENVMAP_BLENDING_MULTIPLY";break;case Lm:e="ENVMAP_BLENDING_MIX";break;case Pm:e="ENVMAP_BLENDING_ADD";break}return e}function lx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hx(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=rx(t),l=ox(t),h=ax(t),u=cx(t),d=lx(t),p=J2(t),m=Q2(r),b=s.createProgram();let g,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(zo).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(zo).join(`
`),f.length>0&&(f+=`
`)):(g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),f=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zs?"#define TONE_MAPPING":"",t.toneMapping!==Zs?Ot.tonemapping_pars_fragment:"",t.toneMapping!==Zs?Y2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,K2("linearToOutputTexel",t.outputColorSpace),Z2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),o=Dh(o),o=Ud(o,t),o=Fd(o,t),a=Dh(a),a=Ud(a,t),a=Fd(a,t),o=Od(o),a=Od(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=w+g+o,_=w+f+a,S=Id(s,s.VERTEX_SHADER,M),y=Id(s,s.FRAGMENT_SHADER,_);s.attachShader(b,S),s.attachShader(b,y),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(T){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(b)||"",L=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(y)||"",N=D.trim(),U=L.trim(),Y=P.trim();let F=!0,Q=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,S,y);else{const ie=Nd(s,S,"vertex"),se=Nd(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+ie+`
`+se)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||Y==="")&&(Q=!1);Q&&(T.diagnostics={runnable:F,programLog:N,vertexShader:{log:U,prefix:g},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(S),s.deleteShader(y),C=new rc(s,b),v=$2(s,b)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(b,W2)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j2++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=y,this}let ux=0;class dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fx(e),t.set(e,n)),n}}class fx{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}}function px(i,e,t,n,s,r,o){const a=new jf,c=new dx,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,x,T,D,L){const P=D.fog,N=L.geometry,U=v.isMeshStandardMaterial?D.environment:null,Y=(v.isMeshStandardMaterial?t:e).get(v.envMap||U),F=Y&&Y.mapping===Mc?Y.image.height:null,Q=m[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const ie=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=ie!==void 0?ie.length:0;let ge=0;N.morphAttributes.position!==void 0&&(ge=1),N.morphAttributes.normal!==void 0&&(ge=2),N.morphAttributes.color!==void 0&&(ge=3);let we,V,X,O;if(Q){const xt=ts[Q];we=xt.vertexShader,V=xt.fragmentShader}else we=v.vertexShader,V=v.fragmentShader,c.update(v),X=c.getVertexShaderID(v),O=c.getFragmentShaderID(v);const W=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ae=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Ee=!!v.map,qe=!!v.matcap,z=!!Y,Me=!!v.aoMap,ce=!!v.lightMap,de=!!v.bumpMap,ye=!!v.normalMap,je=!!v.displacementMap,Ce=!!v.emissiveMap,Qe=!!v.metalnessMap,St=!!v.roughnessMap,Lt=v.anisotropy>0,G=v.clearcoat>0,A=v.dispersion>0,ee=v.iridescence>0,ue=v.sheen>0,me=v.transmission>0,ve=Lt&&!!v.anisotropyMap,Pe=G&&!!v.clearcoatMap,He=G&&!!v.clearcoatNormalMap,Ke=G&&!!v.clearcoatRoughnessMap,Fe=ee&&!!v.iridescenceMap,Ae=ee&&!!v.iridescenceThicknessMap,Be=ue&&!!v.sheenColorMap,ot=ue&&!!v.sheenRoughnessMap,nt=!!v.specularMap,Xe=!!v.specularColorMap,_t=!!v.specularIntensityMap,ne=me&&!!v.transmissionMap,ze=me&&!!v.thicknessMap,De=!!v.gradientMap,$e=!!v.alphaMap,Ne=v.alphaTest>0,Re=!!v.alphaHash,rt=!!v.extensions;let Tt=Zs;v.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Tt=i.toneMapping);const Zt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:we,fragmentShader:V,defines:v.defines,customVertexShaderID:X,customFragmentShaderID:O,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:ae,instancingColor:ae&&L.instanceColor!==null,instancingMorph:ae&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:li,alphaToCoverage:!!v.alphaToCoverage,map:Ee,matcap:qe,envMap:z,envMapMode:z&&Y.mapping,envMapCubeUVHeight:F,aoMap:Me,lightMap:ce,bumpMap:de,normalMap:ye,displacementMap:d&&je,emissiveMap:Ce,normalMapObjectSpace:ye&&v.normalMapType===qm,normalMapTangentSpace:ye&&v.normalMapType===Hf,metalnessMap:Qe,roughnessMap:St,anisotropy:Lt,anisotropyMap:ve,clearcoat:G,clearcoatMap:Pe,clearcoatNormalMap:He,clearcoatRoughnessMap:Ke,dispersion:A,iridescence:ee,iridescenceMap:Fe,iridescenceThicknessMap:Ae,sheen:ue,sheenColorMap:Be,sheenRoughnessMap:ot,specularMap:nt,specularColorMap:Xe,specularIntensityMap:_t,transmission:me,transmissionMap:ne,thicknessMap:ze,gradientMap:De,opaque:v.transparent===!1&&v.blending===$r&&v.alphaToCoverage===!1,alphaMap:$e,alphaTest:Ne,alphaHash:Re,combine:v.combine,mapUv:Ee&&b(v.map.channel),aoMapUv:Me&&b(v.aoMap.channel),lightMapUv:ce&&b(v.lightMap.channel),bumpMapUv:de&&b(v.bumpMap.channel),normalMapUv:ye&&b(v.normalMap.channel),displacementMapUv:je&&b(v.displacementMap.channel),emissiveMapUv:Ce&&b(v.emissiveMap.channel),metalnessMapUv:Qe&&b(v.metalnessMap.channel),roughnessMapUv:St&&b(v.roughnessMap.channel),anisotropyMapUv:ve&&b(v.anisotropyMap.channel),clearcoatMapUv:Pe&&b(v.clearcoatMap.channel),clearcoatNormalMapUv:He&&b(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ke&&b(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&b(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&b(v.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&b(v.sheenColorMap.channel),sheenRoughnessMapUv:ot&&b(v.sheenRoughnessMap.channel),specularMapUv:nt&&b(v.specularMap.channel),specularColorMapUv:Xe&&b(v.specularColorMap.channel),specularIntensityMapUv:_t&&b(v.specularIntensityMap.channel),transmissionMapUv:ne&&b(v.transmissionMap.channel),thicknessMapUv:ze&&b(v.thicknessMap.channel),alphaMapUv:$e&&b(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ye||Lt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Ee||$e),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ge,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===un,decodeVideoTextureEmissive:Ce&&v.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(v.emissiveMap.colorSpace)===un,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mi,flipSided:v.side===bi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:rt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&v.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function f(v){const x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(const T in v.defines)x.push(T),x.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(w(x,v),M(x,v),x.push(i.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function w(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function M(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){const x=m[v.type];let T;if(x){const D=ts[x];T=U1.clone(D.uniforms)}else T=v.uniforms;return T}function S(v,x){let T;for(let D=0,L=h.length;D<L;D++){const P=h[D];if(P.cacheKey===x){T=P,++T.usedTimes;break}}return T===void 0&&(T=new hx(i,x,v,r),h.push(T)),T}function y(v){if(--v.usedTimes===0){const x=h.indexOf(v);h[x]=h[h.length-1],h.pop(),v.destroy()}}function R(v){c.remove(v)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:R,programs:h,dispose:C}}function mx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,m,b,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=b,f.group=g),e++,f}function a(u,d,p,m,b,g){const f=o(u,d,p,m,b,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,m,b,g){const f=o(u,d,p,m,b,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||gx),n.length>1&&n.sort(d||zd),s.length>1&&s.sort(d||zd)}function h(){for(let u=e,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function bx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Hd,i.set(n,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _x(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new te,color:new Et};break;case"SpotLight":t={position:new te,direction:new te,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new te,halfWidth:new te,halfHeight:new te};break}return i[e.id]=t,t}}}function xx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vx=0;function yx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mx(i){const e=new _x,t=xx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new te);const s=new te,r=new Mt,o=new Mt;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,m=0,b=0,g=0,f=0,w=0,M=0,_=0,S=0,y=0,R=0;l.sort(yx);for(let v=0,x=l.length;v<x;v++){const T=l[v],D=T.color,L=T.intensity,P=T.distance,N=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=D.r*L,u+=D.g*L,d+=D.b*L;else if(T.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(T.sh.coefficients[U],L);R++}else if(T.isDirectionalLight){const U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Y=T.shadow,F=t.get(T);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=T.shadow.matrix,w++}n.directional[p]=U,p++}else if(T.isSpotLight){const U=e.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(D).multiplyScalar(L),U.distance=P,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,n.spot[b]=U;const Y=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,Y.updateMatrices(T),T.castShadow&&y++),n.spotLightMatrix[b]=Y.matrix,T.castShadow){const F=t.get(T);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.spotShadow[b]=F,n.spotShadowMap[b]=N,_++}b++}else if(T.isRectAreaLight){const U=e.get(T);U.color.copy(D).multiplyScalar(L),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=U,g++}else if(T.isPointLight){const U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){const Y=T.shadow,F=t.get(T);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,F.shadowCameraNear=Y.camera.near,F.shadowCameraFar=Y.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=T.shadow.matrix,M++}n.point[m]=U,m++}else if(T.isHemisphereLight){const U=e.get(T);U.skyColor.copy(T.color).multiplyScalar(L),U.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[f]=U,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==p||C.pointLength!==m||C.spotLength!==b||C.rectAreaLength!==g||C.hemiLength!==f||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+S-y,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=R,C.directionalLength=p,C.pointLength=m,C.spotLength=b,C.rectAreaLength=g,C.hemiLength=f,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=R,n.version=vx++)}function c(l,h){let u=0,d=0,p=0,m=0,b=0;const g=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){const M=l[f];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),b++}}}return{setup:a,setupView:c,state:n}}function Vd(i){const e=new Mx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Sx(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Vd(i),e.set(s,[a])):r>=o.length?(a=new Vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Tx(i,e,t){let n=new ou;const s=new wt,r=new wt,o=new Wt,a=new x0({depthPacking:jm}),c=new v0,l={},h=t.maxTextureSize,u={[Ls]:bi,[bi]:Ls,[mi]:mi},d=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:wx,fragmentShader:Ex}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new ui;m.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new gi(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rf;let f=this.type;this.render=function(y,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const v=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ys),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=f!==Ss&&this.type===Ss,P=f===Ss&&this.type!==Ss;for(let N=0,U=y.length;N<U;N++){const Y=y[N],F=Y.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const Q=F.getFrameExtents();if(s.multiply(Q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,F.mapSize.y=r.y)),F.map===null||L===!0||P===!0){const se=this.type!==Ss?{minFilter:ai,magFilter:ai}:{};F.map!==null&&F.map.dispose(),F.map=new Mr(s.x,s.y,se),F.map.texture.name=Y.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const ie=F.getViewportCount();for(let se=0;se<ie;se++){const ge=F.getViewport(se);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),D.viewport(o),F.updateMatrices(Y,se),n=F.getFrustum(),_(R,C,F.camera,Y,this.type)}F.isPointLightShadow!==!0&&this.type===Ss&&w(F,C),F.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(v,x,T)};function w(y,R){const C=e.update(b);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Mr(s.x,s.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(R,null,C,d,b,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(R,null,C,p,b,null)}function M(y,R,C,v){let x=null;const T=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)x=T;else if(x=C.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=x.uuid,L=R.uuid;let P=l[D];P===void 0&&(P={},l[D]=P);let N=P[L];N===void 0&&(N=x.clone(),P[L]=N,R.addEventListener("dispose",S)),x=N}if(x.visible=R.visible,x.wireframe=R.wireframe,v===Ss?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const D=i.properties.get(x);D.light=C}return x}function _(y,R,C,v,x){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&x===Ss)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const L=e.update(y),P=y.material;if(Array.isArray(P)){const N=L.groups;for(let U=0,Y=N.length;U<Y;U++){const F=N[U],Q=P[F.materialIndex];if(Q&&Q.visible){const ie=M(y,Q,v,x);y.onBeforeShadow(i,y,R,C,L,ie,F),i.renderBufferDirect(C,null,L,ie,y,F),y.onAfterShadow(i,y,R,C,L,ie,F)}}}else if(P.visible){const N=M(y,P,v,x);y.onBeforeShadow(i,y,R,C,L,N,null),i.renderBufferDirect(C,null,L,N,y,null),y.onAfterShadow(i,y,R,C,L,N,null)}}const D=y.children;for(let L=0,P=D.length;L<P;L++)_(D[L],R,C,v,x)}function S(y){y.target.removeEventListener("dispose",S);for(const C in l){const v=l[C],x=y.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}const Ax={[Gl]:Wl,[jl]:Kl,[ql]:Yl,[io]:Xl,[Wl]:Gl,[Kl]:jl,[Yl]:ql,[Xl]:io};function Rx(i,e){function t(){let ne=!1;const ze=new Wt;let De=null;const $e=new Wt(0,0,0,0);return{setMask:function(Ne){De!==Ne&&!ne&&(i.colorMask(Ne,Ne,Ne,Ne),De=Ne)},setLocked:function(Ne){ne=Ne},setClear:function(Ne,Re,rt,Tt,Zt){Zt===!0&&(Ne*=Tt,Re*=Tt,rt*=Tt),ze.set(Ne,Re,rt,Tt),$e.equals(ze)===!1&&(i.clearColor(Ne,Re,rt,Tt),$e.copy(ze))},reset:function(){ne=!1,De=null,$e.set(-1,0,0,0)}}}function n(){let ne=!1,ze=!1,De=null,$e=null,Ne=null;return{setReversed:function(Re){if(ze!==Re){const rt=e.get("EXT_clip_control");Re?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),ze=Re;const Tt=Ne;Ne=null,this.setClear(Tt)}},getReversed:function(){return ze},setTest:function(Re){Re?W(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Re){De!==Re&&!ne&&(i.depthMask(Re),De=Re)},setFunc:function(Re){if(ze&&(Re=Ax[Re]),$e!==Re){switch(Re){case Gl:i.depthFunc(i.NEVER);break;case Wl:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case io:i.depthFunc(i.LEQUAL);break;case ql:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case Kl:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$e=Re}},setLocked:function(Re){ne=Re},setClear:function(Re){Ne!==Re&&(ze&&(Re=1-Re),i.clearDepth(Re),Ne=Re)},reset:function(){ne=!1,De=null,$e=null,Ne=null,ze=!1}}}function s(){let ne=!1,ze=null,De=null,$e=null,Ne=null,Re=null,rt=null,Tt=null,Zt=null;return{setTest:function(xt){ne||(xt?W(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(xt){ze!==xt&&!ne&&(i.stencilMask(xt),ze=xt)},setFunc:function(xt,jn,rn){(De!==xt||$e!==jn||Ne!==rn)&&(i.stencilFunc(xt,jn,rn),De=xt,$e=jn,Ne=rn)},setOp:function(xt,jn,rn){(Re!==xt||rt!==jn||Tt!==rn)&&(i.stencilOp(xt,jn,rn),Re=xt,rt=jn,Tt=rn)},setLocked:function(xt){ne=xt},setClear:function(xt){Zt!==xt&&(i.clearStencil(xt),Zt=xt)},reset:function(){ne=!1,ze=null,De=null,$e=null,Ne=null,Re=null,rt=null,Tt=null,Zt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],m=null,b=!1,g=null,f=null,w=null,M=null,_=null,S=null,y=null,R=new Et(0,0,0),C=0,v=!1,x=null,T=null,D=null,L=null,P=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=Y>=1):F.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=Y>=2);let Q=null,ie={};const se=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),we=new Wt().fromArray(se),V=new Wt().fromArray(ge);function X(ne,ze,De,$e){const Ne=new Uint8Array(4),Re=i.createTexture();i.bindTexture(ne,Re),i.texParameteri(ne,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ne,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<De;rt++)ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?i.texImage3D(ze,0,i.RGBA,1,1,$e,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(ze+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Re}const O={};O[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(io),de(!1),ye(Mu),W(i.CULL_FACE),Me(Ys);function W(ne){h[ne]!==!0&&(i.enable(ne),h[ne]=!0)}function q(ne){h[ne]!==!1&&(i.disable(ne),h[ne]=!1)}function ae(ne,ze){return u[ne]!==ze?(i.bindFramebuffer(ne,ze),u[ne]=ze,ne===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ze),ne===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ze),!0):!1}function re(ne,ze){let De=p,$e=!1;if(ne){De=d.get(ze),De===void 0&&(De=[],d.set(ze,De));const Ne=ne.textures;if(De.length!==Ne.length||De[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,rt=Ne.length;Re<rt;Re++)De[Re]=i.COLOR_ATTACHMENT0+Re;De.length=Ne.length,$e=!0}}else De[0]!==i.BACK&&(De[0]=i.BACK,$e=!0);$e&&i.drawBuffers(De)}function Ee(ne){return m!==ne?(i.useProgram(ne),m=ne,!0):!1}const qe={[pr]:i.FUNC_ADD,[fm]:i.FUNC_SUBTRACT,[pm]:i.FUNC_REVERSE_SUBTRACT};qe[mm]=i.MIN,qe[gm]=i.MAX;const z={[bm]:i.ZERO,[_m]:i.ONE,[xm]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Em]:i.SRC_ALPHA_SATURATE,[Sm]:i.DST_COLOR,[ym]:i.DST_ALPHA,[vm]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[wm]:i.ONE_MINUS_DST_COLOR,[Mm]:i.ONE_MINUS_DST_ALPHA,[Tm]:i.CONSTANT_COLOR,[Am]:i.ONE_MINUS_CONSTANT_COLOR,[Rm]:i.CONSTANT_ALPHA,[Cm]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(ne,ze,De,$e,Ne,Re,rt,Tt,Zt,xt){if(ne===Ys){b===!0&&(q(i.BLEND),b=!1);return}if(b===!1&&(W(i.BLEND),b=!0),ne!==dm){if(ne!==g||xt!==v){if((f!==pr||_!==pr)&&(i.blendEquation(i.FUNC_ADD),f=pr,_=pr),xt)switch(ne){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Su:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Su:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}w=null,M=null,S=null,y=null,R.set(0,0,0),C=0,g=ne,v=xt}return}Ne=Ne||ze,Re=Re||De,rt=rt||$e,(ze!==f||Ne!==_)&&(i.blendEquationSeparate(qe[ze],qe[Ne]),f=ze,_=Ne),(De!==w||$e!==M||Re!==S||rt!==y)&&(i.blendFuncSeparate(z[De],z[$e],z[Re],z[rt]),w=De,M=$e,S=Re,y=rt),(Tt.equals(R)===!1||Zt!==C)&&(i.blendColor(Tt.r,Tt.g,Tt.b,Zt),R.copy(Tt),C=Zt),g=ne,v=!1}function ce(ne,ze){ne.side===mi?q(i.CULL_FACE):W(i.CULL_FACE);let De=ne.side===bi;ze&&(De=!De),de(De),ne.blending===$r&&ne.transparent===!1?Me(Ys):Me(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),o.setFunc(ne.depthFunc),o.setTest(ne.depthTest),o.setMask(ne.depthWrite),r.setMask(ne.colorWrite);const $e=ne.stencilWrite;a.setTest($e),$e&&(a.setMask(ne.stencilWriteMask),a.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),a.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),Ce(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(ne){x!==ne&&(ne?i.frontFace(i.CW):i.frontFace(i.CCW),x=ne)}function ye(ne){ne!==lm?(W(i.CULL_FACE),ne!==T&&(ne===Mu?i.cullFace(i.BACK):ne===hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),T=ne}function je(ne){ne!==D&&(U&&i.lineWidth(ne),D=ne)}function Ce(ne,ze,De){ne?(W(i.POLYGON_OFFSET_FILL),(L!==ze||P!==De)&&(i.polygonOffset(ze,De),L=ze,P=De)):q(i.POLYGON_OFFSET_FILL)}function Qe(ne){ne?W(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function St(ne){ne===void 0&&(ne=i.TEXTURE0+N-1),Q!==ne&&(i.activeTexture(ne),Q=ne)}function Lt(ne,ze,De){De===void 0&&(Q===null?De=i.TEXTURE0+N-1:De=Q);let $e=ie[De];$e===void 0&&($e={type:void 0,texture:void 0},ie[De]=$e),($e.type!==ne||$e.texture!==ze)&&(Q!==De&&(i.activeTexture(De),Q=De),i.bindTexture(ne,ze||O[ne]),$e.type=ne,$e.texture=ze)}function G(){const ne=ie[Q];ne!==void 0&&ne.type!==void 0&&(i.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ue(){try{i.texSubImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function me(){try{i.texSubImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function He(){try{i.texStorage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ke(){try{i.texStorage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Fe(){try{i.texImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ae(){try{i.texImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Be(ne){we.equals(ne)===!1&&(i.scissor(ne.x,ne.y,ne.z,ne.w),we.copy(ne))}function ot(ne){V.equals(ne)===!1&&(i.viewport(ne.x,ne.y,ne.z,ne.w),V.copy(ne))}function nt(ne,ze){let De=l.get(ze);De===void 0&&(De=new WeakMap,l.set(ze,De));let $e=De.get(ne);$e===void 0&&($e=i.getUniformBlockIndex(ze,ne.name),De.set(ne,$e))}function Xe(ne,ze){const $e=l.get(ze).get(ne);c.get(ze)!==$e&&(i.uniformBlockBinding(ze,$e,ne.__bindingPointIndex),c.set(ze,$e))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,ie={},u={},d=new WeakMap,p=[],m=null,b=!1,g=null,f=null,w=null,M=null,_=null,S=null,y=null,R=new Et(0,0,0),C=0,v=!1,x=null,T=null,D=null,L=null,P=null,we.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:q,bindFramebuffer:ae,drawBuffers:re,useProgram:Ee,setBlending:Me,setMaterial:ce,setFlipSided:de,setCullFace:ye,setLineWidth:je,setPolygonOffset:Ce,setScissorTest:Qe,activeTexture:St,bindTexture:Lt,unbindTexture:G,compressedTexImage2D:A,compressedTexImage3D:ee,texImage2D:Fe,texImage3D:Ae,updateUBOMapping:nt,uniformBlockBinding:Xe,texStorage2D:He,texStorage3D:Ke,texSubImage2D:ue,texSubImage3D:me,compressedTexSubImage2D:ve,compressedTexSubImage3D:Pe,scissor:Be,viewport:ot,reset:_t}}function Cx(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,A){return p?new OffscreenCanvas(G,A):ea("canvas")}function b(G,A,ee){let ue=1;const me=Lt(G);if((me.width>ee||me.height>ee)&&(ue=ee/Math.max(me.width,me.height)),ue<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const ve=Math.floor(ue*me.width),Pe=Math.floor(ue*me.height);u===void 0&&(u=m(ve,Pe));const He=A?m(ve,Pe):u;return He.width=ve,He.height=Pe,He.getContext("2d").drawImage(G,0,0,ve,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ve+"x"+Pe+")."),He}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),G;return G}function g(G){return G.generateMipmaps}function f(G){i.generateMipmap(G)}function w(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(G,A,ee,ue,me=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let ve=A;if(A===i.RED&&(ee===i.FLOAT&&(ve=i.R32F),ee===i.HALF_FLOAT&&(ve=i.R16F),ee===i.UNSIGNED_BYTE&&(ve=i.R8)),A===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ve=i.R8UI),ee===i.UNSIGNED_SHORT&&(ve=i.R16UI),ee===i.UNSIGNED_INT&&(ve=i.R32UI),ee===i.BYTE&&(ve=i.R8I),ee===i.SHORT&&(ve=i.R16I),ee===i.INT&&(ve=i.R32I)),A===i.RG&&(ee===i.FLOAT&&(ve=i.RG32F),ee===i.HALF_FLOAT&&(ve=i.RG16F),ee===i.UNSIGNED_BYTE&&(ve=i.RG8)),A===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ve=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ve=i.RG16UI),ee===i.UNSIGNED_INT&&(ve=i.RG32UI),ee===i.BYTE&&(ve=i.RG8I),ee===i.SHORT&&(ve=i.RG16I),ee===i.INT&&(ve=i.RG32I)),A===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),ee===i.UNSIGNED_INT&&(ve=i.RGB32UI),ee===i.BYTE&&(ve=i.RGB8I),ee===i.SHORT&&(ve=i.RGB16I),ee===i.INT&&(ve=i.RGB32I)),A===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ve=i.RGBA32UI),ee===i.BYTE&&(ve=i.RGBA8I),ee===i.SHORT&&(ve=i.RGBA16I),ee===i.INT&&(ve=i.RGBA32I)),A===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),A===i.RGBA){const Pe=me?mc:Kt.getTransfer(ue);ee===i.FLOAT&&(ve=i.RGBA32F),ee===i.HALF_FLOAT&&(ve=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ve=Pe===un?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function _(G,A){let ee;return G?A===null||A===yr||A===Yo?ee=i.DEPTH24_STENCIL8:A===Gi?ee=i.DEPTH32F_STENCIL8:A===Ko&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===yr||A===Yo?ee=i.DEPTH_COMPONENT24:A===Gi?ee=i.DEPTH_COMPONENT32F:A===Ko&&(ee=i.DEPTH_COMPONENT16),ee}function S(G,A){return g(G)===!0||G.isFramebufferTexture&&G.minFilter!==ai&&G.minFilter!==Mi?Math.log2(Math.max(A.width,A.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?A.mipmaps.length:1}function y(G){const A=G.target;A.removeEventListener("dispose",y),C(A),A.isVideoTexture&&h.delete(A)}function R(G){const A=G.target;A.removeEventListener("dispose",R),x(A)}function C(G){const A=n.get(G);if(A.__webglInit===void 0)return;const ee=G.source,ue=d.get(ee);if(ue){const me=ue[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&v(G),Object.keys(ue).length===0&&d.delete(ee)}n.remove(G)}function v(G){const A=n.get(G);i.deleteTexture(A.__webglTexture);const ee=G.source,ue=d.get(ee);delete ue[A.__cacheKey],o.memory.textures--}function x(G){const A=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let me=0;me<A.__webglFramebuffer[ue].length;me++)i.deleteFramebuffer(A.__webglFramebuffer[ue][me]);else i.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[ue]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ee=G.textures;for(let ue=0,me=ee.length;ue<me;ue++){const ve=n.get(ee[ue]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(ee[ue])}n.remove(G)}let T=0;function D(){T=0}function L(){const G=T;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),T+=1,G}function P(G){const A=[];return A.push(G.wrapS),A.push(G.wrapT),A.push(G.wrapR||0),A.push(G.magFilter),A.push(G.minFilter),A.push(G.anisotropy),A.push(G.internalFormat),A.push(G.format),A.push(G.type),A.push(G.generateMipmaps),A.push(G.premultiplyAlpha),A.push(G.flipY),A.push(G.unpackAlignment),A.push(G.colorSpace),A.join()}function N(G,A){const ee=n.get(G);if(G.isVideoTexture&&Qe(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ee.__version!==G.version){const ue=G.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(ee,G,A);return}}else G.isExternalTexture&&(ee.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+A)}function U(G,A){const ee=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ee.__version!==G.version){O(ee,G,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+A)}function Y(G,A){const ee=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ee.__version!==G.version){O(ee,G,A);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+A)}function F(G,A){const ee=n.get(G);if(G.version>0&&ee.__version!==G.version){W(ee,G,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+A)}const Q={[oo]:i.REPEAT,[Ks]:i.CLAMP_TO_EDGE,[fc]:i.MIRRORED_REPEAT},ie={[ai]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},se={[Xm]:i.NEVER,[$m]:i.ALWAYS,[Km]:i.LESS,[Vf]:i.LEQUAL,[Ym]:i.EQUAL,[Qm]:i.GEQUAL,[Zm]:i.GREATER,[Jm]:i.NOTEQUAL};function ge(G,A){if(A.type===Gi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Mi||A.magFilter===ec||A.magFilter===Oo||A.magFilter===Ts||A.minFilter===Mi||A.minFilter===ec||A.minFilter===Oo||A.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,Q[A.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,ie[A.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,se[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ai||A.minFilter!==Oo&&A.minFilter!==Ts||A.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function we(G,A){let ee=!1;G.__webglInit===void 0&&(G.__webglInit=!0,A.addEventListener("dispose",y));const ue=A.source;let me=d.get(ue);me===void 0&&(me={},d.set(ue,me));const ve=P(A);if(ve!==G.__cacheKey){me[ve]===void 0&&(me[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),me[ve].usedTimes++;const Pe=me[G.__cacheKey];Pe!==void 0&&(me[G.__cacheKey].usedTimes--,Pe.usedTimes===0&&v(A)),G.__cacheKey=ve,G.__webglTexture=me[ve].texture}return ee}function V(G,A,ee){return Math.floor(Math.floor(G/ee)/A)}function X(G,A,ee,ue){const ve=G.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ee,ue,A.data);else{ve.sort((Ae,Be)=>Ae.start-Be.start);let Pe=0;for(let Ae=1;Ae<ve.length;Ae++){const Be=ve[Pe],ot=ve[Ae],nt=Be.start+Be.count,Xe=V(ot.start,A.width,4),_t=V(Be.start,A.width,4);ot.start<=nt+1&&Xe===_t&&V(ot.start+ot.count-1,A.width,4)===Xe?Be.count=Math.max(Be.count,ot.start+ot.count-Be.start):(++Pe,ve[Pe]=ot)}ve.length=Pe+1;const He=i.getParameter(i.UNPACK_ROW_LENGTH),Ke=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ae=0,Be=ve.length;Ae<Be;Ae++){const ot=ve[Ae],nt=Math.floor(ot.start/4),Xe=Math.ceil(ot.count/4),_t=nt%A.width,ne=Math.floor(nt/A.width),ze=Xe,De=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(i.TEXTURE_2D,0,_t,ne,ze,De,ee,ue,A.data)}G.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,He),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function O(G,A,ee){let ue=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ue=i.TEXTURE_3D);const me=we(G,A),ve=A.source;t.bindTexture(ue,G.__webglTexture,i.TEXTURE0+ee);const Pe=n.get(ve);if(ve.version!==Pe.__version||me===!0){t.activeTexture(i.TEXTURE0+ee);const He=Kt.getPrimaries(Kt.workingColorSpace),Ke=A.colorSpace===ws?null:Kt.getPrimaries(A.colorSpace),Fe=A.colorSpace===ws||He===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ae=b(A.image,!1,s.maxTextureSize);Ae=St(A,Ae);const Be=r.convert(A.format,A.colorSpace),ot=r.convert(A.type);let nt=M(A.internalFormat,Be,ot,A.colorSpace,A.isVideoTexture);ge(ue,A);let Xe;const _t=A.mipmaps,ne=A.isVideoTexture!==!0,ze=Pe.__version===void 0||me===!0,De=ve.dataReady,$e=S(A,Ae);if(A.isDepthTexture)nt=_(A.format===Jo,A.type),ze&&(ne?t.texStorage2D(i.TEXTURE_2D,1,nt,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,nt,Ae.width,Ae.height,0,Be,ot,null));else if(A.isDataTexture)if(_t.length>0){ne&&ze&&t.texStorage2D(i.TEXTURE_2D,$e,nt,_t[0].width,_t[0].height);for(let Ne=0,Re=_t.length;Ne<Re;Ne++)Xe=_t[Ne],ne?De&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,Xe.width,Xe.height,Be,ot,Xe.data):t.texImage2D(i.TEXTURE_2D,Ne,nt,Xe.width,Xe.height,0,Be,ot,Xe.data);A.generateMipmaps=!1}else ne?(ze&&t.texStorage2D(i.TEXTURE_2D,$e,nt,Ae.width,Ae.height),De&&X(A,Ae,Be,ot)):t.texImage2D(i.TEXTURE_2D,0,nt,Ae.width,Ae.height,0,Be,ot,Ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ne&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,nt,_t[0].width,_t[0].height,Ae.depth);for(let Ne=0,Re=_t.length;Ne<Re;Ne++)if(Xe=_t[Ne],A.format!==Ri)if(Be!==null)if(ne){if(De)if(A.layerUpdates.size>0){const rt=_d(Xe.width,Xe.height,A.format,A.type);for(const Tt of A.layerUpdates){const Zt=Xe.data.subarray(Tt*rt/Xe.data.BYTES_PER_ELEMENT,(Tt+1)*rt/Xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,Tt,Xe.width,Xe.height,1,Be,Zt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,Xe.width,Xe.height,Ae.depth,Be,Xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ne,nt,Xe.width,Xe.height,Ae.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,Xe.width,Xe.height,Ae.depth,Be,ot,Xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ne,nt,Xe.width,Xe.height,Ae.depth,0,Be,ot,Xe.data)}else{ne&&ze&&t.texStorage2D(i.TEXTURE_2D,$e,nt,_t[0].width,_t[0].height);for(let Ne=0,Re=_t.length;Ne<Re;Ne++)Xe=_t[Ne],A.format!==Ri?Be!==null?ne?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ne,0,0,Xe.width,Xe.height,Be,Xe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ne,nt,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?De&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,Xe.width,Xe.height,Be,ot,Xe.data):t.texImage2D(i.TEXTURE_2D,Ne,nt,Xe.width,Xe.height,0,Be,ot,Xe.data)}else if(A.isDataArrayTexture)if(ne){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,nt,Ae.width,Ae.height,Ae.depth),De)if(A.layerUpdates.size>0){const Ne=_d(Ae.width,Ae.height,A.format,A.type);for(const Re of A.layerUpdates){const rt=Ae.data.subarray(Re*Ne/Ae.data.BYTES_PER_ELEMENT,(Re+1)*Ne/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Re,Ae.width,Ae.height,1,Be,ot,rt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Be,ot,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,Ae.width,Ae.height,Ae.depth,0,Be,ot,Ae.data);else if(A.isData3DTexture)ne?(ze&&t.texStorage3D(i.TEXTURE_3D,$e,nt,Ae.width,Ae.height,Ae.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Be,ot,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,nt,Ae.width,Ae.height,Ae.depth,0,Be,ot,Ae.data);else if(A.isFramebufferTexture){if(ze)if(ne)t.texStorage2D(i.TEXTURE_2D,$e,nt,Ae.width,Ae.height);else{let Ne=Ae.width,Re=Ae.height;for(let rt=0;rt<$e;rt++)t.texImage2D(i.TEXTURE_2D,rt,nt,Ne,Re,0,Be,ot,null),Ne>>=1,Re>>=1}}else if(_t.length>0){if(ne&&ze){const Ne=Lt(_t[0]);t.texStorage2D(i.TEXTURE_2D,$e,nt,Ne.width,Ne.height)}for(let Ne=0,Re=_t.length;Ne<Re;Ne++)Xe=_t[Ne],ne?De&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,Be,ot,Xe):t.texImage2D(i.TEXTURE_2D,Ne,nt,Be,ot,Xe);A.generateMipmaps=!1}else if(ne){if(ze){const Ne=Lt(Ae);t.texStorage2D(i.TEXTURE_2D,$e,nt,Ne.width,Ne.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,ot,Ae)}else t.texImage2D(i.TEXTURE_2D,0,nt,Be,ot,Ae);g(A)&&f(ue),Pe.__version=ve.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function W(G,A,ee){if(A.image.length!==6)return;const ue=we(G,A),me=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+ee);const ve=n.get(me);if(me.version!==ve.__version||ue===!0){t.activeTexture(i.TEXTURE0+ee);const Pe=Kt.getPrimaries(Kt.workingColorSpace),He=A.colorSpace===ws?null:Kt.getPrimaries(A.colorSpace),Ke=A.colorSpace===ws||Pe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);const Fe=A.isCompressedTexture||A.image[0].isCompressedTexture,Ae=A.image[0]&&A.image[0].isDataTexture,Be=[];for(let Re=0;Re<6;Re++)!Fe&&!Ae?Be[Re]=b(A.image[Re],!0,s.maxCubemapSize):Be[Re]=Ae?A.image[Re].image:A.image[Re],Be[Re]=St(A,Be[Re]);const ot=Be[0],nt=r.convert(A.format,A.colorSpace),Xe=r.convert(A.type),_t=M(A.internalFormat,nt,Xe,A.colorSpace),ne=A.isVideoTexture!==!0,ze=ve.__version===void 0||ue===!0,De=me.dataReady;let $e=S(A,ot);ge(i.TEXTURE_CUBE_MAP,A);let Ne;if(Fe){ne&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,_t,ot.width,ot.height);for(let Re=0;Re<6;Re++){Ne=Be[Re].mipmaps;for(let rt=0;rt<Ne.length;rt++){const Tt=Ne[rt];A.format!==Ri?nt!==null?ne?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,Tt.width,Tt.height,nt,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,_t,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,Tt.width,Tt.height,nt,Xe,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,_t,Tt.width,Tt.height,0,nt,Xe,Tt.data)}}}else{if(Ne=A.mipmaps,ne&&ze){Ne.length>0&&$e++;const Re=Lt(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,_t,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ae){ne?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Be[Re].width,Be[Re].height,nt,Xe,Be[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_t,Be[Re].width,Be[Re].height,0,nt,Xe,Be[Re].data);for(let rt=0;rt<Ne.length;rt++){const Zt=Ne[rt].image[Re].image;ne?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,Zt.width,Zt.height,nt,Xe,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,_t,Zt.width,Zt.height,0,nt,Xe,Zt.data)}}else{ne?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,nt,Xe,Be[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_t,nt,Xe,Be[Re]);for(let rt=0;rt<Ne.length;rt++){const Tt=Ne[rt];ne?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,nt,Xe,Tt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,_t,nt,Xe,Tt.image[Re])}}}g(A)&&f(i.TEXTURE_CUBE_MAP),ve.__version=me.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function q(G,A,ee,ue,me,ve){const Pe=r.convert(ee.format,ee.colorSpace),He=r.convert(ee.type),Ke=M(ee.internalFormat,Pe,He,ee.colorSpace),Fe=n.get(A),Ae=n.get(ee);if(Ae.__renderTarget=A,!Fe.__hasExternalTextures){const Be=Math.max(1,A.width>>ve),ot=Math.max(1,A.height>>ve);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ve,Ke,Be,ot,A.depth,0,Pe,He,null):t.texImage2D(me,ve,Ke,Be,ot,0,Pe,He,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),Ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,me,Ae.__webglTexture,0,je(A)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,me,Ae.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(G,A,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,G),A.depthBuffer){const ue=A.depthTexture,me=ue&&ue.isDepthTexture?ue.type:null,ve=_(A.stencilBuffer,me),Pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=je(A);Ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,ve,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,ve,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ve,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,G)}else{const ue=A.textures;for(let me=0;me<ue.length;me++){const ve=ue[me],Pe=r.convert(ve.format,ve.colorSpace),He=r.convert(ve.type),Ke=M(ve.internalFormat,Pe,He,ve.colorSpace),Fe=je(A);ee&&Ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ke,A.width,A.height):Ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ke,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ke,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(G,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=n.get(A.depthTexture);ue.__renderTarget=A,(!ue.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);const me=ue.__webglTexture,ve=je(A);if(A.depthTexture.format===Zo)Ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(A.depthTexture.format===Jo)Ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Ee(G){const A=n.get(G),ee=G.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==G.depthTexture){const ue=G.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ue){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ue.removeEventListener("dispose",me)};ue.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=ue}if(G.depthTexture&&!A.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");const ue=G.texture.mipmaps;ue&&ue.length>0?re(A.__webglFramebuffer[0],G):re(A.__webglFramebuffer,G)}else if(ee){A.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ue]),A.__webglDepthbuffer[ue]===void 0)A.__webglDepthbuffer[ue]=i.createRenderbuffer(),ae(A.__webglDepthbuffer[ue],G,!1);else{const me=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ve)}}else{const ue=G.texture.mipmaps;if(ue&&ue.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ae(A.__webglDepthbuffer,G,!1);else{const me=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ve)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(G,A,ee){const ue=n.get(G);A!==void 0&&q(ue.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Ee(G)}function z(G){const A=G.texture,ee=n.get(G),ue=n.get(A);G.addEventListener("dispose",R);const me=G.textures,ve=G.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=A.version,o.memory.textures++),ve){ee.__webglFramebuffer=[];for(let He=0;He<6;He++)if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer[He]=[];for(let Ke=0;Ke<A.mipmaps.length;Ke++)ee.__webglFramebuffer[He][Ke]=i.createFramebuffer()}else ee.__webglFramebuffer[He]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let He=0;He<A.mipmaps.length;He++)ee.__webglFramebuffer[He]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let He=0,Ke=me.length;He<Ke;He++){const Fe=n.get(me[He]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&Ce(G)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let He=0;He<me.length;He++){const Ke=me[He];ee.__webglColorRenderbuffer[He]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[He]);const Fe=r.convert(Ke.format,Ke.colorSpace),Ae=r.convert(Ke.type),Be=M(Ke.internalFormat,Fe,Ae,Ke.colorSpace,G.isXRRenderTarget===!0),ot=je(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Be,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,ee.__webglColorRenderbuffer[He])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(ee.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),ge(i.TEXTURE_CUBE_MAP,A);for(let He=0;He<6;He++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ke=0;Ke<A.mipmaps.length;Ke++)q(ee.__webglFramebuffer[He][Ke],G,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+He,Ke);else q(ee.__webglFramebuffer[He],G,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);g(A)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let He=0,Ke=me.length;He<Ke;He++){const Fe=me[He],Ae=n.get(Fe);let Be=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Be=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Be,Ae.__webglTexture),ge(Be,Fe),q(ee.__webglFramebuffer,G,Fe,i.COLOR_ATTACHMENT0+He,Be,0),g(Fe)&&f(Be)}t.unbindTexture()}else{let He=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(He=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(He,ue.__webglTexture),ge(He,A),A.mipmaps&&A.mipmaps.length>0)for(let Ke=0;Ke<A.mipmaps.length;Ke++)q(ee.__webglFramebuffer[Ke],G,A,i.COLOR_ATTACHMENT0,He,Ke);else q(ee.__webglFramebuffer,G,A,i.COLOR_ATTACHMENT0,He,0);g(A)&&f(He),t.unbindTexture()}G.depthBuffer&&Ee(G)}function Me(G){const A=G.textures;for(let ee=0,ue=A.length;ee<ue;ee++){const me=A[ee];if(g(me)){const ve=w(G),Pe=n.get(me).__webglTexture;t.bindTexture(ve,Pe),f(ve),t.unbindTexture()}}}const ce=[],de=[];function ye(G){if(G.samples>0){if(Ce(G)===!1){const A=G.textures,ee=G.width,ue=G.height;let me=i.COLOR_BUFFER_BIT;const ve=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(G),He=A.length>1;if(He)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ke=G.texture.mipmaps;Ke&&Ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),He){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Fe]);const Ae=n.get(A[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,ee,ue,0,0,ee,ue,me,i.NEAREST),c===!0&&(ce.length=0,de.length=0,ce.push(i.COLOR_ATTACHMENT0+Fe),G.depthBuffer&&G.resolveDepthBuffer===!1&&(ce.push(ve),de.push(ve),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,de)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),He)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Fe]);const Ae=n.get(A[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){const A=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function je(G){return Math.min(s.maxSamples,G.samples)}function Ce(G){const A=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qe(G){const A=o.render.frame;h.get(G)!==A&&(h.set(G,A),G.update())}function St(G,A){const ee=G.colorSpace,ue=G.format,me=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ee!==li&&ee!==ws&&(Kt.getTransfer(ee)===un?(ue!==Ri||me!==as)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),A}function Lt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=F,this.rebindTextures=qe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Ce}function Lx(i,e){function t(n,s=ws){let r;const o=Kt.getTransfer(s);if(n===as)return i.UNSIGNED_BYTE;if(n===Kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Df)return i.BYTE;if(n===If)return i.SHORT;if(n===Ko)return i.UNSIGNED_SHORT;if(n===Xh)return i.INT;if(n===yr)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===ca)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===Ri)return i.RGBA;if(n===Zo)return i.DEPTH_COMPONENT;if(n===Jo)return i.DEPTH_STENCIL;if(n===Zh)return i.RED;if(n===Jh)return i.RED_INTEGER;if(n===Of)return i.RG;if(n===Qh)return i.RG_INTEGER;if(n===$h)return i.RGBA_INTEGER;if(n===tc||n===nc||n===ic||n===sc)if(o===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===$l||n===eh||n===th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return o===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rh||n===oh||n===ah||n===ch||n===lh||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===bh||n===_h)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ah)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ch)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ph)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_h)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xh||n===vh||n===yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xh)return o===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===Sh||n===wh||n===Eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`;class Ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ip(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Li({vertexShader:Px,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gi(new Ec(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kx extends tr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null;const b=typeof XRWebGLBinding<"u",g=new Ix,f={},w=t.getContextAttributes();let M=null,_=null;const S=[],y=[],R=new wt;let C=null;const v=new si;v.viewport=new Wt;const x=new si;x.viewport=new Wt;const T=[v,x],D=new z0;let L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let W=S[O];return W===void 0&&(W=new el,S[O]=W),W.getTargetRaySpace()},this.getControllerGrip=function(O){let W=S[O];return W===void 0&&(W=new el,S[O]=W),W.getGripSpace()},this.getHand=function(O){let W=S[O];return W===void 0&&(W=new el,S[O]=W),W.getHandSpace()};function N(O){const W=y.indexOf(O.inputSource);if(W===-1)return;const q=S[W];q!==void 0&&(q.update(O.inputSource,O.frame,l||o),q.dispatchEvent({type:O.type,data:O.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let O=0;O<S.length;O++){const W=y[O];W!==null&&(y[O]=null,S[O].disconnect(W))}L=null,P=null,g.reset();for(const O in f)delete f[O];e.setRenderTarget(M),p=null,d=null,u=null,s=null,_=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ae=null,re=null;w.depth&&(re=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=w.stencil?Jo:Zo,ae=w.stencil?Yo:yr);const Ee={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Mr(d.textureWidth,d.textureHeight,{format:Ri,type:as,depthTexture:new np(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const q={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Mr(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:as,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(O){for(let W=0;W<O.removed.length;W++){const q=O.removed[W],ae=y.indexOf(q);ae>=0&&(y[ae]=null,S[ae].disconnect(q))}for(let W=0;W<O.added.length;W++){const q=O.added[W];let ae=y.indexOf(q);if(ae===-1){for(let Ee=0;Ee<S.length;Ee++)if(Ee>=y.length){y.push(q),ae=Ee;break}else if(y[Ee]===null){y[Ee]=q,ae=Ee;break}if(ae===-1)break}const re=S[ae];re&&re.connect(q)}}const F=new te,Q=new te;function ie(O,W,q){F.setFromMatrixPosition(W.matrixWorld),Q.setFromMatrixPosition(q.matrixWorld);const ae=F.distanceTo(Q),re=W.projectionMatrix.elements,Ee=q.projectionMatrix.elements,qe=re[14]/(re[10]-1),z=re[14]/(re[10]+1),Me=(re[9]+1)/re[5],ce=(re[9]-1)/re[5],de=(re[8]-1)/re[0],ye=(Ee[8]+1)/Ee[0],je=qe*de,Ce=qe*ye,Qe=ae/(-de+ye),St=Qe*-de;if(W.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(St),O.translateZ(Qe),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),re[10]===-1)O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Lt=qe+Qe,G=z+Qe,A=je-St,ee=Ce+(ae-St),ue=Me*z/G*Lt,me=ce*z/G*Lt;O.projectionMatrix.makePerspective(A,ee,ue,me,Lt,G),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function se(O,W){W===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(W.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let W=O.near,q=O.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(q=g.depthFar)),D.near=x.near=v.near=W,D.far=x.far=v.far=q,(L!==D.near||P!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,P=D.far),D.layers.mask=O.layers.mask|6,v.layers.mask=D.layers.mask&3,x.layers.mask=D.layers.mask&5;const ae=O.parent,re=D.cameras;se(D,ae);for(let Ee=0;Ee<re.length;Ee++)se(re[Ee],ae);re.length===2?ie(D,v,x):D.projectionMatrix.copy(v.projectionMatrix),ge(O,D,ae)};function ge(O,W,q){q===null?O.matrix.copy(W.matrixWorld):(O.matrix.copy(q.matrixWorld),O.matrix.invert(),O.matrix.multiply(W.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ao*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(O){return f[O]};let we=null;function V(O,W){if(h=W.getViewerPose(l||o),m=W,h!==null){const q=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ae=!1;q.length!==D.cameras.length&&(D.cameras.length=0,ae=!0);for(let z=0;z<q.length;z++){const Me=q[z];let ce=null;if(p!==null)ce=p.getViewport(Me);else{const ye=u.getViewSubImage(d,Me);ce=ye.viewport,z===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let de=T[z];de===void 0&&(de=new si,de.layers.enable(z),de.viewport=new Wt,T[z]=de),de.matrix.fromArray(Me.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Me.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ce.x,ce.y,ce.width,ce.height),z===0&&(D.matrix.copy(de.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ae===!0&&D.cameras.push(de)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();const z=u.getDepthInformation(q[0]);z&&z.isValid&&z.texture&&g.init(z,s.renderState)}if(re&&re.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let z=0;z<q.length;z++){const Me=q[z].camera;if(Me){let ce=f[Me];ce||(ce=new ip,f[Me]=ce);const de=u.getCameraImage(Me);ce.sourceTexture=de}}}}for(let q=0;q<S.length;q++){const ae=y[q],re=S[q];ae!==null&&re!==void 0&&re.update(ae,W,l||o)}we&&we(O,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),m=null}const X=new pp;X.setAnimationLoop(V),this.setAnimationLoop=function(O){we=O},this.dispose=function(){}}}const hr=new Ci,Nx=new Mt;function Ux(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Kf(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,w,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),b(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,w,M):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===bi&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===bi&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const w=e.get(f),M=w.envMap,_=w.envMapRotation;M&&(g.envMap.value=M,hr.copy(_),hr.x*=-1,hr.y*=-1,hr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),g.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(hr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,w,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=M*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bi&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function b(g,f){const w=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fx(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){const _=M.program;n.uniformBlockBinding(w,_)}function l(w,M){let _=s[w.id];_===void 0&&(m(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",g));const S=M.program;n.updateUBOMapping(w,S);const y=e.render.frame;r[w.id]!==y&&(d(w),r[w.id]=y)}function h(w){const M=u();w.__bindingPointIndex=M;const _=i.createBuffer(),S=w.__size,y=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const M=s[w.id],_=w.uniforms,S=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,R=_.length;y<R;y++){const C=Array.isArray(_[y])?_[y]:[_[y]];for(let v=0,x=C.length;v<x;v++){const T=C[v];if(p(T,y,v,S)===!0){const D=T.__offset,L=Array.isArray(T.value)?T.value:[T.value];let P=0;for(let N=0;N<L.length;N++){const U=L[N],Y=b(U);typeof U=="number"||typeof U=="boolean"?(T.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+P,T.__data)):U.isMatrix3?(T.__data[0]=U.elements[0],T.__data[1]=U.elements[1],T.__data[2]=U.elements[2],T.__data[3]=0,T.__data[4]=U.elements[3],T.__data[5]=U.elements[4],T.__data[6]=U.elements[5],T.__data[7]=0,T.__data[8]=U.elements[6],T.__data[9]=U.elements[7],T.__data[10]=U.elements[8],T.__data[11]=0):(U.toArray(T.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,M,_,S){const y=w.value,R=M+"_"+_;if(S[R]===void 0)return typeof y=="number"||typeof y=="boolean"?S[R]=y:S[R]=y.clone(),!0;{const C=S[R];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return S[R]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function m(w){const M=w.uniforms;let _=0;const S=16;for(let R=0,C=M.length;R<C;R++){const v=Array.isArray(M[R])?M[R]:[M[R]];for(let x=0,T=v.length;x<T;x++){const D=v[x],L=Array.isArray(D.value)?D.value:[D.value];for(let P=0,N=L.length;P<N;P++){const U=L[P],Y=b(U),F=_%S,Q=F%Y.boundary,ie=F+Q;_+=Q,ie!==0&&S-ie<Y.storage&&(_+=S-ie),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Y.storage}}}const y=_%S;return y>0&&(_+=S-y),w.__size=_,w.__cache={},this}function b(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function g(w){const M=w.target;M.removeEventListener("dispose",g);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class Ox{constructor(e={}){const{canvas:t=g1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),b=new Int32Array(4);let g=null,f=null;const w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let S=!1;this._outputColorSpace=Gn;let y=0,R=0,C=null,v=-1,x=null;const T=new Wt,D=new Wt;let L=null;const P=new Et(0);let N=0,U=t.width,Y=t.height,F=1,Q=null,ie=null;const se=new Wt(0,0,U,Y),ge=new Wt(0,0,U,Y);let we=!1;const V=new ou;let X=!1,O=!1;const W=new Mt,q=new te,ae=new Wt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function qe(){return C===null?F:1}let z=n;function Me(k,oe){return t.getContext(k,oe)}try{const k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qh}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),z===null){const oe="webgl2";if(z=Me(oe,k),z===null)throw Me(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let ce,de,ye,je,Ce,Qe,St,Lt,G,A,ee,ue,me,ve,Pe,He,Ke,Fe,Ae,Be,ot,nt,Xe,_t;function ne(){ce=new K_(z),ce.init(),nt=new Lx(z,ce),de=new H_(z,ce,e,nt),ye=new Rx(z,ce),de.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),je=new J_(z),Ce=new mx,Qe=new Cx(z,ce,ye,Ce,de,nt,je),St=new G_(_),Lt=new X_(_),G=new ig(z),Xe=new B_(z,G),A=new Y_(z,G,je,Xe),ee=new $_(z,A,G,je),Ae=new Q_(z,de,Qe),He=new V_(Ce),ue=new px(_,St,Lt,ce,de,Xe,He),me=new Ux(_,Ce),ve=new bx,Pe=new Sx(ce),Fe=new O_(_,St,Lt,ye,ee,p,c),Ke=new Tx(_,ee,de),_t=new Fx(z,je,de,ye),Be=new z_(z,ce,je),ot=new Z_(z,ce,je),je.programs=ue.programs,_.capabilities=de,_.extensions=ce,_.properties=Ce,_.renderLists=ve,_.shadowMap=Ke,_.state=ye,_.info=je}ne();const ze=new kx(_,z);this.xr=ze,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const k=ce.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=ce.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(k){k!==void 0&&(F=k,this.setSize(U,Y,!1))},this.getSize=function(k){return k.set(U,Y)},this.setSize=function(k,oe,_e=!0){if(ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=k,Y=oe,t.width=Math.floor(k*F),t.height=Math.floor(oe*F),_e===!0&&(t.style.width=k+"px",t.style.height=oe+"px"),this.setViewport(0,0,k,oe)},this.getDrawingBufferSize=function(k){return k.set(U*F,Y*F).floor()},this.setDrawingBufferSize=function(k,oe,_e){U=k,Y=oe,F=_e,t.width=Math.floor(k*_e),t.height=Math.floor(oe*_e),this.setViewport(0,0,k,oe)},this.getCurrentViewport=function(k){return k.copy(T)},this.getViewport=function(k){return k.copy(se)},this.setViewport=function(k,oe,_e,xe){k.isVector4?se.set(k.x,k.y,k.z,k.w):se.set(k,oe,_e,xe),ye.viewport(T.copy(se).multiplyScalar(F).round())},this.getScissor=function(k){return k.copy(ge)},this.setScissor=function(k,oe,_e,xe){k.isVector4?ge.set(k.x,k.y,k.z,k.w):ge.set(k,oe,_e,xe),ye.scissor(D.copy(ge).multiplyScalar(F).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(k){ye.setScissorTest(we=k)},this.setOpaqueSort=function(k){Q=k},this.setTransparentSort=function(k){ie=k},this.getClearColor=function(k){return k.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(k=!0,oe=!0,_e=!0){let xe=0;if(k){let le=!1;if(C!==null){const Ge=C.texture.format;le=Ge===$h||Ge===Qh||Ge===Jh}if(le){const Ge=C.texture.type,tt=Ge===as||Ge===yr||Ge===Ko||Ge===Yo||Ge===Kh||Ge===Yh,at=Fe.getClearColor(),Ze=Fe.getClearAlpha(),gt=at.r,mt=at.g,ut=at.b;tt?(m[0]=gt,m[1]=mt,m[2]=ut,m[3]=Ze,z.clearBufferuiv(z.COLOR,0,m)):(b[0]=gt,b[1]=mt,b[2]=ut,b[3]=Ze,z.clearBufferiv(z.COLOR,0,b))}else xe|=z.COLOR_BUFFER_BIT}oe&&(xe|=z.DEPTH_BUFFER_BIT),_e&&(xe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Fe.dispose(),ve.dispose(),Pe.dispose(),Ce.dispose(),St.dispose(),Lt.dispose(),ee.dispose(),Xe.dispose(),_t.dispose(),ue.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",rn),ze.removeEventListener("sessionend",Pi),qn.stop()};function De(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function $e(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const k=je.autoReset,oe=Ke.enabled,_e=Ke.autoUpdate,xe=Ke.needsUpdate,le=Ke.type;ne(),je.autoReset=k,Ke.enabled=oe,Ke.autoUpdate=_e,Ke.needsUpdate=xe,Ke.type=le}function Ne(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Re(k){const oe=k.target;oe.removeEventListener("dispose",Re),rt(oe)}function rt(k){Tt(k),Ce.remove(k)}function Tt(k){const oe=Ce.get(k).programs;oe!==void 0&&(oe.forEach(function(_e){ue.releaseProgram(_e)}),k.isShaderMaterial&&ue.releaseShaderCache(k))}this.renderBufferDirect=function(k,oe,_e,xe,le,Ge){oe===null&&(oe=re);const tt=le.isMesh&&le.matrixWorld.determinant()<0,at=Ps(k,oe,_e,xe,le);ye.setMaterial(xe,tt);let Ze=_e.index,gt=1;if(xe.wireframe===!0){if(Ze=A.getWireframeAttribute(_e),Ze===void 0)return;gt=2}const mt=_e.drawRange,ut=_e.attributes.position;let Ct=mt.start*gt,Dt=(mt.start+mt.count)*gt;Ge!==null&&(Ct=Math.max(Ct,Ge.start*gt),Dt=Math.min(Dt,(Ge.start+Ge.count)*gt)),Ze!==null?(Ct=Math.max(Ct,0),Dt=Math.min(Dt,Ze.count)):ut!=null&&(Ct=Math.max(Ct,0),Dt=Math.min(Dt,ut.count));const an=Dt-Ct;if(an<0||an===1/0)return;Xe.setup(le,xe,at,_e,Ze);let J,$=Be;if(Ze!==null&&(J=G.get(Ze),$=ot,$.setIndex(J)),le.isMesh)xe.wireframe===!0?(ye.setLineWidth(xe.wireframeLinewidth*qe()),$.setMode(z.LINES)):$.setMode(z.TRIANGLES);else if(le.isLine){let B=xe.linewidth;B===void 0&&(B=1),ye.setLineWidth(B*qe()),le.isLineSegments?$.setMode(z.LINES):le.isLineLoop?$.setMode(z.LINE_LOOP):$.setMode(z.LINE_STRIP)}else le.isPoints?$.setMode(z.POINTS):le.isSprite&&$.setMode(z.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)ta("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))$.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const B=le._multiDrawStarts,H=le._multiDrawCounts,j=le._multiDrawCount,K=Ze?G.get(Ze).bytesPerElement:1,Se=Ce.get(xe).currentProgram.getUniforms();for(let fe=0;fe<j;fe++)Se.setValue(z,"_gl_DrawID",fe),$.render(B[fe]/K,H[fe])}else if(le.isInstancedMesh)$.renderInstances(Ct,an,le.count);else if(_e.isInstancedBufferGeometry){const B=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,H=Math.min(_e.instanceCount,B);$.renderInstances(Ct,an,H)}else $.render(Ct,an)};function Zt(k,oe,_e){k.transparent===!0&&k.side===mi&&k.forceSinglePass===!1?(k.side=bi,k.needsUpdate=!0,On(k,oe,_e),k.side=Ls,k.needsUpdate=!0,On(k,oe,_e),k.side=mi):On(k,oe,_e)}this.compile=function(k,oe,_e=null){_e===null&&(_e=k),f=Pe.get(_e),f.init(oe),M.push(f),_e.traverseVisible(function(le){le.isLight&&le.layers.test(oe.layers)&&(f.pushLight(le),le.castShadow&&f.pushShadow(le))}),k!==_e&&k.traverseVisible(function(le){le.isLight&&le.layers.test(oe.layers)&&(f.pushLight(le),le.castShadow&&f.pushShadow(le))}),f.setupLights();const xe=new Set;return k.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Ge=le.material;if(Ge)if(Array.isArray(Ge))for(let tt=0;tt<Ge.length;tt++){const at=Ge[tt];Zt(at,_e,le),xe.add(at)}else Zt(Ge,_e,le),xe.add(Ge)}),f=M.pop(),xe},this.compileAsync=function(k,oe,_e=null){const xe=this.compile(k,oe,_e);return new Promise(le=>{function Ge(){if(xe.forEach(function(tt){Ce.get(tt).currentProgram.isReady()&&xe.delete(tt)}),xe.size===0){le(k);return}setTimeout(Ge,10)}ce.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let xt=null;function jn(k){xt&&xt(k)}function rn(){qn.stop()}function Pi(){qn.start()}const qn=new pp;qn.setAnimationLoop(jn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(k){xt=k,ze.setAnimationLoop(k),k===null?qn.stop():qn.start()},ze.addEventListener("sessionstart",rn),ze.addEventListener("sessionend",Pi),this.render=function(k,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(oe),oe=ze.getCamera()),k.isScene===!0&&k.onBeforeRender(_,k,oe,C),f=Pe.get(k,M.length),f.init(oe),M.push(f),W.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),V.setFromProjectionMatrix(W,ss,oe.reversedDepth),O=this.localClippingEnabled,X=He.init(this.clippingPlanes,O),g=ve.get(k,w.length),g.init(),w.push(g),ze.enabled===!0&&ze.isPresenting===!0){const Ge=_.xr.getDepthSensingMesh();Ge!==null&&Yi(Ge,oe,-1/0,_.sortObjects)}Yi(k,oe,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,ie),Ee=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,Ee&&Fe.addToRenderList(g,k),this.info.render.frame++,X===!0&&He.beginShadows();const _e=f.state.shadowsArray;Ke.render(_e,k,oe),X===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset();const xe=g.opaque,le=g.transmissive;if(f.setupLights(),oe.isArrayCamera){const Ge=oe.cameras;if(le.length>0)for(let tt=0,at=Ge.length;tt<at;tt++){const Ze=Ge[tt];En(xe,le,k,Ze)}Ee&&Fe.render(k);for(let tt=0,at=Ge.length;tt<at;tt++){const Ze=Ge[tt];hs(g,k,Ze,Ze.viewport)}}else le.length>0&&En(xe,le,k,oe),Ee&&Fe.render(k),hs(g,k,oe);C!==null&&R===0&&(Qe.updateMultisampleRenderTarget(C),Qe.updateRenderTargetMipmap(C)),k.isScene===!0&&k.onAfterRender(_,k,oe),Xe.resetDefaultState(),v=-1,x=null,M.pop(),M.length>0?(f=M[M.length-1],X===!0&&He.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Yi(k,oe,_e,xe){if(k.visible===!1)return;if(k.layers.test(oe.layers)){if(k.isGroup)_e=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(oe);else if(k.isLight)f.pushLight(k),k.castShadow&&f.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||V.intersectsSprite(k)){xe&&ae.setFromMatrixPosition(k.matrixWorld).applyMatrix4(W);const tt=ee.update(k),at=k.material;at.visible&&g.push(k,tt,at,_e,ae.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||V.intersectsObject(k))){const tt=ee.update(k),at=k.material;if(xe&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ae.copy(k.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),ae.copy(tt.boundingSphere.center)),ae.applyMatrix4(k.matrixWorld).applyMatrix4(W)),Array.isArray(at)){const Ze=tt.groups;for(let gt=0,mt=Ze.length;gt<mt;gt++){const ut=Ze[gt],Ct=at[ut.materialIndex];Ct&&Ct.visible&&g.push(k,tt,Ct,_e,ae.z,ut)}}else at.visible&&g.push(k,tt,at,_e,ae.z,null)}}const Ge=k.children;for(let tt=0,at=Ge.length;tt<at;tt++)Yi(Ge[tt],oe,_e,xe)}function hs(k,oe,_e,xe){const le=k.opaque,Ge=k.transmissive,tt=k.transparent;f.setupLightsView(_e),X===!0&&He.setGlobalState(_.clippingPlanes,_e),xe&&ye.viewport(T.copy(xe)),le.length>0&&_i(le,oe,_e),Ge.length>0&&_i(Ge,oe,_e),tt.length>0&&_i(tt,oe,_e),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function En(k,oe,_e,xe){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[xe.id]===void 0&&(f.state.transmissionRenderTarget[xe.id]=new Mr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?ca:as,minFilter:Ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const Ge=f.state.transmissionRenderTarget[xe.id],tt=xe.viewport||T;Ge.setSize(tt.z*_.transmissionResolutionScale,tt.w*_.transmissionResolutionScale);const at=_.getRenderTarget(),Ze=_.getActiveCubeFace(),gt=_.getActiveMipmapLevel();_.setRenderTarget(Ge),_.getClearColor(P),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Ee&&Fe.render(_e);const mt=_.toneMapping;_.toneMapping=Zs;const ut=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),f.setupLightsView(xe),X===!0&&He.setGlobalState(_.clippingPlanes,xe),_i(k,_e,xe),Qe.updateMultisampleRenderTarget(Ge),Qe.updateRenderTargetMipmap(Ge),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Dt=0,an=oe.length;Dt<an;Dt++){const J=oe[Dt],$=J.object,B=J.geometry,H=J.material,j=J.group;if(H.side===mi&&$.layers.test(xe.layers)){const K=H.side;H.side=bi,H.needsUpdate=!0,nr($,_e,xe,B,H,j),H.side=K,H.needsUpdate=!0,Ct=!0}}Ct===!0&&(Qe.updateMultisampleRenderTarget(Ge),Qe.updateRenderTargetMipmap(Ge))}_.setRenderTarget(at,Ze,gt),_.setClearColor(P,N),ut!==void 0&&(xe.viewport=ut),_.toneMapping=mt}function _i(k,oe,_e){const xe=oe.isScene===!0?oe.overrideMaterial:null;for(let le=0,Ge=k.length;le<Ge;le++){const tt=k[le],at=tt.object,Ze=tt.geometry,gt=tt.group;let mt=tt.material;mt.allowOverride===!0&&xe!==null&&(mt=xe),at.layers.test(_e.layers)&&nr(at,oe,_e,Ze,mt,gt)}}function nr(k,oe,_e,xe,le,Ge){k.onBeforeRender(_,oe,_e,xe,le,Ge),k.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),le.onBeforeRender(_,oe,_e,xe,k,Ge),le.transparent===!0&&le.side===mi&&le.forceSinglePass===!1?(le.side=bi,le.needsUpdate=!0,_.renderBufferDirect(_e,oe,xe,le,k,Ge),le.side=Ls,le.needsUpdate=!0,_.renderBufferDirect(_e,oe,xe,le,k,Ge),le.side=mi):_.renderBufferDirect(_e,oe,xe,le,k,Ge),k.onAfterRender(_,oe,_e,xe,le,Ge)}function On(k,oe,_e){oe.isScene!==!0&&(oe=re);const xe=Ce.get(k),le=f.state.lights,Ge=f.state.shadowsArray,tt=le.state.version,at=ue.getParameters(k,le.state,Ge,oe,_e),Ze=ue.getProgramCacheKey(at);let gt=xe.programs;xe.environment=k.isMeshStandardMaterial?oe.environment:null,xe.fog=oe.fog,xe.envMap=(k.isMeshStandardMaterial?Lt:St).get(k.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&k.envMap===null?oe.environmentRotation:k.envMapRotation,gt===void 0&&(k.addEventListener("dispose",Re),gt=new Map,xe.programs=gt);let mt=gt.get(Ze);if(mt!==void 0){if(xe.currentProgram===mt&&xe.lightsStateVersion===tt)return Di(k,at),mt}else at.uniforms=ue.getUniforms(k),k.onBeforeCompile(at,_),mt=ue.acquireProgram(at,Ze),gt.set(Ze,mt),xe.uniforms=at.uniforms;const ut=xe.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(ut.clippingPlanes=He.uniform),Di(k,at),xe.needsLights=$n(k),xe.lightsStateVersion=tt,xe.needsLights&&(ut.ambientLightColor.value=le.state.ambient,ut.lightProbe.value=le.state.probe,ut.directionalLights.value=le.state.directional,ut.directionalLightShadows.value=le.state.directionalShadow,ut.spotLights.value=le.state.spot,ut.spotLightShadows.value=le.state.spotShadow,ut.rectAreaLights.value=le.state.rectArea,ut.ltc_1.value=le.state.rectAreaLTC1,ut.ltc_2.value=le.state.rectAreaLTC2,ut.pointLights.value=le.state.point,ut.pointLightShadows.value=le.state.pointShadow,ut.hemisphereLights.value=le.state.hemi,ut.directionalShadowMap.value=le.state.directionalShadowMap,ut.directionalShadowMatrix.value=le.state.directionalShadowMatrix,ut.spotShadowMap.value=le.state.spotShadowMap,ut.spotLightMatrix.value=le.state.spotLightMatrix,ut.spotLightMap.value=le.state.spotLightMap,ut.pointShadowMap.value=le.state.pointShadowMap,ut.pointShadowMatrix.value=le.state.pointShadowMatrix),xe.currentProgram=mt,xe.uniformsList=null,mt}function ir(k){if(k.uniformsList===null){const oe=k.currentProgram.getUniforms();k.uniformsList=rc.seqWithValue(oe.seq,k.uniforms)}return k.uniformsList}function Di(k,oe){const _e=Ce.get(k);_e.outputColorSpace=oe.outputColorSpace,_e.batching=oe.batching,_e.batchingColor=oe.batchingColor,_e.instancing=oe.instancing,_e.instancingColor=oe.instancingColor,_e.instancingMorph=oe.instancingMorph,_e.skinning=oe.skinning,_e.morphTargets=oe.morphTargets,_e.morphNormals=oe.morphNormals,_e.morphColors=oe.morphColors,_e.morphTargetsCount=oe.morphTargetsCount,_e.numClippingPlanes=oe.numClippingPlanes,_e.numIntersection=oe.numClipIntersection,_e.vertexAlphas=oe.vertexAlphas,_e.vertexTangents=oe.vertexTangents,_e.toneMapping=oe.toneMapping}function Ps(k,oe,_e,xe,le){oe.isScene!==!0&&(oe=re),Qe.resetTextureUnits();const Ge=oe.fog,tt=xe.isMeshStandardMaterial?oe.environment:null,at=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:li,Ze=(xe.isMeshStandardMaterial?Lt:St).get(xe.envMap||tt),gt=xe.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,mt=!!_e.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),ut=!!_e.morphAttributes.position,Ct=!!_e.morphAttributes.normal,Dt=!!_e.morphAttributes.color;let an=Zs;xe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(an=_.toneMapping);const J=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,$=J!==void 0?J.length:0,B=Ce.get(xe),H=f.state.lights;if(X===!0&&(O===!0||k!==x)){const Ye=k===x&&xe.id===v;He.setState(xe,k,Ye)}let j=!1;xe.version===B.__version?(B.needsLights&&B.lightsStateVersion!==H.state.version||B.outputColorSpace!==at||le.isBatchedMesh&&B.batching===!1||!le.isBatchedMesh&&B.batching===!0||le.isBatchedMesh&&B.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&B.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&B.instancing===!1||!le.isInstancedMesh&&B.instancing===!0||le.isSkinnedMesh&&B.skinning===!1||!le.isSkinnedMesh&&B.skinning===!0||le.isInstancedMesh&&B.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&B.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&B.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&B.instancingMorph===!1&&le.morphTexture!==null||B.envMap!==Ze||xe.fog===!0&&B.fog!==Ge||B.numClippingPlanes!==void 0&&(B.numClippingPlanes!==He.numPlanes||B.numIntersection!==He.numIntersection)||B.vertexAlphas!==gt||B.vertexTangents!==mt||B.morphTargets!==ut||B.morphNormals!==Ct||B.morphColors!==Dt||B.toneMapping!==an||B.morphTargetsCount!==$)&&(j=!0):(j=!0,B.__version=xe.version);let K=B.currentProgram;j===!0&&(K=On(xe,oe,le));let Se=!1,fe=!1,Te=!1;const pe=K.getUniforms(),Ue=B.uniforms;if(ye.useProgram(K.program)&&(Se=!0,fe=!0,Te=!0),xe.id!==v&&(v=xe.id,fe=!0),Se||x!==k){ye.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),pe.setValue(z,"projectionMatrix",k.projectionMatrix),pe.setValue(z,"viewMatrix",k.matrixWorldInverse);const We=pe.map.cameraPosition;We!==void 0&&We.setValue(z,q.setFromMatrixPosition(k.matrixWorld)),de.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&pe.setValue(z,"isOrthographic",k.isOrthographicCamera===!0),x!==k&&(x=k,fe=!0,Te=!0)}if(le.isSkinnedMesh){pe.setOptional(z,le,"bindMatrix"),pe.setOptional(z,le,"bindMatrixInverse");const Ye=le.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),pe.setValue(z,"boneTexture",Ye.boneTexture,Qe))}le.isBatchedMesh&&(pe.setOptional(z,le,"batchingTexture"),pe.setValue(z,"batchingTexture",le._matricesTexture,Qe),pe.setOptional(z,le,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",le._indirectTexture,Qe),pe.setOptional(z,le,"batchingColorTexture"),le._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",le._colorsTexture,Qe));const be=_e.morphAttributes;if((be.position!==void 0||be.normal!==void 0||be.color!==void 0)&&Ae.update(le,_e,K),(fe||B.receiveShadow!==le.receiveShadow)&&(B.receiveShadow=le.receiveShadow,pe.setValue(z,"receiveShadow",le.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(Ue.envMap.value=Ze,Ue.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&oe.environment!==null&&(Ue.envMapIntensity.value=oe.environmentIntensity),fe&&(pe.setValue(z,"toneMappingExposure",_.toneMappingExposure),B.needsLights&&us(Ue,Te),Ge&&xe.fog===!0&&me.refreshFogUniforms(Ue,Ge),me.refreshMaterialUniforms(Ue,xe,F,Y,f.state.transmissionRenderTarget[k.id]),rc.upload(z,ir(B),Ue,Qe)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(rc.upload(z,ir(B),Ue,Qe),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&pe.setValue(z,"center",le.center),pe.setValue(z,"modelViewMatrix",le.modelViewMatrix),pe.setValue(z,"normalMatrix",le.normalMatrix),pe.setValue(z,"modelMatrix",le.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){const Ye=xe.uniformsGroups;for(let We=0,Ie=Ye.length;We<Ie;We++){const Ve=Ye[We];_t.update(Ve,K),_t.bind(Ve,K)}}return K}function us(k,oe){k.ambientLightColor.needsUpdate=oe,k.lightProbe.needsUpdate=oe,k.directionalLights.needsUpdate=oe,k.directionalLightShadows.needsUpdate=oe,k.pointLights.needsUpdate=oe,k.pointLightShadows.needsUpdate=oe,k.spotLights.needsUpdate=oe,k.spotLightShadows.needsUpdate=oe,k.rectAreaLights.needsUpdate=oe,k.hemisphereLights.needsUpdate=oe}function $n(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(k,oe,_e){const xe=Ce.get(k);xe.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),Ce.get(k.texture).__webglTexture=oe,Ce.get(k.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:_e,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,oe){const _e=Ce.get(k);_e.__webglFramebuffer=oe,_e.__useDefaultFramebuffer=oe===void 0};const Xn=z.createFramebuffer();this.setRenderTarget=function(k,oe=0,_e=0){C=k,y=oe,R=_e;let xe=!0,le=null,Ge=!1,tt=!1;if(k){const Ze=Ce.get(k);if(Ze.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(z.FRAMEBUFFER,null),xe=!1;else if(Ze.__webglFramebuffer===void 0)Qe.setupRenderTarget(k);else if(Ze.__hasExternalTextures)Qe.rebindTextures(k,Ce.get(k.texture).__webglTexture,Ce.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){const ut=k.depthTexture;if(Ze.__boundDepthTexture!==ut){if(ut!==null&&Ce.has(ut)&&(k.width!==ut.image.width||k.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(k)}}const gt=k.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(tt=!0);const mt=Ce.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(mt[oe])?le=mt[oe][_e]:le=mt[oe],Ge=!0):k.samples>0&&Qe.useMultisampledRTT(k)===!1?le=Ce.get(k).__webglMultisampledFramebuffer:Array.isArray(mt)?le=mt[_e]:le=mt,T.copy(k.viewport),D.copy(k.scissor),L=k.scissorTest}else T.copy(se).multiplyScalar(F).floor(),D.copy(ge).multiplyScalar(F).floor(),L=we;if(_e!==0&&(le=Xn),ye.bindFramebuffer(z.FRAMEBUFFER,le)&&xe&&ye.drawBuffers(k,le),ye.viewport(T),ye.scissor(D),ye.setScissorTest(L),Ge){const Ze=Ce.get(k.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze.__webglTexture,_e)}else if(tt){const Ze=oe;for(let gt=0;gt<k.textures.length;gt++){const mt=Ce.get(k.textures[gt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+gt,mt.__webglTexture,_e,Ze)}}else if(k!==null&&_e!==0){const Ze=Ce.get(k.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ze.__webglTexture,_e)}v=-1},this.readRenderTargetPixels=function(k,oe,_e,xe,le,Ge,tt,at=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Ce.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&tt!==void 0&&(Ze=Ze[tt]),Ze){ye.bindFramebuffer(z.FRAMEBUFFER,Ze);try{const gt=k.textures[at],mt=gt.format,ut=gt.type;if(!de.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=k.width-xe&&_e>=0&&_e<=k.height-le&&(k.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+at),z.readPixels(oe,_e,xe,le,nt.convert(mt),nt.convert(ut),Ge))}finally{const gt=C!==null?Ce.get(C).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(k,oe,_e,xe,le,Ge,tt,at=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Ce.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&tt!==void 0&&(Ze=Ze[tt]),Ze)if(oe>=0&&oe<=k.width-xe&&_e>=0&&_e<=k.height-le){ye.bindFramebuffer(z.FRAMEBUFFER,Ze);const gt=k.textures[at],mt=gt.format,ut=gt.type;if(!de.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.bufferData(z.PIXEL_PACK_BUFFER,Ge.byteLength,z.STREAM_READ),k.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+at),z.readPixels(oe,_e,xe,le,nt.convert(mt),nt.convert(ut),0);const Dt=C!==null?Ce.get(C).__webglFramebuffer:null;ye.bindFramebuffer(z.FRAMEBUFFER,Dt);const an=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await b1(z,an,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ge),z.deleteBuffer(Ct),z.deleteSync(an),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,oe=null,_e=0){const xe=Math.pow(2,-_e),le=Math.floor(k.image.width*xe),Ge=Math.floor(k.image.height*xe),tt=oe!==null?oe.x:0,at=oe!==null?oe.y:0;Qe.setTexture2D(k,0),z.copyTexSubImage2D(z.TEXTURE_2D,_e,0,0,tt,at,le,Ge),ye.unbindTexture()};const ds=z.createFramebuffer(),en=z.createFramebuffer();this.copyTextureToTexture=function(k,oe,_e=null,xe=null,le=0,Ge=null){Ge===null&&(le!==0?(ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ge=le,le=0):Ge=0);let tt,at,Ze,gt,mt,ut,Ct,Dt,an;const J=k.isCompressedTexture?k.mipmaps[Ge]:k.image;if(_e!==null)tt=_e.max.x-_e.min.x,at=_e.max.y-_e.min.y,Ze=_e.isBox3?_e.max.z-_e.min.z:1,gt=_e.min.x,mt=_e.min.y,ut=_e.isBox3?_e.min.z:0;else{const be=Math.pow(2,-le);tt=Math.floor(J.width*be),at=Math.floor(J.height*be),k.isDataArrayTexture?Ze=J.depth:k.isData3DTexture?Ze=Math.floor(J.depth*be):Ze=1,gt=0,mt=0,ut=0}xe!==null?(Ct=xe.x,Dt=xe.y,an=xe.z):(Ct=0,Dt=0,an=0);const $=nt.convert(oe.format),B=nt.convert(oe.type);let H;oe.isData3DTexture?(Qe.setTexture3D(oe,0),H=z.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(Qe.setTexture2DArray(oe,0),H=z.TEXTURE_2D_ARRAY):(Qe.setTexture2D(oe,0),H=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,oe.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,oe.unpackAlignment);const j=z.getParameter(z.UNPACK_ROW_LENGTH),K=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Se=z.getParameter(z.UNPACK_SKIP_PIXELS),fe=z.getParameter(z.UNPACK_SKIP_ROWS),Te=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,J.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,J.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,gt),z.pixelStorei(z.UNPACK_SKIP_ROWS,mt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ut);const pe=k.isDataArrayTexture||k.isData3DTexture,Ue=oe.isDataArrayTexture||oe.isData3DTexture;if(k.isDepthTexture){const be=Ce.get(k),Ye=Ce.get(oe),We=Ce.get(be.__renderTarget),Ie=Ce.get(Ye.__renderTarget);ye.bindFramebuffer(z.READ_FRAMEBUFFER,We.__webglFramebuffer),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ve=0;Ve<Ze;Ve++)pe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(k).__webglTexture,le,ut+Ve),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(oe).__webglTexture,Ge,an+Ve)),z.blitFramebuffer(gt,mt,tt,at,Ct,Dt,tt,at,z.DEPTH_BUFFER_BIT,z.NEAREST);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(le!==0||k.isRenderTargetTexture||Ce.has(k)){const be=Ce.get(k),Ye=Ce.get(oe);ye.bindFramebuffer(z.READ_FRAMEBUFFER,ds),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,en);for(let We=0;We<Ze;We++)pe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.__webglTexture,le,ut+We):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,le),Ue?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ye.__webglTexture,Ge,an+We):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ye.__webglTexture,Ge),le!==0?z.blitFramebuffer(gt,mt,tt,at,Ct,Dt,tt,at,z.COLOR_BUFFER_BIT,z.NEAREST):Ue?z.copyTexSubImage3D(H,Ge,Ct,Dt,an+We,gt,mt,tt,at):z.copyTexSubImage2D(H,Ge,Ct,Dt,gt,mt,tt,at);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ue?k.isDataTexture||k.isData3DTexture?z.texSubImage3D(H,Ge,Ct,Dt,an,tt,at,Ze,$,B,J.data):oe.isCompressedArrayTexture?z.compressedTexSubImage3D(H,Ge,Ct,Dt,an,tt,at,Ze,$,J.data):z.texSubImage3D(H,Ge,Ct,Dt,an,tt,at,Ze,$,B,J):k.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ge,Ct,Dt,tt,at,$,B,J.data):k.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ge,Ct,Dt,J.width,J.height,$,J.data):z.texSubImage2D(z.TEXTURE_2D,Ge,Ct,Dt,tt,at,$,B,J);z.pixelStorei(z.UNPACK_ROW_LENGTH,j),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,K),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Se),z.pixelStorei(z.UNPACK_SKIP_ROWS,fe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Te),Ge===0&&oe.generateMipmaps&&z.generateMipmap(H),ye.unbindTexture()},this.initRenderTarget=function(k){Ce.get(k).__webglFramebuffer===void 0&&Qe.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Qe.setTextureCube(k,0):k.isData3DTexture?Qe.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Qe.setTexture2DArray(k,0):Qe.setTexture2D(k,0),ye.unbindTexture()},this.resetState=function(){y=0,R=0,C=null,ye.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}}const Gd={type:"change"},gu={type:"start"},xp={type:"end"},Ya=new ha,Wd=new Xs,Bx=Math.cos(70*la.DEG2RAD),Dn=new te,fi=2*Math.PI,dn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_l=1e-6;class zx extends tg{constructor(e,t=null){super(e,t),this.state=dn.NONE,this.target=new te,this.cursor=new te,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qr.ROTATE,MIDDLE:Qr.DOLLY,RIGHT:Qr.PAN},this.touches={ONE:jr.ROTATE,TWO:jr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new te,this._lastQuaternion=new yn,this._lastTargetPosition=new te,this._quat=new yn().setFromUnitVectors(e.up,new te(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gd,this._sphericalDelta=new gd,this._scale=1,this._panOffset=new te,this._rotateStart=new wt,this._rotateEnd=new wt,this._rotateDelta=new wt,this._panStart=new wt,this._panEnd=new wt,this._panDelta=new wt,this._dollyStart=new wt,this._dollyEnd=new wt,this._dollyDelta=new wt,this._dollyDirection=new te,this._mouse=new wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vx.bind(this),this._onPointerDown=Hx.bind(this),this._onPointerUp=Gx.bind(this),this._onContextMenu=Zx.bind(this),this._onMouseWheel=qx.bind(this),this._onKeyDown=Xx.bind(this),this._onTouchStart=Kx.bind(this),this._onTouchMove=Yx.bind(this),this._onMouseDown=Wx.bind(this),this._onMouseMove=jx.bind(this),this._interceptControlDown=Jx.bind(this),this._interceptControlUp=Qx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gd),this.update(),this.state=dn.NONE}update(e=null){const t=this.object.position;Dn.copy(t).sub(this.target),Dn.applyQuaternion(this._quat),this._spherical.setFromVector3(Dn),this.autoRotate&&this.state===dn.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fi:n>Math.PI&&(n-=fi),s<-Math.PI?s+=fi:s>Math.PI&&(s-=fi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Dn.setFromSpherical(this._spherical),Dn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Dn.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new te(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new te(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ya.origin.copy(this.object.position),Ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ya.direction))<Bx?this.object.lookAt(this.target):(Wd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ya.intersectPlane(Wd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_l||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_l||this._lastTargetPosition.distanceToSquared(this.target)>_l?(this.dispatchEvent(Gd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fi/60*this.autoRotateSpeed*e:fi/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dn.setFromMatrixColumn(t,0),Dn.multiplyScalar(-e),this._panOffset.add(Dn)}_panUp(e,t){this.screenSpacePanning===!0?Dn.setFromMatrixColumn(t,1):(Dn.setFromMatrixColumn(t,0),Dn.crossVectors(this.object.up,Dn)),Dn.multiplyScalar(e),this._panOffset.add(Dn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Dn.copy(s).sub(this.target);let r=Dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/t.clientHeight),this._rotateUp(fi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/t.clientHeight),this._rotateUp(fi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new wt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Hx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Vx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Gx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xp),this.state=dn.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Wx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dn.DOLLY;break;case Qr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dn.ROTATE}break;case Qr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dn.PAN}break;default:this.state=dn.NONE}this.state!==dn.NONE&&this.dispatchEvent(gu)}function jx(i){switch(this.state){case dn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function qx(i){this.enabled===!1||this.enableZoom===!1||this.state!==dn.NONE||(i.preventDefault(),this.dispatchEvent(gu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xp))}function Xx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Kx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case jr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=dn.TOUCH_ROTATE;break;case jr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=dn.TOUCH_PAN;break;default:this.state=dn.NONE}break;case 2:switch(this.touches.TWO){case jr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dn.TOUCH_DOLLY_PAN;break;case jr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dn.TOUCH_DOLLY_ROTATE;break;default:this.state=dn.NONE}break;default:this.state=dn.NONE}this.state!==dn.NONE&&this.dispatchEvent(gu)}function Yx(i){switch(this._trackPointer(i),this.state){case dn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dn.NONE}}function Zx(i){this.enabled!==!1&&i.preventDefault()}function Jx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jd(i,e){if(e===Gm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Th||e===zf){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Th)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class vp extends bo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new iv(t)}),this.register(function(t){return new sv(t)}),this.register(function(t){return new fv(t)}),this.register(function(t){return new pv(t)}),this.register(function(t){return new mv(t)}),this.register(function(t){return new ov(t)}),this.register(function(t){return new av(t)}),this.register(function(t){return new cv(t)}),this.register(function(t){return new lv(t)}),this.register(function(t){return new nv(t)}),this.register(function(t){return new hv(t)}),this.register(function(t){return new rv(t)}),this.register(function(t){return new dv(t)}),this.register(function(t){return new uv(t)}),this.register(function(t){return new ev(t)}),this.register(function(t){return new gv(t)}),this.register(function(t){return new bv(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Xo.extractUrlBase(e);o=Xo.resolveURL(l,this.path)}else o=Xo.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new up(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===yp){try{o[Gt.KHR_BINARY_GLTF]=new _v(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Pv(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Gt.KHR_MATERIALS_UNLIT:o[u]=new tv;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[u]=new xv(r,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[u]=new vv;break;case Gt.KHR_MESH_QUANTIZATION:o[u]=new yv;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function $x(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ev{constructor(e){this.parser=e,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Et(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],li);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new dp(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new F0(h),l.distance=u;break;case"spot":l=new N0(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),$i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class tv{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return br}extendParams(e,t,n){const s=[];e.color=new Et(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],li),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gn))}return Promise.all(s)}}class nv{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class iv{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new wt(a,a)}return Promise.all(r)}}class sv{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class rv{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class ov{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Et(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],li)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Gn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class av{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class cv{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Et().setRGB(a[0],a[1],a[2],li),Promise.all(r)}}class lv{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class hv{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Et().setRGB(a[0],a[1],a[2],li),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Gn)),Promise.all(r)}}class uv{constructor(e){this.parser=e,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class dv{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ls}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class fv{constructor(e){this.parser=e,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class pv{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class mv{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class gv{constructor(e){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}}class bv{constructor(e){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Ai.TRIANGLES&&l.mode!==Ai.TRIANGLE_STRIP&&l.mode!==Ai.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(const m of u){const b=new Mt,g=new te,f=new yn,w=new te(1,1,1),M=new X1(m.geometry,m.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,_),c.SCALE&&w.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,b.compose(g,f,w));for(const _ in c)if(_==="_COLOR_0"){const S=c[_];M.instanceColor=new Rh(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Mn.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const yp="glTF",Lo=12,qd={JSON:1313821514,BIN:5130562};class _v{constructor(e){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Lo,r=new DataView(e,Lo);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===qd.JSON){const l=new Uint8Array(e,Lo+o,a);this.content=n.decode(l)}else if(c===qd.BIN){const l=Lo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class xv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Ih[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Ih[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],p=to[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(const m in p.attributes){const b=p.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}u(p)},a,l,li,d)})})}}class vv{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class yv{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}}class Mp extends da{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,m=e*l,b=m-l,g=-2*p+3*d,f=p-d,w=1-g,M=f-d+u;for(let _=0;_!==a;_++){const S=o[b+_+a],y=o[b+_+c]*h,R=o[m+_+a],C=o[m+_]*h;r[_]=w*S+M*y+g*R+f*C}return r}}const Mv=new yn;class Sv extends Mp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Mv.fromArray(r).normalize().toArray(r),r}}const Ai={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},to={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xd={9728:ai,9729:Mi,9984:Pf,9985:ec,9986:Oo,9987:Ts},Kd={33071:Ks,33648:fc,10497:oo},xl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ih={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wv={CUBICSPLINE:void 0,LINEAR:$o,STEP:Qo},vl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ev(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ls})),i.DefaultMaterial}function ur(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Tv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Av(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rv(i){let e;const t=i.extensions&&i.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yl(t.attributes):e=i.indices+":"+yl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yl(i.targets[n]);return e}function yl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Lv=new Mt;class Pv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $x,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new D0(this.options.manager):this.textureLoader=new B0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new up(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ur(r,a,s),$i(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Xo.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=xl[s.type],a=to[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new kn(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=xl[s.type],l=to[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let b,g;if(p&&p!==u){const f=Math.floor(d/p),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count;let M=t.cache.get(w);M||(b=new l(a,f*p,s.count*p/h),M=new G1(b,p/h),t.cache.add(w,M)),g=new ru(M,c,d%p/h,m)}else a===null?b=new l(s.count*c):b=new l(a,d,s.count*c),g=new kn(b,c,m);if(s.sparse!==void 0){const f=xl.SCALAR,w=to[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,S=new w(o[1],M,s.sparse.count*f),y=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new kn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,C=S.length;R<C;R++){const v=S[R];if(g.setX(v,y[R*c]),c>=2&&g.setY(v,y[R*c+1]),c>=3&&g.setZ(v,y[R*c+2]),c>=4&&g.setW(v,y[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Xd[d.magFilter]||Mi,h.minFilter=Xd[d.minFilter]||Ts,h.wrapS=Kd[d.wrapS]||oo,h.wrapT=Kd[d.wrapT]||oo,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ai&&h.minFilter!==Mi,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let m=d;t.isImageBitmapLoader===!0&&(m=function(b){const g=new In(b);g.needsUpdate=!0,d(g)}),t.load(Xo.resolveURL(u,r.path),m,void 0,p)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),$i(u,o),u.userData.mimeType=o.mimeType||Cv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Gt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ep,os.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new wc,os.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Tc}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Gt.KHR_MATERIALS_UNLIT]){const u=s[Gt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Et(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],li),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Gn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=mi);const h=r.alphaMode||vl.OPAQUE;if(h===vl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===vl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==br&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new wt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==br&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==br){const u=r.emissiveFactor;a.emissive=new Et().setRGB(u[0],u[1],u[2],li)}return r.emissiveTexture!==void 0&&o!==br&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Gn)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),$i(u,r),t.associations.set(u,{materials:e}),r.extensions&&ur(s,u,r),u})}createUniqueName(e){const t=sn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Yd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=Rv(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Yd(new ui,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?Ev(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,m=h.length;p<m;p++){const b=h[p],g=o[p];let f;const w=l[p];if(g.mode===Ai.TRIANGLES||g.mode===Ai.TRIANGLE_STRIP||g.mode===Ai.TRIANGLE_FAN||g.mode===void 0)f=r.isSkinnedMesh===!0?new Jf(b,w):new gi(b,w),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),g.mode===Ai.TRIANGLE_STRIP?f.geometry=jd(f.geometry,zf):g.mode===Ai.TRIANGLE_FAN&&(f.geometry=jd(f.geometry,Th));else if(g.mode===Ai.LINES)f=new cu(b,w);else if(g.mode===Ai.LINE_STRIP)f=new au(b,w);else if(g.mode===Ai.LINE_LOOP)f=new J1(b,w);else if(g.mode===Ai.POINTS)f=new Q1(b,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&Av(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),$i(f,r),g.extensions&&ur(s,f,g),t.assignFinalMaterial(f),u.push(f)}for(let p=0,m=u.length;p<m;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&ur(s,u[0],r),u[0];const d=new Wi;r.extensions&&ur(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,m=u.length;p<m;p++)d.add(u[p]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new si(la.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new du(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new Mt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sc(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const p=s.channels[u],m=s.samplers[p.sampler],b=p.target,g=b.node,f=s.parameters!==void 0?s.parameters[m.input]:m.input,w=s.parameters!==void 0?s.parameters[m.output]:m.output;b.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",w)),l.push(m),h.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],p=u[1],m=u[2],b=u[3],g=u[4],f=[];for(let M=0,_=d.length;M<_;M++){const S=d[M],y=p[M],R=m[M],C=b[M],v=g[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const x=n._createAnimationTracks(S,y,R,C,v);if(x)for(let T=0;T<x.length;T++)f.push(x[T])}const w=new xc(r,void 0,f);return $i(w,s),w})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Lv)});for(let p=0,m=u.length;p<m;p++)h.add(u[p]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Qf:l.length>1?h=new Wi:l.length===1?h=l[0]:h=new Mn,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),$i(h,r),r.extensions&&ur(n,h,r),r.matrix!==void 0){const u=new Mt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Wi;n.name&&(r.name=s.createUniqueName(n.name)),$i(r,n),n.extensions&&ur(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,p]of s.associations)(d instanceof os||d instanceof In)&&u.set(d,p);return h.traverse(d=>{const p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Hs[r.path]===Hs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Hs[r.path]){case Hs.weights:l=ho;break;case Hs.rotation:l=Js;break;case Hs.translation:case Hs.scale:l=Qs;break;default:n.itemSize===1?l=ho:l=Qs;break}const h=s.interpolation!==void 0?wv[s.interpolation]:$o,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){const m=new l(c[d]+"."+Hs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=kh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Js?Sv:Mp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Dv(i,e,t){const n=e.attributes,s=new qi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new te(c[0],c[1],c[2]),new te(l[0],l[1],l[2])),a.normalized){const h=kh(to[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new te,c=new te;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){const b=kh(to[d.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new cs;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Yd(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=Ih[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Kt.workingColorSpace!==li&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Kt.workingColorSpace}" not supported.`),$i(i,e),Dv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Tv(i,e.targets,t):i})}var Iv=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?a(e):a(i),r,o=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function a(f){for(var w=new Uint8Array(f.length),M=0;M<f.length;++M){var _=f.charCodeAt(M);w[M]=_>96?_-97:_>64?_-39:_+4}for(var S=0,M=0;M<f.length;++M)w[S++]=w[M]<60?n[w[M]]:(w[M]-60)*64+w[++M];return w.buffer.slice(0,S)}function c(f,w,M,_,S,y,R){var C=f.exports.sbrk,v=_+3&-4,x=C(v*S),T=C(y.length),D=new Uint8Array(f.exports.memory.buffer);D.set(y,T);var L=w(x,_,S,T,y.length);if(L==0&&R&&R(x,v,S),M.set(D.subarray(x,x+_*S)),C(x-C(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var w={object:new Worker(f),pending:0,requests:{}};return w.object.onmessage=function(M){var _=M.data;w.pending-=_.count,w.requests[_.id][_.action](_.value),delete w.requests[_.id]},w}function m(f){for(var w="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),M=new Blob([w],{type:"text/javascript"}),_=URL.createObjectURL(M),S=u.length;S<f;++S)u[S]=p(_);for(var S=f;S<u.length;++S)u[S].object.postMessage({});u.length=f,URL.revokeObjectURL(_)}function b(f,w,M,_,S){for(var y=u[0],R=1;R<u.length;++R)u[R].pending<y.pending&&(y=u[R]);return new Promise(function(C,v){var x=new Uint8Array(M),T=++d;y.pending+=f,y.requests[T]={resolve:C,reject:v},y.object.postMessage({id:T,count:f,size:w,source:x,mode:_,filter:S},[x.buffer])})}function g(f){var w=f.data;self.ready.then(function(M){if(!w.id)return self.close();try{var _=new Uint8Array(w.count*w.size);c(M,M.exports[w.mode],_,w.count,w.size,w.source,M.exports[w.filter]),self.postMessage({id:w.id,count:w.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:w.id,count:w.count,action:"reject",value:S})}})}return{ready:o,supported:!0,useWorkers:function(f){m(f)},decodeVertexBuffer:function(f,w,M,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,f,w,M,_,r.exports[l[S]])},decodeIndexBuffer:function(f,w,M,_){c(r,r.exports.meshopt_decodeIndexBuffer,f,w,M,_)},decodeIndexSequence:function(f,w,M,_){c(r,r.exports.meshopt_decodeIndexSequence,f,w,M,_)},decodeGltfBuffer:function(f,w,M,_,S,y){c(r,r.exports[h[S]],f,w,M,_,r.exports[l[y]])},decodeGltfBufferAsync:function(f,w,M,_,S){return u.length>0?b(f,w,M,h[_],l[S]):o.then(function(){var y=new Uint8Array(f*w);return c(r,r.exports[h[_]],y,f,w,M,r.exports[l[S]]),y})}}})();async function kv(i,e){const t=new ArrayBuffer(i.reduce((o,a)=>o+a.length,0));let n=0,s=0;async function r(){for(;s<i.length;){const{url:o,offset:a,length:c}=i[s++],l=new URL(o,location.href),h=await fetch(l,{});if(!h.ok)throw new Error("Scene resource unavailable");let u=new Uint8Array(await h.arrayBuffer());if(u.length!==c)throw new Error("Incomplete scene resource");new Uint8Array(t,a,c).set(u),n+=c,e(.71*n/t.byteLength)}}return await Promise.all([r(),r(),r()]),t}const Nv=()=>performance.now();Nv();var Uv={agony:[{url:"./scene/920dcb84ac5f40b0-0",offset:0,length:379747}],baal:[{url:"./scene/da25e31cdcd22e1c-0",offset:0,length:226245}],bombshell:[{url:"./scene/fbad28fc93245913-0",offset:0,length:310680}],buzz:[{url:"./scene/51f05ef559517b12-0",offset:0,length:336302}],carnage:[{url:"./scene/2e32d1321a14f3a1-0",offset:0,length:341520}],deathstorm:[{url:"./scene/9a336af3e27588b4-0",offset:0,length:446583}],dusk:[{url:"./scene/560c6a004d48fdd6-0",offset:0,length:74613}],ezekiel:[{url:"./scene/f0294cb464461f6a-0",offset:0,length:256419}],flipside:[{url:"./scene/f2858850d276ee59-0",offset:0,length:433179}],ghost:[{url:"./scene/4e3840a7393bce25-0",offset:0,length:380223}],gwen:[{url:"./scene/beb82ded52fc1f9d-0",offset:0,length:382513}],gwenom:[{url:"./scene/8adb8709c9a751a8-0",offset:0,length:417962}],hornet:[{url:"./scene/65acd19b90adfe19-0",offset:0,length:320185}],ichor:[{url:"./scene/22cc0d62178b61f5-0",offset:0,length:436596}],iguana:[{url:"./scene/ef8e80f302dca562-0",offset:0,length:413801}],iron:[{url:"./scene/be298dc78e1685af-0",offset:0,length:563444}],knull:[{url:"./scene/6027ab076080c968-0",offset:0,length:728368}],lasher:[{url:"./scene/22ae2c14f084268a-0",offset:0,length:283924}],mace:[{url:"./scene/6427d4b2a9d07f50-0",offset:0,length:402013}],mania:[{url:"./scene/4901570daf0ecd37-0",offset:0,length:330458}],"miles-fn":[{url:"./scene/abda2da99b25da62-0",offset:0,length:232937}],miles:[{url:"./scene/cdba259616c11411-0",offset:0,length:94618}],nia:[{url:"./scene/11152ebb2f00eef9-0",offset:0,length:143184}],spider:[{url:"./scene/3b45a4be59bab7d6-0",offset:0,length:746249}],spidergwen2:[{url:"./scene/26fcff5956d2e4d9-0",offset:0,length:297550}],spiderham:[{url:"./scene/673f2f64936ce4df-0",offset:0,length:394560}],spidermanhomecoming:[{url:"./scene/54cae6442643b745-0",offset:0,length:486242}],spidervenom:[{url:"./scene/bd9a09b58e5bb768-0",offset:0,length:332298}],tam:[{url:"./scene/12642b1b60fc7015-0",offset:0,length:143176}]};async function Fv(i,e,t,n){const s=new vp().setMeshoptDecoder(Iv);s.register(o=>({name:"scene-buffer",beforeRoot(){o.cache.add("buffer:0",Promise.resolve(e))}}));const r=await s.parseAsync(i,"");return r.parser=null,r}async function Ov(i,e=()=>{}){const t=Uv[i];if(!t)throw new Error("Unknown person");const n=await kv(t,e),s=new DataView(n).getUint32(0,!0),{descriptor:r}=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s)));return Fv(r,n.slice(4+s))}const he=(i,e,t)=>new te(i,e,t),qt=he(0,1,0),Qn=he(1,0,0),oi=he(0,0,1),{sin:Z,cos:Le,PI:Oe,abs:Je,max:ke,min:st,pow:Bv,sqrt:uo}=Math,It=2*Oe,I=(i,e,t)=>i+(e-i)*t,kt=i=>ke(0,st(1,i));function E(i,e,t){const n=kt((t-i)/(e-i));return n*n*(3-2*n)}const ns=(i,e)=>Math.sign(i)*Bv(Je(i),e),Ho=i=>i.isVector3?i:he(...i);function $s(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const Jn=0,$t=1,ii=2,Nh=3,Po=4,Ml=5,Sl=6,wl=7,zv=8,Zn=9,Zi=10,Hv=11,es=12,no=(i,e,t)=>[i,1-kt(t),e,kt(t)];function Vv(i){const e=i.scene.getObjectByProperty("isSkinnedMesh",!0),{bones:t,boneInverses:n}=e.skeleton,s=Object.fromEntries(t.map((F,Q)=>[F.name,Q])),r=n[s.root].clone().invert(),o=he().setFromMatrixScale(r).x,a=he().setFromMatrixPosition(r),c=new Mt().makeScale(o,o,o).setPosition(a),l=n.map(F=>F.clone().multiply(c)),h=l.map(F=>F.clone().invert()),u=F=>he().setFromMatrixPosition(h[s[F]]).multiplyScalar(1e3),d=c.clone().invert();function p(F){const Q=e.geometry.attributes;return he().fromBufferAttribute(Q.position,F).applyMatrix4(e.bindMatrix).applyMatrix4(d).multiplyScalar(1e3)}const m=[],b=[],g=[],f=[],w=[],M=[],_=[],S=[],y=[],R=[];let C=0;const v=F=>{C=F};function x(F,Q,ie,se=Jn,ge=[0,0],we=[0,0],V=null){F=Ho(F);const X=m.length/3;if(m.push(.001*F.x,.001*F.y,.001*F.z),typeof Q=="string"||typeof Q=="number")g.push(s[Q]??Q,0,0,0),f.push(1,0,0,0);else for(let O=0;O<8;O+=2)g.push(s[Q[O]]??Q[O]??0),f.push(Q[O+1]??0);return w.push((ie>>16)/255,(ie>>8&255)/255,(ie&255)/255,se),R.push(C),M.push(...ge),_.push(we[0],we[1],we[2]??0,we[3]??0),V&&S.push([X,V]),X}const T=(F,Q,ie)=>b.push(F,Q,ie);function D(F,Q,ie,{reverse:se=!1,closed:ge=!1}={}){let we=[];for(let V=0;V<=Q;V++){const X=[];for(let O=0;O<=F;O++){if(X[O]=ie(O/F,V/Q,O,V),!O||!V)continue;const W=we[O-1],q=we[O],ae=X[O],re=X[O-1];se?b.push(W,re,q,q,re,ae):b.push(W,q,re,q,ae,re)}ge&&y.push(X[0],X[F]),we=X}}function L(F,Q,ie,se,ge=Jn,{n:we=18,m:V=12,shape:X,q:O,extra:W}={}){F=Ho(F),Q=Ho(Q),D(we,V,(q,ae,re,Ee)=>{const qe=q*It,z=Oe*(ae-.5),Me=he(Le(z)*Z(qe),Z(z),Le(z)*Le(qe)).multiply(Q);return O&&Me.applyQuaternion(O),X&&X(Me,qe,z,re,Ee),Me.add(F),x(Me,ie,se,ge,[q,ae],typeof W=="function"?W(Me,qe,z):W)},{closed:!0})}function P(F,Q,ie,se,ge=Jn,{n:we=6,axis:V,flat:X=1,extra:O}={}){const W=F.map(Ho);let q=V?V.clone():null,ae,re;D(we,W.length-1,(Ee,qe,z,Me)=>{if(!z){const je=W[st(W.length-1,Me+1)].clone().sub(W[ke(0,Me-1)]).normalize();q||(q=Je(je.x)<.7?Qn.clone():qt.clone()),ae=q.clone().cross(je).normalize(),q=je.clone().cross(ae).normalize(),re=Array.isArray(Q)?Q[Me]:Q}const ce=W[Me].clone().addScaledVector(q,re*Z(It*Ee)).addScaledVector(ae,re*X*Le(It*Ee)),de=typeof ie=="function"?ie(ce,qe,Me):ie,ye=typeof se=="function"?se(ce,qe,Me):se;return x(ce,de,ye,ge,[Ee,qe],typeof O=="function"?O(ce,qe,Me):O)},{closed:!0})}function N(){const F=new ui,Q=(we,V,X)=>F.setAttribute(we,new ci(V,X));Q("position",m,3),Q("pigment",w,4),Q("brush",_,4),Q("uv",M,2),Q("skinWeight",f,4),F.setAttribute("skinIndex",new iu(g,4)),F.setIndex(b),F.computeVertexNormals();const ie=F.getAttribute("normal"),se=he(),ge=he();for(let we=0;we<y.length;we+=2){const V=y[we],X=y[we+1];se.fromBufferAttribute(ie,V).add(ge.fromBufferAttribute(ie,X)).normalize(),ie.setXYZ(V,se.x,se.y,se.z),ie.setXYZ(X,se.x,se.y,se.z)}for(const[we,V]of S)ie.setXYZ(we,V.x,V.y,V.z);return{geometry:F,parts:Uint8Array.from(R)}}function U(F,{geometry:Q,parts:ie}=N()){const se=new Jf(Q,F);return se.name="Rook",se.userData.parts=ie,se.frustumCulled=!1,se.bind(new Sc(t,l),new Mt),e.removeFromParent(),i.scene.add(se),se}return{source:e,bones:t,index:s,bind:h,joint:u,vertex:p,put:x,tri:T,panel:D,ellipsoid:L,cord:P,wear:v,sew:N,finish:U,cut:()=>Array.from({length:m.length/3},(F,Q)=>he(m[3*Q],m[3*Q+1],m[3*Q+2]).multiplyScalar(1e3))}}function ft(i,e,t,n,s,r,o){const a=[e,t,n,s,r,o],c=5*kt(i),l=Math.min(4,Math.floor(c)),h=c-l,u=a[l],d=a[l+1],p=l?.5*(d-a[l-1]):0,m=l<4?.5*(a[l+2]-u):0;return I(u,d,h*h*(3-2*h))+h*(1-h)*((1-h)*p-h*m)}function Gv({spine:i,pelvis:e,leg:t,arm:n,pitch:s,yaw:r,roll:o}){const a={};function c(u,d){return E(26,57,Math.hypot(u.speed,u.vy))*E(12,29,u.vy)*E(.27,.63,u.age)*E(-23,-7,d.y)}function l(u,d,p){const m=u.style===3||u.style===2,b=m?-u.hand:u.hand,g=u.variation*2-1,f=(u.vy-d.y)/Math.max(23,u.vy),w=m?.19*E(.12,.68,f)*E(1.56,.8,f):0,_=(f+w-.16)/1.43+.01*g,S=_-.041,y=_+.044,R=_-.024,C=b*ft(_,16,38,4,-43,-15,12)-17*p,v=b*ft(_,-13,18,34,6,-31,-8),x=ft(_,24,15,39,55,67,70),T=ft(S,12,-7,12,40,59,60),D=b*ft(S,13,-12,9,29,-8,-3),L=o(C*.74).multiply(s(T)).multiply(r(.62*D)),P=L.clone().multiply(r(.38*D)),N=o(C).multiply(s(x)).multiply(r(v+12*p)),U=o(.48*C).multiply(s(x*.65-21)).multiply(r(.55*v+16*p));return e.set(b*ft(_,-.03,.052,-.021,-.07,-.024,-.02),ft(_,.9,.914,.849,.942,.911,.89),ft(_,-.064,.012,-.074,-.142,-.117,-.16)),i(P,N,U),t(b,L,ft(S,28,81,95,-11,-9,7),ft(S,18,27,16,10,22,17),16,ft(S,76,126,113,31,19,31),ft(S,16,5,8,25,34,28),5),t(-b,L,ft(S,79,24,-8,72,77,44),ft(S,19,16,25,33,18,24),13,ft(S,105,43,22,117,84,89),ft(S,11,27,33,17,6,13),-8),n(b,ft(y,128,96,23,-51,-36,-13),ft(y,54,78,55,56,87,78),ft(y,18,4,15,-4,21,9),ft(R,14,11,78,31,12,20),.09,21,ft(R,-11,-18,14,7,-19,-12)),n(-b,ft(R,-32,-42,69,137,36,-45),ft(R,67,62,81,53,83,71),ft(R,11,-9,4,21,5,17),ft(_,29,24,42,19,12,26),.14,16,ft(S,-13,-21,3,-9,-23,-11)),a.aimX=.43*p+.007*v,a.aimY=ft(y,.33,.26,.1,-.14,-.32,-.37),a.furrow=ft(_,-.18,-.11,-.3,-.15,-.08,-.28),a.drag=-.011*C+.006*v,a.jolt=ft(S,-.51,-.2,.21,-.31,.12,.44),a}function h(u,d,p){const m=u.hand,b=2*u.variation-1,g=u.style===3||u.style===2,f=u.age/p,w=f-.025*b,M=m*ft(f,-10,-19,-24,-16,-14,18)-11*d,_=m*ft(f,3,21,32+5*b,26+5*b,14,-7),S=ft(f,-2,9,25,22,-4,5),y=o(M).multiply(r(_)).multiply(s(ft(f,-24,-59,-162,-274,-338,-367))),R=y.clone().multiply(r(m*ft(f,14,3,-9,5,15,14))),C=y.clone().multiply(s(S)).multiply(r(m*ft(f,-12,-4,14,-13,-21,-9))),v=y.clone().multiply(s(S+ft(f,0,10,19,-25,-29,-12))).multiply(r(m*ft(f,9,13,-6,-21,-9,5)+12*d));return e.set(m*ft(f,.02,0,-.03,0,-.02,.01),-ft(f,.084,.124,.15,.106,.092,.082),-ft(f,.064,.091,.131,.086,.01,.03)).applyQuaternion(R),e.y+=1,i(R,C,v),t(m,y,ft(f,65,101,112,97,79,g?-21:67),ft(f,17,24,13,19,23,g?14:26),12,ft(w,100,50,134,126,107,g?24:93),ft(f,12,21,2,5,18,g?35:11),5),t(-m,y,ft(w,11,28,89,23,-18,g?61:-9),ft(f,19,25,10,9,10,22),14,ft(w,25,63,126,27,13,g?96:23),ft(f,29,17,12,32,36,g?14:28),-7),n(m,ft(f,155,146,37,4,-53,-26),ft(f,24,39,39,63,58,81),ft(f,42,15,5,9,11,3),ft(w,23,17,68,38,12,16),1.36-1.32*E(.01,.115,u.age),24,ft(f,-14,-6,17,5,-23,-19)),n(-m,ft(w,14,-28,14,143,159,130),ft(f,65,87,57,61,32,57),ft(f,14,7,-10,9,24,19),ft(f,31,17,57,37,11,19),ft(f,.07,.05,.32,.21,.03,.07),13,ft(w,-11,-17,9,13,-16,-22)),a.aimX=.35*d-.21*m,a.aimY=ft(f,.22,-.05,-.21,.19,.05,-.26),a.furrow=ft(f,-.26,-.08,-.31,-.42,-.11,-.09),a.drag=m*ft(f,-.14,.38,.74,.46,-.17,-.33),a.jolt=ft(f,-.81,-.47,.37,.52,.17,-.12),a}return{weight:c,draw:l,shoulder:h}}const Wv={stand:[6,1,3,2,6],stride:[4,7,3,3,4],run:[5,8,4,5,3],bound:[4,8,6,5,2],edge:[1,2,2,4,8],wall:[3,5,3,4,2],swing:[4,4,4,4,4]};function jv(){let i,e,t,n,s,r,o,a,c,l;const h={};function u(d){let p=0;const m=d.map((g,f)=>{const w=f===c||f===l?0:g;return p+=w,w});let b=i()*p;for(l=c,c=0;c<4&&(b-=m[c])>=0;)c++;return c}return(d,p,m,b,g,f=0)=>{const w=g?.mode??"ground",M=g?.age??0,_=g?.hand||0;(b||!i)&&(i=$s(771831),e=1,s=a=o=n=0,r=-1/0,c=l=-1,t=null,Object.assign(h,{origin:"stand",foot:1,push:1,plant:0,touch:-1,style:0,hand:1,variation:.5,count:0,rush:0,chain:0,age:0,speed:0,vy:0,fromWall:!1,fromWater:!1,links:0}));const S=g?.velocity,y=S?Math.hypot(S.x,S.z):m,R=t!==w,C=w==="air"&&R&&t!=="jump"&&t!=="swing",v=w==="jump"&&R,x=w==="swing"&&(R||_&&_!==h.hand),T=w==="wall"&&R,D=w==="vault"&&R&&t!=="wall";if(w!=="swing"&&w!=="air"&&(h.links=0),v||C||x||T||D){const L=v&&(t==="ground"||t==="land"),P=L?t==="ground"&&o>.45&&y<=17.6?o:Math.max(y*.65,o):y,N=C&&(S?.y??0)<2,U=x?"swing":D?"vault":N?"edge":T||t==="wall"?"wall":P>10.5?"bound":P>3.6?"run":P>.56?"stride":"stand",F=L&&d-r<.68&&s>0?Math.min(3,h.chain+1):0;let ie=(t==="wall"?h.plant:0)||f||(a||i()<.63?-e:e);h.plant=0,x?t||(h.push=_||ie):h.push=ie,x&&_&&(ie=_),a=ie===e?a+1:0,e=ie,n=d-M;const se=u(Wv[D?"wall":U]);x&&(h.origin==="release"||t==="swing")&&h.links++,Object.assign(h,{origin:U,count:++s,chain:F,foot:ie,touch:-ie,hand:_||ie,speed:y,vy:S?.y??11,style:se,variation:i(),rush:E(0,15.5,P),fromWall:t==="wall",fromWater:t==="swim"})}else w==="air"&&t==="swing"?(n=d-M,h.origin="release",h.speed=y,h.vy=S?.y??0):w==="vault"&&R&&(h.origin="vault",h.hand=_||-h.plant||h.foot);return(w==="ground"||w==="land")&&(R&&t!=="land"&&(r=d),o=m),h.age=Math.max(0,d-n),t=w,h}}const qv=[[[[4,5,-11,16,9],[-15,8,4,17,32,3],[66,13,17,102,15,-7],[158,34,11,18,.14,11,-11],[-38,42,9,37,.45,10,-12]],[[18,13,-16,11,-4],[15,18,7,67,24,6],[91,24,23,115,8,-8],[137,53,16,11,.03,26,-9],[-36,77,13,16,.06,21,-17]]],[[[24,-6,-19,23,6],[-28,10,6,61,27,4],[96,12,9,126,4,-5],[65,39,13,83,.74,18,12],[-62,41,14,58,.64,12,-9]],[[38,-9,-13,20,1],[-15,18,14,29,30,8],[77,12,15,73,12,-3],[64,53,8,57,.43,11,-4],[-37,41,1,29,.17,7,-19]]],[[[14,5,9,6,-8],[11,11,10,46,22,6],[63,23,13,109,9,-6],[97,54,19,51,.42,3,9],[18,38,10,44,.22,4,-2]],[[42,18,23,-9,-9],[72,25,20,131,9,9],[108,16,11,135,4,-8],[-32,47,9,21,.11,13,-8],[36,62,24,34,.17,25,-21]]],[[[19,-15,-32,18,11],[-9,12,12,38,21,6],[78,21,19,116,8,-5],[53,23,34,64,.57,6,-4],[-46,71,3,25,.13,12,-16]],[[28,-24,6,32,22],[34,9,13,108,14,2],[85,29,18,99,9,-9],[-9,51,13,38,.19,15,-10],[102,68,19,12,.05,21,-12]]],[[[8,8,-9,4,4],[-5,10,5,21,31,5],[47,18,12,85,21,-4],[117,54,8,39,.11,12,-8],[-38,64,2,22,.13,2,-4]],[[19,14,-14,11,4],[21,14,12,83,24,6],[70,23,20,104,12,-4],[21,86,8,23,.05,18,-13],[-35,97,4,13,.09,17,-15]]]],Zd=[[18,-3,-8,8,2],[-8,6,4,12,32,3],[34,10,8,59,12,-5],[15,19,9,74,.51,6,2],[-32,24,9,52,.4,14,-7]],Xv=[[27,12,-19,8,8],[-16,14,5,36,32,5],[72,17,12,108,16,-6],[83,44,23,37,.18,17,-4],[23,64,16,24,.04,16,-11]],Kv=[[23,8,-8,6,7],[-15,9,4,21,25,5],[24,14,6,48,10,-4],[26,43,7,34,.12,12,-6],[-21,60,6,25,.18,12,-6]],Yv=[[19,15,-12,8,13],[6,11,6,32,21,4],[38,16,16,68,8,-5],[82,73,14,41,.09,15,3],[-17,98,9,27,.14,11,-14]],Zv=[[30,18,-24,10,9],[-14,18,10,57,23,6],[71,18,13,116,6,-7],[63,78,11,31,.09,11,-12],[-42,54,12,39,.14,8,-17]];function Jv({spine:i,pelvis:e,leg:t,arm:n,pitch:s,yaw:r,roll:o,prepare:a}){const c=Zd.map(b=>b.slice()),[l,h,u,d,p]=c,m={};return(b,g,f,w,M,_)=>{const{variation:S,style:y,age:R,origin:C,rush:v,foot:x}=b,T=C==="edge",D=C==="release",L=C==="stand",P=C==="wall",N=Math.hypot(g.x,g.z),U=E(2,17,N),Y=T?I(U,v,.72):U,F=.024*v+.006*b.chain,[Q,ie]=qv[y],se=b.vy,ge=E(Math.max(2.1,se*.63),-Math.max(1.6,se*.24),g.y),we=E(1,-18,g.y),V=E(-3,-25,g.y),X=Z(_*2.7+S*5),O=f+.26*Math.tanh(g.x/4),W=Math.min(1,b.chain*.6),q=1-.42*E(10,3,se)*(T||D?0:1),ae=w*(1-.9*E(0,5,g.y)),re=ae*E(22,42,-g.y)*E(.2,.06,M.touchdown??1/0),Ee=1-ae,qe=R+F,z=.164+.061*S+(y===1?-.026:0),Me=(S-.5)*2,ce=(R+.17*S)*3.7;for(let Fe=0;Fe<5;Fe++){const Ae=(T?Kv:b.fromWater?Xv:Zd)[Fe],Be=(T?Yv:Q)[Fe],ot=ie[Fe],nt=c[Fe],Xe=Fe===1?.047:Fe===3?.009+.055*E(80,156,Be[0]):Fe===4?.036:0,_t=D?1:E(.007,z+Xe,qe),ne=T?E(.16,.61+Xe,R):D?E(.02,.34+Xe,R):ge*E(.135,.37+Xe,qe),ze=_t*(D||T?1:q);for(let De=0;De<nt.length;De++){const $e=T?I(Be[De],Zv[Fe][De],v):Be[De];nt[De]=I(Ae[De],I($e,ot[De],ne),ze)}}const de=E(4,-4,g.y),ye=Y*V,je=I(I(l[0]+6*Y-(L?6:0)+4*W,33+42*Y,V),18+4*v,ae)+17*re,Ce=(l[1]+Me*5+X*4*we)*Ee,Qe=x*Ce-O*21*Ee,St=l[2]+6*Me-7*W-4*v,Lt=I(5+6*Y+3*Me,45+15*Y,V),G=o(Qe*.63-3*x*Ee).multiply(s(Lt*Ee)),A=G.clone().multiply(r(x*(l[3]+4*Me+4*v)*Ee)),ee=o(Qe).multiply(s(je)).multiply(r(St*x*Ee+11*O)),ue=o(.38*Qe).multiply(s(I(Math.max(je-51,.4*je-22+19*de),12,ae))).multiply(r(15*O+x*l[4]*Ee)),me=Z(Oe*kt(qe/.39));e.set(-x*(.032+.021*Me)*Ee,I(.899+.03*me+.022*X*we,.84-.025*E(0,1.28,N),ae)-.21*re,I(-.064*Y-.096*ye,-.054,ae)-.05*re),i(A,ee,ue);const ve=Z(Oe*kt((qe-.128)/.41));if(h[0]=I(h[0]-9*v+Me*5,4+5*X-8*Me,V),h[1]+=6*we,h[3]=I(h[3]+7*Me+(y===2?2:12)*ve,29+9*X+11*Me,V),u[0]=I(u[0]+(L?-10:0)+6*Me+5*ve,46+7*X+18*Me,V),u[1]+=2*Me+4*ye,u[3]=I(u[3]+8*Me,91-8*X+16*Me,V),P&&(h[1]+=9*me,u[0]+=13*me,u[3]+=8*me),T){const Fe=(1-v)*Ee*(1-V);h[0]-=16*v*Ee,h[3]*=1-.39*Fe,u[0]*=1-.53*Fe,u[3]*=1-.47*Fe;const Ae=b.fromWall?E(.58,.14,R)*Ee:0;d[0]+=46*Ae,p[1]-=21*Ae,d[1]-=19*Ae}t(x,G,...h),t(-x,G,...u),ae>0&&a(A,N,b.touch,ae);const Pe=we*(.205+.795*V),He=y===1,Ke=y===3;return d[0]=I(I(d[0]+8*Me,-27+17*X+27*Me,Pe),-54+15*Me,ae),p[0]=I(I(p[0]-4*Me-8*v,-42-13*X-15*Me,Pe),He?24:-17-16*Me,ae),d[1]=I(I(d[1]+5*Me,78+5*X-8*Me,Pe),41+11*Me,ae),p[1]=I(I(p[1]-6*Me,71-5*X+6*Me,Pe),Ke?69:44-15*Me,ae),d[3]=I(d[3],21+7*Me,we),p[3]=I(I(p[3],24-9*Me,we),He?61:33,ae),d[4]*=1-.69*de,p[4]*=1-.61*de,d[6]+=8*Z(ce-.7),p[6]+=9*Le(ce+.16),n(x,...d),n(-x,...p),m.aimX=.28*O+.016*l[4]*x,m.aimY=(T?-.16:.23)-.47*de,m.furrow=-.31*me-.19*Y-.34*ae+.11*Me,m.drag=.29*x*(X+me)+.23*O,m.jolt=.53*we-.93*me,m}}const zr=[[0,.218,.052,.806,12,20,34,-4],[.092,.207,-.118,.865,19,24,31,7],[.196,.174,-.284,.641,12,23,28,14],[.304,.088,-.391,.349,-3,18,20,6],[.408,.129,-.308,.029,-9,7,7,-17],[.507,.183,-.121,-.153,-8,-8,3,-23],[.589,.236,.018,-.181,-7,-5,6,-5],[.661,.342,.109,-.018,4,3,12,9],[.751,.425,.149,.231,15,7,23,21],[.84,.402,.232,.503,19,15,28,13],[.924,.294,.174,.703,14,18,37,5]];function Qv(i,e){let t=0;const n=zr.length;for(;t+1<n&&zr[t+1][0]<=i;)t++;const s=zr[(t+n-1)%n],r=zr[t],o=zr[(t+1)%n],a=zr[(t+2)%n],c=o[0]-r[0]+(t===n-1?1:0),l=(i-r[0])/c,h=c/(o[0]-s[0]+(o[0]<s[0]?1:0)),u=c/(a[0]-r[0]+(a[0]<r[0]?1:0));for(let d=1;d<r.length;d++){const p=h*(o[d]-s[d]),m=u*(a[d]-r[d]);e[d]=I(r[d],o[d],l*l*(3-2*l))+l*(1-l)*((1-l)*p-l*m)}}function $v({spine:i,pelvis:e,leg:t,pitch:n,yaw:s,roll:r,arms:o,clavicle:a,elbow:c}){const l=[],h={},u=180/Oe;let d=0,p=0,m=0;function b(g,f,w,M,_,S,y){Qv(f,l);const[,R,C,v,x,T,D,L]=l,P=Le(w),N=Z(w),U=I(.446+.123*P,I(R,.17,_),M),Y=I(-.054+.067*N+.017*S,I(C,-.049,_),M),F=I(.275-.162*P+.043*N,I(v,.842,_),M),Q=I(2+5*N,I(x,17,_),M),ie=I(7-8*P,I(T,21,_),M),se=a(g,Q,ie),we=he(g*U+.042*y,Y+.72,F).sub(se),{upper:V,fore:X}=o[g],O=V+X,W=O-.061,q=we.length(),ae=Math.max(.163,q>W?W+.059*Math.tanh((q-W)/.059):q);we.normalize();const re=Z((f-.496)*It),Ee=he(g*(.89-.39*re*M),I(-.61,.83+.32*re,M),-.96+.87*M),qe=we.clone().cross(Ee).normalize(),z=we.negate(),Me=new Mt().makeBasis(qe,z,qe.clone().cross(z)),ce=new yn().setFromRotationMatrix(Me),de=Math.acos((ae*ae-V*V-X*X)/(2*V*X));ce.multiply(n(u*Math.atan2(X*Z(de),V+X*Le(de)))),c(g,ce,de*u,.054,I(31-26*N,D,M),I(4+9*N,L,M))}return(g,f,w,M,_,S)=>{const y=S.age,R=Math.hypot(M.x,M.z),C=E(.12,1.93,R),v=E(1.4,8.4,R),T=E(1,25,S.impact||0)*(1-E(.14,.48,y));p=w?C:I(p,C,1-Math.exp(-f*6.5)),m=w?v:I(m,v,1-Math.exp(-f*6));const D=Math.max(p,T*.93),P=(.66+p*(.1+.48*m))*(1-.85*T);d=w?y*P+.018:d+f*P;const N=d*It,U=Z(N-.24),Y=Z(N+.56),F=Z(N*2-.54),Q=1-T,ie=D*Q*(.5+.5*Le(N*.5-2.33))**3,se=E(.26,.94,-U),ge=ie*se,we=D*Q,V=-(21+8*m)*Y*we,X=Z(2.78*g+.34*Z(g*.87)),O=-_*12+5*U*(1-D),W=I(13+2*X,72+6*m+9*T,D),q=I(7+5*X,67+9*m+3*F+11*T,D),ae=s(4*U).multiply(r(O*.42)).multiply(n(W)).multiply(s(.48*V)),re=s(-4*Y).multiply(r(O)).multiply(n(q)).multiply(s(V)),Ee=I(-4+3*X,20+11*m+3*F-13*ge+32*T,D),qe=s(_*15+47*ge+8*Z(g*1.14)*(1-D)).multiply(n(Ee)).multiply(r(-22*ge+.18*V)),z=I(.024*X+.017*Le(N),.017*F+.025*ge,D);e.set(.019*U-.05*_,I(.332,.607+.037*m,D)+z,I(-.019,-.228,D)),i(ae,re,qe);for(const Me of[1,-1]){const ce=N+(Me<0?.59:0),de=(d+(Me<0?.5:0))%1,ye=N*3+(Me<0?Oe:0),je=N+(Me<0?Oe:0),Ce=I(34+20*Z(je),3+(13+5*m)*Z(ye),D),Qe=I(56+31*Z(je-.83),17+12*Z(ye-.71),D);t(Me,ae,Ce*Q,I(22+9*Le(je),4+2*Z(ye),D),I(26-9*Le(je),4,D),I(Qe,5,T),I(17,39,D),5*Me),b(Me,de,ce,D,T,F,_)}return h.aimX=.47*_+.65*ge+.23*Z(g*1.5)*(1-D),h.aimY=.1+.45*D-.15*X,h.furrow=-.27*D-.12*m-.5*T,h.drag=V*.019,h.jolt=.14*X+.23*F*D,h}}const Rs=[[.36,[14,-6,0,27,-17,-7,7],[-18,10,5,45,25,4],[69,21,13,100,13,-8],[49,68,11,42,.19,16,4],[-31,54,12,25,.16,8,-19]],[.88,[32,-18,-7,47,18,2,16],[1,13,6,29,32,6],[76,24,24,107,13,-6],[119,64,16,21,.05,22,-9],[-42,91,7,16,.02,7,-23]],[1.28,[54,9,12,73,-20,24,19],[-17,19,12,39,27,3],[55,24,12,127,12,-8],[142,32,29,25,.15,31,5],[-27,67,21,34,.09,19,-6]],[1.59,[71,31,14,97,-17,52,6],[39,20,18,106,19,3],[97,19,14,133,7,-7],[88,34,35,63,.44,21,11],[9,39,17,54,.33,17,13]],[1.93,[84,17,2,113,16,73,-12],[97,19,20,132,8,7],[71,14,17,103,19,-3],[31,40,17,73,.58,20,11],[83,29,34,57,.42,19,8]],[2.28,[71,-21,-7,86,29,33,-18],[69,28,13,110,12,9],[-19,13,14,23,29,-5],[-38,58,6,33,.13,18,-14],[142,43,11,24,.09,22,-11]],[2.67,[72,-26,-6,79,11,28,8],[42,23,13,87,14,12],[-8,17,8,31,37,-3],[-48,101,2,11,.02,9,-21],[71,87,15,13,.04,24,-21]],[3.08,[82,-10,3,76,-17,29,15],[12,22,9,51,32,7],[19,19,9,84,22,-3],[49,109,14,15,.01,23,-21],[6,89,6,17,.01,17,-17]],[3.46,[107,16,9,99,-23,47,8],[-8,11,13,23,31,6],[43,23,14,98,19,-5],[127,57,14,19,.03,19,-7],[-37,71,4,21,.09,13,-19]],[3.87,[139,31,19,127,-17,79,-6],[8,8,8,16,39,5],[30,19,14,77,19,-7],[158,26,9,11,.07,29,-13],[-46,49,3,26,.12,18,-5]],[4.29,[169,38,13,158,8,109,2],[-7,6,7,10,39,3],[22,14,11,47,33,-5],[153,32,14,13,.12,32,-11],[-43,26,17,13,.22,18,-8]],[4.72,[181,15,3,173,19,126,11],[-8,6,9,11,36,7],[5,11,8,34,38,-4],[57,72,11,22,.14,17,-13],[-27,21,12,12,.09,19,-11]],[5.14,[160,-23,-13,139,21,91,19],[29,18,12,59,27,8],[-12,9,16,16,32,-6],[-48,61,7,25,.21,21,-16],[40,66,25,46,.14,9,13]],[5.63,[144,-37,-13,117,-6,72,-7],[46,27,14,105,18,5],[-8,13,11,25,33,-2],[14,88,9,33,.17,14,-12],[112,56,17,27,.19,29,7]],[6.24,[164,3,-2,155,-13,104,-4],[-4,13,9,19,33,7],[23,17,9,43,31,-7],[-29,34,3,17,.17,11,-15],[151,34,26,13,.12,19,-8]]];function ey(i,e,t,n,s){const r=(e-i)/n,o=(t-e)/s;return r*o>0?2*r*o/(r+o):0}const Jd=Rs.map((i,e)=>{const t=Rs[Math.max(0,e-1)],n=Rs[Math.min(Rs.length-1,e+1)];return i.map((s,r)=>r&&s.map((o,a)=>ey(t[r][a],o,n[r][a],i[0]-t[0]||1,n[0]-i[0]||1)))});function Do(i,e,t){let n=0;for(;n<Rs.length-2&&Rs[n+1][0]<t;)n++;const s=Rs[n],r=Rs[n+1],o=r[0]-s[0],a=kt((t-s[0])/o),c=a*a*(3-2*a);for(let l=0;l<i.length;l++)i[l]=I(s[e][l],r[e][l],c)+o*a*(1-a)*((1-a)*Jd[n][e][l]-a*Jd[n+1][e][l])}function ty({spine:i,pelvis:e,arm:t,leg:n,pitch:s,roll:r,yaw:o}){const[a,c,l,h,u]=Rs[0].slice(1).map(D=>D.slice()),d={};let p=0,m=0,b=0,g=0,f=!1,w=!1,M=0,_=!1,S=0,y=0,R=0,C=0,v=0;function x(D,L,P,N,U,Y){const F=Math.max(0,-U.y);if((P||N.mode!=="air"||F<1)&&(p=m=b=g=R=C=0,f=w=_=!1,S=0),N.mode!=="air"||F<1)return 0;v=D,p=N.drop??p+F*L;const Q=N.clearance??0;if(!f&&p>.5&&Q>(N.dive?75:51)&&(f=!0,_=N.dive||F>35,m=_?1.14:0),!f)return 0;S+=L;const ie=Math.sqrt(p/11.75);m=P?ie:Math.min(m+1.49*L,ie);const se=_?E(0,.34,S):E(.34,.98,m);if(m>1.22&&m<1.38&&Q>73&&(w=!0),w){const ge=N.touchdown!=null&&N.touchdown<.4,we=E(1.26,2.4,m);g=ge?I(g,g<.5?0:1,1-Math.exp(-19*L)):we}return b=360*g,y=Y,R=E(17,98,F),C=E(38,93,F),M=1-E(.22,.55,Math.abs(Math.sin(Oe*g))),se}function T(D){const L=D.foot,P=D.variation-.5,N=m;if(Do(a,1,N),Do(c,2,N-.026),Do(l,3,N-.084),Do(h,4,N+.057),Do(u,5,N-.081),_){const O=1-E(1.8,4.3,N);a[0]=I(a[0],149,.73*O),a[3]=I(a[3],144,.67*O),a[5]=I(a[5],102,.67*O)}const U=Z(2.37*v+D.variation),Y=Z(2.37*v+D.variation-.78),F=Z(6.72*v+1.6*P),Q=L*(a[1]+5*U+8*P)-y*19,ie=L*(a[2]+8*P)+y*17,se=o(ie).multiply(r(Q)),ge=se.clone().multiply(s(a[0]+4*Y)).multiply(o(L*b)),we=ge.clone().multiply(o(L*(-9*M+7*P))),V=se.clone().multiply(s(a[3]+3*U)).multiply(o(L*(b+a[4]))),X=se.clone().multiply(s(a[5]+6*U)).multiply(o(L*(b+a[4]+a[6])+11*y));return e.set(-.043*L*U,.927+.024*Y,-.102+.077*R),i(we,V,X),c[0]+=8*P+4*R*Y,l[1]+=3*U,l[3]+=5*R*U,c[3]+=6*P+4*C*F,n(L,ge,...c),n(-L,ge,...l),h[0]+=4*U,u[0]-=6*Y,h[1]+=8*P+4*Y,u[1]-=7*P+4*U,h[6]+=6*F+7*U,u[6]+=8*Le(v*7.87)*R-5*Y,t(L,...h),t(-L,...u),d.aimX=.37*y+.014*L*a[6],d.aimY=-.28-.22*R,d.furrow=.22*M-.65*R,d.drag=-.47*y+.28*L*U+.24*C*F,d.jolt=.23+.7*R-.22*Y,d}return{step:x,draw:T}}const oc=[[[[-16,13,12,-13,-15,-10],[-27,13,6,31,34,5],[68,24,46,112,10,-7],[152,38,8,22,.03,16,-17],[-48,58,4,24,.05,11,-13]],[[9,7,7,6,-9,10],[-12,12,6,44,29,5],[50,20,30,90,14,-6],[104,46,8,24,.06,14,-14],[-36,52,5,24,.08,10,-12]]],[[[21,-6,-13,7,-21,-4],[-47,9,5,71,31,4],[86,11,10,24,6,-5],[74,27,16,41,.31,14,-6],[-56,42,7,27,.22,9,-13]],[[30,-4,-8,9,-12,8],[-24,11,6,52,28,4],[66,14,12,57,11,-6],[48,34,13,36,.22,13,-9],[-42,46,6,26,.16,9,-13]]],[[[-9,-14,8,14,10,-17],[22,14,10,24,17,4],[80,30,40,96,7,-6],[30,128,5,13,.04,13,-19],[-30,38,3,17,.06,9,-15]],[[6,-8,6,12,7,2],[20,13,8,36,22,4],[60,24,24,84,10,-6],[16,92,7,19,.07,12,-15],[-23,44,5,21,.09,9,-13]]],[[[4,23,-9,-4,13,-6],[-9,44,8,12,27,6],[21,48,12,31,19,-7],[38,112,3,9,.02,18,-12],[-17,96,3,12,.03,12,-15]],[[14,12,-5,4,8,6],[-11,21,7,36,26,5],[42,22,12,72,13,-6],[22,81,6,18,.05,15,-13],[-24,74,4,19,.07,10,-13]]]],Qd=oc.length,ny=[[5,9,6,7,-8,-4],[-7,5,3,13,38,3],[47,9,6,96,27,-4],[41,13,43,116,.52,9,4],[36,16,38,109,.47,12,6]],iy=[[24,4,4,34,-4,50],[112,13,4,134,22,3],[104,16,6,128,26,-4],[62,22,34,78,.62,10,2],[56,24,30,84,.58,12,4]];function sy({spine:i,pelvis:e,leg:t,arm:n,pitch:s,yaw:r,roll:o}){const a=oc[0][0].map(f=>f.slice()),[c,l,h,u,d]=a,p={};function m(f,w,M){const _=E(2.5,7,M.clearance??0)*E(.24,.5,M.touchdown??1/0);return E(.16,.4,f.age)*E(-25,-15,w.y)*_}function b(f,w,M,_){const S=f.hand,y=f.variation*2-1,[R,C]=oc[_%oc.length],v=E(-1.5,-13,w.y),x=Z(2.3*f.age+3*f.variation);for(let O=0;O<5;O++)for(let W=0;W<a[O].length;W++)a[O][W]=I(R[O][W],C[O][W],v);const T=E(-3,-12,w.y),D=Math.max(0,f.age-.3),L=Math.exp(-5*D)*Z(8*D),P=Z(5*f.age+6*f.variation),N=Z(5*f.age+6*f.variation-1.2),U=1-.6*T,Y=1-w.y/Math.max(12,f.vy),F=S*(12+40*E(.15,.95,Y))*(1-T),Q=E(30,75,Math.hypot(w.x,w.z))*(.45+.55*E(30,12,f.vy)),ie=c[0]+4*y+2*x+2.5*P*U+34*Q,se=S*(c[1]+3*y+9*(1-T))-21*M,ge=r(F).multiply(o(se)).multiply(s(ie)),we=ge.clone().multiply(r(S*c[2])),V=ge.clone().multiply(s(c[3])).multiply(r(S*(c[4]+16*T)+13*M)),X=o(.4*se).multiply(s(.45*ie+c[5]+9*T)).multiply(r(-S*(9+13*T)+17*M));return e.set(-S*.03,.905+.014*x,-.05-.03*v),i(we,V,X),l[0]+=3*x+(11*P+12*L)*U-14*Q,l[3]=Math.max(4,l[3]+(14*N+10*L)*U),h[0]-=(9*P+9*L)*U,h[3]=Math.max(4,h[3]-5*x-12*N*U),t(S,ge,...l),t(-S,ge,...h),u[0]+=(8*N-10*L)*U-18*Q,u[3]=Math.max(4,u[3]+6*P*U),u[6]+=6*x,d[0]-=(8*N+8*L)*U+18*Q,d[1]+=4*P*U,d[6]-=5*x,d[0]=I(d[0],128+9*y,T),d[1]=I(d[1],33,T),d[2]=I(d[2],15,T),d[3]=I(d[3],27,T),d[4]=I(d[4],.16,T),u[0]=I(u[0],-36,.6*T),u[1]=I(u[1],48,.6*T),n(S,...u),n(-S,...d),p.aimX=.33*M-.25*S*T,p.aimY=I(.3,-.12,v)+.2*T,p.furrow=-.12-.2*T,p.drag=.3*S*x,p.jolt=I(-.5,.4,v),p}function g(f,w,M,_=0){const S=f.hand,[y,R,C,v,x]=ny,[T,D,L,P,N]=iy,U=(Q,ie,se)=>Q.map((ge,we)=>I(ge,se[we],ie)),Y=I(I(y[0],-63,M),T[0],_),F=o(S*I(y[1],T[1],_)-14*w).multiply(s(Y));return e.set(0,.93,-.03-.06*M),i(F.clone().multiply(r(S*I(y[2],T[2],_))),F.clone().multiply(s(I(y[3],T[3],_))).multiply(r(S*I(y[4],T[4],_))),o(-9*w).multiply(s(I(I(y[5],-38,M),T[5],_)))),t(S,F,...U(R,_,D)),t(-S,F,...U([I(C[0],8,M),C[1],C[2],I(C[3],29,M),C[4],C[5]],_,L)),n(S,...U([I(v[0],158,M),I(v[1],12,M),I(v[2],17,M),I(v[3],14,M),v[4],v[5],v[6]],_,P)),n(-S,...U(x,_,N)),p.aimX=.3*w,p.aimY=I(.1,-.3,_),p.furrow=-.4,p.drag=.6*S,p.jolt=.2,p}return{weight:m,draw:b,spin:g}}const Vs={front:{span:.62,side:1},back:{span:.66,side:-1}},$d=23.5;function ry(i){const e=i.velocity?.y??0,t=Math.max(0,i.clearance??0);return(e+Math.sqrt(e*e+2*$d*t))/$d}function ef(i,e){return(i.touchdown??1/0)>.43&&ry(i)>=e+.25}const Tn=Oe/180,Qi=()=>new yn,bu=(i,e)=>Qi().setFromAxisAngle(i,e*Tn),ht=i=>bu(Qn,i),yt=i=>bu(qt,i),Rt=i=>bu(oi,i),Gs=i=>i>0?"_l":"_r",tn=la.clamp,oy=[["index",-.035,.88,-5],["middle",.045,.945,-1],["ring",.121,.955,3],["pinky",.07,.946,8],["thumb",.012,.267,4]],ay=[0,30,62,40],tf={index:[0,-4,-8],middle:[1,-10,-13],ring:[2,-13,-17],pinky:[8,-5,-10]};function cy({rig:i,root:e,uniforms:t}){const{joints:n,pose:s,legs:r}=i,o=n.hip.b.position,a=he(),c=Qi(),l={},h=(J,$)=>n[$].p.clone().sub(n[J].p);for(const J of[1,-1]){const $=Gs(J),B=h("upperarm"+$,"lowerarm"+$),H=h("lowerarm"+$,"hand"+$),j=Rt(-J*45),K=ht(Math.asin(H.z/H.length())/Tn).multiply(j);l[J]={upper:B.length(),fore:H.length(),level:j,bend:K,clavicle:h("spine_03","shoulder"+$),socket:h("shoulder"+$,"upperarm"+$)}}function u(J,$,B){c.copy($),s("hip",J);const H=J.clone().slerp(c,.36),j=J.clone().slerp(c,.76);s("spine_01",H),s("spine_02",j),s("spine_03",c),s("neck",c.clone().slerp(B,.61)),s("head",B),a.copy(o).add(h("hip","spine_01").applyQuaternion(J)).add(h("spine_01","spine_02").applyQuaternion(H)).add(h("spine_02","spine_03").applyQuaternion(j))}function d(J,$,B,H,j,K,Se,fe=0){const Te=Gs(J),pe=$.clone().multiply(yt(J*j)).multiply(ht(-B)).multiply(Rt(J*H)),Ue=pe.clone().multiply(ht(K)),be=Ue.clone().multiply(ht(Se)).multiply(Rt(J*fe));s("upperleg"+Te,pe),s("lowerleg"+Te,Ue),s("foot"+Te,be),s("ball"+Te,be),n["ball"+Te].b.position.copy(h("foot"+Te,"ball"+Te)).applyQuaternion(n["foot"+Te].q.clone().invert())}function p(J,$){const B=Gs(J);for(const[H,j,K,Se]of oy){const fe=I(j,K,$);for(let Te=1;Te<=3;Te++){const{b:pe,local:Ue}=n[H+"_0"+Te+B];pe.quaternion.copy(Ue).multiply(Rt(fe*ay[Te])),Te===1&&pe.quaternion.multiply(yt((1-kt($))*Se))}}}function m(J,$,B){const H=Gs(J),j=l[J],K=c.clone().multiply(yt(-J*B)).multiply(Rt(J*$));return s("shoulder"+H,K),j.clavicle.clone().applyQuaternion(c).add(a).add(j.socket.clone().applyQuaternion(K))}function b(J,$,B,H,j,K,Se,fe=0){const Te=Gs(J),pe=l[J];s("upperarm"+Te,$.clone().multiply(pe.level));const Ue=$.clone().multiply(ht(-B));s("lowerarm"+Te,Ue.clone().multiply(pe.bend));const be=Se||Ue.multiply(yt(-J*j)).multiply(ht(-K));fe&&be.multiply(Rt(J*fe)),s("hand"+Te,be.multiply(pe.bend)),p(J,H)}let g=1;function f(J,...$){const B=l[J];if(g<1)for(let be=0;be<$.length;be++)$[be]=I(B.angles[be],$[be],g);B.angles=$;const[H,j,K,Se,fe,Te,pe]=$;m(J,.15*j+.114*ke(H,0)-3,10*Z(H*Tn));const Ue=c.clone().multiply(ht(-H)).multiply(Rt(J*j)).multiply(yt(-J*K));b(J,Ue,Se,fe,Te,pe)}function w(J,$,B){const{upper:H,fore:j}=l[J],K=m(J,29-.156*B,13),Se=$.clone().sub(K).normalize().applyQuaternion(c.clone().invert()),fe=ke(.13,Se.z),Te=Math.atan2(fe,-Se.y)/Tn,pe=I(Te,tn(180-Math.atan2(Se.z,ke(.12,Se.y))/Tn,100,208),E(-.1,.18,Se.y)),Ue=Math.asin(tn(Se.x*J,.097,.964))/Tn,be=Math.atan2(j*Z(B*Tn),H+j*Le(B*Tn))/Tn,Ye=c.clone().multiply(ht(-pe)).multiply(Rt(J*Ue)).multiply(yt(-J*57)).multiply(ht(be));b(J,Ye,B,1.41+.06*E(13,54,B),16,-10,null,16)}let M=1,_=0,S=0,y=0,R=0,C=0,v=0,x=0,T=0,D=0,L=0,P=0,N=0,U=0,Y=0,F=0;function Q(J){return J.links&&J.variation>(J.style===3?.75:.5)&&(J.style===0||J.style===1||J.style===3)}function ie(J,$,B,H,j){const K=M,Se=B.anchor?B.anchor.clone().sub(e.position).applyAxisAngle(qt,-e.rotation.y):he(K*4,18,16),fe=Se.clone().sub(he(0,1.27,0)).normalize(),Te=E(.04,.31,J),pe=B.tension??1,Ue=B.catchAge??1/0,be=U*(1-E(.19,.61,Ue)),Ye=E(-4-57*be,22+18*be,$.y),We=E(7,43,$.length()),Ie=Z(Oe*kt(J/.49)),Ve=E(.13,.9,P),bt=kt((pe-P)*2.38),lt=E(.19,.59,J)*(1-Ve),ct=E(.59,-.31,fe.z),dt=Ve*E(-2,14,$.y)*E(.42,-.26,fe.z),Pt=Q(H)?-K:K,Bt=(H.push||H.foot)*Pt,At=Z(Oe*ct),gn=E(.04,.43,J),bn=H.variation*2-1,Ln=Z(J*4.1+H.variation*Oe),di=pe+.35*bt,Si=E(.9,.26,fe.y);let jt=fe.z*48-10*Ye+8*(1-Te)+12*lt-12*dt,Jt=7+8*lt-5*Ve+11*dt,Sn=16+7*Ie-12*lt-27*dt,Yt=10-8*ct+6*lt+5*Bt,pt=4+13*Ie+7*Ye-5*bt,Nt=13+17*(1-pe)+20*Ie-9*lt+20*dt,zt=-14+20*ct+5*Ln-9*lt+12*dt,Ht=12+11*Ie+29*(1-ct)-13*lt,fn=13+7*We,An=28,Xt=66+13*Te+16*Ie-6*ct-48*lt+14*Ve-17*dt,cn=125+13*Ie-35*ct+6*Ln-27*dt,Qt=16+8*lt,Pn=4+19*ct,pn=-49-6*Ie+6*Ln-9*lt+64*dt,mn=63+10*Ye+9*(1-Te)-9*lt+10*Ve-21*dt,ln=19+20*Ie+10*lt+16*dt,wi=12-13*lt+6*dt;switch(H.style){case 1:{const vt=gn*(1-dt);jt+=10*vt-6*ct,Sn-=11*vt,Jt+=5+3*bn,zt=-16+16*ct-4*Ln,Ht=14+19*(1-gn)+7*lt,fn=7+6*Ie,Xt=35-20*vt+23*ct+10*Ie,cn=68-17*vt-24*ct+19*Ie,Qt=10+15*ct,Pn=29,pn=-52+8*Ln+33*dt,mn=39+13*lt-14*Ve+29*dt,ln=18+15*bt+9*Ie,Nt-=7*gn;break}case 2:{const vt=E(.01,.33,J)*(1-E(.18,.76,ct)),et=E(.19,.77,ct);jt-=8*vt+10*et,pt+=19*vt+6*At,Sn+=8*Ie,Yt-=14*et,zt=5+72*vt+12*et,Ht=68+68*vt-41*et,fn=17+7*vt,Xt=75+23*vt+17*At,cn=134-87*et-7*bt,Qt=19+6*At,Pn=5+17*et,pn=-33+37*et,mn=45+20*At+17*et,ln=87-51*et-24*lt,wi=6+25*et,Nt+=16*vt;break}case 3:{const vt=E(.1,.64,J)*E(.73,.18,fe.z),et=(H.push||H.foot)===K?vt:1-vt;Yt=17-35*et,Sn=29-48*et+8*Ie,Jt+=9*et,pt+=6*At,zt=-8+93*et,Xt=90-99*et,Ht=35+84*et-21*ct+8*Ie,cn=126-75*et-23*ct,fn=9+13*et,Qt=21-9*et,An=24-19*et,Pn=7+16*et,pn=-41+104*et,mn=62-14*et,ln=27+44*et,wi=9+18*et,Nt+=10*At;break}case 4:{const vt=(.58+.42*gn)*(1-.67*dt);jt+=4*lt-9*ct,Jt+=25*vt,Sn-=21*vt,Yt+=11*vt,fn=11+8*lt,Ht=51-21*ct+10*Ln,Xt=51+35*Ie+26*ct,cn=103+12*Ie-44*ct,Qt=31+11*At,pn=23-67*gn+19*dt,mn=56+26*vt+13*dt,ln=51-28*gn+12*dt,wi=17-22*gn;break}}const sr=H.links||0,Vt=sr?.46+.54*We:0,Hn=E(.02,.36,J),Ii=Z(Oe*E(.01,.97,J));if(sr){const vt=sr%3===1?-1:1;switch(H.style){case 0:{const et=Hn*(1-E(.31,.93,ct));pn=I(pn,38+111*et,Vt),mn=I(mn,81-52*et,Vt),ln=I(ln,39-16*et,Vt),wi=21,fn+=Vt*(12+14*et),Xt+=Vt*(16*et-11*ct),Sn-=18*et,Jt-=12*et,jt-=14*et,Nt+=13*et,Pt!==K&&(Jt+=17*Vt,Xt+=9*et,cn-=36*ct,fn-=13*Vt,pn-=67*ct);break}case 1:{const et=Vt*(.52+.48*Ii);Sn+=31*et,Yt-=14*et,Jt-=23*et,jt+=22*et,zt-=23*et,Ht+=13*et,Xt+=28*ct,cn+=18*et,pn-=17*et,mn+=23*et,wi-=16*et,Pt!==K&&(jt-=19*et,Jt+=26*et,Xt+=52*et,cn+=39*et,Qt+=16*et,zt+=13*et,Ht+=57*et,pn+=46*et,ln+=64*et);break}case 2:{const et=Vt*(1-E(.22,.83,ct));zt+=37*et+59*Vt*ct,Ht=I(Ht,124-78*ct,Vt),Xt+=17*Vt,Qt+=11*Vt*ct,pt+=6*et,Jt-=26*Vt,Yt+=12*et,jt-=26*Vt*ct,pn-=38*Vt,mn+=12*et,ln-=23*et;break}case 3:{const et=Vt*(.6+.4*Ii);Sn+=26*vt*et,Jt+=vt*18*et,Yt+=9*vt,fn+=11*et,Qt+=17*et,Ht+=10*Ii,pn+=51*Vt,mn+=18*et,ln-=15*et;break}case 4:{const et=Vt*Ii;Jt+=18*Vt,Yt-=27*et,jt-=13*et,cn-=48*et,Qt+=11*et,Ht+=26*et,pn-=48*Vt,mn+=8*Vt,ln+=6*Vt;break}}}const xo=be*E(.08,.4,Ue);if(be>0){const vt=E(7,81,Math.hypot($.x,$.z)),et=Z(Oe*E(.07,.4,Ue))*be;jt=I(jt,66+9*vt-27*Ye,be),pt=I(pt,-21+11*vt-12*Ye,be),Nt=I(Nt,8+15*Ye,be),Jt=I(Jt,17-19*vt+11*Ye,be),Sn=I(Sn,24-11*vt,be),Yt=I(Yt,-20+38*vt,be),Xt=I(Xt,9+15*vt+52*Ye,be),Qt=I(Qt,16+9*Ye,be),cn=I(cn,66-19*vt+56*Ye,be),Pn=I(Pn,32-17*Ye,be),zt=I(zt,-21+22*Ye,be),fn=I(fn,12+5*vt,be),Ht=I(Ht,29-15*vt+14*Ye,be),An=I(An,37,be),pn=I(pn,-31-20*vt+56*Ye,be),mn=I(mn,65-23*vt+19*Ye,be),ln=I(ln,18+27*Ye,be),Yt+=6*et,Jt-=7*et}const xi=E(4,12,$.lengthSq()/(9.8*ke(12,Se.length())))*E(.5,.85,fe.y)*Te*(1-E(2,20,$.y)*E(.25,-.25,fe.z));if(xi>0){const vt=.8*xi;Xt=I(Xt,14,vt),cn=I(cn,26,vt),Qt=I(Qt,9,xi),Pn=I(Pn,34,xi),zt=I(zt,-12,xi),Ht=I(Ht,10,xi),fn=I(fn,7,xi),An=I(An,38,xi),pn=I(pn,-58,vt),mn=I(mn,24,vt),ln=I(ln,12,vt),Nt=I(Nt,9,xi),pt=I(pt,-6,xi)}const xn=Math.abs(F),vo=Math.sign(F);if(xn){const vt=E(.12,.8,B.moveAge??J);Yt+=(14+9*vt)*xn*K*vo,Sn-=9*xn,jt-=6*xn,Pt===-vo?(fn+=27*xn,zt+=xn*(41*vt-13),Ht=I(Ht,22,.6*xn),cn+=14*xn):(Qt+=24*xn,Xt+=xn*(27*vt-9),cn=I(cn,48,.6*xn),Ht+=16*xn),K===vo?(pn+=xn*(31*vt-14),mn+=31*xn,ln=I(ln,12,xn)):(pn=I(pn,34,.7*xn),mn=I(mn,58,.7*xn),ln=I(ln,34,.7*xn))}const fa=46+10*Vt+16*xn,pa=tn(-15*fe.x-K*(Jt+5*bn)-13*_-27*F,-fa,fa);jt=tn(jt+bn*5-5*bt,-55,60+20*be);const fs=Rt(pa).multiply(ht(jt)),ma=fs.clone().multiply(yt(K*Yt)).multiply(Rt(K*(4+4*Bt-7*bt))),Ds=fs.clone().multiply(ht(pt)).multiply(yt(-K*Sn)),Is=fe.clone().applyQuaternion(Ds.clone().invert()),ga=.132-Math.asin(tn(K*Is.x,-1,1));if(ga>0){const vt=he(0,-K*Is.z,K*Is.y).normalize();Ds.multiply(Qi().setFromAxisAngle(vt,st(.84,ga)))}Is.copy(fe).applyQuaternion(Ds.clone().invert());const yo=Math.atan2(Is.z,ke(.15,Is.y))/Tn;yo<-23&&Ds.multiply(ht(ke(-29,yo+23)));const ba=K*(5+16*(1-Te)+8*lt-23*dt)+15*_+29*F,Dc=ht(tn(jt*.36-11*Ye,-26,16)).multiply(yt(ba)).multiply(Rt(.48*pa));if(o.set(-K*(.037+.026*Si),.866+.049*Te-.055*Ie-.048*bt+.081*xo,-.06*fe.z-.105*be),u(ma,Ds,Dc),d(Pt,fs,st(109,zt-8*bt+6*Bt*Ie),fn,7,ke(8,Ht+9*bt),An,5),d(-Pt,fs,st(116,Xt+5*Bt*Ie),Qt,22,st(137,cn+8*bt),Pn,-8),(!U||j)&&!B.wetTouch&&$.y<0&&B.touchdown!=null&&B.touchdown<.23){const vt=Math.hypot($.x,$.z),et=E(.23,.04,B.touchdown)*(j?1:E(8,2,vt));et>0&&Fe(ma,vt,H.touch,et)}f(-K,pn-6*bt,mn+6*bn,wi,ln,.12+.12*bt,14,-17+9*Ln),N=tn(Nt-7*bt+4*bn,9,65),w(K,Se,N),v=.27*fe.x+.3*_-.34*K*dt,x=.16*fe.y-.1,T=-.34*pe,D=K*(.26+.36*Ie-.47*dt),L=.26*lt-Ie-.49*di-.56*be+.89*xo}const se=Jv({spine:u,pelvis:o,leg:d,arm:f,pitch:ht,yaw:yt,roll:Rt,prepare:Fe}),ge=Gv({spine:u,pelvis:o,leg:d,arm:f,pitch:ht,yaw:yt,roll:Rt});let we=0,V=-1/0,X=0;function O(J){({aimX:v,aimY:x,furrow:T,drag:D,jolt:L}=ge.shoulder(J,_,we))}function W(J,$){({aimX:v,aimY:x,furrow:T,drag:D,jolt:L}=ge.draw(J,$,_))}const q=ty({spine:u,pelvis:o,leg:d,arm:f,pitch:ht,yaw:yt,roll:Rt}),ae=sy({spine:u,pelvis:o,leg:d,arm:f,pitch:ht,yaw:yt,roll:Rt});let re=0,Ee=null,qe=null,z=0,Me=1,ce=1,de=-1;const ye=he(),je=Qi();function Ce(J,$){({aimX:v,aimY:x,furrow:T,drag:D,jolt:L}=ae.draw(J,$,_,re))}function Qe(J){({aimX:v,aimY:x,furrow:T,drag:D,jolt:L}=ae.spin(J,_,Ee==="barrel"?1:0,Vs[Ee]?1:0))}let St=0;function Lt(J){({aimX:v,aimY:x,furrow:T,drag:D,jolt:L}=q.draw(J))}const G=he();function A(J,$,B,H){if(J<.001)return;G.copy(o);for(const{b:pe,lower:Ue,pivot:be}of Ps)Ue.copy(pe.quaternion),be&&be.copy(pe.position);const j=v,K=x,Se=T,fe=D,Te=L;g=J,$(B,H),g=1;for(const{b:pe,lower:Ue,pivot:be}of Ps)pe.quaternion.slerp(Ue,1-J),be&&pe.position.lerp(be,1-J);o.lerp(G,1-J),v=I(j,v,J),x=I(K,x,J),T=I(Se,T,J),D=I(fe,D,J),L=I(Te,L,J)}function ee(J){const $=J.hand,B=J.style,H=Q(J)?-$:$,j=J.links?E(11,42,J.speed):0,K=E(.02,.31-.093*j,J.age),Se=E(.012,.118,J.age),fe=E(16,49,J.speed),Te=E(-4,19,J.vy),pe=Z(Oe*kt(J.age/.46)),Ue=B===2?1:0,be=B===3?1:0,Ye=B===0?1:0,We=B===4?1:0,Ie=B===1?1:0,Ve=(11+19*fe)*K-17*Te+Ie*(23+12*fe)+j*(17*Ie-17*Ue),bt=$*(-13+K*30-29*We+20*be+(H===$?0:28*K)+j*(26*Ue-22*We-14*Ye))-19*_,lt=Rt(bt).multiply(ht(Ve)),ct=lt.clone().multiply(yt($*(16-29*be+9*K))),dt=lt.clone().multiply(ht(7+19*Ue+6*pe)).multiply(yt($*(21-33*Ye+10*be)));o.set($*(K-.5)*.11,.896+.056*pe-.08*Ue,-.09*K),u(ct,dt,Rt(bt*.52).multiply(ht(Ve*.37-9-9*Te)).multiply(yt(-$*19+12*_))),d(H,lt,6-19*K+62*be+53*Ue,14+8*We+j*(14*be+16*Ye),11,24+23*K+49*be+54*Ue,22-12*Ue,7),d(-H,lt,71-73*be+22*Ue-45*Ie-19*K,16+8*We+j*(13*We+9*be),21,99-37*be-46*Ie+28*Ue-23*K,10+13*Ie,-6);const Pt=1.35-1.32*Se,Bt=I(N,21+33*Ie+18*be,K);f($,141-(121+51*Ie+78*be-72*Ye+j*(24*Ie+27*We-32*Ye))*K,31+(26+22*We-15*be+24*Ue*j)*K,29-23*K,Bt,Pt,12,-14+22*pe),f(-$,-20+K*(67+68*be-74*Ie-85*Ue)+j*(79*Ye-42*Ie+29*be),55+24*We-22*be+9*Ye+26*Ue+j*(23*be-29*Ie),10,26+34*be+17*Ue,.09,22,-17),v=-.32*$+.26*_,x=.31*Te,T=-.13*fe,D=-.56*$*pe,L=.44-.81*pe}function ue(J,$){const B=J.foot,H=Math.hypot($.x,$.z),j=E(11,49,-$.y),K=E(.12,.86,Math.abs(_)),Se=E(3,36,H),fe=Z(Oe*kt(y/.58)),Te=j*E(.48,1.48,y),pe=Z(3.5*y+J.variation*Oe),Ue=Z(3.5*y+J.variation*Oe-.64),be=Math.atan2(ke(0,-$.y),ke(8,H))/Tn,Ye=J.style===0?1:0,We=J.style===1?1:0,Ie=J.style===2?1-.64*Te:0,Ve=J.style===3?1:0,bt=J.style===4?1:0,lt=tn(88+be-14*(1-j)+11*Ie+2*pe,87,166),ct=B*(9+14*J.variation+31*bt-13*We+8*fe+6*pe)-29*_,dt=Rt(ct).multiply(ht(lt)),Pt=dt.clone().multiply(yt(B*(-8+24*Ve+11*Ie))),Bt=dt.clone().multiply(yt(B*(9+16*bt-28*Ve))).multiply(ht(4+12*Ie-6*Se)),At=Rt(ct*.77).multiply(ht(lt-41+8*Ie)).multiply(yt(13*_));o.set(-B*.047,.954-.055*fe,-.116+.086*j),u(Pt,Bt,At),d(B,dt,-7+34*Ie+46*We,6+9*K+8*Ve,7,17+14*fe+46*Ie+61*We+7*Ue,28-11*We,5),d(-B,dt,9+18*bt+13*Ve+44*Ie-22*We,9+13*bt+7*Ve,13,37+27*bt+54*Ie-21*We+14*fe-8*Ue,24-17*Ie,-6),f(B,-28+166*Ye+65*Ve-18*We,18+49*Ve+18*K+15*fe+21*bt+7*Ue,13+16*Ye,17+22*Ie,.056,16,-12),f(-B,-44+122*bt+28*Ve+11*Ie,23+48*Ve+13*K+12*fe+18*We-9*Ue,14,18+26*We+22*Ie,.12,11,-8),v=.35*_,x=-.36-.14*j,T=-.44,D=-.54*_+.26*B*fe,L=.94-.33*fe}let me=0,ve=!1,Pe=!1;function He(J,$){const B=J.foot,H=Math.hypot($.x,$.z),j=Z(Oe*me);if(ve){const K=tn(90+Math.atan2(ke(-$.y,10),ke(H,3))/Tn,119,173),Se=B*(J.variation-.5)*14,fe=Rt(B*4-12*_).multiply(ht(K)),Te=fe.clone().multiply(ht(3)).multiply(yt(Se));o.set(-.017*B,1.018,-.04),u(fe,Te,ht(K-19).multiply(yt(7*_))),d(B,fe,-2,4,5,9,38,3),d(-B,fe,9,7,6,24+11*j,31,-4),f(B,166,-1+28*j,22,10,.028,23,1),f(-B,162,1+42*j,14,14,.045,26,-4),D=.25*B,L=.97}else{const K=Pe?1:0,Se=Rt(B*(6+6*K)).multiply(ht(2+17*K)),fe=Se.clone().multiply(ht(5+13*K)).multiply(yt(B*(-13-9*K)));o.set(.04*B,.889-.058*K,-.087),u(Se,fe,ht(14).multiply(yt(9*B+17*_))),d(B,Se,18+23*K,7,5,17+21*K,17,6),d(-B,Se,27-34*K,12+9*K,10,43+17*K,24,-5),f(B,17-53*K,53+14*K,18,24,.16,14,-13),f(-B,-24+91*K,35+19*K,13,42,.16,8,-11),D=-.53*B,L=.19}v=.32*_,x=-.27,T=-.47}function Ke(J,$,B,H){const j=we?1-E(.86,1.42,H.age/we):0;if(j===1)return O(H);({aimX:v,aimY:x,furrow:T,drag:D,jolt:L}=se(H,$,_,C,B,J));const Se=E(.04,.89,R)*(1-C);if(H.origin==="release"&&H.age<.46){const fe=(1-E(.15,.46,H.age))*(1-C)*(1-Se);A(fe,ee,H,$)}if(H.origin==="release"){const fe=ge.weight(H,$)*(1-C)*(1-Se);A(fe,W,H,$);const Te=1-$.y/ke(12,H.vy),pe=ae.weight(H,$,B)*(1-C)*(1-Se)*(1-.85*fe*E(.4,.1,Te))*(1-St);A(pe,Ce,H,$),Ee&&!Vs[Ee]&&A(Z(Oe*E(0,1,z/Me))**.6*(1-C),Qe,H,$)}A(Se,ue,H,$),A(St*(1-C),Lt,H,$),Vs[Ee]&&A(Z(Oe*E(0,1,z/Me))**.6*(1-C),Qe,H,$),A(me,He,H,$),j&&A(j,O,H,$)}function Fe(J,$,B,H){for(const{side:j,solve:K,socket:Se}of r){const fe=Gs(j),Te=["upperleg","lowerleg","foot","ball"].map(lt=>n[lt+fe].b),pe=Te.map(lt=>lt.quaternion.clone()),Ue=Te[3].position.clone(),{end:be,heading:Ye,pitch:We,bend:Ie,knee:Ve}=i.touchdown(j,$,B),bt=Se.clone().applyQuaternion(J).add(o);K(bt,be,Ye,We,Ie,Ve);for(const[lt,ct]of Te.entries())ct.quaternion.slerp(pe[lt],1-H);Te[3].position.lerp(Ue,1-H)}}function Ae(J,$,B,H,j=!1){const{upper:K,fore:Se}=l[J],fe=$.clone().sub(m(J,B?2:13,j?28:19)),Te=K+Se;if(j){const ct=Math.sqrt(ke(.003,(Te-.007)**2-fe.x*fe.x-fe.z*fe.z)),dt=.64*ct,Pt=ct-dt,Bt=tn(fe.y,-dt,dt);fe.y=Bt+Pt*Math.tanh((fe.y-Bt)/Pt)}const pe=Te-.121,Ue=fe.length(),be=j?tn(Ue,.15,Te-.007):ke(.214,Ue>pe?pe+.113*Math.tanh((Ue-pe)/.113):Ue);fe.normalize();const Ye=B?he(J,.49,-.55):he(J,-.15,-1.42),We=fe.clone().cross(Ye).normalize(),Ie=fe.negate(),Ve=Qi().setFromRotationMatrix(new Mt().makeBasis(We,Ie,We.clone().cross(Ie))),bt=Math.acos((be*be-K*K-Se*Se)/(2*K*Se));Ve.multiply(ht(Math.atan2(Se*Z(bt),K+Se*Le(bt))/Tn));const lt=Qi().setFromRotationMatrix(new Mt().makeBasis(B?he(0,J,0):he(0,0,-J),B?he(0,0,-1):he(0,-1,0),he(-J,0,0)));if(lt.premultiply(ht(j?15+6*H:(B?67:47)*H)),j&&lt.premultiply(Rt(-J*(8+18*H))),b(J,Ve,bt/Tn,j?-.18+.25*H:.048,0,0,lt),j){const ct=Gs(J),dt=1-H;n["thumb_01"+ct].b.quaternion.multiply(yt(-20*dt));for(const Pt in tf)for(let Bt=0;Bt<3;Bt++)n[Pt+"_0"+(Bt+1)+ct].b.quaternion.multiply(Rt(tf[Pt][Bt]*dt))}}let Be=0,ot=0;function nt(J,$,B,H,j,K){const Se=M,fe=j.holdDist||.35,Te=j.hoist,pe=E(12,35,H.y),Ue=It*(.96+.47*pe);Be=B?Te*Ue+(Se>0?0:Oe):Be+Ue*$;const be=Z(Be),Ye=1-E(.04,.32,Te),We=E(.035,.17,J),Ie=E(.04,.38,J),Ve=Z(Oe*kt(J/.52)),bt=K.style===4?1:0,lt=K.style===1?1:0,ct=K.style===2?1:0,dt=K.style===3?1:0,Pt=j.anchor?.clone().sub(e.position).applyAxisAngle(qt,-e.rotation.y),Bt=Pt?.y??0,At=E(13,4,Bt),gn=be*be,bn=Se*(12+4*Ve-6*At)+5*be,Ln=H.y<0?E(.235,.016,j.touchdown??1/0):0,di=Rt(7*be+Se*5).multiply(ht(-8+8*Ye)).multiply(yt((16+6*dt)*be)),Si=Rt(bn).multiply(ht(6+17*Ye+8*ct-6*gn)).multiply(yt(Se*(11+10*Ve)-11*be));o.set(.071*be-.032*Se,.934-.164*Ye-.055*ct+.032*gn,-.25-.085*Ye+.06*Ie),Ln>0&&(di.slerp(ht(2),Ln),o.lerp(he(0,.89,-.075),Ln)),u(di,Si,Rt(.46*bn).multiply(ht(-42+19*Ye+4*be)).multiply(yt(Se*(8-22*At))));for(const{side:Yt,solve:pt,socket:Nt}of r){const zt=Yt*be,Ht=E(-.83,.81,zt),fn=Nt.clone().applyQuaternion(di).add(o),An=Yt*(.192+.096*Ht+.058*bt),Xt=.19+.338*Ht+.071*ct-.069*lt+.078*Ye-.061*Yt*Le(Be),cn=I(-.425-.09*lt,st(.19,fe-.205),Ht),Qt=he(An,Xt,cn);pt(fn,Qt,Yt*.21,(43+11*lt-99*Ht)*Tn,0,Yt*(.31+.93*Ht))}if(Ln>0&&Fe(di,0,K.touch,Ln),Pt){const Yt=.5+.5*Se*be;N=15+31*Ve+21*Yt*(1-At)+5*bt,w(Se,Pt,N)}else f(Se,115,38,17,35,.11,17,-21);const jt=.5+.5*Se*be,Jt=he(-Se*(.285+.142*(1-jt)+.063*bt),1.09+.466*jt+.34*At-.102*Ye,st(.358,fe-.053)-.129*(1-jt)-.146*At);Ae(-Se,Jt,!1,1-jt),ot=Pt||B?0:ot+$;const Sn=E(.1,.3,ot);A(Sn,()=>Ae(Se,he(Se*(.285+.142*jt+.063*bt),1.09+.466*(1-jt)-.102*Ye,st(.358,fe-.053)-.129*jt),!1,jt)),A(Sn*E(9,24,H.y),()=>{for(const Yt of[Se,-Se])f(Yt,2-52*Yt*be,13,7,84-16*Yt*be,.6,9,-9)}),v=-.29*At*Se+.13*be,x=.67,T=-.47-.16*Ye,D=.35*be-.21*Se,L=-.56-.37*We}const Xe=he();function _t(J){const $=(H,j)=>{Xe.set(0,0,0);for(let K=n[H];K.parent;K=K.parent)Xe.applyQuaternion(K.b.quaternion).add(K.b.position);return Xe.z+j};let B=$("head",.133);for(const H of["_l","_r"])B=ke(B,$("lowerleg"+H,.071),$("ball"+H,.041),$("hand"+H,.043),$("middle_end"+H,.015));o.z-=ke(0,B-J)}function ne(J,$){const B=J*$,H=.625,j=tn(B,-H,H);return j+(1-H)*Math.tanh((B-j)/(1-H))}function ze(J,$,B,H,j){const{bottom:K,top:Se,edge:fe,depth:Te,shift:pe,weight:Ue}=J,be=E(.34,.73,Se-K),Ye=E(2.58,1.91,K)*E(-.96,-.38,Se)*Ue*E(.35,.67,Te)*(1-be*E(1.13,.45,K)),We=$?E(1.58,.67,K):E(.95,-.28,K),Ie=E(.28,-.42,Se),Ve=$?tn(Se-.056,.205,.745):.59,bt=$?I(-.16,fe-.012,We):I(.145,-.154,We),lt=I($?.37:.122,Ve,We),ct=I(bt,$?-.04:-.204,Ie);B.y=I(B.y,I(lt,$?.745:.47,Ie),Ye);const dt=be*E(-.39,-.08,B.y-K)*E(.48,.19,B.y-Se);B.z=I(B.z+pe-Te*dt,ct,Ye),B.z=st(B.z,.349+pe,H.z+.69);for(const Pt of J.surfaces){const Bt=E(-.34,-.091,B.y-Pt.bottom)*E(.43,.185,B.y-Pt.top);B.z=st(B.z,.349+pe-Bt*(Pt.depth+.009))}return I(j,(($?-8:-21)+($?-33:29)*We+($?32:-39)*Ie)*Tn,Ye)}function De(J,$,B,H,j){const{bottom:K,top:Se,edge:fe,depth:Te,shift:pe,weight:Ue}=J,be=$*B,Ye=E(.81-.16*be,.087-.12*be,K),We=E(2.08-.09*be,1.51-.09*be,K),Ie=E(.34,.73,Se-K),Ve=E(2.68,1.92,K)*E(-.39,.35,Se)*Ue*(1-Ie*E(1.58,.82,K)),bt=st(K-.31,1.05+.19*be),lt=tn(1.32,K-.004,Se-.147),ct=I(I(bt,lt,We),1.34-.317*be,Ye),dt=I(I(-.083,fe-.063,We),.38-.145*be,Ye)-.026*E(1.29,1.59,K)-.041*Z(Oe*We)-.089*Z(Oe*Ye),Pt=$*(.289+.116*Ye)+j*tn((lt-1.21)*.69,-.162,.162),Bt=Ie*E(-.37,-.02,H.y-K)*E(.71,.34,H.y-Se);H.z+=pe-Te*Bt,H.lerp(he(Pt,ct,dt),Ve);for(const At of J.surfaces){if(At.depth>=Te-.015){At.top-At.bottom>.31&&(H.z=st(H.z,fe-.063+Te*E(.26,.79,H.y-At.top)));continue}const gn=E(-.68,-.28,H.y-At.bottom)*E(.69,.31,H.y-At.top);H.z=st(H.z,.294+pe-gn*(At.depth+.056))}return E(2.2,1.61,K)*E(.17,.62,K)*Ue}let $e=0;function Ne(J,$,B,H,j,K){const Se=K?E(0,.149,K.time)*(K.shelf?1:E(.69,1.41,K.above)):0,fe=K?E(0,.142,K.time)*E(-.12,.57,K.above):0,Te=tn(H.x/6,-1,1),pe=K?0:E(5.7,.2,H.y),Ue=I(.129,.296,pe),be=I(.103,.313,pe),Ye=E(6,14,H.y),We=j.style===0?1:0,Ie=j.style===1?1:0,Ve=j.style===2?1:0,bt=j.style===3?1:0,lt=j.style===4?1:0,ct=It*(2.55+.42*Ye+.081*Ie+.04*Math.abs(Te)+.158*j.variation);B?$e=(j.foot>0?0:Oe)+ct*J+1.21*(j.variation-.5):$e+=ct*$;const dt=Z($e),Pt=Le($e),Bt=Z($e+.31),At=Le($e+.31);j.plant=Pt<0?1:-1;const gn=Le($e*2),bn=1-E(.036,.254,J),Ln=.13*E(.137,.076,J),di=.084*bn+.044*Ve,Si=Z(J*3.8+j.variation*It),jt=-6*Te-6*j.foot*bn,Jt=Rt(jt+6*dt).multiply(ht(11+4*Ie)).multiply(yt(-(14+8*bt)*dt)),Sn=Rt(jt-(7+6*bt)*dt).multiply(ht(22+6*bn+4*Ve-2*We+2.7*gn)).multiply(yt((15+7*bt-4*lt)*dt));if(o.set(.034*dt-.056*Pt,.874-di+.024*gn,-.134-.042*bn-.012*Ve-.019*gn),K){const pt=K.shelf?E(1.62,.98,K.above):0,Nt=K.tread?.235*E(1.05,.42,K.above):0;o.y=I(o.y,1.081-.23*pt-Nt,Se),o.z=I(o.z,-.131,Se),K.rail&&(o.y-=.069*Se*E(.211,-.041,K.edge))}const Yt=e.userData.shop;if(Yt){const{bottom:pt,top:Nt,depth:zt,weight:Ht}=Yt,fn=Ht*E(.28,.86,zt),An=E(2.63,1.96,pt)*E(1.05,2.09,pt)*fn,Xt=E(1.18,.35,pt)*E(-.63,.35,Nt)*fn;Jt.multiply(ht(-19*An+16*Xt)),Sn.multiply(ht(-41*An+27*Xt)).multiply(yt(13*j.foot*Xt)),o.y-=.058*An+.112*Xt,o.z-=.042*An+.055*Xt;const cn=E(.41,-.37,Nt)*E(-1.12,-.54,Nt)*fn;o.z+=.111*cn,Sn.multiply(ht(12*cn))}u(Jt,Sn,Rt(.45*jt).multiply(ht(-31+9*bn-8*Ye)).multiply(yt(21*Te-6*dt)));for(const{side:pt,solve:Nt,socket:zt,reach:Ht}of r){const fn=pt*Pt,An=Math.asin(pt*dt),Xt=fn>0?pt*dt:ne(An,st(1.47,H.y/(.332*ct))),cn=fn>0?pt*dt:ne(An,6/(Ue*ct)),Qt=zt.clone().applyQuaternion(Jt).add(o),Pn=ke(0,fn)**2,pn=pt*(.155+.203*Pn+.062*lt);let mn=(-50-14*Xt+43*Pn)*Tn;const ln=pt*(.223+.022*lt+.079*Pn)+Ue*Te*cn,wi=.523-di+(.332-.171*pe)*Xt-.044*Pn,sr=.349-(.305+.038*Ie-.03*Ve+.038*Si*pt)*Pn,Vt=he(ln,wi,sr),Hn=K?.rail&&pt===j.hand?E(.96,.38,K.above):0;Hn&&Vt.lerp(he(pt*.215,K.above+.14,.302),Hn),Yt&&(mn=ze(Yt,pt===j.foot,Vt,Qt,mn)),Vt.sub(he(-pt*.007,-.078,.218).applyAxisAngle(Qn,mn).applyAxisAngle(qt,pn)),fe&&Vt.lerp(he(pt*.271,.52+.122*pt,-.371+.14*pt),fe*(1-Hn));const Ii=Vt.x-Qt.x,xo=Vt.z-Qt.z,yu=Math.sqrt(ke(.012,(Ht-.014)**2-Ii*Ii-xo*xo));Vt.y=ke(Qt.y-yu,Vt.y),Nt(Qt,Vt,pn,mn,0,pt*(1.05+.088*Xt-.35*Pn+.045*lt+.114*Math.abs(Te)));const xi=Math.asin(-pt*Bt),xn=ke(0,-pt*At)**2,vo=xn?-pt*Bt:ne(xi,st(1.366-.23*Math.abs(Te),H.y/(.347*ct))),fa=xn?-pt*Bt:ne(xi,6/(be*ct)),pa=.276+.032*lt-.015*Ie+(.125+.028*Si)*xn,fs=he(pt*pa+be*Te*fa,1.354-di+.014*We+(.347-.182*pe)*vo,.294-(.107+.012*bt)*xn-Ln),ma=Yt?De(Yt,pt,j.foot,fs,Te):0;if(Se){const Ds=K.edge-.031*pt,Is=K.shelf?E(-.085,.194,Ds):E(-.042,.227,Ds),ga=K.shelf?st(.376,.14+.82*K.shelf):.417,yo=K.above-.271+ga*Is;if(K.rail){const ba=pt===j.hand?E(1.56,.74,K.above):E(.91,.21,K.above),Dc=K.above+1.057+.027*E(.28,-.04,K.above),vt=I(.101,.036,E(.78,1,ba));fs.lerp(he(pt*.214,st(I(yo,Dc,ba),1.888),tn(K.edge-vt,-.197,.317)),Se)}else fs.lerp(he(pt*.214,st(yo,1.888),tn(K.edge-.056,-.197,.294)),Se)}Ae(pt,fs,!1,xn*(1-Se)*(1-ma),!0)}v=.24*Te+.13*dt,x=.59+.13*Ye,T=-.38,D=-.54*dt-.29*Te,L=-.48-.21*gn-.17*Ye}function Re(J,$,B){const H=B.hand,j=E(0,.17,J),K=E(.17,.345,J),Se=E(.003,.164,J),fe=E(.208,.38,J),Te=Se*(1-fe),pe=E(.14+.02*B.variation,.278,J),Ue=$.crest??.14,be=$.rise??1.2,Ye=(be+Ue)*(1-j)-st(.14,Ue)+Ue*E(.32,.38,J),We=be<.57,Ie=!We&&B.style===2,Ve=B.style===0?1:0,bt=!We&&B.style===1?1:0,lt=B.style===3?1:0,ct=E(.245,.37,J),dt=-H*(6+(We?9:Ie?2:34+15*lt-18*Ve)*Te),Pt=Rt(dt).multiply(ht(9+(We?2:14)*Te)),Bt=We?12:Ie?3:-18-16*lt,At=Pt.clone().multiply(yt(H*((Ie?0:-6)+Bt*Te))).slerp(ht(2),ct),gn=We?26+14*Te:35+46*Te-9*fe,bn=Rt(dt).multiply(ht(gn)).multiply(yt(H*(We?-22:Ie?4:-12-9*lt))),Ln=We?.053:Ie?.021:.137,di=We?.048:Ie?.156:.247;if(o.set(-H*Ln*Te,.724-di*Te+.179*fe,-.211+.164*Se),u(At,bn,Rt(.61*dt).multiply(ht(-8+(We?19:39)*Te+17*fe))),We)d(H,Pt,27-34*Se,11,5,82+27*Te,19,-7),d(-H,Pt,80+21*Te-49*fe,14,16,111-35*Se,5,-8),f(H,46+21*Se-65*fe,45,18,57-22*fe,.39,16,-8),f(-H,-54+74*fe,46,13,43,.22,12,-12);else{d(H,Pt,25+(Ie?65:43-29*Ve)*Te-31*fe,Ie?3:9+11*Te,Ie?1:6,91+(34-21*Ve)*Te-13*fe,2,-11),d(-H,Pt,85+26*Te-44*fe,Ie?1:15+(14-15*Ve)*Te,Ie?1:13,111+(20-56*bt)*Te-49*fe,-7,-7);const Si=(Ie?.485:.343)+.168*pe,jt=$.rail?.016:-($.rimDrop||0);if(Ae(H,he(H*Si,Ye+.031+jt+.62*pe,.363-.85*K),!0,pe),$.rimDrop){const Jt=E(.05,.32,J),Sn=Z(Oe*Jt);Ae(-H,he(-H*.248,I(Ye+jt+.031,1.41,Jt),.294-.024*Jt-.16*Sn),!1,Sn,!0)}else if(Ie){const Jt=E(.162,.269,J);Ae(-H,he(-H*Si,Ye+.033+jt+.62*Jt,.363-.85*K),!0,Jt)}else f(-H,-41+72*fe+32*bt+87*Ve*Te,36+22*Te+14*lt+13*Ve,17,62-32*Te,.27,16,-14)}ct>0&&Fe(At,0,1,ct),v=.12*H,x=-.23,T=-.31,D=.74*H*Te,L=.53-.84*Te}const rt=he(),Tt=J=>rt.copy(J).sub(e.position).applyAxisAngle(qt,-e.rotation.y).x,Zt=he();function xt(J,$){$.set(0,0,0);for(let B=n[J];B.parent;B=B.parent)$.applyQuaternion(B.b.quaternion).add(B.b.position);return $}function jn(J,$,B,H,j){const K=M,Se=B.anchor.clone().sub(e.position).applyAxisAngle(qt,-e.rotation.y),fe=Se.clone().sub(he(0,1.27,0)),Te=fe.length();fe.normalize();const pe=Z(Oe*kt(J/.24)),Ue=E(.06,.3,J),be=E(6.2,1.7,Te)*E(.1,.3,J),Ye=Z(J*9.3+H.variation*Oe),We=Math.atan2(fe.y,Math.hypot(fe.x,fe.z))/Tn,Ie=I(I(17+24*pe,tn(82-We,6,104),Ue),-16,be),Ve=Rt(-21*fe.x-13*_+K*5*(1-be)).multiply(ht(Ie)),bt=Ve.clone().multiply(yt(K*(7-5*be))),lt=Ve.clone().multiply(ht(15*pe-11*Ue*(1-be)+13*be)).multiply(yt(-K*9*Ue)),ct=Rt(-9*fe.x).multiply(ht(tn(Ie-56*Ue-9*be,-24,34))).multiply(yt(13*_));o.set(-K*.021,.905-.05*pe+.03*be,-.05-.05*Ue*(1-be)),u(bt,lt,ct);const dt=pe*(1-Ue);d(K,Ve,-15+57*dt+79*be+3*Ye,6,5,13+71*dt+84*be,36-25*be,4),d(-K,Ve,5+46*dt+96*be-3*Ye,8,8,37+52*dt+66*be,31-21*be,-5),N=tn(21+44*pe+33*be,9,65),w(K,Se,N),xt("hand"+Gs(K),Zt).addScaledVector(fe,-.17);const Pt=m(-K,24,13),{upper:Bt,fore:At}=l[-K],gn=tn(Zt.distanceTo(Pt),.2,Bt+At-.02),bn=Math.acos(tn((gn*gn-Bt*Bt-At*At)/(2*Bt*At),-1,1))/Tn;w(-K,Zt.sub(Pt).multiplyScalar(40).add(Pt),tn(bn,6,118)),v=.3*fe.x+.3*_,x=.2*fe.y+.12,T=-.52,D=K*(.2+.5*pe),L=.3-1.1*pe+.5*be}function rn(J,$,B){const H=M,j=Z(Oe*kt(J/.24)),K=E(.06,.3,J),Se=Z(J*9.3+B.variation*Oe),fe=Math.atan2($.y,ke(4,Math.hypot($.x,$.z)))/Tn,Te=I(17+24*j,tn(80-fe,16,96),K),pe=Rt(-13*_+H*4*(1-K)).multiply(ht(Te)),Ue=pe.clone().multiply(yt(H*7*(1-K))),be=pe.clone().multiply(ht(15*j-11*K)).multiply(yt(-H*6*K)),Ye=Rt(-6*_).multiply(ht(tn(Te-56*K,-24,34))).multiply(yt(11*_));o.set(-H*.021,.905-.05*j,-.05-.05*K),u(Ue,be,Ye);const We=j*(1-K);d(H,pe,-15+57*We+3*Se,6,5,13+71*We,36,4),d(-H,pe,5+46*We-3*Se,8,8,37+52*We,31,-5),f(H,I(31,-56,K)+3*Se,I(26,15,K),8,I(72,9,K),.36,12,-8),f(-H,I(24,-62,K)-3*Se,I(29,19,K),8,I(78,13,K),.36,12,-9),v=.3*_,x=.12,T=-.52,D=H*(.2+.5*j),L=.3-1.1*j}let Pi=0,qn=0,Yi=0;function hs(J,$,B,H){const K=rt.set(H.runWall.x,0,H.runWall.z).applyAxisAngle(qt,-e.rotation.y).x>0?-1:1;qn=K;const Se=E(6,30,Math.hypot(B.x,B.z));Pi=$?0:Pi+J*It*(2.1+1.4*Se);const fe=Z(Pi),Te=Le(Pi),pe=31+11*Se,Ue=Rt(K*pe).multiply(ht(13+11*Se)),be=Ue.clone().multiply(Rt(-K*5*Te)).multiply(yt(15*fe)),Ye=Ue.clone().multiply(ht(7)).multiply(yt(-19*fe)),We=Rt(.45*K*pe).multiply(ht(4+6*Se)).multiply(yt(-K*7));o.set(-K*ke(0,.86*Z(pe*Tn)-.38),.74+.08*Math.abs(fe),-.04),u(be,Ye,We);for(const Ie of[1,-1]){const Ve=Ie*fe,bt=Ie*Te,lt=ke(0,Ve);d(Ie,Ue,17+58*Ve,Ie===K?6:7+17*lt,5+9*lt,64+51*bt,19-13*Ve,-Ie*K*6)}f(K,-31+9*fe,52,-6,17+7*Te,.07,14,-22),f(-K,4+47*K*fe,15,9,82+13*K*fe,.6,9,-9),v=-.2*K,x=.12,T=-.42,D=.3*K,L=.25*Te}function En(J,$){const B=Yi,H=E(0,.1,J.age),j=E(.16,.4,J.age),K=Rt(B*I(38,16,j)).multiply(ht(9-13*H)),Se=K.clone().multiply(yt(-B*14*H)),fe=K.clone().multiply(ht(-9*H)).multiply(yt(B*10*H)),Te=Rt(.4*B*I(38,16,j)).multiply(ht(3)).multiply(yt(-B*16));o.set(-B*.12*(1-H),I(.78,.93,H),-.04),u(Se,fe,Te),d(B,K,I(46,-9,H),I(8,39,H),4,I(101,5,H),I(4,37,H),-6),d(-B,K,I(40,81,H),14,9,I(76,106,H),9,5),f(B,I(-31,-48,H),I(52,69,H),-6,I(17,7,H),.3,14,-22),f(-B,I(20,136,H),I(15,37,H),5,I(82,19,H),.4,9,-9),v=-.3*B,x=.3,T=-.5,D=-.3*B,L=1-1.5*H}function _i(J,$,B=0){const H=J.foot,j=E(.03*B,.16-.05*B,J.age),K=E(.2,.5,J.age),Se=Math.atan2(ke(0,$.y),ke(4,Math.hypot($.x,$.z)))/Tn,fe=I(57,tn(80-Se,16,72),j),Te=Rt(-13*_+H*4*j).multiply(ht(fe)),pe=Te.clone().multiply(yt(H*5*j)),Ue=Te.clone().multiply(ht(I(27,-14+5*K,j))).multiply(yt(-H*6*j)),be=Rt(-6*_).multiply(ht(I(34,fe-55,j))).multiply(yt(11*_));o.set(-H*.015,I(.63,.94,j),-.05),B&&(o.y-=B*st(1.3,ke(0,$.y)*J.age)*(1-E(.03,.12,J.age))),u(pe,Ue,be),d(H,Te,I(97,-19+6*K,j),7,5,I(127,6+9*K,j),I(-8,39,j),4),d(-H,Te,I(106,-3+13*K,j),8,7,I(132,17+24*K,j),I(-5,35,j),-4),f(H,I(36,-53,j),I(23,15+9*K,j),8,I(66,8,j),.44-.3*K,12,-8),f(-H,I(29,-61,j),I(26,19+11*K,j),8,I(73,12,j),.44-.3*K,12,-9),v=.3*_,x=.25,T=-.5,D=.2*H,L=1-1.6*j}function nr(J,$,B,H,j,K,Se){const fe=[$,B,H,j,K,Se],Te=5*kt(J),pe=st(4,Math.floor(Te)),Ue=Te-pe,be=fe[pe],Ye=fe[pe+1],We=pe?.5*(Ye-fe[pe-1]):0,Ie=pe<4?.5*(fe[pe+2]-be):0;return I(be,Ye,Ue*Ue*(3-2*Ue))+Ue*(1-Ue)*((1-Ue)*We-Ue*Ie)}function On(J,$){const B=(...Te)=>nr(J,...Te),H=Z(Oe*kt(J)),j=Rt(-$*19*H).multiply(yt($*23*H)).multiply(ht(B(26,98,176,254,331,371))),K=B(36,60,72,67,47,29),Se=j.clone().multiply(ht(K)).multiply(yt(-$*17*H)),fe=j.clone().multiply(ht(K+B(9,35,39,31,11,-21)));o.set(-$*.05*H,B(.61,.64,.45,.37,.47,.63),B(-.04,.02,.05,0,-.05,-.06)),u(j,Se,fe),d($,j,B(93,71,109,119,105,83),9,6,B(113,85,129,135,123,104),B(8,24,20,12,2,-4),4),d(-$,j,B(59,37,97,113,117,97),12,9,B(97,53,119,131,129,112),B(14,30,22,14,4,-2),-5),f(-$,B(75,119,85,63,49,29),B(22,18,34,40,36,34),B(18,26,22,14,12,10),B(35,23,85,97,71,47),.31,14,-10),f($,B(49,97,71,59,41,-13),B(34,28,40,44,42,40),14,B(49,31,93,101,75,49),.31,12,-12),v=-.2*$,x=B(-.5,-.6,0,.2,.1,.2),T=-.6,D=$*H,L=B(.9,.2,-.6,-.2,.4,.1)}function ir(J,$,B,H){const j=E(-.05,.017,J)*(1-H),K=E(.17,.36,J);o.set(-$*.04*j,I(.86,.455-.04*B,j),-.07*j);const Se=Rt(-$*7*j).multiply(ht(8+27*j)).multiply(yt($*18*j)),fe=Rt(-$*4*j).multiply(ht(13+47*j)).multiply(yt(-$*15*j)),Te=Rt(-$*3*j).multiply(ht(6+j*I(47,-9,K))).multiply(yt(-$*9*j*K));u(Se,fe,Te);for(const{side:pe,solve:Ue,socket:be,reach:Ye}of r){const We=pe===$,Ie=be.clone().applyQuaternion(Se).add(o),Ve=We?he(pe*.17,.096,.25+.03*j):he(pe*.21,I(.096,.215,j),I(-.08,-.43,j));Ve.sub(Ie).clampLength(.27,Ye-.006).add(Ie),Ue(Ie,Ve,pe*(We?.19:.4),We?0:.97*j,We?0:.5*j,pe*(We?.3:.72))}Ae(-$,he(-$*.2,.03+.5*H,.37-.2*H),!0,H),f($,-12-57*j,36+25*j,7,25,.32,14,-12),v=-.15*$,x=I(-.6,.2,K),T=-.7*j,D=-.4*$*j,L=1-2*E(0,.12,J)}const Di=Object.values(n).filter(J=>J.parent).map(({b:J})=>({b:J,last:Qi(),lower:Qi(),pivot:J.name.startsWith("ball_")?he():null,arm:/arm|hand|shoulder/.test(J.name)})),Ps=Di.filter(({b:J})=>/hip|spine|head|neck|leg|foot|ball/.test(J.name)),us=Ps.find(({b:J})=>J===n.hip.b),$n=Qi();let Xn=1;const ds=$v({spine:u,pelvis:o,leg:d,pitch:ht,yaw:yt,roll:Rt,arms:l,clavicle:m,elbow:b});let en,k=0,oe=!1,_e=-1/0,xe=.114,le=0,Ge=-1/0,tt=null;const at=he(),Ze=he(),gt=t.look.value,mt=t.motion.value,ut=gt.clone(),Ct=mt.clone();function Dt(J,$,B,H,j){const K=j.age??0,Se=j.hand||0,fe=j.hoist!=null,Te=fe&&(!oe||H),pe=i.beat;we&&pe.age>=1.42*we&&(we=0);const Ue=we?k/we:0,be=(j.dive||j.velocity?.y<-6)&&(Ue<.22||Ue>.48),Ye=we&&(be||(j.touchdown??1/0)<.43),We=j.move||null,Ie=Ye||fe!==oe||en!==j.mode||Se!==0&&Se!==M||We!==tt;if(j.mode!=="jump"?Yi=0:tt==="wallrun"&&We!=="wallrun"&&(Yi=qn),tt=We,H&&(V=_e=-1/0),!H&&en==="swim"&&j.mode==="jump"&&(_e=J),Ie||H){const pt=E(.1,.38,Ue)*E(.86,.53,Ue),Nt=ke(.17+.16*pt,be?.31:0),zt=X>k&&!j.wetTouch&&(j.touchdown??1/0)<.23;X=!H&&(we||zt)?Nt:0,zt&&$n.identity();const Ht=j.releaseRise??pe.vy,fn=!H&&en==="swing"&&j.mode==="air"&&!oe&&k>.21,An=(j.releaseQuality??0)>.7,Xt=U>.3||pe.style===2||pe.variation>.76||An;if(we=0,fn){re=(re+1+Math.floor(pe.variation*(Qd-1)*.999))%Qd;const Qt=ke(Ht,pe.vy),Pn=j.clearance,pn=!j.dive&&(j.touchdown??1/0)>.43,mn=pn&&Xt&&J>=V,ln=[];mn&&Pn>8&&Ht>22&&pe.speed>=18&&ln.push("flip"),mn&&Ht>26&&pe.speed>=18&&ef(j,Vs.back.span)&&ln.push("back"),mn&&pe.speed>=30&&Qt<9&&ef(j,Vs.front.span)&&ln.push("front"),pn&&Pn>6&&Qt>9&&Qt<34&&ln.push("twist"),pn&&Pn>8&&pe.speed>=27&&Qt>-3&&Qt<14&&ln.push("barrel");const wi=ln.filter(Ii=>Ii!==qe),sr=pe.variation>.38||Qt>19||An,Vt=pe.variation*7.31,Hn=sr&&wi.length?wi[Math.floor((Vt-Math.floor(Vt))*wi.length)]:null;if(qe=Hn,Hn==="flip")we=1.12-.128*E(32,84,Math.hypot(Ht,pe.speed)),V=J+3.4,de=J+.7;else if(Vs[Hn])Ee=Hn,z=1e-4,Me=Vs[Hn].span,ce=Vs[Hn].side,ye.copy(Qn),V=J+3.4;else if(Hn){Ee=Hn,z=1e-4,Me=Hn==="twist"?.58-.1*E(20,45,pe.speed):.52,ce=Hn==="twist"?pe.hand:-pe.hand;const Ii=j.velocity;ye.copy(Ii).applyAxisAngle(qt,-e.rotation.y).normalize(),(Hn==="twist"||!(ye.lengthSq()>.5))&&ye.copy(qt)}}U=j.mode==="swing"&&(j.catchAge??1/0)<.07?E(49,89,j.catchSpeed||0):0;const cn=E(48,97,j.velocity?.length()||0);xe=J-_e<.48?.152:.114+ke(.104*U,.061*cn,en==="jump"?.025:0),xe=ke(xe,.61*X),Y=.166+ke(.098*U,.055*cn)}oe=fe,H||!en?(k=1,M=Se||1,_=0,S=e.rotation.y):Ie&&!(en==="jump"&&j.mode==="air")&&(k=0,Ze.copy(at)),en=j.mode,Se&&(M=Se);const Ve=j.velocity?.clone().applyAxisAngle(qt,-e.rotation.y)||he(0,0,B),bt=e.rotation.y-S;S=e.rotation.y;const lt=$?Math.atan2(Z(bt),Le(bt))/$:0,ct=H?1:1-Math.exp(-$*12);_=I(_,tn(lt*.35,-1,1),ct);const dt=E(0,-15,Ve.y),Pt=j.dive?.35+.65*dt:E(-17,-34,Ve.y),Bt=en==="air"||en==="jump"&&j.dive;if((H||en==="swim")&&(me=0),j.wetTouch&&j.touchdown!=null){const pt=j.touchdown;if(me<=.001){const Nt=Math.hypot(Ve.x,Ve.z),zt=-Ve.y+pt*(j.dive?50.5:23.5);Pe=!j.dive&&Nt>19&&zt<st(20,Nt*.56),ve=!Pe&&(j.dive||zt>21)}me=st(E(.396,.039,pt),me+$*6.4)}else me=ke(0,me-$*5.6);y=Bt&&Pt>.04?H?K:y+$:0,R=I(R,Bt?Pt:0,ct);let At=j.touchdown??1/0;const gn=Bt&&j.water==null?E(54,93,-Ve.y):0,bn=X&&k<X+.66&&!j.wetTouch&&en!=="swim";bn?(J<=Ge&&(At=st(At,Ge-J)),At<.24&&(Ge=J+At)):H||!gn||j.wetTouch?Ge=-1/0:At<.1?Ge=J+At:J<=Ge&&(At=Ge-J),gn&&j.clearance>0&&(At=st(At,ke(.39,j.clearance/-Ve.y)));const Ln=bn&&j.dive&&Ve.y<-9&&j.clearance>0?E(.23,.083,j.clearance/-Ve.y):0,di=j.wetTouch?0:ke(Ln,E(.39+.19*gn,.116,At)),Si=I(C,di,H?1:1-Math.exp(-$*23));if(C=H?Si:C+tn(Si-C,-3.1*$,7.3*$),bn&&(C=ke(C,st(C+11*$,E(.188,.055,At))),X=st(X,k+.91*At+.4*$)),St=q.step(J,$,H,j,Ve,_),en==="swim")({aimX:v,aimY:x,furrow:T,drag:D,jolt:L}=ds(J,$,H||Ie,Ve,_,j));else if(We==="zip")rn(j.moveAge??K,Ve,pe);else if(We==="point"&&j.anchor)jn(j.moveAge??K,Ve,j,pe);else if(We==="wallrun"&&j.runWall)hs($,H||Ie,Ve,j);else if(fe)nt(K,$,Te,Ve,j,pe);else if(en==="swing"){const pt=j.tension??1;P=H||Ie?pt:I(P,pt,1-Math.exp(-$*8));const Nt=We==="corner"&&j.anchor?Math.sign(Tt(j.anchor))||M:0;F=H?Nt:I(F,Nt,1-Math.exp(-$*7)),Math.abs(F)<.004&&(F=0),ie(K,Ve,j,pe,bn)}else if(en==="wall")Ne(K,$,H||Ie,Ve,pe,j.lip);else if(en==="vault")Re(K,j,pe);else{const pt=63*$;if(le=H||k===0?Ve.y:le+tn(Ve.y-le,-pt,pt),bn&&(le=I(le,Ve.y,C)),Ve.y=le,Ke(J,Ve,j,pe),We==="launch")A(1-E(.3,.58,pe.age),_i,pe,Ve);else if(en==="jump"&&Yi)A(1-E(.2,.42,pe.age),En,pe,Ve);else if(en==="jump"&&i.rebound>0){const Nt=i.rebound;A(Nt*(1-E(.15,.34,pe.age)),(zt,Ht)=>_i(zt,Ht,Nt),pe,Ve)}}gt.set(v,x,gt.z,T);const jt=Ve.length();mt.set(D,L,.77+.22*E(7,29,jt),jt),k+=$;const Jt=bn&&At<.23?X:ke(X,fe?.122:en==="swing"?Y:en==="wall"||en==="vault"?.115:en==="swim"?.28:pe.fromWater?.162:pe.origin==="release"?pe.links?.118:.139:.19);if(k<Jt){const pt=E(0,Jt,k);o.lerp(Ze,1-pt);const Nt=Xt=>(1-E(0,Xt,k))/ke(1e-5,1-E(0,Xt,k-$)),zt=Nt(Jt),Ht=en==="swing"?Nt(st(xe,Jt)):zt,fn=bn?E(.075,.23,At):1,An=X&&k<.132?Qi().slerp($n,$/Xn*fn*E(.132,.013,k)).multiply(us.last):us.last;for(const{b:Xt,last:cn,arm:Qt}of Di)Xt.quaternion.slerp(Xt===us.b?An:cn,Qt?Ht:zt);gt.lerp(ut,zt),mt.lerp(Ct,zt),mt.w=jt}fe&&j.hoist<.14&&_t(j.holdDist||.35);const Sn=$*(en==="wall"&&k>.115?I(24,35+4*E(7.8,11,Ve.y),E(.132,.219,K)):28),Yt=Le(.5*st(Oe,Sn));for(const{b:pt,last:Nt}of Di){const zt=pt.quaternion;!H&&$>0&&Math.abs(zt.dot(Nt))<Yt&&zt.slerp(Nt,1-Sn/zt.angleTo(Nt)),we&&pt===us.b&&$>0&&($n.copy(Nt).invert().premultiply(zt),Xn=$),Nt.copy(zt)}if(at.copy(o),ut.copy(gt),Ct.copy(mt),H&&(Ee=null,de=-1),Ee){const pt=en!=="air"||We==="zip"||j.dive||(j.touchdown??1/0)<.3,Nt=E(0,1,z/Me);z+=$*(pt?Nt<.28?-2.6:2.6:1),z<=0||z>=Me?Ee=null:(je.setFromAxisAngle(ye,It*ce*E(0,1,z/Me)),n.hip.b.quaternion.premultiply(je))}Dt.turn=Ee||(en==="air"&&We!=="zip"&&J<de?"flip":null)}Dt.turn=null;function an(){gt.set(v,x,gt.z,T),mt.set(D,L,mt.z,mt.w)}return Dt.tumble=(J,$)=>{On(J,$),an()},Dt.threePoint=(J,$,B,H)=>{ir(J,$,B,H),an()},Dt}const pi=(i,e)=>new yn().setFromAxisAngle(i,e),ly=.46;function hy(){let i=0,e=0,t;const n={};return(s,r,o,a,c,l=!1)=>{if(r&&(i=e=0),o?(i||(t=c,l&&(i=ly)),i+=s,e=ke(0,e-s/.19)):i&&(e=st(1,e+s/(a?.146:.346))),!i)return null;const h=1-E(0,1,e),u=E(0,.145,i)-E(.145,.294,i),d=E(.104,.453,i),p=E(.462,.751,i),m=.69*Z(4.06*i-1.34)+.31*Z(6.21*i+.55),b=h*(d-p*(.117-.036*m)),g=h*(E(.139,.487,i)-p*(.094-.04*m)),f=h*E(.004,.217,i);return Object.assign(n,{age:i,weight:h,lead:t,lift:u*h,press:b,fold:g,focus:f,pulse:m}),e===1&&(i=0),n}}function uy({lead:i,lift:e,press:t,fold:n,focus:s,pulse:r},o,a,c){o.x=I(o.x,i*(.012+.012*r),t),o.y+=.002*e-.31*t,o.z+=.016*e-.177*t+.032*n,a.slerp(pi(Qn,.449).multiply(pi(qt,-i*.154)).multiply(pi(oi,-i*.069)),t),c.pitch=I(c.pitch,.156+.014*r+.086*e,s),c.yaw=I(c.yaw,i*(.047-.021*r),s),c.eyes[0]=I(c.eyes[0],-.043*i,s),c.eyes[1]=I(c.eyes[1],.257+.163*e,s),c.eyes[3]=I(c.eyes[3],-.71+.38*e,s)}function dy(i,e,t,n,s,r,o){const{age:a,weight:c,lead:l,pulse:h}=i,u=e===l,d=a-(u?0:.047),p=E(0,.172,d)-E(.172,.347,d),m=E(.16,.46,d)-.104*E(.49,.81,d),b=E(.22,.515,d)-E(.515,.704,d),g=-.151+.317*p-(u?.951:.596)*m+.043*h,f=.31+.08*p+(u?.305:.563)*m+.04*Le(4.8*d+e),w=.39+.32*p-(u?.19:-.199)*m+.134*b,M=t.clone().multiply(pi(Qn,-g)).multiply(pi(oi,e*f)).multiply(pi(qt,-e*(.154+.139*m))),_=M.clone().multiply(pi(Qn,-w)),S=_.clone().multiply(pi(qt,-e*(.123+.39*m))).multiply(pi(Qn,.09+.166*b+.094*p)).multiply(pi(oi,-e*.187*m)),y=pi(oi,-e*Oe*.25),R=pi(Qn,.436).multiply(y),C=c*E(.013,.194,d);return n.slerp(t.clone().multiply(pi(qt,e*(.166*m-.126*p))).multiply(pi(oi,e*(.11*m-.033))),C),s.slerp(M.multiply(y),C),r.slerp(_.multiply(R),C),o.slerp(S.multiply(R),C),c*(E(.13,.481,d)-.23*E(.519,.755,d))}const Uh=la.clamp,Ji=(i,e)=>new yn().setFromAxisAngle(i,e);function fy(i){const e=he(),t=he(),n={position:he(),rotation:i.rotation,matrixWorld:new Mt,offset:he(),normal:he()};let s=0,r=0,o=0;return(a,c,l,h,u)=>{const d=!h&&a?.beamAxis;if((l||h)&&(s=r=o=0),d)o+=c,s=l||u?1:kt(s+c/.141),r=l?1:kt(r+E(.053,.163,o)*c/.194),e.copy(a.beam),t.set(d.z,0,-d.x),n.radius=a.beamRadius;else if(s=kt(s-c/.204),r=kt(r-c/.232),o=0,!s&&!r)return null;const p=i.rotation.y;return n.contact=E(0,1,s),n.weight=E(0,1,r),n.position.copy(i.position).addScaledVector(e,n.contact),n.matrixWorld.copy(i.matrixWorld).setPosition(n.position),n.offset.copy(e).multiplyScalar(n.contact).applyAxisAngle(qt,-p),n.normal.copy(t).applyAxisAngle(qt,-p),n.joint=d?a.beamJoint:null,n.edge=Uh(-n.offset.x/n.radius,-1,1),n}}function py(i,e,t){const n=e.clone(),s=i.offset.clone().applyAxisAngle(qt,t),r=i.normal.clone().applyAxisAngle(qt,t);let o=0,a=0;return(c,l,h,u)=>{o+=h;const d=Je(c.position.clone().sub(n).dot(r));if((!(u==="jump"||u==="air")||d>.125||o>1.08||a)&&(a=kt(a+h/.225)),a===1)return!1;const m=s.clone().applyAxisAngle(qt,-c.rotation.y);return l.addScaledVector(m,1-E(0,1,a)),!0}}function my({normal:i},e,t){const n=.072+.061*Je(i.z),s=.144*t*i.x*i.x-.193*i.x*i.z;return{target:he(e*n,0,e*s-.062),yaw:e*.086}}function gy(i,e,t,n,s){const{normal:r,radius:o,contact:a,joint:c}=i,l=e.ankle,h=l.dot(r)+(s-e.dz)*t.dot(r),u=o*.285,d=a*(1-E(.015,.172,n));l.addScaledVector(r,(Uh(h,-u,u)-h)*d);const p=.057-e.side*(l.x-e.dz*t.x);if(p>0){const _=e.side*p*d*E(.316,.141,Je(l.z-e.dz*t.z+.05));l.x+=_,l.z-=Uh(_*r.x*r.z/ke(.01,r.z*r.z),-.14,.14)}if(c==null)return n;const m=t.z*r.x-t.x*r.z,b=.111*Je(m)+.048*Je(t.dot(r)),g=Je(l.z*r.x-l.x*r.z+(.062-e.dz)*m-c),f=E(.061-b,.139-b,g)*E(.282+b,.176+b,g),w=.008+(.101+.16*(o-.235))*f,M=a*ke(0,w-.71*n);return l.y+=M,n+M}function by(i,e,t,n,s,r){const o=.65*Z(2.38*e+.54*Z(.91*e))+.35*Z(3.74*e+.62),a=n*Z(t-.34),c=.44*i.edge+.38*r+.73*o+.31*a;i.rock=o,i.catchSide=c,i.roll=i.weight*(.084*c+.026*a),i.lift=1.04+.126*n-.27*s+.086*Le(e*2.13)+.12*Je(r)}function _y(i,e,t,n,s,r,o,a){const{t:c,chest:l,move:h,run:u,dash:d,phase:p,catchArm:m}=e,{lift:b,rock:g,catchSide:f}=i,w=i.weight*(1-m),M=Z(3.74*c-.86*t),_=t*(.31*f+.083*M),S=b+_+.044*t+.048*h*n,y=.23*h*n+.41*u*n+.074*t*g-.086,R=.36+.085*M+.12*h+.23*u+.15*d+.13*h*n,C=l.clone().multiply(Ji(Qn,-y)).multiply(Ji(oi,t*S)).multiply(Ji(qt,-t*(.17+.12*h*n))),v=Ji(oi,-t*Oe*.25),x=C.clone().multiply(Ji(Qn,-R)),T=x.clone().multiply(Ji(qt,-t*(.52+.104*M))).multiply(Ji(Qn,.13-.105*Z(c*3.74-t)+.072*h*t*Z(p-.6))).multiply(Ji(oi,-t*(.12+.089*g))),D=Ji(Qn,.436).multiply(v);return s.slerp(l.clone().multiply(Ji(oi,t*(.14*S-.041))),w),r.slerp(C.multiply(v),w),o.slerp(x.multiply(D),w),a.slerp(T.multiply(D),w),w}const ac=i=>i.mode==="ground"||i.mode==="land",xy=i=>i.mode==="air"||i.mode==="jump"||i.mode==="swing",El=i=>!!i.anchor&&xy(i),Fh={zip:{as:"air",when:El},point:{as:"swing",when:El},corner:{as:"swing",when:El},launch:{when:i=>i.mode==="jump"||i.mode==="air"},wallrun:{when:i=>i.mode==="air"&&!!i.runWall},perch:{when:ac},skid:{when:ac},roll:{when:ac}};function vy(i){const e=i.move;return e&&Object.hasOwn(Fh,e)&&Fh[e].when(i)?e:null}function yy(i,e){return i<27?i<9?"step":"crouch":e>6.5?"roll":"three"}function Sp(){let i,e,t=null,n=!1;return(s,r,o)=>{if(!s)return s;s!==i&&(i=s,e=Object.create(s),t=null);const a=vy(s);e.mode=a&&Fh[a].as||s.mode;const c=o||a!==t?0:e.moveAge+r;e.moveAge=a&&s.moveAge>=0?s.moveAge:c;const l=s.velocity;return o||!ac(s)||l&&Math.hypot(l.x,l.z)>1?n=!1:t==="point"&&!a&&(n=!0),e.move=t=a,e.windup=s.windup||a==="perch"||n,e.perched=n,e}}const vn=la.clamp,_r=i=>Math.atan2(Z(i),Le(i)),vc=i=>i-Math.floor(i),rs=()=>new yn,is=(i,e,t)=>rs().setFromEuler(new Ci(i,e,t,"YXZ")),nf=(i,e)=>rs().setFromAxisAngle(i,e),vs=(i,e,t,n)=>I(i,e,1-Math.exp(-t*n)),Oh=2.55,sf=7.6,ra=17.4,Tl=.108,wp=i=>E(ra,ra+3.1,i);function My({bones:i,bind:e}){const t={};for(const[r,o]of i.entries()){const a=he(),c=rs();o.name!=="root"&&e[r].decompose(a,c,he());const l=t[o.parent.name],h=t[o.name]={p:a,q:c,goal:c.clone(),b:o,parent:l},u=l?l.q.clone().invert():rs();o.position.copy(a),l&&o.position.sub(l.p).applyQuaternion(u),o.quaternion.copy(u).multiply(c),h.local=o.quaternion.clone()}function n(r,o){typeof window<"u"&&!t[r]&&(window.__poseMiss={name:r,keys:Object.keys(t).length});const{b:a,parent:c,goal:l,q:h}=t[r];l.copy(o).multiply(h),a.quaternion.copy(c.goal).invert().multiply(l)}function s(r){const o=r>0?"_l":"_r",a="upperleg"+o,c="lowerleg"+o,l="foot"+o,h="ball"+o,u=t[a].p,d=t[c].p,p=t[l].p,m=u.distanceTo(d),b=d.distanceTo(p),g=he(0,-.065,.129);function f(y,R){const C=R.clone().sub(y).normalize(),v=oi.clone().cross(C).normalize(),x=new Mt().makeBasis(v,C.clone().negate(),v.clone().cross(C).negate());return rs().setFromRotationMatrix(x).invert()}const w=f(u,d),M=f(d,p),_=u.clone().sub(t.hip.p);function S(y,R,C,v,x,T,D){const L=R.clone().sub(y),P=L.length();L.normalize();const N=(m*m-b*b+P*P)/(2*P),U=he(Z(T),0,Le(T)).cross(L).normalize(),Y=L.clone().cross(U).multiplyScalar(uo(ke(0,m*m-N*N))),F=y.clone().addScaledVector(L,N).add(Y);function Q(ge,we,V,X){const O=we.clone().sub(V).normalize(),W=U.clone().cross(O);n(ge,rs().setFromRotationMatrix(new Mt().makeBasis(U,O,W)).multiply(X))}Q(a,y,F,w),Q(c,F,R,M);const ie=is(v,C,0),se=is(v-x,C,0);return D&&(ie.premultiply(D),se.premultiply(D)),n(l,ie),n(h,se),t[h].b.position.copy(t[h].p).sub(p).sub(g).applyQuaternion(se).add(g.clone().applyQuaternion(ie)).applyQuaternion(t[l].goal.clone().invert()),F}return{side:r,socket:_,reach:m+b,solve:S,anchor:he(),ankle:he(),hip:he()}}return{joints:t,pose:n,legs:[s(1),s(-1)],touchdown:Uy}}const Sy=[[1.57,4.1,.41,.11,.46],[4.45,5.58,.12,-.12,-.16],[7.31,10.5,-.51,.18,.23],[11.35,13.18,-.11,-.14,-.48],[15.24,17.7,.28,.025,.08],[18.95,21.2,-.19,.18,.54]],wy=[1.61,5.8,7.34,11.31,11.62,15.33,18.92];function Ey(i,e,t,n,s,r,o,a){const c=i%22.8;let l=0,h=0,u=0,d=0,p=0,m=0;for(const[y,R,C,v,x]of Sy){if(c<y||c>R+1)continue;const T=E(y,y+.084,c)-E(R,R+.113,c),D=E(y+.07,y+.44,c)-E(R+.062,R+.61,c),L=E(y+.53,y+.96,c)-E(R,R+.55,c);l+=C*(D-.071*L),h+=v*(D+.16*L),u+=C*(1.68*T-1.12*D),d+=v*(2.7*T-1.62*D),p+=x*(E(y+.05,y+.34,c)-E(R-.26,R+.37,c))}for(const y of wy)m=ke(m,E(y-.068,y,c)-E(y+.024,y+.139,c));const b=(1-.24*e-.27*t-.29*n)*(1-.56*Je(s)),g=E(2.33,2.42,c)-E(3.65,3.73,c),f=E(8.6,8.7,c)-E(9.28,9.4,c),w=E(11.64,11.94,c)-E(12.65,13.31,c),M=.057*(E(.46,.53,c)-E(1.53,1.61,c))-.082*(E(6.32,6.41,c)-E(7.33,7.41,c))+.062*(E(17.77,17.86,c)-E(18.89,18.97,c)),_=E(34,189,r)*(1-E(.02,.8,e));let S=0;if(a?.setScalar(0),_>0){const y=(i-o)%22.8,R=i-y,C=_*(.72+.28*Le(.91*R)),v=Le(.487*R),x=(F,Q,ie,se)=>E(F,Q,y)-E(ie,se,y),T=_*x(.22,.87,1.42,1.9),D=_*x(.63,1.3,1.49,1.92),L=_*x(4.53,4.95,5.25,5.94),P=_*x(5.38,6.07,6.87,7.31),N=C*x(1.68,1.78,2.19,2.29),U=C*x(1.75,2.12,2.27,2.66),Y=C*v*x(1.62,1.86,1.89,2.28);S=_*(x(.17,1.01,1.37,2.28)+x(4.1,5.07,5.08,5.89))+.78*C*x(2.21,2.84,2.97,3.8),l+=.041*_-.147*D-.084*L-.086*Y,h+=.11*T-.172*L-.101*P-.197*U,p+=-.34*_+.33*T+.47*D-.32*L-.27*P+.085*U-.176*Y,u+=-.59*_*x(.53,.63,1.52,1.61)+.31*D-.5*Y-.12*N,d+=.29*_*x(.16,.25,1.3,1.43)-.18*T-.32*L+.23*P-.925*N+.26*U,m+=.275*N*(1-m),a?.set(x(1.98,2.41,2.7,3.32),x(2.18,2.66,2.91,3.6),x(3.07,3.77,4.13,4.81)).multiplyScalar(C)}return{inhale:S,yaw:b*(l+.068*g-.037*f-.057*w)+(.18+.083*t)*s,pitch:b*(h-.038*f+.023*g-.042*w),eyes:[vn(b*(u+.085*g+.116*f+M)+.32*s,-1,1),vn(b*(d-.135*f)+.05-.05*t+.076*n,-1,1),m,b*p-.165*t-.262*n]}}function oa(i){const e=i.pitch,t=e-i.bend;e<0?(i.dz=.096*Z(e)-.05*(1-Le(e)),i.sole=.096*Le(e)-.05*Z(e)):(i.dz=.129*(1-Le(e))+.065*Z(e)+.044*(1-Le(t))+.031*Z(t),.045*Z(t)>.018*Le(t)&&(i.dz+=Math.hypot(.045,.018)-.045*Le(t)-.018*Z(t)),i.sole=.065*Le(e)+.129*Z(e)+.031*Le(t)+.044*Z(t)+ke(0,.045*Z(t)-.018*Le(t)))}function Bh(i){const e=i.pitch;return I(.04,-.05,E(0,-.16,e))+.136*E(0,.69,e)}function rf(i,e,t,n){const s=i["foot"+e];if(t.set(0,-.096,.042).applyQuaternion(s.q.clone().invert()).applyMatrix4(s.b.matrixWorld),!n)return;const r=u=>oi.clone().applyQuaternion(u.b.getWorldQuaternion(rs()).multiply(u.q.clone().invert())),o=r(s),a=Math.asin(vn(-o.y,-1,1)),c=Math.asin(vn(-r(i["ball"+e]).y,-1,1)),l={pitch:a,bend:a-c};oa(l);const h=he().setFromMatrixPosition(s.b.matrixWorld);h.addScaledVector(o.setY(0).normalize(),Bh(l)-l.dz),h.y-=l.sole,t.lerp(h,n)}const Ty=[0,.079,.19,.25,.213,.13,.086,.061,.061,.046,0],Ay=[0,.026,.046,.053,.067,.073,.066,.046,.003,-.037,0],Ry=[0,.096,.224,.305,.333,.322,.299,.248,.166,.084,0],Cy=[0,.049,.042,.043,.046,.041,.023,.022,-.011,-.031,0],Ly=[.191,.222,.245,.244,.224,.196,.165,.143,.128,.115,.106];function Io(i,e){const t=e*10,n=st(9,Math.floor(t)),s=t-n,r=i[n],o=i[n+1],a=n?(o-i[n-1])*.5:0,c=n<9?(i[n+2]-r)*.5:0;return I(r,o,s*s*(3-2*s))+s*(1-s)*((1-s)*a-s*c)}function Ep(i,e,t,n,s){const{pace:r,run:o,dash:a,span:c,stanceEnd:l,steer:h,cadence:u}=n,{side:d,anchor:p}=i,m=vc(t+(d<0?.5:0)),b=e.rotation.y,g=d*h,f=d*(.059+.063*(1-r)+vn((.239-.047*o)*g+.65*d*(n.cross||0),-.018,.159)),w=d*(.081-.04*o+vn(2.46*g*l/u,-.414,.567)),M=.409*st(.614*(n.reach??c),.859)-.026*r-.071*o-.034*a,_=n.grade?I(M,n.front*r,n.grade):M,S=I(.281-.211*(n.up||0),.056,o)*r-.164*a,y=p.clone().sub(e.position).applyAxisAngle(qt,-b),R=!s&&m<i.last,C=x=>(1.12+.14*o+.048*a)*E(.133-.076*o-.089*a,.547+.145*o+.04*a,-x)+(n.up?n.up*(.74-.37*o)*E(.18,-.22,x):0);if((s||R)&&(i.air=null,y.set(f,0,_-m*c),i.yaw=b+w,i.landing=S),!i.air){i.pitch=C(y.z)-i.landing*(1-E(0,(.227+.078*a)*l,m)),i.lift=0;const x=-.56-.019*o-.124*a+(.237-.151*o)*Je(h),T=(m>.2||o>.42)&&y.z<x,D=!s&&Je(h)>.08&&(d*y.x<-.065||d*y.x>.28);if(m>=l||T||D||i.starting){let L=s?l:i.starting?m:st(l,m);!s&&!i.starting&&(T&&(L=st(L,m+(y.z-x)/ke(.01,c))),R||(L=ke(D?m-.045:L,i.last)));const P=s?_-l*c:y.z+(m-L)*c;i.air={off:L,span:c,run:i.starting?0:o,dash:a,pace:r,x:s?f:y.x,z:P,angle:_r(i.yaw-b),pitch:C(P),starting:i.starting,origin:s?e.position.x+f*Le(b)+P*Z(b):p.x},i.starting=!1}}let v=0;if(i.air){const x=i.air;x.destination=e.position.x+f*Le(b)+(_+(1-m)*c)*Z(b),v=kt((m-x.off)/(1-x.off));const T=E(0,1,v),D=Z(Oe*v),L=I(x.run,o,T),P=I(x.dash,a,T),N=I(x.pace,r,T),U=D*D,Y=x.starting?.21:(1.12+.14*L+.184*P)*I(.31,1,E(.133,.432,-x.z)),F=I(x.pitch,Y*N,1-kt(1-v/.157)**2);i.pitch=F*(1-E(.19,.83,v))+.137*L*D-S*E(.59,.883,v),i.lift=ke(N,.61)*I(U*(.036+.018*Le(It*v)),I(Io(Ty,v),Io(Ry,v),P),L),n.grade&&(i.lift+=U*n.grade*(.079-.056*L)),x.starting&&(i.lift+=.031*U);const Q=N*I(U*(.086-.102*v),I(Io(Ay,v),Io(Cy,v),P),L),ie=n.grade?1-.73*n.grade*(1-(1-D)**4):1,se=ge=>{const we=ke(0,ge-2.96);return ge-we+we/(1+3.86*we*D)};y.z=I(x.z,_,T)+v*(1-v)*(v*se(c)-(1-v)*se(x.span))*(1-x.off)*ie+Q,y.x=I(x.x,f,T)+d*U*(.018+.009*L),i.yaw=b+I(x.angle,w,T)+d*.062*D}if(i.bend=st(.557,ke(0,i.pitch*.87))*(1-E(.02,.57,v)+E(.91,1,v)),v>0&&!i.air.starting){oa(i);const x=E(.27,.57,v)*E(.997,.82,v)*(1-o)*r;i.lift=I(i.lift,ke(.008,Io(Ly,v)-i.sole),x)}return p.copy(y).applyAxisAngle(qt,b).add(e.position),p.y=0,i.recovery=v,i.last=m,R}function Tp(i,e){const t=E(0,1.26,i),n=E(Oh,4.29,i),s=.54*E(3.86,sf,i)+.46*E(sf,ra,i),r=(.337-.182*s)*e*e+.298*(1-n)*E(.14,.73,Je(e)),o=.69+.25*t+.543*E(1.13,Oh,i)+.086*n+.696*s+r,a=i/o,c=.882-.039*n+.079*s;return{pace:t,run:n,dash:s,cadence:o,span:a,steer:e,contact:c,stanceEnd:st(.567,c/ke(.01,a))}}function _u(i,e,t){const n=1.75/ke(1.75,Math.hypot(i,e)),s=(i*Le(t)-e*Z(t))*n,r=(e*Le(t)+i*Z(t))*n,o=rs().setFromUnitVectors(qt,he(-s,1,-r).normalize());return{x:s,z:r,tilt:o,height:0,pitch:Math.atan(r),bank:Math.atan(s)}}function Py(i,e,t){const n=_u(i.x,i.z,e),s=n.z,r=E(0,.8,Je(s)),o=1/(1+1.14*ke(0,Je(s)-.77)),a=1+(1-.72*t.dash)*(.31*r+.19*(1-o));t.grade=r,t.up=s>0?r:0,t.cadence*=a,t.span/=a;const c=s<0?.076*t.dash:0,l=1-t.run;t.front=(s>0?.345+.075*l:.104-c)*o;const h=I(t.contact,(s>0?.48+.187*l:.455-c+.181*l)*o,r);return t.stanceEnd=st(.567,h/ke(.01,t.span)),n}function Dy(i,e,t,n,s,r){const o=i.rotation.y,a=t.ankle.clone().addScaledVector(n,-t.dz);a.y=0;const c=a.clone().applyAxisAngle(qt,o).add(i.position),l=n.clone().applyAxisAngle(qt,o),h=s?s.x*n.x+s.z*n.z:0,u=1/uo(1+h*h),d=e(c.x-.05*u*l.x,c.z-.05*u*l.z);if(!d)return s;const p=d.y,m=d.stairs;let b=d.grade?.x??0,g=d.grade?.z??0;const f=e(c.x+.173*u*l.x,c.z+.173*u*l.z);if(!f)return s;if(m||f.stairs)return Iy(i,c,l,t,r);const w=f.grade?.x??0,M=f.grade?.z??0;if(!b&&!g&&!w&&!M&&!s)return null;const _=(f.y-p)/(.223*u),S=b*l.x+g*l.z,y=w*l.x+M*l.z,R=.5*(S+y),C=b||g||w||M?.59:.31;if(Je(of(a,s)+i.position.y-p-.05*u*_)>C||Je(_-R)>1)return s;b=.5*(b+w)+(_-R)*l.x,g=.5*(g+M)+(_-R)*l.z;const v=_u(b,g,o);if(v.height=p+.05*u*_-i.position.y-of(a,v),S>_&&_>y){const x=(_-y)/(S-y),T=(t.pitch>0?1-x:x)*.58*Je(Z(t.pitch));v.height+=.223*u*ke(0,(S-_)*x-T)}return s&&r>.052&&v.tilt.slerp(s.tilt,E(.052,.21,r)),v}function Iy(i,e,t,n,s){const r=i.rotation.y,o=e.x+.082*t.x,a=n.adjust||n.air,c=a?.origin!=null&&s>0?n.recovery:0,l=c>0?(c<.5?a.origin:a.destination)+.082*t.x:o,h=(l-16.75)/.3,u=n.pan,d=u!=null&&Je(u-h)<.902?u:vn(Math.round(h-.21*ke(0,t.x)),0,15);n.pan=!c||c>.73&&Je(l-o)<.081?d:null;const p=16.75+.3*d-o,m=d===0?st(0,p):d===15?ke(0,p):p,b=E(1.5,2.45,a?.span||0),g=b*E(.005,.108,Je(l-o)),f=ke(E(0,.28,c)*E(1,.73,c),g),w=.075*(1-E(.12,.56,Je(t.x))),M=(m-vn(m,-w,w))*(1-f*f),_=E(16.4,16.85,o)*E(21.6,21.15,o),S=-vn((e.x-16.75)/.3,0,15)*.17,y=f*(2-f),R=I(-.17*d,S+(.16+.12*(1-y))*_,y)-i.position.y,C=y*_*(1-b*ke(0,t.x)*E(.865,1,c)),v=_u(-C*.17/.3,0,r);return v.shift=he(M*Le(r),0,M*Z(r)),v.height=R+.17/.3*C*(e.x+M-i.position.x),v}function of(i,e){return e?i.x*e.x+i.z*e.z:0}function ky(i,e,t,n,s,r,o){const{x:a,z:c,tilt:l}=i,h=e.ankle;s.copy(h).addScaledVector(t,-e.dz),i.shift&&s.add(i.shift),s.y=s.x*a+s.z*c+n+i.height,t.applyQuaternion(l),h.set(0,e.sole,0).applyQuaternion(l).addScaledVector(t,e.dz).add(s);const u=h.y-.427-.125*E(.14,.37,Je(h.z-r.z)),d=st(.84*n,ke(0,u)+.016*kt(1-Je(u)/.064)**2);h.y-=d,s.y-=d;const p=r.x+o.x-h.x,m=r.z+o.z-h.z,b=p*a+m*c,g=st(i.shift?.589:.751,r.y)+o.y-h.y,f=e.reach-.011,w=p*p+m*m,M=w+g*g-f*f;if(M>0&&w>1e-6){const R=w+g*b,C=w+b*b,v=kt((R-uo(ke(0,R*R-C*M)))/C),x=he(p,b,m);h.addScaledVector(x,v),s.addScaledVector(x,v)}const _=r.x+o.x-h.x,S=r.z+o.z-h.z,y=h.y-o.y+uo(ke(0,f*f-_*_-S*S));r.y=st(r.y,y)-.004*kt(1-Je(r.y-y)/.016)**2}function Ny(i,e,t,n){const s=i.rotation.y,r=he(Z(s),0,Le(s)),o=i.position.dot(r),a=L=>L.anchor.dot(r)-o;let[c,l]=e[0].last>=.5?e:[e[1],e[0]];a(l)>.097&&([c,l]=[l,c]);const{side:h,last:u,pitch:d,bend:p,lift:m}=c,b=c.anchor.clone(),g=c.yaw,f=.434,w=f-a(c),M=he(h*.101,0,f).applyAxisAngle(qt,s).add(i.position);M.y=0;const _=.24,S=c.air?.77*Z(Oe*c.recovery)*E(.65,.8,w):0,y=1-E(.41,.76,w),R=l.pitch,C=l.bend,v=ke(0,-a(l)-.112),x=E(0,.24,v);let T=0,D=0;return{lead:h,touchdown:n+_,update(L,P){return this.crossing=T<1,T+=L*ke(1,P/1.67)/_,this.touch=this.crossing&&T>=1,this.cycle=vc((h<0?.5:0)+I(u<.5?u+1:u,1,kt(T))),this.lower=t*(1-E(.53,1.97,T)),this.lean=.63*t*E(0,.86,T)*(1-E(.91,1.9,T)),T<1.97},place(L){if(this.crossing&&(L.last=L===c?0:.5,L.air=null,L.starting=!1,L.landing=L.lift=0),L===c){const F=E(0,.53,T),Q=I(d,.97-.11*y,F)*(1-E(.65,1.86,T));if((this.crossing||Q>L.pitch)&&(L.pitch=Q,L.bend=st(I(p,.45,F),ke(0,L.pitch*.87))),!this.crossing)return 0;const ie=S*T*(1-E(0,.48,T)),se=E(.49*y,1,T)+ie,ge=ke(0,.343-w)*E(0,.38,T)*(1-se);return L.anchor.lerpVectors(b,M,se).addScaledVector(r,-ge),L.yaw=g+_r(s+h*.085-g)*se,L.lift=m*(1-F)+.027*Z(Oe*kt(T))**2,t*(1-E(0,.647,T))}const P=vn(a(L)-.102,0,.098)*(1-E(1.58,L.air?1.97:1.8,T)),N=v*E(.05,.97,T);L.anchor.addScaledVector(r,N-D-P),D=N;const U=E(.19,1,T),Y=I(R,.97,U)*(1-E(1.31,1.64,T));return(this.crossing||Y>L.pitch)&&(L.pitch=Y,L.bend=st(I(C,.557,U),ke(0,.87*Y))),L.lift+=.028*x*E(.07,.53,T)*E(1.6,.97,T),ke(0,t*(1-E(.973,1.73,T))-P)}}}function Ap(i,e){return{target:he(i*.128,0,i*e*.085-.064),yaw:i*(i===e?.111:.272)}}function Rp(i,e,t,n,s,r,o){if(n>0){const l=i.side===t;e.x=I(e.x,i.side*(l?.137:.182),n),e.z=I(e.z,l?.364:-.461,n),i.pitch=I(i.pitch,l?-.092:.63,n),i.bend=I(i.bend,l?0:.46,n),i.heading=I(i.heading,i.side*(l?.28:.51),n)}let a=i.lift*(1-.36*s)*(1-n);r&&o&&(e.x=I(e.x,r.x,o),e.z=I(e.z,r.z,o),i.heading=I(i.heading,r.heading,o),i.pitch=I(i.pitch,r.pitch,o),i.bend=I(i.bend,r.bend,o),a=I(a,r.lift,o)),i.bend=st(i.bend,ke(0,i.pitch)),oa(i);const c=he(Z(i.heading),0,Le(i.heading));return e.x+=Z(i.heading)*i.dz,e.z+=Le(i.heading)*i.dz,e.y=i.sole+a,{forward:c,clearance:a}}function Cp(i,e,t,n){const s=vn(i.side*i.heading,-.218,.662);return i.side*(s*.77+.048+.127*(1-e)+(.128*e-.086)*t)-.073*n}function Uy(i,e,t){const n={position:he(),rotation:{y:0}},s=Tp(vn(e,0,ra),0),{target:r,yaw:o}=Ap(i,t),a={side:i,anchor:r,yaw:o,lift:0,pitch:0,bend:0};return e>.135&&Ep(a,n,t<0?.5:0,s,!0),a.heading=a.yaw,Rp(a,r,t,wp(e),.286),{end:r,heading:a.heading,pitch:a.pitch,bend:a.bend,knee:Cp(a,s.pace,.286,0)}}function Fy(i,e){const t=e[0].y-e[1].y,n=i[0].ankle.z-i[1].ankle.z;return st(e[0].y,e[1].y)>.016&&Je(n)>.29&&Je(t)<.302?n<0?1:-1:Je(t)>.014?t<0?1:-1:Je(n)>.14?n<0?1:-1:0}function Oy(i,e,t,n,s,r,o){const{joints:a,legs:c}=i,l=e.foot,h=c[l>0?0:1],{ankle:u,pitch:d,bend:p,heading:m}=h,b=u.clone(),g=t.clone(),f={pitch:d,bend:p};oa(f);const w=he(Z(m),0,Le(m)),M=b.addScaledVector(w,-f.dz),_=a.hip,S=l>0?"_l":"_r",y=["upperleg","lowerleg","foot","ball"].map(v=>a[v+S].b),R=vn(.113-.043*e.rush-.025*e.chain+.008*e.variation,.068,.114)*E(.51,.787,_.b.position.y),C=1-E(.09,.36,u.y-f.sole);return v=>{const x=v/s,T=E(0,.029,v)*(1-E(.029,st(.108,s),v)),D=r?vn(_r(o-n.rotation.y),-.6,.6)*E(.071,.03,v):0,L=l*.08+.72*m+.48*r*D,P=n.position.clone().sub(g).applyAxisAngle(qt,-n.rotation.y),N=E(0,.063,v),U=ke(0,P.y),Y=E(0,.1,U);if(!Y)return;_.b.position.y-=R*T*Y*(1-r),_.b.position.x+=l*.026*T*Y*(1-r),_.b.position.z-=.027*T*Y*(1-r),r&&_.b.position.addScaledVector(P,-r*.66*E(.105,.011,v));const F=Y*C*(1-.52*e.rush)*E(0,.035,v)*(1-E(.018,.076,v)),Q=r?I(F,Y*C*E(.133,.046,v),r):F;if(!Q)return;const ie=y.map(q=>q.quaternion.clone()),se=y[3].position.clone(),ge=I(d,ke(.84,d),N),we=I(p,.41,N)*(1-E(.3,.72,x));f.pitch=ge,f.bend=we,oa(f);const V=M.clone().addScaledVector(w,f.dz);if(V.z-=vn(.74*P.z,-.17,.32),V.x-=vn(.34*P.x,-.039,.039),V.y=f.sole-st(.21,U),r){const q=M.clone().addScaledVector(w,f.dz);q.y=f.sole,V.lerp(q.applyAxisAngle(qt,D).sub(P),r)}_.goal.copy(_.b.quaternion);const X=_.goal.clone().multiply(_.q.clone().invert()),O=h.socket.clone().applyQuaternion(X).add(_.b.position),W=r?.185*r*E(.073,.005,v):0;V.sub(O).clampLength(.27,h.reach-.006-W).add(O),h.solve(O,V,m+r*D,ge,we,L),y.forEach((q,ae)=>q.quaternion.slerp(ie[ae],1-Q)),y[3].position.lerp(se,1-Q)}}function By(i,e,t){const n=wp(t),s=E(1.7,18.2,i.impact??7),r=ke(.081+.919*s,.93*n),o=e.style===3,a=e.style===2,c=.066+.051*r-.006*e.chain,l=.239+.106*r-.013*e.chain,h=s*(1-.78*E(1,7,t));return{brake:n,force:r,time:c,recover:l,folded:h,depth:h*((a?.12:.071)+.033*e.variation),twist:(o?.402:.207)+.104*e.variation,tilt:(o?.168:.083)+.048*e.variation,style:e.style,variation:e.variation}}function zy({joints:i,pose:e},t,n){const{t:s,phase:r,move:o,run:a,dash:c,chest:l,breath:h,steer:u,settle:d,catchArm:p,lead:m}=n,{side:b,knee:g}=t,f=b>0?"_l":"_r",w=-b*Le(r-.105+.405*a+.57*c+.035*b*a),M=s%22.8,_=b>0?E(1.64,2.46,M)-E(2.73,4.08,M):E(11.37,12.01,M)-E(12.43,13.64,M),S=.027*Z(s*1.94+b)+.022*Z(.83*s)-.052*d-.04*_,y=I(-.176+b*.061+S,-.211+.438*w+.028*b,o),R=I(y,-.089+.118*c+(.789+.331*c)*w+.029*b,a),C=I(.325+.094*b+.029*h+.174*_,.388+.163*w,o),v=I(C,1.633+.155*w+.073*b*Z(r-.53)+c*(.22*w-.136),a),x=a*E(.55,-.78,w),T=E(.166,.269,b*(g.x-i.hip.b.position.x)),D=.317+.012*b+.102*o-.124*a+.051*c+.077*a*(1-w*w)+.102*x-.062*u*b+.065*Je(u)+.115*T,L=l.clone().multiply(is(0,-b*(.048+.037*o*w),b*(h*.019-.038+.055*a)));let P,N,U;if(p>0){const W=b!==m,{style:q,folded:ae,variation:re}=n.landing,Ee=q===4,qe=q===3,z=q===1,Me=q===2,ce=re-.5,de=(qe?.94:Ee?1.11:Me?.38:.62)+.18*ce,ye=(z?1.38:qe?1.61:Me?.57:.978)+.32*ce,je=st(1,.79*ae+(Me?.33:0)),Ce=(Ee?1.023:.58)+.18*ce,Qe=(z?.55:qe?.31:.23)-.12*je;P=W?[Qe,Ce,qe?.48:.14]:[-ye,de,.067],N=W?[Qe+.26-.56*je,Ee?.87:.17,.37]:[-ye-.17+.27*je,.47*de,.085],U=W?[Qe+.12-.49*je,Ee?.51:.11,.59]:[-ye+.09,.32*de,.35]}const Y=p?l.clone().slerp(rs(),p):l;function F(W,q,ae,re){return re&&(W=I(W,re[0],p),q=I(q,re[1],p)+.179*p,ae=I(ae,re[2],p)),Y.clone().multiply(is(-W,-b*ae,b*(q-Oe*.25)))}const Q=.17+.068*o+.063*a,ie=F(R,D,Q-.138*a+.174*x,P),se=.58*a*(1-a)+.81*p*(1-p)+.11*Je(u)+.145*T+.115*o*(1-w*w),ge=F(R+v-.436,.183+.012*b-.045*a+.144*x+se,Q-.218*x,N),we=-.068+.055*b*o*Z(r-.62)+.026*Z(s*1.81)-.048*(1-o)*_,V=F(R+v+we-.436,.115+.054*b*o*Z(r),Q+.095-.132*x,U),X=n.beam?_y(n.beam,n,b,w,L,ie,ge,V):n.ready?dy(n.ready,b,l,L,ie,ge,V):0;e("shoulder"+f,L),e("upperarm"+f,ie),e("lowerarm"+f,ge),e("hand"+f,V);let O=0;for(const W of["index","middle","ring","pinky","thumb"]){const q=.031*Z(1.62*s+b-.4*O)+.046*Z(.787*s+O*.56)+.048*o*w,ae=[.153,.282,.342,.41,.089][O],re=[.82,.91,.93,.96,.256][O],Ee=(1-o)*_*(.128+.084*Z(.51*O)),qe=a*(.91-.24*c*E(.48,-.82,w)),z=I(I(ae,re,qe)+q+Ee,.045+.04*O,p),Me=I(z,.037+.043*O+q,X);for(let ce=1;ce<=3;ce++){const{b:de,local:ye}=i[W+"_0"+ce+f];de.quaternion.copy(ye).multiply(nf(oi,Me*[0,.52,1.15,.639][ce])),ce===1&&X&&de.quaternion.multiply(nf(qt,X*[-.086,-.022,.049,.134,.068][O]))}O++}}function Lp({table:i,root:e,uniforms:t,feet:n,eyes:s}){const r=My(i),{joints:o,legs:a,pose:c}=r;i.rig=r;const l=jv(),h=cy({rig:r,root:e,uniforms:t}),u=hy(),d=fy(e);let p,m,b,g,f=e,w=0;const M=he(),_=he(),S=he();let y=!1,R,C=1,v,x,T;const D=i.bones.filter(A=>!/(root|hip|leg|foot|ball)/.test(A.name));function L(A,ee,ue,me,ve){const Pe=ee?i.bones:D,He=me?.foot>0?"_l":"_r",Ke=Pe.map(nt=>{const Xe=ve?nt.name==="upperarm"+He?1.58:nt.name==="lowerarm"+He?.83:0:0;return[nt,nt.quaternion.clone(),nt.position.clone(),Xe*ve]}),Fe=t.look.value.clone(),Ae=t.motion.value.clone(),Be=me?Oy(r,me,M,e,ue,ve,P):null;let ot=1;return nt=>{const Xe=kt((nt-A)/ue),_t=1-I(E(0,1,Xe),Xe,ee?.16:.43);if(!_t)return!1;const ne=_t/ot;ot=_t;for(const[ze,De,$e,Ne]of Ke)ze.quaternion.slerp(De,Ne?ne**(1+Ne):ne),ze.position.lerp($e,ne),De.copy(ze.quaternion),$e.copy(ze.position);return t.look.value.lerp(Fe,ne),t.motion.value.lerp(Ae,ne),Fe.copy(t.look.value),Ae.copy(t.motion.value),Be?.(nt-A),!0}}let P,N,U,Y=0,F=0,Q=0,ie=0,se=0,ge=0,we=0;const V=i.bones.map(A=>({b:A,q:rs(),p:he()}));let X=null,O=0,W=1,q=0,ae=0,re=0,Ee=!1,qe=!1,z=0,Me=-1/0;const ce=new Wt,de=new Wt;function ye(A,ee){if(A>=1)return h.threePoint(O,W,ae,ee);for(let ue=0;ue<V.length;ue++){const{b:me,q:ve,p:Pe}=V[ue];ve.copy(me.quaternion),Pe.copy(me.position)}ce.copy(t.look.value),de.copy(t.motion.value),h.threePoint(O,W,ae,ee);for(let ue=0;ue<V.length;ue++){const{b:me,q:ve,p:Pe}=V[ue];me.quaternion.slerp(ve,1-A),me.position.lerp(Pe,1-A)}t.look.value.lerp(ce,1-A),t.motion.value.lerp(de,1-A)}let je=!1,Ce=1,Qe=0,St=0;function Lt(A){const{target:ee,yaw:ue}=p?my(p,A.side,Ce):Ap(A.side,Ce);return ee.applyAxisAngle(qt,e.rotation.y).add(f.position),ee.y=0,{target:ee,yaw:e.rotation.y+ue}}function G(A,ee,ue){if(ue){const{target:Ae,yaw:Be}=Lt(A);A.anchor.copy(Ae),Object.assign(A,{yaw:Be,lift:0,bend:0,pitch:0,adjust:null,air:null,recovery:0});return}const me=A.adjust;if(!me&&Je(_r(A.yaw-e.rotation.y))>.62){const{target:Ae,yaw:Be}=Lt(A);A.adjust={target:Ae,yaw:Be,start:ee+(A.side<0?.18:0)}}if(!me)return;if(ee<me.start){me.catch&&(A.lift=me.catch.lift*(1-E(0,.107,ee-me.catch.at)));return}const{start:ve,target:Pe,yaw:He}=me;me.old||Object.assign(me,{old:A.anchor.clone(),angle:A.yaw,y:A.lift,b:A.bend,p:A.pitch,origin:A.anchor.x,destination:Pe.x});const Ke=kt((ee-ve)/.256),Fe=E(0,1,Ke);A.recovery=Ke,A.anchor.lerpVectors(me.old,Pe,Fe),A.yaw=me.angle+_r(He-me.angle)*Fe,A.lift=me.y*(1-Fe)+.048*Z(Oe*Ke)**2*kt(A.anchor.distanceTo(Pe)*15+.24),A.pitch=me.p*(1-Fe),A.bend=me.b*(1-Fe),Ke===1&&(me.sound&&(n.contact=A.side),A.adjust=null)}return function(ee,ue,me,ve=!1,Pe){const He=Pe?.mode??"ground";n.act=null;const Ke=He!=="ground"&&He!=="land",Fe=He==="land",Ae=ve||P===void 0,Be=Fe&&(R!==He||Ae),ot=Pe?.age??0,nt=!Ae&&!y&&je?Fy(a,n):0,Xe=r.beat=l(ee,ue,me,Ae,Pe,nt);Be&&(v=By(Pe,Xe,me),z=E(20,36,Pe.impact??0),Me=ee),X&&(Ae||Ke||X==="roll"&&O<0)&&(!Ae&&!Ke&&(x=L(ee-ue,!0,.19,null,0)),X=n.stunt=null);const _t=!Ke&&Pe?.move==="roll";if((Ae||!_t)&&(Ee=!1),Be&&!Ae&&!p){const B=_t?"roll":yy(Pe.impact??0,me);(B==="roll"||B==="three")&&(X=n.stunt=B,O=q=0,ae=E(30,58,Pe.impact??0),qe=!1)}else!X&&_t&&!Ee&&!Ae&&(X=n.stunt="roll",O=q=ae=0,W=Ce,qe=!1,x=L(ee-ue,!0,.1,null,0));if(_t&&X==="roll"&&(Ee=qe=!0),Ae)x=m=null;else if(y!==Ke||Be){const B=He==="jump"?Xe:null;B&&p&&(m=py(p,M,P),o.hip.b.position.sub(p.offset));const H=Xe.chain?.186:Xe.origin==="bound"?.113:Xe.origin==="run"?.119:.125,j=B&&!je&&b?E(0,.878,b.press):0,K=B&&R==="land"&&!Ae?z*(1-E(.12,.3,ee-Me)):0;r.rebound=B?K:0;const Se=B?I(I(H,.143,j),.05,K):He==="swing"?.121:Fe?.157-.042*v.force:.169,fe=Be&&y&&Xe.origin==="release"?st(n[0].y,n[1].y)-M.y:0,Te=fe>.14;x=L(ee-ue,Ke||Te||!!X,Te?.096+.126*E(.2,1.6,fe):X?.012:Se,B,j)}if(Be){const B=he(Z(e.rotation.y),0,Le(e.rotation.y)),H=Ae?0:n[0].dot(B)-n[1].dot(B);C=Xe.count&&Je(H)<.24?Xe.touch:H>=0?1:-1,W=C;const j=o.hip;T=Ae?null:{position:j.b.position.clone(),rotation:j.b.quaternion.clone().multiply(j.q.clone().invert()),stance:y?null:a.map(({ankle:K,heading:Se,pitch:fe,bend:Te,dz:pe,lift:Ue})=>({heading:Se,pitch:fe,bend:Te,lift:Ue,x:K.x-Z(Se)*pe,z:K.z-Le(Se)*pe}))}}R=He;const ne=!Ke&&Pe?.move==="skid"?1:0;re=Ae?ne:vs(re,ne,ne>re?26:9,ue),re<.002&&(re=0);const ze=ke(Fe?v.brake*(1-E(.058,.331,ot)):0,re),De=ke(Fe?v.force*(.27+.73*E(0,v.time,ot))*(1-E(v.time,v.recover,ot)):0,.56*re),$e=Fe?v.force*(.58+.42*E(0,v.time+.009,ot))*(1-E(v.time+.025,st(.35,v.recover+.033),ot)):0,Ne=Ke?0:vn(me,0,ra),Re=Ae||y||Ke||Be,rt=e.rotation.y;e.updateWorldMatrix(!0,!1),p=d(Pe,ue,Ae,Ke,Be),f=p||e;const Tt=Re||!ue?0:_r(rt-P)/ue,Zt=je&&Je(Tt)>1.8,xt=Ne>.135||Zt,jn=!Re&&N-Ne>3.6,rn=e.position.clone().sub(M);if(g&&!Re&&!Fe&&rn.y<-.001)for(const B of a){const{ankle:H,heading:j,pitch:K,bend:Se,dz:fe}=B;B.resume={t:ee,heading:j,pitch:K,bend:Se,lift:ke(0,H.y-B.sole-rn.y),x:H.x-Z(j)*fe,z:H.z-Le(j)*fe}}const Pi=!Re&&!Fe&&!p&&!Pe?.sample&&!Pe?.grade&&!Pe?.support,qn=Pi&&!g&&je&&xt&&Pe?.mode==="ground"&&Je(rn.y)>.035&&Je(rn.y)<.56?rn.y:0;if(!Pi||rn.y<-.001?g=null:!w&&qn>.075&&ke(N,Ne)<Oh+.13&&_.lengthSq()<=4e-6&&(g=Ny(e,a,qn,ee-ue)),g&&!g.update(ue,Ne)&&(g=null),!Pi||g)w=0;else if(qn||w){if(qn)for(let B=0;B<a.length;B++)a[B].stand=a[B].air?0:e.position.y-n[B].y;w=vn(w+qn,-.39,.39),w=vs(w,0,w>0?9:12,ue),Je(w)<.001&&(w=0)}const Yi=Re||!xt||Pe?.support?0:vn((rn.x*Le(rt)-rn.z*Z(rt))/ke(.038,ue*Ne),-.75,.75);if(M.copy(e.position),!Re&&me>Ne?rn.multiplyScalar(1-Ne/me):rn.setScalar(0),!Re&&Pe?.support&&rn.addScaledVector(Pe.support,ue),rn.y=0,rn.lengthSq()>0)for(const B of a)B.anchor.add(rn),B.adjust&&(B.adjust.target.add(rn),B.adjust.old?.add(rn));se=Re?0:vs(se,vn(Tt/5,-1,1),11,ue);const hs=ke(Ne,.614*Je(se));U=Re||!xt||jn?hs:ke(hs,vs(U,hs,12,ue));const En=Tp(U,se);let _i=!Ke&&Pe?.grade||S,nr=0;if(!Ke&&!p&&Pe?.sample){const B=Pe.sample(e.position.x,e.position.z);B&&!B.stairs&&(B.grade||Pe.grade)&&Je(B.y-e.position.y)<.46&&(nr=B.y-e.position.y,B.grade&&(_i=B.grade))}if(!Ke&&_i===S&&Pe?.sample&&xt){const B=Pe.sample(e.position.x+.42*Z(rt),e.position.z+.42*Le(rt));B?.stairs&&B.grade&&(_i=B.grade)}Re?_.copy(_i):_.lerp(_i,1-Math.exp(-ue*14));const On=_.lengthSq()>4e-6?Py(_,rt,En):null,{pace:ir,cadence:Di}=En;En.cross=En.run*Yi;const Ps=ke(Je(En.cross),.044*Je(Tt)),us=E(.05,.49,ke(Ps,Je(se)));if(En.stanceEnd*=1-.54*En.run*E(.145,.607,Ps),w>0&&(En.stanceEnd*=1-.7*E(.038,.238,w)),En.reach=En.span,En.span=hs/Di,ge=Re?0:vs(ge,vn((Ne-N)/ke(.001,ue*8),-1,1),10,ue),P=rt,N=Ne,Re){for(const B of a)B.resume=B.pan=null;F=ir,Q=En.run,ie=En.dash,we=Be?ee:ee-1,Ce=Be?C:1,Qe=xt||Be?0:Ce,Y=vc(Be?ot*Di+(C<0?.5:0):ee*Di)}else{if(!x&&!Fe&&xt!==je&&F>.25&&(x=L(ee-ue,!1,.12,null,0)),F=vs(F,ir,xt?15:9,ue),Q=vs(Q,En.run,xt?16:10,ue),ie=vs(ie,En.dash,xt?17:11,ue),Fe?jn:xt&&(jn||!je))for(const B of a){const{ankle:H,heading:j,pitch:K,bend:Se,dz:fe,lift:Te}=B,pe=Fe&&!B.tilt?ke(0,H.y-B.sole):Te;(jn||B.adjust)&&pe>.006&&(!B.resume||ee-B.resume.t>=Tl)&&(B.resume={t:ee,heading:j,pitch:K,bend:Se,lift:pe,x:H.x-Z(j)*fe,z:H.z-Le(j)*fe})}if(xt&&!je){Y=(Ce>0?.5:0)+st(.238,.5*En.stanceEnd);for(const B of a)Object.assign(B,{last:0,air:null,adjust:null,landing:0,starting:B.side===Ce})}else if(!xt&&je){Ce=g?.lead??(a[0].ankle.z>a[1].ankle.z?1:-1);const B=g?ke(ee,g.touchdown):ee,H=g?-Ce:a[0].ankle.y>a[1].ankle.y?1:-1;for(const j of a){const K=Lt(j),Se=K.target.distanceTo(j.anchor),fe=j.side===H?0:.256;j.air=null;const Te=fe&&j.lift>0?{at:ee-ue,lift:j.lift}:null;j.adjust={...K,start:B+fe,catch:Te,sound:!fe&&(j.lift>.008||Se>.13)}}}g?.crossing?Y=g.cycle:xt&&(Y=vc(Y+Di*ue))}je=xt,xt&&(we=ee);const $n=Y*It;Ae&&(St=0),(F>=.8||Ke||Fe)&&(St=ee);const Xn=Ey(ee,F,Q,ie,se,e.position.y,St,t.recognition?.value);if(p){by(p,ee,$n,F,Q,se);const B=p.weight*(.72+.28*p.rock)*(1-.64*Q);Xn.pitch-=.184*B,Xn.eyes[1]-=.246*B}const ds=.74*Z(ee*1.643+.6)+.26*Z(ee*2.71)+.89*Xn.inhale,en=Z(Oe*kt((ee-we)/.65)),k=ee%16.95;Qe=vs(Qe,(1-F)*E(.01,.63,ee-we)*Ce,xt?14:10,ue);const oe=Qe*(-1+1.66*(E(5.46,6.65,k)-E(11.4,12.82,k))),_e=F*Z($n-.246),xe=F*Le($n-.079+.408*Q+.58*ie),le=F*Le($n*2-(.54+1.34*Q-1.08*ie)),Ge=.058*oe+.047*_e-.023*se+.19*(On?.bank||0),tt=-(.091+.047*ie)*xe-.109*se-.066*Qe,at=is(.036+.082*Q+.076*ie+.28*De,tt-.13*C*De,Ge-.065*C*De),Ze=he(.051*oe+.006*Z(.98*ee)+_e*(.034-.019*Q)+se*(.014+.036*Q),.923-.024*F-.058*Q-.011*ie-le*(.021+.025*Q-.005*ie)+.0029*ds-.011*en,-.025+.025*F-.049*Q-.033*ie+.004*Z($n*2)*F);if(p&&(Ze.x+=.36*p.roll-.026*oe*p.weight,Ze.y-=.033*p.weight*(1-.69*Q)),On&&(Ze.x+=.026*On.bank,Ze.y-=(.094+.131*(1-Q)*F)*st(.76,Je(On.pitch))+.109*Je(On.bank)+.074*vn(-On.pitch,0,.7)*ie,Ze.z+=.031*On.pitch),Ze.z-=(.132-.089*F+.072*ze)*De,Fe?(Ze.x+=.044*C*De,Ze.y-=(.284-.131*Q+.066*ze+v.depth)*De):re&&(Ze.y-=.21*re),Fe&&T){const B=1-E(0,.084,ot);Ze.lerp(T.position,B),p&&Ze.addScaledVector(p.offset,-B),at.slerp(T.rotation,B*(1-E(.78,1.54,at.angleTo(T.rotation))))}b=u(ue,Re||p,Pe?.windup&&!xt&&!p,xt,Ce,Pe?.perched),b&&uy(b,Ze,at,Xn),n.contact=Be&&!Ae?C:0,g&&(g.touch&&(n.contact=g.lead),Ze.y-=g.lower,Ze.z-=.34*g.lean),Ze.y+=nr-w;const gt=Ze.y-.021;for(let B=0;B<a.length;B++){const H=a[B];if(g?.crossing||(xt?Ep(H,f,Y,En,Re)&&ze<.23&&(n.contact=H.side):G(H,ee,Re)),b){const Ve=(H.adjust?H.adjust.old?E(.31,.94,H.recovery):0:1)*(H.side===b.lead?.139:.438)*b.press;(!xt&&!H.adjust||Ve>0&&Ve>H.pitch)&&(H.pitch=H.bend=Ve)}let j=g?g.place(H):0;const K=H.ankle.copy(H.anchor).sub(f.position).applyAxisAngle(qt,-rt),Se=_r(H.yaw-rt);if(H.heading=H.side*vn(H.side*Se,-.403,.82),Se!==H.heading){const Ie=H.pitch-H.bend,Ve=H.pitch<0?-.05:H.pitch===0?.06:.173+(.045*Z(Ie)>.018*Le(Ie)?Math.hypot(.045,.018):0);K.x+=Ve*(Z(Se)-Z(H.heading)),K.z+=Ve*(Le(Se)-Le(H.heading)),H.yaw=rt+H.heading}K.x=H.side*vn(H.side*K.x,.024-.124*us,.256+.138*us),K.z=vn(K.z,-.917,.48),H.resume&&ee-H.resume.t>=Tl&&(H.resume=null);const fe=H.resume||Fe&&T?.stance?.[B],Te=H.resume?1-E(0,Tl,ee-H.resume.t):fe&&1-E(0,.089,ot);let{forward:pe,clearance:Ue}=Rp(H,K,C,ze,De,fe,Te);w&&(j=st(w,Ue),(!xt||H.recovery>.154)&&(H.stand=0),H.stand&&(j=I(H.stand,j,E(0,.154,H.recovery)))),K.y-=j,Ue-=j,p&&(Ue=gy(p,H,pe,Ue,Bh(H)));const be=H.hip.copy(H.socket).applyQuaternion(at),Ye=n[B],We=!Ke&&Pe?.sample?Dy(f,Pe.sample,H,pe,On,Ue):Pe?.grade&&On;if(We?.shift||(H.pan=null),H.tilt=We?.tilt,We)ky(We,H,pe,Ue,Ye,Ze,be);else{const Ie=Ze.x+be.x-K.x,Ve=Ze.z+be.z-K.z,bt=uo(ke(0,(H.reach-.004)**2-(gt+be.y-K.y)**2)),lt=bt/ke(1e-6,Math.hypot(Ie,Ve));lt<1&&(K.x+=Ie*(1-lt),K.z+=Ve*(1-lt));const ct=K.y-be.y+uo(ke(0,(H.reach-.0028)**2-st(bt*bt,Ie*Ie+Ve*Ve)));Ze.y=st(Ze.y,ct)-.002*kt(1-Je(Ze.y-ct)/.008)**2,Ye.set(K.x,Ue,K.z).addScaledVector(pe,-H.dz)}xt&&!H.air&&!ze&&(H.anchor.copy(Ye).applyMatrix4(f.matrixWorld),H.anchor.y=0),Ye.addScaledVector(pe,Bh(H)).applyMatrix4(f.matrixWorld)}o.hip.b.position.copy(Ze),c("hip",at);for(const B of a)B.knee=B.solve(B.hip.add(Ze),B.ankle,B.heading,B.pitch,B.bend,Cp(B,F,De,se)+(b?-.099*B.side*b.press:0),B.tilt);const mt=Z($n*2-.57)*F;let ut=.031+.024*F+.19*Q+.186*ie+.103*ge+.018*mt-.021*ds+(Fe?(.923-.408*Q+.174*v.folded)*De:0)+(.106+.138*F)*(On?.pitch||0),Ct=(.103+.099*Q+.035*ie)*xe+.074*Qe+.197*Xn.yaw+.073*se+(Fe?v.twist*C*De:0),Dt=.047*oe-.039*_e-(.147+.125*Q+.137*ie)*se*F+.01*Z(1.764*ee)+(Fe?v.tilt*C*De:0)-.088*(On?.bank||0)+(p?.roll||0);b&&(ut=I(ut-.079*b.lift,.866,b.fold),Ct=I(Ct,-b.lead*.174,b.fold),Dt=I(Dt,b.lead*.163,b.fold)),g&&(ut+=g.lean),re&&(ut-=.31*re,Ct-=.34*C*re,Dt+=.09*C*re);const an=is(ut,Ct,Dt);c("spine_01",is(ut*.86,I(tt,Ct,.43),.61*Dt)),c("spine_02",is(ut*.92,I(tt,Ct,.83),.86*Dt)),c("spine_03",an),c("neck",is(.078+.054*Q+.46*ut-.59*Xn.pitch,I(Ct,Xn.yaw,.52),Dt*.81));const J=is(.028+.031*(1-F)+.043*Q+.016*mt-.012*ds-Xn.pitch+.302*De,Xn.yaw+.016*Z(ee*1.21)+.021*xe-.069*Qe,Dt*.34-.109*Xn.yaw+.016*Z(ee*1.32));c("head",J);const $={t:ee,phase:$n,move:F,run:Q,dash:ie,chest:an,breath:ds,steer:se,settle:en,catchArm:$e,lead:C,landing:v,beam:p,ready:b};for(const B of a)zy(r,B,$);if(p&&o.hip.b.position.add(p.offset),t.look.value.set(...Xn.eyes),t.motion.value.set(-(.63+.059*ie)*F*Z($n-.94+.37*ie)-.31*se,-(.84+.07*ie)*F*Le($n*2-1.61-1.36*Q+.41*ie)+.047*ds,kt(.265*F+.547*Q+.139*ie+.087*mt),Ne),t.time.value=ee,Fe&&(t.look.value.w=I(t.look.value.w,-.86,$e),t.motion.value.y=I(t.motion.value.y,Z(ot*27-2.9),$e)),X)if(O+=ue,q+=Ne*ue,n.contact=0,X==="roll"){const B=qe?O/.62:ke(O/.64,st(q/2.9,O/.36));h.tumble(B,W),B>=1&&(O=-1,n.contact=W)}else{const B=E(.4,.74,O),H=(1-E(.62,.8,O))*(1-E(1.4,3.6,Ne));H<=0?X=n.stunt=null:ye(H,B)}if(Ke&&h(ee,ue,me,Ae||!y,Pe),n.act=X||(re>.3?"skid":Ke&&(h.turn||Pe.move)||null),x&&!x(ee)&&(x=null),m&&(!Ke||!m(e,o.hip.b.position,ue,He))&&(m=null),y=Ke,e.updateMatrixWorld(!0),s.set(0,.107,.096).applyQuaternion(o.head.q.clone().invert()).applyMatrix4(o.head.b.matrixWorld),Ke){const B=E(.203,.083,Pe.touchdown??1/0);rf(o,"_l",n[0],B),rf(o,"_r",n[1],B)}}}const Hy=["jacket","lining","trousers","shoes"],Pp=[{id:"dusk",name:"Dusk",jacket:2171199,lining:15545635,trousers:3355481,shoes:16009256},{id:"tide",name:"Tide",jacket:2057336,lining:16761998,trousers:2633802,shoes:16757370},{id:"moss",name:"Moss",jacket:5926454,lining:16740250,trousers:3814448,shoes:16743072},{id:"chalk",name:"Chalk",jacket:14077384,lining:10116351,trousers:2435656,shoes:10120447},{id:"ember",name:"Ember",jacket:10768426,lining:16757304,trousers:2827315,shoes:16757304,unlock:"finish"},{id:"gold",name:"Gold",jacket:13075994,lining:3807288,trousers:2039864,shoes:15312170,unlock:"gold"}],ri=Pp[0],Vy=i=>Pp.find(e=>e.id===i),Gy=i=>"#"+i.toString(16).padStart(6,"0"),yc=0,Dp=1,Ip=2,kp=3,Wy=1,jy=2,qy=5,Np=10,Xy=[1,.31/.57,.58/.57],Al=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Ky=i=>i<=.0031308?12.92*i:1.055*i**(1/2.4)-.055,af=i=>[(i>>16)/255,(i>>8&255)/255,(i&255)/255];function cc([i,e,t]){i=Al(i),e=Al(e),t=Al(t);const n=Math.cbrt(.4122214708*i+.5363325363*e+.0514459929*t),s=Math.cbrt(.2119034982*i+.6806995451*e+.1073969566*t),r=Math.cbrt(.0883024619*i+.2817188376*e+.6299787005*t),o=1.9779984951*n-2.428592205*s+.4505937099*r,a=.0259040371*n+.7827717662*s-.808675766*r;return[.2104542553*n+.793617785*s-.0040720468*r,Math.hypot(o,a),Math.atan2(a,o)]}function cf(i,e,t){const n=e*Math.cos(t),s=e*Math.sin(t),r=(i+.3963377774*n+.2158037573*s)**3,o=(i-.1055613458*n-.0638541728*s)**3,a=(i-.0894841775*n-1.291485548*s)**3;return[4.0767416621*r-3.3077115913*o+.2309699292*a,-1.2684380046*r+2.6097574011*o-.3413193965*a,-.0041960863*r-.7034186147*o+1.707614701*a]}function Yy(i,e,t){i=Math.min(1,Math.max(0,i));const n=s=>cf(i,s,t).every(r=>r>=-1e-6&&r<=1+1e-6);if(!n(e)){let s=0,r=e;for(let o=0;o<18;o++){const a=(s+r)/2;n(a)?s=a:r=a}e=s}return cf(i,e,t).map(s=>Ky(Math.min(1,Math.max(0,s))))}const lf=(i,e)=>i>.08&&e>-.35&&e<1,hf=(i,e)=>i<.025||e>-2.2&&e<=-.35;function Up(i,e,t){if(i===yc||e===Wy||e===qy||e===jy)return null;const[,n,s]=cc(t);return i===Dp?e===Np||lf(n,s)?"lining":hf(n,s)?"jacket":null:i===Ip?lf(n,s)?"shoes":null:hf(n,s)?"trousers":null}function zh(i,e,t){const n=h=>t?h.map((u,d)=>u*t[d]):h,[s,r,o]=cc(n(af(i))),[a,c,l]=cc(n(af(e)));return h=>{const[u,d,p]=cc(n(h)),m=u<=s?u*a/s:1-(1-u)*(1-a)/(1-s),b=Yy(m,d*(r?c/r:0),p+l-o);return t?b.map((g,f)=>g/t[f]):b}}function Zy(i){if(!i||i===ri)return()=>null;const e={};for(const n of Hy)e[n]=i[n]===ri[n]?null:zh(ri[n],i[n]);const t=i.lining===ri.lining?null:zh(ri.lining,i.lining,Xy);return(n,s,r)=>{const o=Up(n,s,r);if(!o)return null;const a=o==="lining"&&s===Np?t:e[o];return a?a(r):null}}function Jy(i,e,t,n){if(!n||n===ri)return i.set(e),i;const s=Zy(n),r=new Map;for(let o=0,a=t.length;o<a;o++){const c=4*o,l=Math.round(e[c]*255),h=Math.round(e[c+1]*255),u=Math.round(e[c+2]*255),d=Math.round(e[c+3]),p=t[o]*2**28+d*2**24+(l<<16|h<<8|u);let m=r.get(p);m===void 0&&r.set(p,m=t[o]===yc?null:s(t[o],d,[l/255,h/255,u/255])),m?(i[c]=m[0],i[c+1]=m[1],i[c+2]=m[2]):(i[c]=e[c],i[c+1]=e[c+1],i[c+2]=e[c+2]),i[c+3]=e[c+3]}return i}function Qy(i,e){if(!e||e.trousers===ri.trousers)return i;const t=zh(ri.trousers,e.trousers),n=new Map;for(let s=0;s<i.length;s+=4){const r=i[s]<<16|i[s+1]<<8|i[s+2];let o=n.get(r);if(o===void 0){const a=[i[s]/255,i[s+1]/255,i[s+2]/255];n.set(r,o=Up(kp,0,a)?t(a).map(c=>Math.round(c*255)):null)}o&&(i[s]=o[0],i[s+1]=o[1],i[s+2]=o[2])}return i}const uf=ri.jacket,Rl=2763859,hn=789274,Cl=ri.lining,$y=10426918,Bi=16770746,zi=3989203,Vo=[-1,1],Ll=(i,e)=>st(255,(i>>16)*e)<<16|st(255,(i>>8&255)*e)<<8|st(255,(i&255)*e),Ws=(i,e)=>ke(0,1-Je(i/e))**2,Pl=(i,e)=>E(e,0,Je(i)),dr=i=>Z(Oe*(.003+.994*i)),lc=(i,e,t)=>Array.from({length:t+1},(n,s)=>I(i,e,s/t));function df(i,e){const t=e>=i.at(-1)[0]?i.length-1:ke(1,i.findIndex(o=>o[0]>=e)),n=i[t-1],s=i[t],r=kt((e-n[0])/(s[0]-n[0]));return n.slice(1).map((o,a)=>I(o,s[a+1],r))}function ff({x:i,y:e}){const t=i<0?"_r":"_l";if(e<1220){const r=E(952,1220,e);return["hip",1-r,"upperleg_l",0,"upperleg_r",0,"spine_02",r]}const n=E(1220,1340,e),s=E(1227,1402,e)*E(65,198,Je(i));return["spine_02",1-n,"spine_03",n*(1-.6*s),"shoulder"+t,n*.6*s]}const e3=`
  if((kind==JACKET||kind==PRINT||kind==INK) && brush.z<-.5){
    mat3 frame=transpose(mat3(boneMatX));
    vec3 thighL=-frame*boneMatY[1].xyz;
    vec3 thighR=-frame*boneMatZ[1].xyz;
    vec2 L=vec2(length(thighL.xz),1.+thighL.y);
    vec2 R=vec2(length(thighR.xz),1.+thighR.y);
    vec2 offL=rest.xz-vec2(58.,0.), offR=rest.xz+vec2(58.,0.);
    L*=smoothstep(-.41,.61,dot(thighL.xz,offL)/max(30.,L.x*length(offL)));
    R*=smoothstep(-.41,.61,dot(thighR.xz,offR)/max(30.,R.x*length(offR)));
    vec2 press=max(L,R);
    float rise=min(.227,dot(press,vec2(.109,.122)));
    vec2 flare=normalize(rest.xz)*max(.018*press.y,.117*press.x-.102*press.y);
    transformed+=mat3(skinMatrix)*vec3(flare.x,rise,flare.y)*brush.w;
  } else if(kind==HOOD && brush.w>0.) {
    // Let the side of the hood collapse against the neck when the
    // shoulder is high, preserving the red edge behind the raised arm.
    mat3 frame=mat3(boneMatX);
    vec3 arm=mat3(boneMatY)*vec3(brush.z,-1.,0.)*.7071;
    float high=smoothstep(.03,.85,dot(frame[1],arm));
    transformed+=frame*vec3(-.048*brush.z,-.011,-.061)*(brush.w*high);
  }
`;function Fp({joint:i},e){const t=e>0?"_l":"_r",n="hand"+t,s="lowerarm"+t,r=i(n),o=r.clone().sub(i(s)).normalize(),a=he(e,1,0).normalize(),l=o.clone().cross(a).multiplyScalar(e).normalize().multiplyScalar(Z(.46)).addScaledVector(a,-Le(.46)),h=o.clone().cross(l).multiplyScalar(e).normalize(),u=no(s,n,.25);return{at:(p,m,b)=>r.clone().addScaledVector(h,p).addScaledVector(o,m).addScaledVector(l,b),w:u}}function t3(i,e){const{at:t,w:n}=Fp(i,e);return{p:t(0,25,53),w:n}}function n3(i,e){const{at:t,w:n}=Fp(i,e),{panel:s,put:r,cord:o}=i,a=15964214,c=3221068,l=11912668;function h(m,b,g){for(let f=1;f<m.length;f++){const[w,M,_,S=Jn]=m[f],[y,R]=m[f-1];s(20,1,(C,v)=>r(b(It*C,I(y,w,v),I(R,M,v)),n,_,S,[C,v]),{closed:!0,reverse:g})}}const u=(m,b,g)=>t(b*Le(m),b*Z(m)-9,g);h([[19,32],[23,41,hn,$t],[23,46,2696265,ii],[22,49,2168370],[20,51,a,ii],[19,51,Bi],[18,49,hn,$t],[15,48,c],[15,51,zi],[14,52,2520460,ii],[9,52,9738181,ii],[8,53,hn,$t],[8,55,a,ii],[6,56,Bi],[4,56,c],[.05,55,hn,$t]],u,e<0);const d=lc(.39,4.14,63).map(m=>u(It*m,8+1.46*m,52));o([...d,t(5,10,52),t(0,15,53)],.73,n,l,ii,{n:5}),h([[7.6,10],[8.5,15,hn,$t],[8.5,19,a,ii],[8.5,20,c],[7.8,24,zi],[7,25,Bi],[4,25,16773065,ii],[3,24,7364993],[.05,23,hn,$t]],(m,b,g)=>t(b*Le(m),g,53+b*Z(m)),e>0);for(const m of Vo){const b=(g,f,w,M)=>s(9,1,(_,S)=>{const y=(.43+.96*_)*m;return r(t(w*Z(y),I(g,f,S),w*Le(y)),n,M,Zn)});b(-22,3,44.5,hn),b(-18,-1,45.2,c),b(-13,-8,45.6,a),b(-6,-4,45.6,zi)}}function i3(i){const{put:e,panel:t,joint:n}=i,s=({p:S,w:y,b:R,c:C,uv:v},x,T)=>e(S,y,T??C,x,v,R),r=(S,y,R,C=Zn,v=1)=>t(v,S,(x,T)=>s(y(2*x-1,T),C,R));function o(S,y,R,C){return(v,x,T=0)=>{const D=(v-C)*R/It,L=Math.floor(D),P=D-L,N=x>=y.at(-1)?y.length-1:ke(1,y.findIndex(ge=>ge>=x)),U=kt((x-y[N-1])/(y[N]-y[N-1])),Y=C+L*It/R,F=Y+It/R,Q=S(v,x,T),ie=S(Y,y[N],T).p,se=S(F,y[N-1],T).p;return P+U<=1?Q.p.copy(S(Y,y[N-1],T).p).multiplyScalar(1-P-U).addScaledVector(ie,U).addScaledVector(se,P):Q.p.copy(S(F,y[N],T).p).multiplyScalar(P+U-1).addScaledVector(ie,1-P).addScaledVector(se,1-U),Q}}const a=[[873,174,114,95,.38],[876,202,145,132,.55],[880,206,150,135,.76],[901,203,149,134,.89],[907,204,150,135,.54],[914,211,156,144,.7],[922,219,161,149,1.04],[940,218,161,150,1],[995,209,142,147,1],[1100,187,123,135,.94],[1170,186,132,131,1],[1240,193,149,127,1],[1284,198,155,124,1.04],[1350,203,140,112,1.06],[1397,196,121,102,1.09],[1425,170,104,92,1.02],[1455,105,79,67,.69],[1466,68,66,62,.47],[1472,39,45,40,.4]],c=(S,y,R=0,C=S<0?-1:1)=>{const[v,x,T,D]=df(a,y),L=Z(S),P=Le(S),N=ns(L,.91),U=ns(P,.79-.16*E(1050,940,y)*E(-.1,.8,P)),Y=E(908,944,y)*E(1145,940,y),F=Z(13*S+.024*y)+.7*Z(21*S-.012*y)+.8*Le(9*S-.003*y),Q=y+(9*Z(3*S-.8)+4*Z(7*S-.8)-8*U)*E(1190,900,y)+9*U*E(1280,1440,y)-8*N*E(1380,1450,y),ie=E(.13,-.86,P),ge=Pl(Je(S)-2.01,.93)*(17*Ws(y-1286-108*(P+.2)+23*C,60)-10*Ws(y-1241-92*P+28*C,52)+14*Ws(y-1140-113*P-26*C,91)),V=E(0,.72,P)*E(0,.64,Je(S))*(10*Ws(y-1240-118*(Je(S)-.5)-14*C,63)-12*Ws(y-1130-109*(Je(S)-.5)-23*C,85)+13*Ws(y-1055+64*L+86*(P-.9),55)),O=(5*Le(4*S+.004*y)+4*Z(7*S-.013*y))*E(894,1010,y)*E(1450,1320,y)+ge+V+Y*(8*F+6),W=E(1275,1424,y)*E(.6,1,P)*31,q=he((v+O+R)*N+W*C,Q-E(1350,1460,y)*18,((U>0?x:T)+O+R)*U),ae=Je(S)>Oe/2?.5-q.x/356:.5-C*(v/356+(.5*Oe-Je(S))*.54),re=[E(1150,920,y)*E(875,935,y)*ie*15,S+2];q.y<1220&&re.push(-1,kt((1220-q.y)/352));const Ee=1-.46*ie*Pl(S>0?Oe-S:Oe+S,1.2)*E(1230,1370,y)-.29*E(.74,1,Je(N))*E(1e3,1290,y),qe=Ll(y<908?1644335:uf,D*Ee*(1+.011*O));return{p:q,w:ff(q),c:qe,b:re,uv:[ae,(1318-Q)/352]}},l=[...a.slice(0,8).map(S=>S[0]),...lc(950,1380,41),1397,1412,1425,1441,1455,1466,1472];t(72,l.length-1,(S,y,R,C)=>s(c(It*(S<=.5?S:S-1),l[C],0,S<=.5?1:-1),Hv));const h=o(c,l,72,0);for(const S of Vo){const y=(v,x,T)=>{const D=I(897,1357,x),L=c(0,D,T,S);return L.p.x+=S*v,L};r(62,(v,x)=>y(9+v*9,x,2.3),hn,$t),r(62,(v,x)=>y(10+v*5,x,4.7-1.9*v*v),Rl,Zn,2),r(52,(v,x)=>y(2.6+2.8*v,x,4.1),7828632,Zn);for(let v=0;v<71;v++){const x=(v+.35+(S>0?.48:0))/72;r(1,(T,D)=>y(2.6+2.3*T,x+.006*D+8e-4*T,4.95),3156286,$t)}const R=(v,x,T)=>h(S*(.08+x*.89),1246+58*x+21*x*x+v,T);r(16,(v,x)=>R(3*v,x,1.9),hn,$t),r(16,(v,x)=>R(3+8*v,x,2.8),Rl),r(16,(v,x)=>R(10+1.6*v,x,3.8),5855103);const C=(v,x,T)=>h(S*(.441+.32*x+.054*v),1115-134*x+6*v,T);r(22,(v,x)=>C(1.33*v,x,2.7),hn,$t,3),r(22,(v,x)=>C(.31+.87*v,x,7.8-3*v*v),3158097,Zn,3),r(22,(v,x)=>C(-.51+.065*v,x,5.9),6184063);for(const v of[.014,.956])r(2,(x,T)=>C(.31+.85*x,v+.033*T,8.4-3*x*x),1315629,Zn,3);r(3,(v,x)=>C(-.75+.21*v,.049+.153*x,8.9),zi),r(2,(v,x)=>C(-.75+.14*v,.218+.023*x,8.9),Bi);for(let v=0;v<13;v++)r(1,(x,T)=>C(.97+.045*x,.04+(v+T*.61)*.071,6.9),7828885)}for(const S of Vo){const y=(v,x,T)=>{const D=.52+.57*x,L=1130+109*(D-.5)+23*S-4*Z(Oe*x);return h(D*S,L+v*dr(x),T)};r(12,(v,x)=>y(v*2.7,x,1.8),hn,$t),r(10,(v,x)=>y(v*.87-6,.13+.57*x,2.2),3421783);const R=(v,x,T)=>h((2.29-.26*x-.046*Z(x*Oe)+.013*v)*S,1354-390*x,T);r(44,(v,x)=>R(v,x,1.8),hn,Zn),r(42,(v,x)=>R(1.6+.42*v,x,1.8),4538467),r(15,(v,x)=>h(S*(2.3+.227*x+.019*v*dr(x)),949+69*x,2.1),1052713,Zn),r(10,(v,x)=>h(S*(2.339+.124*x-.004*v*dr(x)),950+35*x,2.1),5526141);const C=(v,x,T)=>h(x*Oe*S,T+.93*v,1.6);r(36,(v,x)=>C(v,x,887),1184555,Zn),r(36,(v,x)=>C(v,x,892),2697285)}const u=(S,y,R,C,v,x,T)=>r(9,(D,L)=>h((S+R*L)/204,y+C*L+v*L*(1-L)+D*x*ke(.015,1-L*L),2.9),T);u(78,1202,55,29,-36,4.4,Bi),u(76,1202,-15,20,8,4.4,Bi),u(96,1196,38,21,-17,2.8,zi);const d=c(0,1277,9),p=d.p;i.ellipsoid(p,[10,12,4],d.w,12566729,ii,{n:10,m:6});const m=(S,y,R)=>({p:he(5*y+6*S,-35*y,R+6*y+3*Z(Oe*y)).add(p),w:d.w});r(5,(S,y)=>m(S,y,4),1052968),r(5,(S,y)=>m(.78*S,.14+y*.85,5),15943718),r(2,(S,y)=>m(.68*S,.68+y*.13,5.6),Bi);const b=[[909,86,45],[925,138,74],[936,152,84],[946,157,93],[956,159,96],[966,161,98],[976,161,98],[994,155,97],[1042,146,89],[1102,142,94],[1180,145,102],[1267,151,102],[1329,147,89],[1365,109,78]];t(32,b.length-1,(S,y,R,C)=>{const[v,x,T]=b[C],D=S*It,L=he(ns(Z(D),.9)*x,v+3*Z(4*D),ns(Le(D),.89)*T);return e(L,ff(L),C===5?6435141:hn,Nh,[S,y])},{closed:!0});const g=[[1230,120,112],[1300,114,143],[1380,100,127],[1432,81,100],[1459,77,78],[1472,74,70],[1483,68,67],[1494,62,65],[1499,58,63],[1501,43,47]];t(32,g.length-1,(S,y,R,C)=>{const[v,x,T]=g[C],D=S*It,L=he(Z(D)*x,v-13*ke(0,Le(D)),T*Le(D)*(1-.42*E(1480,1280,v)*E(0,-1,Le(D)))-1);return e(L,no("spine_03","neck",.75*E(1420,1494,v)),C>6?2102571:hn,Nh,[S,y])},{closed:!0});const f=[[-92,2,2,.5],[-85,31,44,.73],[-49,66,87,.94],[-6,79,99,1.07],[38,81,106,1.13],[80,78,100,1.05],[135,80,92,1],[177,77,87,.96],[211,75,85,.88],[246,76,82,.88],[275,74,79,1],[299,72,79,1.02],[350,72,74,1],[390,67,69,1],[421,64,64,1],[445,62,63,.96],[468,60,61,1.03],[481,56,55,.91],[488,45,47,.55],[493,43,45,.87],[525,42,43,.88],[539,42,44,.96],[542,39,40,.65],[545,22,20,.3]],w=[-92,-85,-70,-49,-30,-6,...lc(6,480,48),488,493,501,518,525,539,542,545];for(const S of Vo){n3(i,S);const y=S>0?"_l":"_r",R="upperarm"+y,C="lowerarm"+y,v="hand"+y,x=n(R),T=n(C),D=n(v),L=T.clone().sub(x).normalize(),P=D.clone().sub(T).normalize(),N=he(.7071*S,.7071,0),U=x.distanceTo(T),Y=U+T.distanceTo(D),F=(W,q,ae=0)=>{const[re,Ee,qe]=df(f,q),z=E(151,313,q),ce=L.clone().lerp(P,z).normalize().clone().cross(N).multiplyScalar(S).normalize(),de=Le(W),ye=Z(W),je=ns(de,.91),Ce=ns(ye,.94),Qe=q+5*ye*S+(8*Le(3*W+.01*q)-4*S)*E(315,433,q)*E(493,478,q),St=(Qe-242)*(Qe>242?(Y-U)/285:U/242),Lt=T.clone().addScaledVector(Qe>242?P:L,St),G=E(-.4,.6,de),A=(Ke,Fe,Ae)=>Ws(q-Ke-Fe*ye-12*de-8*S,Ae),ee=E(103,184,q)*E(391,270,q),ue=(12*A(160,46,53)-10*A(198,42,50)+11*A(224,39,42)-12*A(243,20,35)+13*A(275,-42,44)-9*A(301,-35,46)+12*A(330,-47,66))*(.48+.58*G+.26*ye)+(9*Le(W*6+.026*q)+5*Z(W*9-.043*q)-1)*E(351,440,q)*E(489,479,q)+(6*Z(3*W+.021*q+S)+4*Z(6*W-.014*q))*E(14,175,q)*E(489,468,q)-8*ee*ke(0,ye)+6*A(410,54,66);Lt.addScaledVector(N,(re+ue+ae)*je).addScaledVector(ce,(Ee+ue+ae)*Ce),Lt.y-=9*E(153,112,Je(Lt.x))*E(1390,1473,Lt.y);const me=.93+.07*E(-84,25,q),ve=E(190,296,q+14*ye),Pe=q<170?["spine_03",.44*(1-me),"shoulder"+y,.56*(1-me),R,me]:q<390?no(R,C,ve):no(C,v,.38*E(470,546,q)),He=Ll(q>488?1381677:uf,qe*(1+.014*ue)*(.65+.35*E(-1,.21,de)));return{p:Lt,w:Pe,c:He,uv:[W/It,q/540]}};t(40,w.length-1,(W,q,ae,re)=>s(F(It*W-Oe,w[re]),Zn),{closed:!0,reverse:S<0});const Q=o(F,w,40,-Oe),ie=(W,q,ae)=>{const re=30+q*177,Ee=-1.19+q*1.61-.4*Z(q*Oe);return Q(Ee+W*.011,re,ae)};r(27,(W,q)=>ie((1.003-q)*(W*18-4),q,1.8),hn,$t,3),r(27,(W,q)=>ie((1.003-q)*(W*14-4),q,2.8),Bi,Zn,3),r(26,(W,q)=>ie(17+(1.003-q)*(W*8+8),.055+.8*q,3),zi,Zn,2);const se=(W,q,ae)=>Q(-1.32-.16*Z(Oe*q)+.018*W,51+q*427,ae);r(49,(W,q)=>se(1.4*W,q,1.6),hn,$t),r(49,(W,q)=>se(1.75+.63*W,q,2),4933232),r(15,(W,q)=>se(2.75+W,q*.28,2.4),10065322);const ge=(W,q,ae,re,Ee,qe,z,Me)=>{const ce=ke(5,Math.ceil(10*Je(q-W)));r(ce,(de,ye)=>{const je=I(W,q,ye),Ce=ae+re*Z(je)+12*Le(je)+8*S+Ee*dr(ye);return Q(je,Ce+de*qe*dr(ye),Me)},z,z===hn?$t:Zn)};ge(-1.11,.22,197,42,1.5,3.7,hn,2.5),ge(-.74,-.06,205,42,2,1.35,6513562,2.8),ge(-.16,1.52,243,20,1,5.8,hn,2.2),ge(.03,.81,231,20,6,1.7,4277100,2.1),ge(.36,1.32,254,19,-4,1.8,Rl,2.1),ge(-2.32,-.52,242,19,-6,4.5,hn,2.1),ge(-1.93,-.91,225,17,.5,1.74,4540018,2.1),ge(-1.98,-1.6,231,17,.5,.9,7302811,2.1),ge(-.33,.51,300,-32,-2,2.9,hn,1.8),ge(.63,1.81,304,-37,1,4.3,hn,1.8),ge(-2,-1.32,306,-31,-2,2.9,hn,1.7),ge(-2.44,-1.5,416,51,-4,2.1,5263994,1.9),ge(.53,1.63,405,49,0,1.75,4867956,1.9);const we=(W,q,ae,re,Ee)=>r(5,(qe,z)=>Q(W+(qe*ke(.06,Math.sqrt(dr(z)))*ae+z*ae*.45)*.015,q+re*z,2),Ee),V=$s(S+307);for(let W=0;W<(S>0?13:24);W++){const q=(S>0?.57:-.58)+.92*(V()-.5),ae=471-98*V()**2,re=.51+2.58*V()**3;we(q,ae,re,re*(1.5+V()*2),W%5===0?Cl:W%3===0?Bi:zi)}S<0&&(we(-.79,440,3.3,18.5,zi),we(-.82,459,1.45,6.7,zi),we(.84,437,2.1,8.2,Bi));const X=(W,q,ae)=>Q(q*It-Oe,ae+1.3*W,1.2);r(38,(W,q)=>X(W,q,491),hn,$t),r(38,(W,q)=>X(W,q,534),3748947);const O=(W,q,ae)=>Q(-.87+q*1.96,511+12*W*(1-.46*E(.89,1,q)),ae);r(16,(W,q)=>O(1.17*W,q,2.7),hn,$t),r(16,(W,q)=>O(W,.01+.97*q,4.3),3223895),r(5,(W,q)=>O(.72*W,.71+.16*q,5.6),zi),r(2,(W,q)=>O(.76*W,.638+.045*q,5.6),Bi)}const M=[[4790060,[1,1384,95],[44,1395,77],[74,1410,29],[88,1404,-38],[75,1380,-78],[44,1360,-91],[0,1350,-96]],[8591658,[3,1375,132],[60,1374,124],[129,1405,69],[142,1398,-51],[116,1358,-116],[57,1307,-141],[0,1278,-150]],[13181476,[6,1387,147],[69,1386,136],[135,1423,78],[155,1417,-65],[123,1360,-133],[58,1303,-161],[0,1274,-169]],[Cl,[15,1403,143],[65,1402,133],[132,1442,78],[146,1443,-65],[130,1380,-157],[69,1321,-174],[0,1278,-182]],[11541031,[16,1415,142],[59,1420,121],[114,1443,69],[123,1446,-62],[116,1397,-145],[72,1345,-172],[0,1292,-182]],[15675942,[21,1422,139],[68,1437,116],[120,1468,59],[142,1471,-74],[127,1447,-154],[81,1393,-203],[0,1337,-212]],[16009002,[34,1441,132],[79,1464,115],[122,1499,54],[143,1509,-73],[139,1480,-144],[99,1432,-187],[0,1393,-213]],[16734514,[40,1445,124],[82,1469,105],[122,1507,51],[142,1516,-67],[132,1491,-142],[97,1448,-183],[0,1415,-211]],[12920869,[44,1444,117],[78,1466,99],[111,1503,45],[130,1512,-68],[121,1486,-133],[92,1446,-169],[0,1411,-202]],[6755369,[41,1428,108],[64,1451,91],[91,1480,48],[105,1471,-53],[103,1410,-110],[59,1377,-152],[0,1345,-184]],[3410720,[35,1429,112],[59,1454,88],[84,1468,44],[99,1456,-48],[89,1412,-95],[55,1356,-136],[0,1321,-158]],[2361624,[32,1426,110],[57,1441,85],[82,1467,39],[92,1456,-35],[81,1427,-81],[45,1362,-123],[0,1337,-131]],[5574948,[39,1430,103],[51,1448,91],[91,1468,34],[89,1462,-41],[71,1435,-88],[46,1407,-121],[0,1372,-126]],[3869212,[32,1455,96],[47,1464,76],[76,1473,22],[73,1468,-32],[59,1450,-70],[35,1436,-96],[0,1417,-112]],[4197659,[29,1445,85],[40,1465,71],[68,1476,23],[70,1470,-30],[56,1461,-54],[35,1456,-72],[0,1445,-87]],[2887723,[0,1433,46],[23,1450,42],[46,1469,12],[49,1463,-21],[42,1461,-44],[23,1456,-54],[0,1451,-54]]],_=(S,y,R=0,C=S<0?-1:1)=>{const v=Je(S)*6,x=st(5,Math.floor(v)),T=v-x,D=V=>{const X=M[V],O=he(...X[x+1]).lerp(he(...X[x+2]),T),W=he(...X[x||1]),q=he(...X[st(7,x+3)]);return O.addScaledVector(he(...X[x+1]).sub(W),.29*T*(1-T)**2),O.addScaledVector(he(...X[x+2]).sub(q),.29*T*T*(1-T)),O},L=st(14,Math.floor(y)),P=D(L).lerp(D(L+1),y-L),N=E(0,2,y)*E(15,9,y),U=E(0,3,y)*E(10,6,y)*E(.41,1,Je(S)),Y=Z(4*Oe*S+.62*y)-.68*Le(7*Oe*S-.37*y);P.x=P.x*C+N*(6*Z(2*Oe*S-.42*y)+5)+U*7,P.y+=N*(6*Y+3*Z(Oe*S))+(1-U)*E(0,2,y)*E(13,8,y)*22*(1-E(8,10,y)*E(.5,.86,Je(S))),P.z+=N*(4*Y+3*Le(3*Oe*S+.43*y)+23*E(.45,.1,Je(S)));const F=E(.28,0,Je(S));P.y-=F*(52-6*Le(y)),P.x+=C*F*9;const Q=Z(Oe*y*.35+Oe*S)*U*10;P.x*=1+.078*E(.24,.56,Je(S))*E(2,6,y)*E(13,8,y);const ie=E(8,10,y)*E(14,12,y)*E(.45,.79,Je(S));P.y+=(9*Z(Oe*S*5+.65*y)+6*Z(Oe*S*8-.46*y))*ie,P.z+=(7*Z(Oe*S*8+.31*y)-9*Ws(Je(S)-.957,.072))*ie,P.y+=8*Pl(Je(S)-.404,.19)*E(7,9,y)*E(15,12,y),P.z+=Q,P.x+=R*Z(Oe*S),P.z+=R*Le(Oe*S);const se=Ll(M[Math.round(y)][0],1+.05*N*Y),ge=E(.23,.46,Je(S))*E(.85,.53,Je(S))*E(1,5,y)*E(14,9,y),we=["spine_03",1,C>0?"upperarm_l":"upperarm_r",0];return{p:P,w:we,b:[U*22,1.1*Z(Oe*S),C,ge],c:se,uv:[S,y]}};for(const S of Vo){const y=(P,N,U)=>_(P*S,N,U,S);t(30,30,(P,N)=>s(y(P,N*15),Zi),{reverse:S<0}),r(32,(P,N)=>y(N,6.55+.077*P,1.6),10952744,Zi),r(31,(P,N)=>y(N,6.73+.055*P,1.65),16745554,Zi),r(16,(P,N)=>y(1-(.011+.002*P),2.6+4.33*N,1.6),11410728,Zi),r(16,(P,N)=>y(1-(.015+.002*P),3+3.52*N,1.8),16736064,Zi);const R=(P,N,U)=>y(.535+N*.409,4.52+.42*Z(N*Oe)-.1*N+P*dr(N),U);r(22,(P,N)=>R(.089*P,N,1.5),$y,Zi),r(22,(P,N)=>R(.126+.021*P,N,1.8),16743254,Zi),r(18,(P,N)=>{const U=y(0,7*N,0),Y=y(0,15-8*N,0);return U.p.lerp(Y.p,.5+.5*P),U.p.x-=S*7*(1-P*P),U},8724794,Zi,3),r(19,(P,N)=>y(.009+.007*P,1.17+5.81*N,1.8),6426404,Zi),r(19,(P,N)=>y(.022+.004*P,1.47+5.5*N,2),16749399,Zi);const C=y(.112,5.65,4).p,v=(P,N,U,Y)=>{i.ellipsoid(C.clone().add(he(0,0,P)),[N,N,3],"spine_03",U,Y,{n:12,m:6})};v(0,9,hn,$t),v(1.9,7.2,13208423,ii),v(3.3,4.6,hn,$t);const x=S>0?176:141,T=P=>C.clone().add(he(S*(12*Z(P*Oe*1.44)+8*P),-P*x,5+17*E(0,.58,P)+6*Z(P*4.3))),D=P=>[19*P**1.4,S*.81+P,x*P,P],L=(P,N,U,Y,F)=>{i.cord(lc(P,N,U).map(T),Y,"spine_03",F,Zn,{n:7,extra:(Q,ie)=>D(I(P,N,ie))})};L(0,1,15,3.45,14530454);for(let P=0;P<10;P++)L(P*.081+.044,P*.081+.063,1,3.79,7750996);L(.866,.973,2,4.8,hn),L(.934,.954,1,4.94,zi),L(.968,1.02,1,4.17,Cl)}}const Yr=1051675,Za=1511203,pf=2364715,ys=1774888,ko=16755746,Ja=14308891,No=16768884,gr=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i,n)),Cc=i=>new e0(i.map(Ho),!1,"catmullrom",.5),s3=(i,e)=>i.clone().addScaledVector(e,-i.dot(e)).normalize(),r3=[[[0,1694,103],[0,1699,117],[0,1726,110],[0,1750,86],[0,1763,51],[0,1763,6],[0,1760,-36]],[[32,1695,101],[37,1701,110],[38,1728,103],[38,1747,82],[34,1760,47],[29,1760,7],[23,1756,-38]],[[60,1681,82],[64,1684,99],[69,1714,91],[66,1736,74],[59,1752,44],[50,1758,2],[34,1752,-42]],[[77,1651,56],[81,1655,77],[88,1691,75],[88,1722,58],[80,1740,33],[65,1753,-7],[45,1748,-46]],[[85,1613,33],[94,1624,48],[101,1665,53],[104,1700,39],[94,1728,16],[76,1746,-16],[48,1742,-51]],[[78,1590,2],[101,1603,12],[107,1640,4],[108,1680,2],[102,1711,-10],[82,1733,-34],[48,1737,-57]],[[64,1568,-19],[79,1570,-26],[96,1615,-38],[101,1658,-45],[96,1693,-51],[76,1719,-62],[44,1730,-66]],[[42,1551,-17],[59,1559,-37],[75,1582,-68],[84,1628,-78],[81,1675,-84],[61,1708,-86],[34,1726,-78]],[[27,1524,-26],[35,1538,-55],[48,1564,-79],[54,1610,-100],[51,1657,-108],[40,1699,-102],[19,1721,-83]],[[0,1524,-32],[0,1532,-52],[0,1557,-83],[0,1604,-107],[0,1653,-117],[0,1694,-109],[0,1718,-86]]].map(Cc);function Hr(i,e){const t=Math.acos(Le(i))*9/Oe,n=st(Math.floor(t),8),s=t-n,r=l=>{const h=r3[l>9?8:Je(l)].getPoint(e);return(l<0||l>9)&&(h.x*=-1),h},o=Cc([r(n-1),r(n),r(n+1),r(n+2)]).getPoint((s+1)/3);o.x*=Z(i)<0?-1:1;const a=Z(e*Oe);o.x+=1.5*a+8*e*e,o.y+=(2.9*Z(7*i-1)+2.2*Z(12*i+2.1*e)+1.1*Z(35*i))*E(.6,0,e)-4*a*Z(i);const c=(1.15*Z(19*i+.6*Z(i*8)+3*e)+.77*Le(39*i+4*e))*E(0,.2,e);return o.x+=c*Z(i),o.z+=c*Le(i),o}function Dl(i){const{x:e,y:t,z:n}=i,s=Z(7*e+4*n-2*t)+.66*Z(10*t-6*e+5*n)+.49*Le(15*n+3*e+7*t),r=Math.exp(-18*(e+.3)**2)*ke(0,t),o=1+.058*s+.045*(1-t*t)+.11*t,a=he(.84*e-.08*t,1.21*t+.15*n-.15*e,n).normalize();return{p:he(16+19*t+124*o*e,1788+89*t+10*n+14*e+7*s-9*r,-97-19*t+100*n*o+11*e),n:a}}const o3=he(3,1732,-58);function Qa(i,e){const t=E(28,151,i.distanceTo(o3));return[t*(.86+.18*E(-85,-200,i.z)),.14+e*t]}function a3(i){const{put:e,panel:t,cord:n}=i,s=$s(732907),r=()=>[Yr,Za,1970982,1314333,1904675][Math.floor(s()*5)];t(96,15,(l,h)=>{const u=l*It,d=Hr(u,h);return e(d,"head",Za,Po,[13*l,h],[0,.18+.27*Z(h*Oe)])},{closed:!0});function o(l,h,u,d,p,m){t(1,l.length-1,(b,g,f,w)=>{const M=l[st(w+1,l.length-1)].clone().sub(l[ke(0,w-1)]).normalize(),_=d[w],S=M.clone().cross(m||_).normalize(),y=l[w].clone().addScaledVector(S,(2*b-1)*h*Math.pow(Z(g*Oe),.72));return e(y,"head",u,Po,[b,g],p(y,g),_)})}for(let l=0;l<49;l++){const h=It*(l+s())/49,u=.015+s()**3*.22,d=.18+s()*.46,p=1.5+s()**4*9,m=(s()-.5)*.16;for(let b=0;b<2;b++){const g=[],f=gr(11,w=>{const M=u+d*w,_=h+b*.018*(1+Z(4*w))+m*Z(Oe*w)+.09*w*w*Le(h),S=Hr(_,M),y=Hr(_+.012,M).sub(Hr(_-.012,M)).cross(Hr(_,M+.005).sub(Hr(_,M-.005))).normalize();return g.push(y),S.addScaledVector(y,.33+p*Z(Oe*w)+b*.8*Z(It*w))});o(f,(b?.42:1)*(.41+s()**2*.87),s()<.34?3350593:Yr,g,()=>[0,.41])}}t(60,26,(l,h)=>{const u=l*It,d=Oe*(h-.5),{p,n:m}=Dl(he(Z(u)*Le(d),Z(d),Le(u)*Le(d)));return e(p,"head",Za,Po,[14*l,h],Qa(p,.34),m)},{closed:!0});const a=$s(8275);for(let l=0;l<128;l++){const h=It*(l*.618+s()*.055),u=I(-.91,.997,(l+s())/128),d=Math.sqrt(1-u*u),p=he(Z(h)*d,u,Le(h)*d),m=he(Le(h),0,-Z(h)).applyAxisAngle(p,s()*It),b=p.clone().cross(m),g=.085+.14*s(),f=s()*It,w=Oe*(1.25+s()*1.05),M=4+s()*7,_=r(),S=E(.47,.84,u);for(let y=0;y<3;y++){const R=[],C=y===0?0:(y===1?1:-1)*(.018+.034*s());if(y===2&&l%4!==0)continue;const v=gr(9,L=>{const P=w*(L-.5),N=p.clone().addScaledVector(m,(g+C)*Z(P)+.16*(L-.5)).addScaledVector(b,(g*Le(P)-.06)*.87+C+.037*Z(f+7*L)).normalize(),{p:U,n:Y}=Dl(N),F=(M+6+y*1.9-3*S)*Z(Oe*L)-9+1.5*Z(10*L+f);return U.addScaledVector(Y,F)}),x=gr(17,(L,P)=>{const N=Math.floor(P/2),U=v[N].clone().lerp(v[N+1],P%2?.75:.25),Y=(U.y-1788)/90;return R.push(he((U.x-16-19*Y)/144,1.11*Y,(U.z+97+19*Y)/100).normalize()),U});if(y){o(x,1.35-.4*y,y===2?3350583:_,R,L=>Qa(L,.63));continue}const T=(3+5*a())*(1-.39*S),D=u>.76?5:3;t(D,x.length-1,(L,P,N,U)=>{const Y=x[ke(0,U-1)],F=x[st(U+1,x.length-1)],Q=F.clone().sub(Y).normalize(),ie=s3(R[U],Q),se=st(1.6+.62*F.distanceTo(Y),T*(.26+.76*Z(Oe*P))*(1+.17*Z(f+12*P))),ge=It*L+Oe/D,we=Q.clone().cross(ie).multiplyScalar(Z(ge)).addScaledVector(ie,.78*Le(ge)),V=x[U].clone().addScaledVector(we,se),X=R[U].clone().addScaledVector(we,.21).normalize();return e(V,"head",_,Po,[L,P],Qa(V,.32+.14*Le(ge)*Z(Oe*P)),X)},{closed:!0})}}for(let l=0;l<192;l++){const h=It*(l*.618+s()*.014),u=I(-.72,.997,(l+s())/192),d=Math.sqrt(1-u*u),p=he(Z(h)*d,u,Le(h)*d),{p:m,n:b}=Dl(p),g=he(Le(h),0,-Z(h)).applyAxisAngle(b,s()*It),f=g.clone().cross(b).normalize(),w=2.6+s()*3.4,M=14+s()*11,_=Oe*(2.55+s()*.7),S=5+s()**2*6,y=[],R=gr(18,C=>{const v=(C-.5)*_,x=Z(C*Oe);return y.push(b.clone().addScaledVector(g,.24*Le(v)).normalize()),m.clone().addScaledVector(g,(C-.5)*M-1.25*w*Z(v)).addScaledVector(f,C*11-6-.62*w*Z(v)).addScaledVector(b,-6+(S+6)*x+w*x*Le(v))});o(R,.42+.61*s(),s()<.32?pf:Yr,y,C=>Qa(C,.85),f)}function c(l,h,u=0,d=Yr){const p=Cc(l);for(let m=0;m<2;m++){const b=gr(l.length*4,f=>{const w=p.getPoint(f);return m&&w.add(he(h*(.5+.58*Z(6*f)),2*Z(8*f),h*Le(9*f))),w}),g=b.map((f,w)=>{const M=w/(b.length-1);return(m?.23:1)*h*I(.74,1,Z(6*M))*Math.pow(1-M,.62)});n(b,g,"head",m?pf:d,Po,{n:m?3:5,flat:.7,extra:(f,w)=>u>1?[I(.41,u,w),.24+.3*Z(w*Oe)]:[u*w*w,.16+.21*Z(w*Oe)]})}}c([[-48,1726,87],[-52,1712,111],[-43,1694,115],[-30,1682,122],[-33,1671,123],[-44,1672,118],[-44,1678,114],[-40,1677,117]],8,.12),c([[74,1686,78],[86,1662,81],[78,1645,80],[84,1632,77],[95,1637,69],[91,1646,66]],6,.16),c([[-84,1669,57],[-83,1642,68],[-94,1623,65],[-88,1605,64],[-94,1588,65],[-105,1594,66],[-101,1602,66]],6,.27),c([[82,1640,41],[88,1627,51],[84,1609,55],[89,1597,55],[96,1603,55]],4,.15),c([[-41,1570,-75],[-57,1545,-60],[-45,1522,-57],[-46,1509,-53],[-55,1508,-52],[-58,1514,-54]],6,.18),c([[52,1593,-75],[62,1563,-65],[52,1541,-59],[56,1525,-52],[65,1528,-54],[65,1536,-54]],6,.25),c([[24,1711,108],[35,1699,115],[54,1694,115],[65,1682,105],[62,1674,104],[55,1676,104]],3,.09),c([[-78,1691,61],[-78,1672,82],[-69,1663,91],[-70,1656,92],[-75,1654,90]],3.5,.08),c([[6,1564,-74],[-5,1543,-71],[-16,1533,-62],[-14,1521,-57],[-4,1521,-55],[2,1527,-55]],2,.1),c([[78,1762,-66],[99,1752,-56],[111,1738,-50],[108,1726,-52],[114,1711,-61],[130,1712,-68],[136,1721,-58],[125,1723,-49],[121,1713,-47],[129,1698,-53],[141,1701,-62],[140,1707,-59]],6,1.27,Za),c([[-64,1742,-132],[-82,1729,-124],[-87,1715,-116],[-80,1705,-114],[-68,1712,-119],[-70,1722,-125],[-78,1725,-127]],4,1.16),c3(i)}function c3({panel:i,put:e,cord:t,tri:n}){const s=[[116,1619,10],[116,1655,19],[111,1697,31],[99,1727,40],[76,1750,48],[41,1764,53],[0,1768,54]],r=Cc([...s,...s.slice(0,-1).reverse().map(([c,l,h])=>[-c,l,h])]),o=c=>{const l=r.getPoint(c),h=oi.clone().cross(r.getTangent(c)).negate().normalize(),u=h.clone().cross(r.getTangent(c)).normalize();return(d,p)=>l.clone().addScaledVector(h,d).addScaledVector(u,p)},a=[[-6,-10],[-5,-13],[0,-13],[3,-12],[5,-10],[5,10],[3,12],[0,13],[-5,13],[-6,10]];for(let c=0;c<a.length;c++){const l=[ys,ys,Ja,No,ko,No,Ja,ys,ys,ys][c];i(1,28,(h,u)=>{const[d,p]=a[(c+h)%a.length];return e(o(u)(d,p),"head",l,c===4?Jn:es,[h,u])})}for(const c of[-1,1]){let u=function(m,b,g=ii,f=32){i(f,m.length-1,(w,M,_,S)=>{const[y,R]=m[S];return e(l(y,R*1.04*Le(w*It),R*Z(w*It)),"head",b,g,[w,M])},{reverse:c<0,closed:!0})};const l=(m,b,g)=>he(c*(m+.16*b-2),1599+b-.16*(m-100),9+g),h=(m,b,g,f,w=!1)=>{i(a.length,w?3:1,(M,_,S,y)=>{const R=I(m,b,_),C=w&&(y===0||y===3)?.98:g,[v,x]=a[S%a.length];return e(o(c<0?1-R:R)(v*C,x*C),"head",f,ii,[M,_])},{closed:!0})};h(.028,.086,1.11,ys,!0),h(.064,.086,1.26,Ja),h(.068,.082,1.31,ko),h(.083,.089,1.29,No,!0),h(.059,.062,1.14,No),h(.043,.049,1.2,7498115);for(const m of[-1,1]){const b=gr(6,g=>o(c<0?1-(.031+g*.035):.031+g*.035)(5.2,m*7.6));t(b,1.65,"head",ko,ii,{n:5})}u([[72,0],[72,31],[78,39],[85,43],[100,44],[106,41],[108,29],[108,0]],2234928,es),u([[87,42],[88,43.5],[90,43.55],[91,42]],Yr,$t,28),u([[103,40],[106,42],[109,42],[111,40]],Yr,$t),u([[108,38],[110,41],[123,41],[127,38],[128,30],[128,0]],ko),u([[111,40.9],[111.5,41.5],[113,41.5],[114,40.9]],Ja),u([[124,39],[125,40.3],[126,40],[127,38]],No),u([[126,36],[128,35],[129,32],[129,0]],ys),u([[128,30],[130,29],[131,27],[131,0]],ko,Jn);const d=[[-13,14],[-11,-8],[-8,-13],[-5,-16],[2,-17],[-4,-7],[4,-10],[12,-8],[16,-2],[7,-2],[14,4],[15,11],[11,16],[-4,-5]],p=d.map(([m,b])=>e(l(131.5,m,b),"head",ys,$t));for(const[m,b,g]of hu.triangulateShape(d.map(([f,w])=>new wt(f,w)),[]))c<0?n(p[m],p[g],p[b]):n(p[m],p[b],p[g]);for(const m of[0,5]){const b=gr(6,g=>l(112+g*10,m-6,-Math.sqrt(1681-(m-6)**2)));t(b,1.3,"head",ys,$t)}}}function Op({bones:i,bind:e},t){const n=i.findIndex(m=>m.name==="head"),s=i[n],r=he(.016,1.808,-.119).applyMatrix4(e[n].clone().invert()),o=he(0,1,0),a=he(),c=he(),l=he(),h=he(),u=he(),d=he();let p=0;return(m,b,g)=>{if(a.copy(r).applyMatrix4(s.matrixWorld),b||!p||m>.1)c.copy(a),u.setScalar(0),h.setScalar(0),p=1;else if(m>0){d.subVectors(a,c).multiplyScalar(1/m),p===1&&l.copy(d),l.sub(d).clampLength(0,2.3),u.addScaledVector(l,.3).clampLength(0,.61),c.copy(a),l.copy(d);const f=Math.cos(22*m),w=Math.sin(22*m)/22,M=Math.exp(-13*m);d.copy(h),h.multiplyScalar(f+13*w).addScaledVector(u,w).multiplyScalar(M).clampLength(0,.022),u.multiplyScalar(f-13*w).addScaledVector(d,-653*w).multiplyScalar(M),p=2}g.copy(h).applyAxisAngle(o,-t.rotation.y)}}function l3(i){const e={},t=["thumb","index","middle","ring","pinky"];for(const n of[1,-1]){const s=n>0?"_l":"_r";t.forEach((r,o)=>{const a=r+"_03"+s,c=i.bind[i.index[a]].clone().invert(),l=[5.6,4.32,4.58,4.22,3.56][o],h=[6.32,5.8,6.26,5.74,5.15][o],u=[15.4,13.34,15,14.25,12.7][o],d=[1,2,1,3,1][o],p=m=>{const b=m.clone().multiplyScalar(.001).applyMatrix4(c).multiplyScalar(n*1e3);return[(b.x-u)/h,(b.z+.33)/l,-b.y,d]};e[i.index[a]]=p,e[i.index[r+"_02"+s]]=p})}for(const[n,s,r,o,a]of[["middle_01_l",1,20,10.6,16169299],["index_01_r",-1,18.4,10.1,9545926]]){const c=i.bind[i.index[n]],l=[[-3.2,-2.4],[-3.15,.29],[-2.5,.5],[-2.15,0],[2.22,0],[2.56,.52],[3.1,.33],[3.2,-2.4]];i.panel(18,l.length-1,(h,u,d,p)=>{const[m,b]=l[p],g=h*It,f=he(r+m,4.7+(o+b)*Le(g),-.7+(o+b-.3)*Z(g)).multiplyScalar(s*.001).applyMatrix4(c).multiplyScalar(1e3);return i.put(f,n,a,ii,[h,u])},{closed:!0})}return e}function h3(i,e,t){const{x:n,y:s,z:r}=i,o=E(1500,1555,s);s<1485&&(i.x=ke(-61,st(61,n))),i.x*=I(.92,1.14,E(1512,1605,s)),i.y+=.103*(s-1512)*o,i.z=ke(r,-44-31*E(1510,1635,s))*(1+.063*o);const a=Je(n)-29,c=s-1615,l=E(22,10,Je(c))*E(25,15,Je(a))*E(74,92,r),h=104.4-.18*a-.016*a*a-.025*c*c;i.z=I(i.z,h*1.063,l),e.lerp(he(Math.sign(n)*(.18+.032*a),.043*c,1).normalize(),l).normalize(),l>.3&&(t.length=0,t.push("head",1));const u=E(1541,1515,s)*E(1495,1513,s)*E(44,92,r);i.z-=4*u,i.y+=2*u;const d=E(14,5,Je(s-1550))*E(20,4,Je(Je(n)-23))*E(95,109,r);i.y+=d*(n<0?1.8:1)}function u3(i,{face:e=h3,skin:t=12146753,shade:n}={}){const{source:s,put:r,tri:o,vertex:a}=i,{index:c,attributes:{uv:l,normal:h,skinIndex:u,skinWeight:d}}=s.geometry,p=l.count,m=Array.from({length:p},(M,_)=>a(_)),b=l3(i),g=he(),f=new Int32Array(p*3).fill(-1);function w(M,_){const S=M+(_===wl?p:_===Sl?2*p:0);if(f[S]!==-1)return f[S];const y=[];for(let N=0;N<4;N++)y.push(u.getComponent(M,N),d.getComponent(M,N));const R=m[M].clone(),C=he().fromBufferAttribute(h,M),{x:v,y:x,z:T}=R;let D=[v,x],L;if(_===Sl)e(R,C,y),L=n?n(R):t;else if(_===wl){let N=0;for(let U=2;U<8;U+=2)y[U+1]>y[N+1]&&(N=U);D=b[y[N]]?.(R)??[-7,0,-8,0],L=t}else{const N=Math.sign(v),U=N*I(N>0?92:106,96,E(240,645,x)),Y=E(890,470,x);R.x=I(U+(v-U)*(.915-.12*Y),v,E(710,865,x)),R.z=I(-20,18,E(220,590,x))*(.1+.13*Y)+T*(.91-.12*Y),R.y-=15*E(340,235,x),D[0]=(R.x-U)*N,L=3223124}const P=r(R,y,L,_,[l.getX(M),l.getY(M)],D,C);return f[S]=P,P}for(let M=0;M<c.count;M+=3){const _=c.getX(M),S=c.getX(M+1),y=c.getX(M+2);g.copy(m[_]).add(m[S]).add(m[y]).multiplyScalar(1/3);const{x:R,y:C,z:v}=g;let x;if(C>1490&&Je(R)<100||C>1452&&Je(R)<62&&Je(v)<65)x=Sl;else if(Je(R)>451&&Je(R)-C+v*.5>-515)x=wl;else if(C>270&&C<952&&Je(R)<220&&v<148)x=zv;else continue;o(w(_,x),w(S,x),w(y,x))}}const d3=[[0,-66],[18,-63],[34,-50],[43,-36],[47,-14],[46,12],[45,38],[46,63],[49,88],[54,113],[56,139],[56,161],[54,173],[45,194],[32,206],[18,214],[0,218]],Vn=2693427,Il=1510949,nn=2367296,kl=3485523,Vr=ri.shoes,js=13181224,Fi=7673133,Uo=16746838,zn=16768950,Gr=16773079,Nl=12220778,Oi=4188375,Ul=1475469;function f3(i){for(const e of[-1,1])p3(i,e)}function p3({joint:i,put:e,tri:t,panel:n,cord:s,ellipsoid:r,wear:o},a){o(Ip);const c=a>0?"foot_l":"foot_r",l=a>0?"ball_l":"ball_r",h=a>0?"lowerleg_twist_l":"lowerleg_twist_r",u=i(c),d=(V,X,O)=>he(u.x+a*V,u.y+X-96,u.z+O);function p(V){const X=V.z-u.z,O=V.y-u.y;return X>92?no(c,l,E(92,163,X)):no(c,h,E(-8,70,O))}const m=(V,X,O=es,W,q)=>e(V,p(V),X,O,W,void 0,q);function b(V,X){n(32,V,(O,W,q,ae)=>X(q-16,ae,[O,W]),{closed:!0,reverse:a>0})}function g(V){const[X,O]=d3[Je(V)],W=st(V,0);return[Math.sign(V)*(X-5*E(-8,-5,W)*E(-3,-6,W))-7*E(48,200,O),O-3*E(11,14,V)*E(16,14,V)]}const f=V=>18*ke(0,(V-173)/45)**2+11*ke(0,(-49-V)/17)**2,w=[[0,.935,Vn],[3,.995,Fi],[6,1,js],[7,.992,Vn],[9,.986,Vn],[10,1,Nl],[13,1.005,zn],[23,1,zn],[25,.99,Gr],[26,.96,nn],[25,.84,nn]];function M(V,X){const[O,W]=g(V),[q,ae]=w[X],re=q>0?0:E(16,12,Je(V))*1.5,Ee=E(15,60,W)*E(108,60,W),qe=ke(0,(W-173)*.4,(-50-W)*.69),z=q+I(qe,f(W)*(1-q*.009),E(0,12,q))+Ee*(V<0?5:2.2),Me=70+(W-70)*(.75+.25*ae);return d(O*ae-Math.sign(V)*re,z,I(W,Me,E(0,4,X)))}b(w.length-1,(V,X,O)=>m(M(V,X),w[X][2],es,O)),n(2,16,(V,X,O,W)=>{const q=M(-W,0).lerp(M(W,0),V);return q.y+=O===1?4:0,m(q,Vn,es,[V,X])},{reverse:a<0});function _(V,X,O){const W=Math.floor(X),q=re=>M(-re,0).lerp(M(re,0),.5+.5*V),ae=q(W).lerp(q(W+1),X-W);return ae.y+=O,ae}for(const V of[-1,1]){const X=[[1.35,.64,-.47],[2.14,.59,-.35],[2.97,.53,-.36],[3.68,.49,-.4],[4.34,.52,-.38],[5.02,.44,-.38],[5.67,.48,-.38],[6.34,.42,-.36],[7.2,.6,.37],[7.98,.52,.41],[8.72,.48,.43],[9.49,.49,.42],[10.17,.52,.43],[10.91,.55,.4],[11.7,.68,.4],[12.57,.72,.45],[13.48,.81,.5],[14.5,.9,.5]];for(const[O,[W,q,ae]]of X.entries()){const re=(O>=8?.13:-.13)+.08*Z(O*.66),Ee=O===5||O===8?Fi:O===6||O===7?Ul:js,qe=[[-.04,2.2],[0,.12],[q,0],[q+.04,2.2]];n(3,3,(z,Me,ce,de)=>{const ye=I(re+V*.038,V*.95,z),[je,Ce]=qe[de],Qe=W+ae*z+je;return m(_(ye,Qe,Ce),de===0||de===3?Vn:Ee,es,[z,Me])},{reverse:a!==V})}}function S(V,X,O,W,q=!1,ae=$t,re=p){const Ee=Array.from({length:X+1},(z,Me)=>V(Me/X)),qe=(z,Me)=>{const[ce,de]=Ee[Me],ye=typeof O=="function"?O(Me/X):O,je=Ee[st(Me+1,X)][0].clone().sub(Ee[ke(Me-1,0)][0]),Ce=ce.clone().addScaledVector(je.cross(de).normalize(),(z-.5)*ye);return e(Ce,typeof re=="function"?re(Ce):re,W,ae,[z,Me/X],void 0,de)};if(q)for(let z=0;z<X;z+=2)n(1,1,(Me,ce,de,ye)=>qe(Me,z+ye));else n(1,X,(z,Me,ce,de)=>qe(z,de))}for(const V of[-1,1]){let X=function(O,W=.56){const q=st(15,Math.floor(O)),ae=M(q*V,7),re=M((q+1)*V,7),Ee=re.clone().sub(ae).cross(he(0,1,0)).normalize().multiplyScalar(-V*a),qe=ae.lerp(re,O-q).addScaledVector(Ee,W);return qe.y-=2.4,[qe,Ee]};S(O=>X(16*O),64,1.65,10115927,!0),S(O=>X(6+O*3,1.2),16,O=>1.9*(1-O),nn),S(O=>X(13+O*2.55,1.5),12,O=>2.6*Z(O*Oe),Vn)}const y=[[24,-61,212,44],[34,-60,210,45],[45,-60,206,46],[55,-60,192,45],[64,-59,161,44],[71,-58,125,43],[80,-57,102,44],[90,-56,84,45],[102,-55,71,46],[114,-55,63,47],[126,-57,60,48],[138,-59,62,50],[148,-60,64,51],[153,-58,63,50],[155,-55,59,47],[153,-50,54,43],[145,-46,49,39],[125,-43,43,36]];function R(V,X){const O=V*Oe/16,[W,q,ae,re]=y[X],[Ee,qe]=g(V),z=E(24,63,W),Me=I(Ee*.918,re*ns(Z(O),.87)-3*E(11,16,Je(V)),z),ce=I(I(q,ae,(qe+66)/284),I(q,ae,.5-.5*ns(Le(O),.91)),z),de=E(94,155,W)*(-11*Le(O)-5*Le(2*O)+a*2*Z(O)),ye=f(qe)*.75*(1-z);return d(Me,W+de+ye,ce)}const C=y.map((V,X)=>Array.from({length:33},(O,W)=>R(W-16,X))),v=C.map((V,X)=>V.map((O,W)=>{const q=V[W===32?1:W+1].clone().sub(V[W===0?31:W-1]);return C[st(X+1,C.length-1)][W].clone().sub(C[ke(X-1,0)][W]).cross(q).normalize().multiplyScalar(a)}));b(1,(V,X,O)=>m(X?C[0][V+16]:M(V,10),Fi,es,O)),b(y.length-1,(V,X,O)=>m(C[X][V+16],X>14?Il:X>10?nn:X>9?Vn:X===0?Fi:Vr,es,O,v[X][V+16]));function x(V,X,O,W=!1){const q=st(31,Math.floor(V+16)),ae=Math.floor(X),re=V+16-q,Ee=X-ae;function qe(ce){const de=ce[ae],ye=ce[ae+1];return re+Ee<=1?de[q].clone().multiplyScalar(1-re-Ee).addScaledVector(de[q+1],re).addScaledVector(ye[q],Ee):ye[q+1].clone().multiplyScalar(re+Ee-1).addScaledVector(de[q+1],1-Ee).addScaledVector(ye[q],1-re)}const z=qe(v).normalize(),Me=qe(C).addScaledVector(z,O);return W?[Me,z]:Me}function T(V,X,O,W,q,ae=!1){const re=X.length-1,Ee=2*Math.ceil(X.slice(1).reduce((qe,[z,Me],ce)=>qe+Math.hypot((z-X[ce][0])*1.8,Me-X[ce][1]),0));S(qe=>{const z=st(re-1,Math.floor(qe*re)),Me=qe*re-z,[ce,de]=X[z],[ye,je]=X[z+1];return x(I(ce,ye,Me)*V,I(de,je,Me),O,!0)},Ee,W,q,ae)}function D(V,X,O,W,q,ae){if(n(W,O.length-1,(re,Ee,qe,z)=>{const[Me,ce]=O[z],de=I(Me,ce,re)*V,ye=x(de,X+z,q);return m(ye,ae,es,[re,Ee])},{reverse:V===a}),q>2)for(const re of[0,1])O.every(Ee=>Ee[re]===16*re)||n(1,O.length-1,(Ee,qe,z,Me)=>{const ce=x(V*O[Me][re],X+Me,q*Ee);return m(ce,ae===Vr?Fi:nn,es,[Ee,qe])},{reverse:V===a==(re===0)})}function L(V,X,O,W,q,ae=1){const[re,Ee]=x(V,X,O,!0),qe=Ee.clone().cross(Je(Ee.x)<.8?Qn:he(0,1,0)).normalize(),z=Ee.clone().cross(qe);let Me,ce;for(let de=0;de<7;de++){const ye=de*It/7,je=re.clone().addScaledVector(qe,W*Le(ye)).addScaledVector(z,ae*W*Z(ye)),Ce=m(je,q,$t,void 0,Ee);de===0&&(Me=Ce),de>=2&&t(Me,ce,Ce),ce=Ce}}for(const V of[-1,1]){D(V,0,[[0,6],[0,6.1],[0,5.8],[0,5.1],[0,4.2],[0,3.6],[0,3]],8,1.2,js),D(V,1,[[5,7.2],[4.5,8.5],[3,9],[2.3,9.4],[1.7,9],[1.6,8.2],[2.2,7.1],[3,5.8]],13,2.2,nn),D(V,2,[[5.1,6.7],[4.2,7.4],[3.6,6.7],[3,5.6],[2.5,4.2],[2.3,2.6]],6,3.35,zn),D(V,3,[[8.1,8.5],[7.5,9],[6.6,8.9],[6.2,7.3],[5.4,5.6]],4,3.35,Gr),D(V,4,[[2.8,3.3],[2.1,3],[1.7,2.1],[1.5,1.6]],3,3.6,Oi),D(V,0,[[8.3,16],[9.3,16],[10.4,16],[11.2,16]],10,1.4,js),D(V,0,[[11,16],[12,16],[13.4,16]],6,2.3,Vr),D(V,6,[[0,1.9],[0,2.8],[0,4.1],[0,6.9],[0,8.7],[0,9.6],[0,10.7]],15,2.8,Vr),D(V,8,[[0,.9],[0,1.5],[0,2.3],[0,3.4],[0,4.1]],6,3.8,Vn),D(V,1,[[0,.32],[0,1.35],[0,1.42],[0,1.1],[0,.76],[0,.58],[0,.84]],5,3.4,Fi),D(V,2,[[0,.12],[0,.57],[.41,1.1],[1.15,1.41]],4,4.2,zn),D(V,4,[[0,.15],[0,.46],[.45,.56]],3,4.2,Uo),T(V,[[0,7.9],[.9,7.9],[2.2,8.65],[5,9.95],[8.3,11.1]],4.1,1.3,16757109,!0),T(V,[[0,6],[1.5,6],[1.7,6.36]],4,X=>2.3*(1-X),Fi),T(V,[[1.1,5.3],[1.4,3.7],[1.6,2.6],[2,1.7],[3.1,.7]],2.12,1.2,Uo,!0),T(V,[[4,1.7],[5,1],[7.2,1],[8.5,2],[9,3],[9.35,4]],3.5,1.35,Vn),T(V,[[6.2,.8],[8,.65],[10,1.7]],2.2,X=>1.2*Z(X*Oe),Uo),T(V,[[9,.7],[10.6,2.35],[11.2,3],[13,3],[15,3],[16,3]],2,1.5,Fi),T(V,[[8.8,.25],[9.5,1],[10.6,2],[11.4,2.7],[13,2.7],[16,2.7]],2.1,1.35,16758655,!0),T(V,[[12.6,1.1],[13.5,1.65],[14.6,1.72]],3.15,X=>2.1*Z(X*Oe),Uo),T(V,[[11.2,3.4],[10,5.2],[9.6,7],[8,8.8]],2,X=>1.8*Z(X*Oe),js),T(V,[[9.8,3.4],[10.65,5.6],[10.3,7.6],[9.9,9.6],[9.6,11.1]],4.3,1.12,14971728,!0),T(V,[[5.9,11.9],[9,12],[10.1,11.97]],3.5,X=>1.5*Z(Oe*X),Uo);for(let X=0;X<3;X++)for(let O=0;O<3+X%2;O++){const W=V*(15.62-O*.63-X%2*.22),q=3.21+.27*X+.022*O*O;L(W,q,.84,1.75,9709111),L(W,q+.018,1.06,1.22,Vn)}}a>0?(L(11.9,1.47,3.2,3.8,Oi,.82),L(12.08,1.54,3.2,2.36,Oi),L(12.72,2.13,2.8,1.44,Oi),L(11.3,.96,2.95,1.3,Gr),L(11.24,1.6,2.93,1.83,Oi),L(12.2,1.12,3.37,.87,zn),T(1,[[11.92,1.5],[12.3,1.88],[12.48,2.05]],3.6,V=>2.4*(1-V),Oi),T(1,[[4.5,8.9],[5.2,9.36],[6.3,9.5]],3.93,V=>2*V,16751972)):(L(2.2,2.6,3.22,2.9,zn,1.3),L(2.46,2.28,3.72,1.91,zn),L(2.89,2.53,3.74,1.18,Oi),L(2.48,1.72,3.3,1.33,zn),L(3.5,1.7,3.3,.84,zn),T(1,[[2.2,2.72],[2.26,2],[2.34,1.06]],3.93,V=>2*(1-V),zn),T(1,[[11.5,.9],[12.6,1.45],[13.4,1.45]],3.68,V=>1.8*Z(Oe*V),Vn));function P(V,X,O){const W=3.1+E(7,13,X)*.55,q=Math.sign(V||1)*(16-Je(V)*W),ae=x(q,st(X,12),O),re=ke(0,X-12);return ae.y+=re*8.5-4*V*V-3*Je(V)**8,ae.z+=re*2.2,ae}const N=[[4,2,Vn],[5,2,nn],[6,2,nn],[7,2,nn],[8,2,nn],[9,2,nn],[10,2,nn],[11,2,nn],[12,2,kl],[13.8,2,nn],[14,2,Vn],[14.4,1,js],[14.5,-1,Vr],[14.4,-4,Fi],[14,-5,nn],[12,-6,Il],[10,-6,Vn]];n(12,N.length-1,(V,X,O,W)=>{const[q,ae,re]=N[W],Ee=P(2*V-1,q,ae+1.6*Z(V*Oe));return m(Ee,re,Jn,[V,X])},{reverse:a<0});for(const V of[-1,1])n(1,6,(X,O,W,q)=>{const ae=P(V,10+q*.7,I(2,-6,X));return m(ae,nn,$t)},{reverse:V!==a});n(6,4,(V,X,O,W)=>{const q=P(1.15*(V-.5),11.8+2*X,4.9);return m(q,W<1?Fi:16751922,Jn,[V,X])},{reverse:a<0});for(const V of[-1,1]){n(4,1,(O,W)=>{const q=12.27+.85*O+.47*W*(1-.47*O);return m(P(V*O*.356,q,5.94),nn,$t)},{reverse:a!==V});const X=[[9.3,13.6],[10.2,13.9],[10.9,13.6],[11.1,13.4],[10.9,13.6],[10.4,13.6],[10.2,13.3],[9.9,13],[9.7,12.8],[10.4,12.4]];D(V,3,X,5,3,js),D(V,3,X.map(([O,W])=>[O+.17,W-.17]),5,3.8,Vr)}const U=[4.51,5.23,6.27,7.5,8.77,10.02,11.2],Y={};for(const V of[-1,1])Y[V]=U.map((X,O)=>x(V*(12.86-.74*E(1,6,O)),X,4.2,!0));for(const V of[-1,1])for(let X=0;X<U.length;X++){const[O,W]=Y[V][X],q=W.clone().cross(Qn).normalize(),ae=W.clone().cross(q);n(8,3,(z,Me,ce,de)=>{const ye=[6,5.3,3.7,0][de],je=O.clone().addScaledVector(q,ye*Le(z*It)).addScaledVector(ae,ye*Z(z*It)).addScaledVector(W,[0,1.2,1.7,1][de]),Ce=de>1?Il:X===6?Oi:de===0?Vn:Fi;return m(je,Ce,ii)},{closed:!0});const re=X===0?0:X-1;if(re===X&&V<0)continue;const Ee=[];for(let z=0;z<=10;z++){const Me=z/10,ce=I(U[re],U[X],Me),de=P(V*(2*Me-1),ce,6+(V===1?1.2:4.7)+.8*Z(X*5));de.y+=1.5*Z(5*Me+X*4)*Z(Oe*Me);const ye=Y[-V][re][0].clone().lerp(O,Me);Ee.push(ye.lerp(de,E(0,.2,Me)*E(1,.8,Me)))}const qe=E(0,5,X);s(Ee,[1.7,3.7,4.6,4.7,4.6,4.5,4.6,4.6,4.5,3.8,1.7],p,V===1?15908514:Gr,Jn,{n:6,flat:.47,axis:he(0,.2+.8*qe,-1+qe*.85)})}const F=d(17,138,73);r(F,[9,7,7],p(F),zn,Jn,{n:8,m:5});for(const V of[-1,1]){const[X]=Y[V][6];s([X,X.clone().lerp(F,.52).add(he(0,4,7)),F],[2,4.3,3.6],p,zn,Jn,{n:6,flat:.55,axis:he(0,1,0)});const O=V>0?[[15,139,73],[35,148,68],[55,152,57],[66,149,56],[68,142,57],[61,137,61],[34,135,70],[18,135,72]]:[[18,139,72],[0,144,80],[-16,145,84],[-24,142,84],[-23,138,83],[-16,135,83],[5,134,77],[17,136,75]],W=V>0?[[18,136,75],[34,132,76],[46,127,66],[51,113,58],[53,96,47],[55,81+a*5,41]]:[[18,136,75],[24,131,80],[31,118,82],[38,108,76],[40,96,73],[44,90+a*2,72]],q=O.map(ce=>d(...ce)),ae=[q[0]];for(let ce=1;ce<q.length-1;ce++)ae.push(q[ce].clone().lerp(q[ce-1],.18),q[ce].clone().lerp(q[ce+1],.18));ae.push(q.at(-1)),s(ae,3.3,p,Gr,Jn,{n:6,flat:.65,axis:he(0,1,0)});const re=W.map(ce=>d(...ce)),Ee=V>0?3.5:2.3,qe=V*a*2;s(re,3.4,p,zn,Zn,{n:6,flat:.62,extra:(ce,de)=>[de*de*Ee,qe]});const z=re.at(-1).clone().sub(re.at(-2)).setLength(10).add(re.at(-1)),Me=z.clone().lerp(re.at(-1),.045);s([re.at(-1),Me,z],[3.2,3,0],p,Oi,Zn,{n:6,extra:[Ee,qe]})}s([[103,-60],[133,-63],[149,-69],[155,-64],[155,-57],[149,-53],[132,-55]].map(([V,X])=>d(0,V,X)),[6,7,8,8,8,7,6],p,Oi,Jn,{n:8,flat:.25,axis:Qn});for(let V=0;V<2;V++)S(X=>[d(-4+8*X,119+5*V+2*X,-63.6-.57*V+.33*Je(2*X-1)),he(0,0,-1)],4,1.8,Ul);const ie=[[119,35,nn],[139,36,Nl],[154,36,zn],[161,36,zn],[162,36,Ul],[167,35,Oi],[168,35,zn],[174,35,Gr],[175,35,nn],[179,35,nn],[180,35,zn],[197,36,Nl],[218,38,nn]];n(48,ie.length-1,(V,X,O,W)=>{const[q,ae,re]=ie[W],Ee=V*It,qe=O%2*.66,z=d((ae+qe)*Z(Ee)+3,q+3*Z(Ee+.6*a),(ae+qe)*1.15*Le(Ee)-2);return m(z,O%2||re===nn?re:re-1316118,Nh,[V,X])},{closed:!0,reverse:a<0}),o(kp);const se=[[208,37,nn],[184,36,Vn],[179,38,Vn],[178,43,nn],[180,46,kl],[183,47,5591674],[195,48,5130609],[197,47,nn],[198,48,3355480],[201,49,6577796],[222,48,4933485],[225,47,7697559],[226,44,3684446],[224,41,nn],[216,36,nn],[213,30,nn]];function ge(V,X){const O=It*V/24,[W,q]=se[X],ae=1+.026*Z(3*O+.18*X)+.012*Z(7*O-X*.34),re=4.5*Z(O+.54*a)+2*Z(3*O-.72)+a*3+E(4,12,X)*3*Le(O*2+.7);return d((a>0?7:9)+q*ae*ns(Z(O),.92),W+re,51*q/47*ae*ns(Le(O),.9)-(a>0?1:4))}n(24,se.length-1,(V,X,O,W)=>e(ge(O,W),h,se[W][2],Jn,[V,X]),{closed:!0,reverse:a<0});function we(V,X,O){const W=It*V/24,q=he(a*Z(W),0,Le(W)),ae=Math.floor(X);return[ge(V,ae).lerp(ge(V,ae+1),X-ae).addScaledVector(q,O),q]}for(const[V,X,O]of[[4.3,6.9,6.6],[8.5,11.5,7.1]]){const W=(q,ae,re)=>we(O+ae+q*.2,I(V,X,q),re);S(q=>W(q,0,.86),12,16,nn,!1,$t,h),S(q=>W(q,0,1.6),12,10.7,9664645,!1,Jn,h),S(q=>W(q,.04,2.4),10,2.7,js,!1,Ml,h),S(q=>W(q,-.27,2.6),8,1.5,zn,!0,Ml,h)}if(S(V=>we(24*V,6.93,.9),48,1.55,nn,!1,$t,h),S(V=>we(24*V,9.88,.86),84,1.2,10254482,!0,$t,h),S(V=>we(1+4*V,11.1,.87),12,V=>2.1*Z(V*Oe),10197713,!1,Ml,h),S(V=>we(8+6*V,5.5+.5*V,.92),12,V=>3.5*Z(V*Oe),kl,!1,$t,h),S(V=>we(9.2+1.8*V,10.2-V*.92,1.14),8,V=>4.3*Z(V*Oe),3616857,!1,$t,h),a<0){const V=ge(6.1,3);s([V,V.clone().add(he(-1,-5,2)),V.clone().add(he(-5,-7,3)),V.clone().add(he(-4,-11,1))],[.95,1,.76,.22],h,12228001,Jn,{n:4})}}function m3(i){const o=new Int32Array(3628944),a=i.attributes.position.array,c=i.attributes.normal.array,l=i.index.array,h=new Float32Array(a.length);for(let b=0;b<a.length;b+=3)h[b]=a[b]*107+174*.5,h[b+1]=a[b+1]*107+15,h[b+2]=a[b+2]*107+88*.5;for(let b=0;b<l.length;b+=3){const g=3*l[b],f=3*l[b+1],w=3*l[b+2],M=h[g],_=h[g+1],S=h[g+2],y=h[f]-M,R=h[f+1]-_,C=h[f+2]-S,v=h[w]-M,x=h[w+1]-_,T=h[w+2]-S,D=Math.ceil(1.36*Math.sqrt(Math.max(y*y+R*R+C*C,v*v+x*x+T*T)));for(let L=0;L<=D;L++){const P=L/(D||1);for(let N=0;N<=D-L;N++){const U=N/(D||1),Y=M+y*P+v*U+.5|0,F=_+R*P+x*U+.5|0,Q=S+C*P+T*U+.5|0;o[Y+F*174+Q*41238]=1}}}for(let b=1;b<88;b++)for(let g=1;g<237;g++){let f=0;const w=b*41238+g*174;for(let M=w+1;M<w+174;M++)f+=o[M],o[M]=f+o[M-174]+o[M-41238]-o[M-174-41238]}const u=(b,g)=>{const f=b-g*41413,w=g*2,M=w*174,_=w*41238;return o[f+w+M+_]-o[f+M+_]-o[f+w+_]-o[f+w+M]+o[f+w]+o[f+M]+o[f+_]-o[f]},d=new Uint8Array(a.length/3);for(let b=0;b<h.length;b+=3){let R=function(x,T){const D=x*(.75+y*T),L=(g+M*D+1|0)+(f+_*D+1|0)*174+(w+S*D+1|0)*41238;return u(L,T)};const g=h[b],f=h[b+1],w=h[b+2],M=c[b],_=c[b+1],S=c[b+2],y=.9*(Math.abs(M)+Math.abs(_)+Math.abs(S)),C=Math.min(R(-1,2),R(1,2))/16,v=Math.min(R(-1,5),R(1,5))/100;d[b/3]=Math.min(255,(.53*C+.55*v)*255)}const p=new Float32Array(d.length),m=new Uint16Array(d.length);for(let b=0;b<l.length;b+=3){const g=l[b],f=l[b+1],w=l[b+2];p[g]+=d[f]+d[w],p[f]+=d[g]+d[w],p[w]+=d[g]+d[f],m[g]+=2,m[f]+=2,m[w]+=2}for(let b=0;b<d.length;b++)d[b]=(d[b]*3+p[b])/(m[b]+3);i.setAttribute("occlusion",new kn(d,1,!0))}function g3(i,e={}){u3(i,e),i.wear(Dp),i3(i),i.wear(yc),(e.hair??a3)(i),f3(i),i.wear(yc);const n=i.sew();return m3(n.geometry),n}function b3(){const i=document.createElement("canvas");i.width=i.height=1024;const e=i.getContext("2d",{willReadFrequently:!0});e.scale(1.024,1.024),e.translate(58,77),e.scale(.885,.935);const t=$s(453);function n(b){const g=new Path2D;let f,w,M;for(const _ of b.match(/[MLQCZ][^MLQCZ]*/g)){const S=_.slice(1).trim().split(/\s+/).map(Number);if(_[0]==="M"){M=S,f=S[0],w=S[1],g.moveTo(f,w);continue}const y=_[0]==="Z"?M:S,R=y.at(-2),C=y.at(-1);let v=Math.hypot(y[0]-f,y[1]-w);for(let D=2;D<y.length;D+=2)v+=Math.hypot(y[D]-y[D-2],y[D+1]-y[D-1]);const x=Math.ceil(v/2.6);let T=0;for(let D=1;D<=x;D++){const L=D/x,P=1-L;T=.94*T+(t()-.5)*.95;const N=(T+(t()-.5)*1.65)*Math.min(1,v*.009,L*17,P*12)/v,U=(Y,F,Q)=>y.length===2?Y*P+F*L:y.length===4?P*P*Y+2*L*P*y[Q]+L*L*F:P*P*P*Y+3*L*P*P*y[Q]+3*L*L*P*y[Q+2]+L*L*L*F;g.lineTo(U(f,R,0)+(w-C)*N,U(w,C,1)+(R-f)*N)}f=R,w=C,_[0]==="Z"&&g.closePath()}return g}function s(b,g,f=1){e.globalAlpha=f,e.fillStyle=b,e.fill(n(g))}const r="#ffefd1",o="#2fd5c5",a="#167c9c",c="#161532",l="#92f5dd",h=$s(64413);function u(b,g,f,w,M,_,S,y){const R=Math.hypot(S-f,y-w),C=(w-y)/R,v=(S-f)/R;e.strokeStyle=b;for(let x=0;x<g*2;x++){const T=(h()-.5)*g,D=h()*.12,L=.56+h()*.47,P=T*(.3+h())+(h()-.5)*7;e.globalAlpha=.14+.81*h(),e.lineWidth=.65+h()**3*2.8,e.beginPath();for(let N=0;N<=18;N++){const U=D+(L-D)*N/18,Y=1-U,F=Y*T+2*Y*U*P+h();e.lineTo(Y*Y*f+2*U*Y*M+U*U*S+C*F,Y*Y*w+2*U*Y*_+U*U*y+v*F)}e.stroke()}}function d(b,g,f,w,M){e.fillStyle=b;for(let _=0;_<w;_++){const S=h()*6.28,y=M*h()**1.35;e.globalAlpha=.25+.75*h(),e.beginPath(),e.ellipse(g+y*Math.cos(S),f+y*Math.sin(S),.44+h()**3*2,.6+h()**4*3.4,-.6,0,6.3),e.fill()}}s(a,`M414 471 C465 231 780 259 838 92 Q825 182 754 239
    L943 153 Q843 261 672 321 L942 280 Q839 348 708 340
    L832 367 Q752 394 628 361Z`),s(o,`M415 448 C500 238 730 260 882 59 Q870 163 720 239
    Q856 198 952 134 L915 177 L938 166 Q858 233 652 283
    Q810 257 964 219 Q876 286 657 311 L741 313
    Q680 330 541 331 L572 345 Q492 343 415 448Z`),s(l,`M491 346 Q527 292 661 244 Q529 304 491 346Z
    M621 262 Q810 169 862 98 Q839 152 706 225 L739 202Z
    M748 250 Q840 216 922 169 Q860 215 748 250 Z`),s(c,`M533 388 L928 317 Q874 337 760 348 L777 342 L553 388Z
    M601 355 L771 381 Q657 380 601 355Z`),s(o,`M354 531 L222 554 L204 568 L101 618 L37 610 L82 630
    L25 654 L89 644 L65 660 L123 629 L224 591 L243 590 L373 562Z
    M341 575 L225 669 L210 697 L136 759 L63 773 L111 784
    L49 834 L128 795 L112 820 L151 789 L242 718 L258 709 L388 616Z`),s(l,`M219 575 L201 590 L143 607 L188 589Z M235 702 L178 745
    L230 686 L310 633 L245 699Z`),s(r,`M129 662 C231 585 279 445 397 424
    C507 402 481 606 593 649 C674 681 664 621 599 549
    C480 420 642 323 732 458 Q811 489 817 556
    L947 894 L742 588 Q712 573 684 496
    C652 439 568 460 658 556 C797 706 636 804 487 682
    L516 725 Q414 668 389 614 L399 659
    L347 625 L260 674 L288 623 L190 684 L239 631Z`),s(o,`M412 525 Q439 662 602 706 Q476 635 412 525Z
    M586 531 Q543 421 658 441 Q597 443 605 477 L597 470 L604 508
    Q635 583 680 604 L644 576 Q688 616 692 656 Q661 575 586 531Z`),s(c,`M380 509 Q438 635 514 679 Q431 649 380 509Z
    M519 650 Q603 723 673 694 Q651 720 557 681Z
    M573 496 Q558 468 585 439 L595 435 Q565 459 573 496Z
    M618 500 L609 487 L612 468 Q606 499 665 564 Q692 602 706 636 Q704 595 618 500Z`),s(o,"M802 548 L945 892 L756 570 Q799 577 802 548Z"),s(c,`M710 538 L783 565 L939 878 L766 577Z
    M751 532 L778 546 L771 544Z
    M492 339 C680 353 752 460 799 530
    Q757 548 739 507 Q697 436 629 430 L694 439
    Q624 373 492 339Z`),s(o,"M773 488 Q642 359 448 341 Q666 326 773 488Z"),s(r,"M748 488 Q780 500 784 522 Q749 536 748 488Z"),s(c,"M756 502 Q767 493 777 511 Q775 527 761 518 Q753 514 756 502Z"),s(r,`M755 499 L764 503 L764 511 L755 509Z
    M810 608 L901 794 L856 682 L841 655Z`),s(r,`M403 576 C666 224 285 244 264 15
    Q235 114 341 216 Q255 174 163 47
    Q169 170 259 241 Q119 145 82 68
    Q105 227 250 306 Q109 232 13 159
    Q101 316 282 372 L44 309 Q131 407 293 424
    L78 443 Q201 493 317 448 L145 567 Q230 549 326 517
    L273 591 Q341 573 403 576Z`),s(o,`M426 441 Q408 313 215 171 Q255 259 333 307
    Q190 251 122 187 Q213 310 329 354 L102 250
    Q224 366 333 385 L191 365 Q256 405 335 404
    L205 449 Q300 456 384 425 L310 502Z`),s(c,`M414 537 C556 345 345 281 264 71
    Q281 164 392 270 L335 234 L383 280 L273 207
    Q483 364 414 537Z M192 315 Q249 360 374 380 L331 358Z
    M288 423 Q355 402 389 406 L370 413Z
    M191 627 Q376 422 421 452 Q341 576 191 627Z
    M236 628 Q342 584 397 518 Q340 617 236 628Z`),s(o,`M245 577 L280 556 Q353 499 390 475 Q332 532 245 577Z
    M177 539 L258 502 L302 468Z`),s(l,`M386 379 Q360 331 244 301 Q346 346 386 379Z
    M313 295 Q417 329 423 443 L394 366Z
    M342 403 Q386 381 415 428 L382 401Z`),s(o,`M307 226 L367 263 L281 127 Q318 210 414 279 L395 276
    Q519 359 446 513 Q476 405 456 375 Q475 421 462 435
    Q457 365 414 312 Q458 373 451 429 Q457 339 307 226Z
    M321 440 L335 443 L249 495 L250 489 L116 460 L192 470Z
    M356 574 Q376 563 398 515 L389 567 L424 543 L375 608Z
    M462 593 L518 650 L507 645 L561 682 Q493 644 462 593Z
    M684 617 L708 648 L708 675 L689 689 L692 669 L684 669Z`,.35),s(a,`M408 547 L430 471 L421 482 L442 434 L439 451 L451 429Z
    M219 298 L319 345 L291 339 L334 363Z
    M500 343 Q612 321 722 262 L661 286 L706 243 L782 232 L738 256
    L807 234 L762 262 L832 244 L682 291 L730 272Z
    M163 406 L176 402 L213 414 L237 411 L217 421Z`,.44),s(r,`M602 316 Q646 271 800 167 L703 239 L772 206 L678 274
    Q645 281 602 316Z M722 260 L856 222 L817 243Z
    M270 273 L348 314 L322 309Z M279 321 L346 345 L324 344Z`,.33);function p(b,g,f,w,M){e.fillStyle=b;for(let _=0;_<M;_++){const S=(_+.5)/M,y=Math.sin(S*Math.PI)*w+h()*7;e.globalAlpha=.45+.45*h(),e.beginPath(),e.moveTo(g,f),e.lineTo(g+6,f-1),e.lineTo(g+y+3,f-y*1.3),e.fill(),g+=7,f-=1}}p(l,500,382,20,7),p(o,636,678,16,7),p(c,185,458,18,10),p(r,791,240,18,9),s(o,`M109 446 Q119 432 133 453 Q120 453 121 481 C130 505 110 496 116 480 Q117 454 109 446Z
    M185 460 Q185 474 192 472 L192 527 Q190 539 186 527Z
    M804 301 Q853 311 924 282 L895 300 L882 301 Q886 330 884 370 C896 394 874 394 880 370 L876 302Z
    M512 668 Q524 800 521 814 C530 835 507 841 513 814 Q518 797 506 663Z
    M522 675 L529 757 Q534 772 533 757 L527 673Z`),s(r,`M946 398 Q906 460 836 464 Q915 462 873 549
    Q924 463 984 461 Q913 465 946 398Z
    M836 444 L775 441 L816 438 Z`),s(o,`M882 479 L844 488 L824 483 L859 481Z
    M956 430 L986 399 L964 427Z`),s(o,`M290 812 L294 792 Q357 735 395 766
    Q407 786 338 816 L447 864 Q397 856 320 823
    L305 855 L298 856 L332 785 L351 775 L333 805
    Q383 785 385 770 Q358 756 290 812Z
    M398 804 L443 742 L446 755 L422 795 L477 767
    L433 799 L467 842 L444 835 L413 807 L392 834 L382 828 Z
    M255 870 L396 853 L405 864 L294 871 L288 876Z
    M330 878 L420 870 L402 879Z
    M332 748 L360 733 L355 742 L418 714 L405 730 L437 724
    L372 758 L391 740 L350 750 L356 742Z`),s(r,`M266 800 L251 813 L251 798 L286 773Z
    M463 845 L475 842 L486 849 L469 857Z
    M494 841 L503 842 L501 847 L491 848Z`),u(o,19,755,243,886,210,969,119),u(o,14,922,260,749,313,652,300),u(l,12,701,239,827,159,870,85),u(a,20,633,309,842,310,918,300),u(c,13,615,338,777,331,917,307),u(r,8,795,634,860,748,953,904),u(o,11,722,456,621,358,497,338),u(r,15,687,619,764,797,497,701),u(o,13,458,626,531,710,602,716),u(c,12,440,639,506,723,580,738),u(o,10,279,618,190,761,54,843),u(r,16,218,637,289,612,401,513),u(r,15,106,462,194,484,307,453),u(o,24,251,414,345,409,438,440),u(c,19,349,366,141,305,43,207),u(r,15,234,360,68,294,25,153),u(r,13,127,193,54,108,58,59),u(r,19,170,93,199,193,264,253),u(l,13,233,209,395,329,415,386),u(r,18,276,93,278,155,398,247),u(r,16,446,305,539,388,464,514),u(c,12,462,423,445,355,372,277),u(o,13,176,433,123,452,73,454),u(o,18,313,598,156,657,42,645),u(r,18,166,653,246,617,328,549),u(r,13,86,430,122,454,215,457),u(r,8,127,399,182,433,245,426),u(o,12,504,673,531,705,563,715),u(r,11,547,462,550,411,630,390),u(l,13,415,404,402,354,347,311),u(o,14,660,274,866,257,946,219),u(o,15,693,214,835,132,884,38),u(o,13,463,456,480,368,418,305),u(c,12,631,349,766,341,827,324),u(o,9,610,504,649,544,680,615),u(r,11,747,532,782,564,807,572),u(o,11,309,635,247,655,178,748),u(l,9,199,741,151,754,97,810),u(r,5,468,843,486,859,494,829),d(o,112,431,130,92),d(r,240,271,72,73),d(r,293,169,52,68),d(o,367,388,69,74),d(r,217,608,32,53),d(o,723,277,78,122),d(o,853,212,112,95),d(r,652,427,36,51),d(o,510,710,90,110),d(r,639,704,56,64);const m=new tp(i);return m.flipY=!1,m}function _3(){const i=document.createElement("canvas");i.width=i.height=1024,Bp(i);const e=new tp(i);return e.flipY=!1,e}function x3(i,e){const t=i.image,n=t.width!==1024;t.width=t.height=1024;const s=Bp(t);if(e&&e.trousers!==ri.trousers){const r=s.getImageData(0,0,1024,1024);Qy(r.data,e),s.putImageData(r,0,0)}i.needsUpdate=!0,n&&(i.onUpdate=()=>{i.onUpdate=null,t.width=t.height=1})}function Bp(i){const e=i.getContext("2d",{willReadFrequently:!0});e.setTransform(1,0,0,1,0,0);const t=(l,h)=>{e.fillStyle=l,e.fill(new Path2D(h))},n=(l,h,u,d=[])=>{e.strokeStyle=l,e.lineWidth=h,e.setLineDash(d),e.stroke(new Path2D(u))},s=$s(38251),r="#11102d",o="#272749",a="#64628d";e.fillStyle=Gy(ri.trousers),e.fillRect(0,0,1024,1024);function c(l,h,u,d,p){e.save(),e.translate(l,h),e.scale(u,d);const m=e.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,p),m.addColorStop(1,"rgba(91,98,173,0)"),e.fillStyle=m,e.fillRect(-1,-1,2,2),e.restore()}for(const l of[-1,1]){if(e.setTransform(l*1.28,0,0,-1.28,256,1280),c(112,664,68,231,"rgba(96,94,153,.41)"),c(112,483,55,60,"rgba(98,108,171,.37)"),c(118,354,41,98,"rgba(87,95,154,.33)"),t(o,"M24 779 Q98 821 126 810 L27 792L59 779L20 751Z"),t("#4e4e78","M41 772L117 795L52 768Z M52 759L103 771L72 765Z"),n("#252547",2,"M104 896 Q120 841 176 815"),n("#67617c",1,"M105 891 Q123 838 174 814",[5,2]),t("#272645","M125 831L158 821L165 843Q144 839 125 831Z"),l>0){t("#97b0c2","M84 547L120 536L131 537L125 535L134 530L118 533Z"),t("#6ce1cd","M92 549L125 536L113 545L136 537L101 555L114 547Z"),t("#8a8eb2","M117 542L125 536L95 544L112 538L106 534Z");for(let u=0;u<30;u++){const d=88+50*s(),p=505+90*s();e.beginPath(),e.fillStyle=s()<.46?"#b8d8db":"#62c6cb",e.ellipse(d,p,.45+1.94*s(),.32+1.5*s(),-.31,0,2*Math.PI),e.fill()}n("#6c6f9d",1.8,"M94 515L118 520 M101 506L128 509 M111 503L119 504")}e.translate(l>0?1:10,l>0?0:5),t(r,"M47 461L109 447L59 452L80 437L54 448Z M128 455L117 434L143 452L138 460Z"),t(a,"M52 452L87 440L69 450Z M136 450L130 439L100 431Z"),t(o,"M47 540L101 567L66 544L50 541Z M128 555L138 541L98 560Z"),e.setTransform(l*1.28,0,0,-1.28,768,1280),c(107,837,87,89,"rgba(110,108,156,.42)"),c(101,648,63,159,"rgba(92,97,151,.36)"),c(101,401,44,89,"rgba(123,124,180,.36)");const h="M38 903L47 790L95 766L151 790L159 905Z";n(r,8,h),t("#404165",h),n("#7474a3",2,h),n("#a38a9b",1.73,"M43 889L52 794L96 772L146 794L153 889",[5.4,2.7]),n("#28284d",2,"M145 859L72 815L120 829L101 810L150 843"),n("#777294",1.55,"M145 855L80 819L124 833L107 815L149 844",[5,2]),l<0&&n("#6abebf",2.4,"M53 815L55 802M58 808L59 802"),t(o,"M34 805Q63 759 109 756Q58 767 77 749L31 764Z"),t("#5e5f87","M42 784Q53 750 117 751L76 758Z"),n("#20203b",2.3,"M50 780Q64 755 129 753"),e.translate(l>0?-5:6,l>0?7:-6),t(o,"M51 540L66 516L137 546L107 523L146 520L126 497L139 471L74 485L58 453L46 477Z"),t(r,"M49 522L109 491L67 501Z M112 509L143 523L123 508L145 490L105 505Z M73 485L121 486L54 475Z"),t("#7074a2","M51 519L102 492L62 506L75 504L69 497Z M112 508L137 518L107 500Z"),t(a,"M77 523L123 545L107 534L118 536Z M125 478L147 484L137 474L144 468L121 466L133 473Z"),t("#595f90","M52 475L89 481L72 475L95 476L57 460Z M132 445L117 451L138 438L139 423L119 430Z"),n("#24233c",1.9,"M50 482L94 490 M67 519L91 533 M136 459L105 476L119 461"),t("#63668c","M53 315L97 303L62 308L80 293L57 310Z M110 310L137 323L135 314Z")}return e.setTransform(1,0,0,1,0,0),e}const hc=`
float lineAA(float dist,float radius,float aa){
  return ss(radius+aa,radius-aa,abs(dist))*sat(radius/aa*1.4);
}
float spot(vec2 p,vec2 centre,vec2 size){
  return ss(1.,.18,length((p-centre)/size));
}
float flick(vec2 p,vec2 a,vec2 b,float w,float aa){
  vec2 ab=b-a;
  float u=sat(dot(p-a,ab)/dot(ab,ab));
  return lineAA(length(p-a-ab*u),w*(1.-.85*u),aa);
}
vec3 portrait(vec3 c,vec2 p,float lamp,float sky){
  float x=abs(p.x), y=p.y, s=sign(p.x);
  float expression=.65*look.w+.12*sin(time*.83)-.51*ss(1.56,3.1,motion.w);
  float ease=recognition.x*(s<0.?1.:.68);
  float smile=recognition.y*(s<0.?1.:.49);
  float setBrow=recognition.z;
  vec2 a=vec2(x,y);
  float aa=clamp(.45*max(fwidth(p.x),fwidth(p.y)),.075,5.);
  float light=sat(lamp*1.15+.12*sky+(1.-paint)*.7);
  vec3 ink=vec3(.054,.022,.072);
  vec3 blush=vec3(.098,.005,.004);
  vec3 sunFleck=vec3(1.,.70,.47)*(.48+.53*light)*(1.-.55*night);
  vec3 coldFleck=vec3(.43,.43,.72)*(.43+.39*sky)*(1.-.24*night);
  c*=1.-.28*ss(1640.,1687.,y);
  c+=blush*spot(a,vec2(41.,1589.),vec2(34.,19.));
  c+=.21*smile*blush*spot(a,vec2(35.,1595.),vec2(20.,11.));
  c+=.43*blush*spot(a,vec2(10.,1581.),vec2(20.,13.));
  c+=.19*coldFleck*spot(a,vec2(40.,1598.),vec2(20.,7.));
  c+=.23*coldFleck*spot(a,vec2(7.,1527.),vec2(21.,8.));
  c*=1.-.22*spot(a,vec2(26.,1619.),vec2(28.,19.));
  c*=1.-.27*spot(a,vec2(6.,1535.),vec2(22.,6.));
  c*=1.-.15*spot(a,vec2(25.,1551.),vec2(6.,4.));

  // A soft cinnamon dusting on her cheeks and one small beauty mark.
  float dust=0.;
  if(y>1578.&&y<1605.){
    vec2 grid=(p-vec2(12.,1580.))*.19, seed=floor(grid);
    vec2 d=fract(grid)-.26-.48*vec2(hash(seed),hash(seed.yx+91.3));
    float rad=hash(seed*2.14);
    dust=lineAA(length(d),.16*rad,.19*aa)*ss(.41,.65,rad)
      *spot(a,vec2(36.,1593.),vec2(28.,12.));
  }
  vec2 freckle=vec2(-35.,1563.)+vec2(-.26,.62)*recognition.y;
  c=mix(c,ink,.54*dust+.62*lineAA(distance(p,freckle),.88,aa));

  // Brow mass, a stray stroke, and a tiny deliberate notch at one temple.
  if(y>1591.&&y<1658.){
    float blink=look.z;
    float q=sat((x-11.1)/38.);
    float arch=4.*q*(1.-q);
    float tilt=look.w*(s<0.?3.2:5.8)+s*1.49-1.26*blink;
    tilt+=2.24*ease-1.53*setBrow;
    float by=y-1633.3-tilt*(1.-.67*q);
    float eyebrow=1.8-1.2*q+3.02*arch+3.38*ss(.32,.74,q)-5.9*ss(.65,1.12,q)-25.*max(0.,(x-49.)/40.);
    eyebrow-=.75*ease*arch;
    float weight=(3.07-.89*q)*ss(-.018,.081,(x-9.)/40.)*ss(55.,37.,x);
    weight+=.31*ss(33.,13.,x)*ss(8.,16.,x);
    float brow=lineAA(by-eyebrow,weight,aa)*ss(9.-aa,9.+aa,x)*ss(55.+aa,54.,x);
    float split=s>0.?lineAA(x-38.8-.44*by,1.02,aa):0.;
    float loose=flick(vec2(x,by),vec2(32.5,9.1),vec2(45.,6.37),.56,aa);
    loose=max(loose,flick(vec2(x,by),vec2(12.,2.1),vec2(10.2,5.38),.62,aa));
    loose=max(loose,flick(vec2(x,by),vec2(14.,1.6),vec2(12.3,6.7),.71,aa));
    c=mix(c,ink,max(brow*(1.-split),loose)*(.97-.095*light));
    // Folded upper lid and lashes. The two contours meet along a single
    // crescent at full closure. The gaze moves independently in the gap.
    float baseline=1610.8+4.8*q+s*.29;
    float aperture=1.-blink;
    float lid=baseline+arch*(8.68+.68*q+1.7*look.y+s*.21+.77*expression)+.63*sin(q*3.141593)*cos(6.28318*q);
    float lower=baseline-arch*(4.95+3.05*q-.54*look.y-.69*expression);
    lid-=arch*(.51*ease+.35*setBrow);
    lower+=arch*(.86*ease+.65*smile)*(.67+.64*q);
    float shut=baseline-arch*3.7;
    float top=mix(shut,lid,aperture), bottom=mix(shut,lower,aperture);
    float start=ss(11.1-aa,11.1+aa,x), end=ss(49.2+aa,49.2-aa,x);
    float opening=start*end*ss(bottom-aa,bottom+aa,y)*ss(top+aa,top-aa,y)*ss(.0,.19,aperture);
    float fold=top+2.+arch*(3.4+2.75*blink);
    c=mix(c,ink,.45*lineAA(y-fold,.6,aa)*ss(.04,.23,q)*ss(1.,.63,q));
    c=mix(c,vec3(.55,.25,.22)+sunFleck*.2,
      .36*lineAA(y-fold+1.4,.84,aa)*ss(.12,.32,q)*ss(.95,.48,q));

    float irisX=s*29.12+look.x*7.15;
    vec2 r=p-vec2(irisX,1614.15+4.75*look.y+s*.2);
    float dist=length(r*vec2(1.,.975));
    float pearly=ss(0.,5.,top-y)*ss(0.,.3,arch);
    vec3 white=mix(vec3(.185,.098,.152),vec3(.526,.455,.494),pearly);
    white+=vec3(.2,.2,.23)*light;
    vec3 iris=mix(vec3(.097,.038,.056),vec3(.468,.209,.061),ss(-1.,-7.,r.y));
    iris+=vec3(.16,.084,.026)*ss(.0,1.,light);
    float amber=.5+.5*sin(atan(r.x,r.y)*33.+dist*.5);
    iris+=vec3(.084,.046,.012)*amber*ss(5.,7.,dist)*ss(0.,-6.,r.y);
    iris=mix(iris,ink,lineAA(dist-9.05,1.06,aa));
    float pupil=5.87+1.2*night;
    iris=mix(iris,ink,ss(pupil+aa,pupil-aa,dist));
    iris+=vec3(.053,.04,.1)*ss(2.,5.,r.y);
    vec3 eyeball=mix(white,iris,ss(9.78+aa,9.78-aa,dist));
    eyeball*=mix(vec3(1.),vec3(.55,.59,.86),night*paint);
    float glint=lineAA(length((r-vec2(3.45,3.12))*vec2(.84,1.31)),1.22,aa);
    glint=max(glint,lineAA(length(r-vec2(6.2,2.1)),.58,aa));
    eyeball+=mix(vec3(1.,.88,.68),vec3(.53,.68,.93),night)*glint*(.7+.38*light+.18*ease);
    // A short gold stroke catches on the near iris as she turns.
    eyeball+=.74*ease*sunFleck*flick(r,vec2(-4.7,-1.2),vec2(-3.,-2.8),.95,aa);
    eyeball+=flick(r,vec2(-5.9,-4.1),vec2(-3.8,-6.9),.73,aa)*sunFleck*.48;
    c=mix(c,eyeball,opening);
    c=mix(c,ink,.75*lineAA(y-bottom,.26+.39*q,aa)*start*end*aperture);
    c+=coldFleck*.22*flick(a,vec2(14.,1610.-2.*blink),vec2(17.,1608.4-1.8*blink),.67,aa);
    c=mix(c,ink,lineAA(y-top,.75+1.45*q,aa)*start*end);
    c=mix(c,ink, max(flick(a,vec2(46.,1616.+s*.3),vec2(55.8,1621.1+s*.3),2.27,aa)*ss(44.,48.,x),
      flick(a,vec2(47.6,1616.1+s*.3),vec2(51.8,1621.8+s*.3),.96,aa)));
    c=mix(c,ink,.51*lineAA(y-bottom+3.,.41,aa)*ss(.3,.6,q)*ss(1.,.69,q));
    c=mix(c,ink,.47*flick(a,vec2(46.3,1614.2+s*.31),vec2(52.,1615.7+s*.32),.81,aa));
    c+=coldFleck*.49*lineAA(y-bottom+1.3,.72,aa)*ss(.05,.31,q)*ss(.68,.4,q);
  }

  // Contours beside the nose, warm stepping plane, tip of reflected sky.
  float ridge=6.3+3.85*sq((y-1595.)*.05)+1.7*ss(1608.,1624.,y);
  c=mix(c,ink,.51*lineAA(x-ridge,.38,aa)*ss(1588.,1603.,y)*ss(1625.,1616.,y));
  c+=coldFleck*.31*spot(p,vec2(-3.,1595.),vec2(5.,25.));
  c+=sunFleck*.27*spot(p,vec2(1.8,1585.),vec2(7.,4.5));
  c+=coldFleck*.36*flick(p,vec2(-4.,1587.),vec2(-4.,1590.),.74,aa);
  float wing=length((a-vec2(11.5,1579.7))*vec2(1.,.81));
  c=mix(c,ink,.62*lineAA(wing-6.3,.45,aa)*ss(10.,17.,x)*ss(1588.,1582.,y));
  float nostril=1575.+.32*(x-10.)-.037*sq(x-10.);
  c=mix(c,ink,.67*lineAA(y-nostril,1.,aa)*ss(4.3,9.,x)*ss(14.4,10.4,x));
  c*=1.-.36*spot(a,vec2(4.,1575.),vec2(15.,7.));

  // A bow, two angular corners and a muted sliver of reflected light.
  float width=25.8+1.21*expression+1.14*smile;
  float b=x/width;
  float lift=s<0. ? 1.67+expression*2.93 : expression*1.7;
  lift+=3.02*smile-.57*setBrow;
  float seam=1549.6+(1.41+lift)*b*b+.57*ss(.09,.49,b)-1.12*ss(.29,.79,b);
  float part=ss(.77,.03,b)*(.94-.93*expression)*(1.-.47*recognition.y-.14*setBrow);
  float high=seam+(.78+.22*ss(.0,.27,b))*8.4*ss(1.09,.23,b);
  float low=seam-(9.45+part)*(1.-b*b);
  vec3 red=mix(c,vec3(.23,.043,.091),.67)+lamp*vec3(.18,.055,.045);
  vec3 rose=mix(c,vec3(.59,.165,.22)*mix(vec3(1.),vec3(.66,.68,1.),night),.57)+lamp*vec3(.2,.11,.023);
  c=mix(c,red,ss(high+aa,high-aa,y)*ss(seam-aa,seam+aa,y)*ss(1.04,.97,b));
  c=mix(c,rose,ss(low-aa-.85,low+aa+.45,y)*ss(seam+aa,seam-aa,y)*ss(1.04,.96,b));
  c=mix(c,ink,.91*lineAA(y-seam,.43+.41*b+part,aa)*ss(1.095,.92,b));
  c=mix(c,ink,.47*flick(a,vec2(width-2.,1550.5+lift),vec2(width+2.,1549.+lift),.83,aa));
  c=mix(c,ink,.38*smile*flick(a,vec2(width+.9,1550.9+lift),vec2(width+3.1,1552.8+lift),.68,aa));
  c+=vec3(.43,.31,.29)*lineAA(y-seam+.13,.4*part,aa)*ss(13.,3.,abs(p.x-4.));
  c+=sunFleck*.27*flick(p,vec2(1.,1545.),vec2(11.,1545.4),.68,aa);
  c=mix(c,ink,.43*flick(a,vec2(4.,1540.),vec2(13.,1542.),.46,aa));
  c+=coldFleck*.22*spot(p,vec2(-3.5,1543.),vec2(10.,2.7));
  return c;
}
`,v3=`
uniform highp sampler2DShadow solar_city, solar_core, solar_roofs, solar_actor;
uniform mat3 solar_axes;
uniform vec4 solar_cityEye, solar_coreEye, solar_roofsEye, solar_actorEye;
uniform vec3 solar_cityScale, solar_coreScale, solar_roofsScale, solar_actorScale;
uniform int solar_active;
uniform bool solar_low, solar_expanded;
uniform float solar_skew;

float solar_pcf(highp sampler2DShadow depthMap, vec3 p, float radius) {
  if (solar_low) return texture(depthMap,p);
  vec2 r=vec2(radius)/vec2(textureSize(depthMap,0));
  return .25*(texture(depthMap,p+vec3( r.x, r.y,0.))+
              texture(depthMap,p+vec3(-r.x, r.y,0.))+
              texture(depthMap,p+vec3( r.x,-r.y,0.))+
              texture(depthMap,p+vec3(-r.x,-r.y,0.)));
}

vec3 solar_project(vec3 q, vec3 offset, vec4 eye, vec3 scale) {
  return (q-eye.xyz+offset*eye.w)*scale+vec3(.5,.5,0.);
}

float solar_edge(vec3 p) {
  vec2 e=abs(p.xy-.5);
  return smoothstep(.474,.498,max(e.x,e.y));
}

// The city map covers the air between buildings too. Project a camera
// ray once, then advance in texture space for one depth comparison per tap.
// jitter is a fraction of the first step (.5 samples the midpoints).
#ifndef SOLAR_SHAFT_TAPS
  #define SOLAR_SHAFT_TAPS 8
#endif
vec3 solar_lightSpace(vec3 v) {
  vec3 q=solar_axes*v;
  q.y+=solar_skew*q.x;
  return q;
}

float solar_transmit(vec3 p) {
  vec3 e=abs(p-.5);
  float outside=smoothstep(.474,.498,max(max(e.x,e.y),e.z));
  return mix(texture(solar_city,p),1.,outside);
}

float solar_air(vec3 wp) {
  vec3 p=solar_lightSpace(wp)-solar_cityEye.xyz;
  return solar_transmit(p*solar_cityScale+vec3(.5,.5,0.));
}

float solar_shafts(vec3 eye, vec3 unitRay, float distanceM, float jitter) {
  vec3 p=(solar_lightSpace(eye)-solar_cityEye.xyz)*solar_cityScale+vec3(.5,.5,0.);
  vec3 stride=solar_lightSpace(unitRay)*solar_cityScale*(distanceM/float(SOLAR_SHAFT_TAPS));
  p+=stride*jitter;
  float visible=0.;
  for (int i=0;i<SOLAR_SHAFT_TAPS;i++) {
    visible+=solar_transmit(p);
    p+=stride;
  }
  return visible/float(SOLAR_SHAFT_TAPS);
}

float sunlit(vec3 wp, vec3 worldNormal, out float sky) {
  sky=1.;
  if (solar_active==0) return 1.;
  vec3 q=solar_lightSpace(wp), n=solar_lightSpace(worldNormal);
  if (n.z<0.) n=-n;
  // The polygon offset at bake time accounts for the larger of the two
  // depth slopes. Cover the other axis on diagonal faces here. Leaving the
  // bias tiny on flat roofs keeps the long evening shadows at their feet.
  vec3 offset=n*(.055+1.3*min(abs(n.x),abs(n.y)));
  vec3 p=solar_project(q,offset,solar_roofsEye,solar_roofsScale);
  float edge=solar_edge(p);
  float value=1.;
  if (edge<1. && p.z>0. && p.z<1.) value=solar_pcf(solar_roofs,p,.39);
  if (edge>0. && solar_expanded) {
    p=solar_project(q,offset,solar_coreEye,solar_coreScale);
    float fringe=solar_edge(p);
    if (fringe<1. && p.z>0. && p.z<1.)
      value=mix(value,solar_pcf(solar_core,p,.33),edge);
    edge*=fringe;
  }
  if (edge>0.) {
    p=solar_project(q,offset,solar_cityEye,solar_cityScale);
    float outer=solar_edge(p);
    if (outer<1. && p.z>0. && p.z<1.)
      value=mix(value,mix(solar_pcf(solar_city,p,.33),1.,outer),edge);
  }
  sky=value;
  if (solar_active>1) {
    p=solar_project(q,1.95*n+vec3(0.,0.,.12),solar_actorEye,solar_actorScale);
    if (p.z>0. && p.z<1. && all(lessThan(abs(p.xy-.5),vec2(.497)))) {
      float silhouette=solar_pcf(solar_actor,p,.51);
      value=min(value,silhouette);
    }
  }
  return value;
}

float sunlit(vec3 wp, vec3 worldNormal) {
  float sky;
  return sunlit(wp,worldNormal,sky);
}
`;function y3(i,e=hc,t=null){const n={};return i.lightCount&&(n.CITY_LIGHTS=1),i.panelCast&&(n.PANELS=1),i.solar_low?.value&&(n.SINGLE_SAMPLE=1),new Li({name:"Silk & ink",uniforms:i,side:mi,defines:n,vertexShader:Vp,fragmentShader:(e===hc?gf:gf.replace(hc,()=>e)).replace(mf,()=>t?M3(t):mf).replace("/* key shadow */",i.solar_active?v3:"float sunlit(vec3 p,vec3 n,out float sky) {sky=1.;return 1.;}")})}const mf="dye=mix(dye,design.rgb,pigment);",M3=i=>`{vec3 own=vec3(${[i>>16,i>>8&255,i&255].map(t=>(t/255).toFixed(3)).join(",")})*(.3+1.15*dot(design.rgb,vec3(.3,.59,.11)));
      dye=mix(dye,mix(design.rgb,own,smoothstep(.12,.4,min(design.g,design.b)-design.r)),pigment);}`;function zp(i){return new Li({name:"Rook silhouette",side:mi,uniforms:i,colorWrite:!1,vertexShader:Vp,fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"})}const Hp=`
uniform float wind, time, paint, lit, night;
varying float pocket;
uniform vec3 sun, flow, curlLag, recognition;
uniform vec4 motion, look;
varying vec4 swatch;
varying vec2 mark, tex, polish;
varying vec3 rest, toEye, surface;
const int CLOTH = 0, INK = 1, METAL = 2, RIB = 3, COIL = 4, STROKE = 5;
const int FACE = 6, HAND = 7, DENIM = 8, JACKET = 9, HOOD = 10, PRINT = 11, LEATHER = 12;
`,Vp=Hp+`
attribute vec4 pigment;
attribute vec4 brush;
attribute float occlusion;
#include <skinning_pars_vertex>
void main(){
  swatch=pigment;
  pocket=occlusion;
  rest=position*1000.;
  mark=brush.xy;
  polish=brush.zw;
  tex=uv;
  int kind=int(pigment.w+.5);
  vec3 objectNormal=normal;
  vec3 transformed=position;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  ${e3}
  // The high roofs catch more of the crosswind. Build pressure along
  // the actual flight path and introduce smaller, faster folds as it rises.
  float roof=smoothstep(135.,422.,modelMatrix[3].y);
  float speed2=dot(flow,flow);
  float gust=smoothstep(361.,9900.,speed2);
  vec3 breeze=transpose(mat3(modelMatrix))*vec3(1.,.116*roof,.35)*wind*
    (1.+roof*(.95+.44*sin(time*3.1)+.37*cos(time*1.7)));
  vec3 stream=flow*inversesqrt(1.+.0012*speed2)*(1.+.69*gust);
  if(kind==COIL){
    float wave=position.x*16.+position.z*11.;
    float flutter=sin(4.6*time+wave)*wind*(1.+roof)+
      (1.4*gust+.48*roof)*sin(16.7*time-wave+position.y*28.);
    vec3 loose=curlLag+vec3(.009*motion.x+.002*flutter+.006*gust*sin(21.7*time+wave),
       .005*motion.y+.003*flutter,-.009*motion.z-.002*flutter+.005*gust*cos(time*25.3+wave));
    // Let the little coil at the temple float a beat behind the wind.
    float forelock=smoothstep(52.,100.,rest.z)*recognition.x;
    loose+=mat3(skinMatrix)*vec3(-.023,.01*sin(8.1*time+wave),.013)*forelock;
    transformed+=brush.x*(loose+.008*breeze-.00079*stream);
  } else if(kind==JACKET && brush.z>0.){
    mat3 chest=mat3(skinMatrix);
    vec3 pull=transpose(chest)*(.17*breeze-vec3(0.,.95,0.)-.061*stream);
    pull.x+=motion.x*.22+wind*.072*sin(4.*time+brush.y)+
      (.46*gust+.065*roof)*sin(19.*time+3.1*brush.y-1.7*brush.w);
    // Constrain the arc to the outside of her jacket.
    pull.y=min(-.32,pull.y-.33+.18*motion.y);
    pull.z=max(.03,pull.z+.34*gust*brush.w*cos(24.*time+brush.y));
    transformed+=.001*brush.z*chest*(normalize(pull)+vec3(0.,1.,0.));
  } else if(kind==JACKET||kind==HOOD||kind==PRINT){
    vec3 drift=vec3(motion.x*.72,.68*motion.y+.22*wind*sin(time*5.+brush.y),-motion.z);
    float wave=brush.y*2.+position.y*23.;
    vec3 wake=vec3(.51*sin(19.3*time+wave),.54*cos(14.7*time-wave),.47*sin(24.4*time+wave));
    drift+=wake*(gust+.24*roof);
    transformed+=.001*brush.x*(drift+breeze*(.52+.33*sin(time*4.+brush.y))-.039*stream);
  }
  surface=mat3(modelMatrix)*objectNormal;
  vec4 p=modelMatrix*vec4(transformed,1.);
  toEye=cameraPosition-p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}
`,gf=Hp+`
uniform sampler2D scan, art, twill;
uniform vec2 damp;
#ifdef CITY_LIGHTS
uniform int lightCount;
uniform vec4 lantern[6], flare[6];
#endif
#ifdef PANELS
uniform vec4 panelCast[3];
#endif
/* key shadow */
float sat(float a){return clamp(a,0.,1.);}
float sq(float v){return v*v;}
float ss(float a,float b,float v){
  float w=sat((v-a)/(b-a));
  return w*w*(3.-2.*w);
}
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
float hash(vec2 p){
  vec3 p3 = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3 += dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 q){
  vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
    mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
}

`+hc+`

// Lines are locked to the garment in millimetres. Fade the line screen
// when the weave approaches a pixel to keep it still through a stride.
float ruling(float along){
  float freq=fwidth(along);
  float cut=abs(fract(along)-.5);
  return (ss(.215+.35*freq,.105-.35*freq,cut)-.305)*ss(.55,.19,freq);
}
void main(){
  int kind=int(swatch.w+.5);
  vec3 N=normalize(surface);
  vec3 V=normalize(toEye);
  if(kind!=COIL && dot(V,N)<0.) N=-N;
  vec3 dye=swatch.rgb;
  bool skin=kind==FACE||kind==HAND;
  bool hair=kind==COIL;
  bool metal=kind==METAL;
  bool cloth=kind==PRINT||kind==JACKET||kind==DENIM;
  bool ink=kind==INK||kind==STROKE;
  float pigment=0., ao=1.;
  if(kind==PRINT && gl_FrontFacing){
    vec4 design=texture2D(art,tex);
    if(min(min(tex.x,tex.y),min(1.-tex.x,1.-tex.y))>0.){
      pigment=design.a;
      dye=mix(dye,design.rgb,pigment);
    }
  }else if(kind==DENIM){
    float shade=luma(texture2D(scan,tex).rgb);
    float z=rest.z-(mix(-27.,23.,ss(229.,756.,rest.y))+sign(rest.x)*5.);
    vec2 map=(vec2(rest.x,1000.-rest.y)+vec2(200.,0.))/800.;
    vec3 front=texture2D(twill,map).rgb;
    vec3 back=texture2D(twill,map+vec2(.5,0.)).rgb;
    dye=mix(back,front,ss(-23.,18.,z))*(.92+.31*shade);
    float aa=clamp(.45*fwidth(z),.07,4.);
    float seam=z+9.+8.*ss(831.,471.,rest.y)+3.4*sin(.017*rest.y);
    float outer=ss(10.,26.,mark.x);
    dye*=1.-outer*ss(11.,3.,abs(seam))*.37;
    dye*=1.-outer*lineAA(seam-2.,1.4,aa)*.58;
    float thread=lineAA(seam+2.5,.98,aa)+lineAA(seam-7.,.75,aa);
    dye+=vec3(.28,.19,.19)*outer*thread*(.5+.5*ss(-.5,.5,sin(.91*rest.y)));
    ao=1.-.37*ss(745.,908.,rest.y)-.17*ss(59.,5.,abs(rest.x));
  }else if(kind==HAND){
    float shade=luma(texture2D(scan,tex).rgb);
    dye*=.86+.7*shade;
    ao=.52+.48*ss(1040.,993.,rest.y);
  }else if(kind==FACE){
    ao=(.48+.52*ss(1500.,1545.,mark.y))*(1.-.29*ss(51.,73.,abs(mark.x)));
  }else if(hair){
    ao=.53+.47*sat(mark.y);
  }

  float ndv=sat(dot(N,V));
  float diffuse=dot(sun,N);
  float edge=1.-ndv;
  vec3 worldPoint=cameraPosition-toEye;
  float visibility=1.;
  float shadow=night<.999?sunlit(worldPoint,N,visibility):1.;
  float available=lit*(1.-night)*(1.-.83*pocket);
  float sunRim=available*mix(shadow,visibility,hair?.65:.19);
  float hot=available*shadow;
  float facing=dot(sun,V);
  float light=hot*sat(.04+.96*diffuse);
  float spec=dot(N,normalize(sun+V+.001));
  float sky=ss(-.63,.85,N.y);
  float cool=sat(dot(N,vec3(-.834,.503,.212)));
  float ground=ss(-.23,-.81,N.y);
  vec3 base=dye*(.49+.36*sky+light*.49);

  // Group the broad planes first. Grain is strongest on transitions, and
  // the warm key only gets its upper register on the actual silhouette.
  vec2 paper=vec2(rest.x+.59*rest.z,rest.y-.43*rest.z);
  vec2 warp=vec2(paper.x+.27*paper.y,paper.y-.42*paper.x);
  float scuff=noise(warp*vec2(.034,.12))-.5;
  float bristle=noise(warp*vec2(.084,.36))-.5;
  float tooth=.69*scuff+.31*bristle;
  float grainAxis=skin?rest.x-.78*rest.y:paper.x-.81*paper.y;
  float fibre=ruling(.198*grainAxis+.06*scuff);
  float key=diffuse+.061*tooth;
  float turn=ss(-.065,.14,key);
  float lamp=(.47*sat(key)+.28*turn+.25*ss(.57,.76,key))*hot;
  float soft=ss(-.42,.71,N.y)+.1*ss(.45,.78,cool);
  float block=ss(.24,.31,cool+.29*N.y+.074*tooth);
  float backlight=ss(.22,-.71,facing);
  vec3 bounce=vec3(.048,.063,.159)*(.28*block+.72*cool)*(.54+.38*sky);
  vec3 dusk=vec3(.006,.001,.02)+.028*soft+ground*vec3(.009,.019,.052);
  vec3 low=vec3(.42,.39,.58)+vec3(.17,.14,.15)*soft;
  vec3 beam=vec3(.43,.327,.14)*lamp;
  vec3 c=dye*(low+beam)+dusk+bounce;

  if(cloth){
    // A dark textile stays blue even when a broad face turns into the sun.
    vec3 indigo=vec3(.32,.29,.415)+vec3(.12,.115,.162)*soft;
    vec3 warm=vec3(.64,.39,.214)*lamp;
    vec3 reflected=dusk*.68+bounce*.77+vec3(.051,.005,.018)*lamp;
    vec3 nylon=dye*(indigo+warm)+reflected;
    float fold=ss(.46,.51,N.y+.19*cool+.057*tooth);
    nylon+=vec3(.036,.037,.081)*fold*ss(-.56,.41,diffuse+.4*sky);
    c=mix(nylon,c,max(pigment,ss(.2,.42,luma(dye))));
  }else if(kind==HOOD){
    // A crimson dye with magenta in the folds and hot coral ridges.
    float ridge=ss(.145,.22,N.y+.37*cool+.09*tooth);
    c=dye*(vec3(.57,.31,.58)+vec3(.19,.19,.15)*ridge+vec3(.34,.41,.18)*lamp);
    c+=vec3(.028,.004,.075)+bounce*.61+vec3(.108,.034,.026)*lamp;
  }else if(skin){
    vec3 cinnamon=vec3(.275,.23,.43)+vec3(.181,.128,.151)*soft;
    c=dye*(cinnamon+vec3(.458,.377,.23)*lamp);
    c+=vec3(.039,.009,.062)+bounce*.98;
    c+=vec3(.098,.019,.012)*turn*(1.-.6*lamp)*hot;
    c+=vec3(.035,.018,.061)*ss(.35,.52,cool+.115*tooth)*soft;
  }else if(hair){
    c=dye*(.52+.18*sky+.55*lamp)+bounce*.175;
    c+=lamp*vec3(.069,.014,.007)*(.83+.39*tooth);
  }else if(ink){
    c=dye*(.81+.27*lamp)+.15*bounce;
  }
  if(metal){
    c+=vec3(1.,.68,.31)*(ss(.79,.86,spec)*.19+ss(.96,.98,spec)*.69)*hot;
    c+=.21*vec3(.64,.82,1.)*ss(.74,.83,edge);
  }
  // A low, grazing sun draws a blade of light and one wider pink plane.
  float keySide=dot(N,sun-V*facing);
  float halo=ss(-.87,-.998,facing);
  float rimSide=ss(-.012-halo*.16,.24-halo*.16,keySide);
  float rimGate=ss(-.53,.21,diffuse+.57*keySide);
  float faceOn=ndv+.062*tooth;
  float reach=ss(.3,4.,length(toEye));
  float exposure=ss(.93,.2,pocket);
  float rim=ss(.57+.084*reach,.13,faceOn);
  float seam=ss(.26+.095*reach,.092,faceOn);
  float energy=(.215+.81*backlight)*rimSide*rimGate*sunRim*exposure;
  if(hair) energy*=sat(.18+.91*mark.y);
  if(ink) energy*=.07;
  if(skin) energy*=.52;
  if(kind==DENIM)energy*=.52*ss(0.,79.,abs(rest.x))*ss(890.,827.,rest.y);
  if(kind==PRINT)energy*=.49*ss(881.,957.,rest.y);
  if(kind==JACKET) energy*=mix(1.,.34,ss(225.,394.,abs(rest.x)));
  if(kind==HOOD) energy*=.83;
  if(rest.y<284.) energy*=.57;
  vec3 glint=vec3(1.,.325,.113)*rim*.61+vec3(1.,.746,.42)*seam*.85;
  #ifdef SINGLE_SAMPLE
  // Without multisampling, a single flyaway can take over an entire pixel.
  if(hair){
    float wisp=ss(.49,.81,mark.y)*reach;
    glint=mix(glint,vec3(.58,.279,.119)*ss(.85,.24,faceOn),wisp);
  }
  #endif
  if(!skin&&!ink&&!hair){
    float streak=ss(.934,.948,spec+.023*tooth);
    c+=vec3(.14,.081,.085)*hot*streak*ss(.30,.85,edge);
    c+=vec3(.038,.054,.16)*ss(.67,.75,cool+.044*tooth)*ss(.32,.71,edge);
  }
  c*=ao*(1.-pocket*(hair?.32:skin?.36:.49));
  c+=glint*energy*ao;
  // Warm scatter through the silhouette, with a cooler reflected edge on
  // the shaded side. The ear cup and crest carry the same blade of light.
  if(hair){
    float scatter=ss(.22,.8,edge)*ss(-.13,.3,keySide)*sunRim*backlight;
    c+=vec3(.30,.081,.021)*scatter*sat(mark.y);
    float facet=ss(.36,.49,N.y+.24*cool+.13*tooth);
    float crest=sat(.08+.96*mark.y)*(.59+.83*exposure);
    float curl=(.31*sky+.77*facet+.39*rim)*crest;
    vec3 reflected=mix(vec3(.164,.058,.12),vec3(.065,.108,.23),night);
    c+=reflected*curl*(.71+.49*tooth);
    c+=vec3(.063,.046,.147)*ss(.44,.88,cool)*crest*(.59+.73*tooth);
  }
  if(metal && rest.y>1520.){
    c+=dye*(.16+.11*sky)+vec3(.039,.015,0.);
  }
  if(cloth || kind==HOOD){
    float ridge=ss(.40,.64,edge)*ss(.42,.8,cool)*ss(.08,.73,N.y);
    c+=vec3(.031,.046,.115)*ridge*ao;
    float shoulder=ss(.38,.81,edge+.34*sky)*ss(-.17,.64,N.y+.16*tooth);
    c+=vec3(.082,.046,.125)*shoulder*ao*exposure*(1.-.73*lamp);
  }
  c+=pigment*dye*.129*(1.-lamp);
  // In blue hour the broad fill goes violet and the narrow rim cools.
  vec3 blue=vec3(.128,.255,.556)*ss(.1,.8,dot(N,vec3(.69,.625,-.356)));
  c*=mix(vec3(1.),vec3(.63,.71,1.08),night);
  c+=blue*night*(.116*sky+.73*rim+.11*seam)*ao*exposure;
  // The city occupies the same value range as the coat. On a wide shot,
  // carry a side light into the planes behind the narrow contour. A passing
  // patch of sky can reflect off the fabric even in a street canyon.
  float distanceFade=ss(3.,9.,length(toEye));
  float rush=ss(3.8,21.,length(flow));
  float signal=sat(.22+.43*distanceFade+.58*rush);
  float reflectedSide=keySide+.57*N.y;
  float sunward=ss(-.24,.34,reflectedSide);
  float openness=ss(.86,.05,pocket);
  float facingUp=ss(-.33,.58,N.y+.14*tooth);
  float lightWrap=ss(.84,.39,faceOn)*(.33+.72*facingUp);
  float broken=ss(.48,.61,edge+.08*tooth)*(.25+.75*facingUp);
  float specular=.64*lightWrap+.36*broken;
  vec3 rose=mix(vec3(.63,.155,.14),vec3(.77,.33,.125),lit*visibility);
  vec3 duskRim=mix(vec3(.09,.28,.68),rose,sunward);
  vec3 nightRim=mix(vec3(.34,.10,.53),vec3(.12,.38,.88),sunward);
  float stroke=signal*openness*(.26+.74*ao)*(1.-.4*lamp);
  if(hair) stroke*=sat(.38+mark.y);
  if(ink) stroke*=.29;
  c+=mix(duskRim,nightRim,night)*specular*stroke;

  // A second pass in spot colours. Group the bent sleeve, folds and knee
  // into large planes. Follow the light with a stippled band just beyond
  // each plane. Dots live in the cloth and resolve into tone at distance.
  vec2 press=warp*.054;
  vec2 pitch=fwidth(press);
  float halfStep=max(pitch.x,pitch.y);
  float dotScreen=length(fract(press)-.5);
  float dotTone=mix(.19,ss(.32+.34*halfStep,.16-.34*halfStep,dotScreen),
                    ss(.53,.14,halfStep));
  float bend=.76*N.y+.42*keySide+.34*edge+.103*tooth;
  float plane=ss(.57,.68,bend);
  float sunScreen=dotTone*ss(.29,.45,bend)*(1.-.82*plane);
  float tip=ss(.91,1.,bend+.18*spec)*ss(.49,.86,edge);
  float skipped=ss(.21,.66,edge+.21*tooth);
  float opposing=ss(.41,.54,-.59*keySide+.28*N.y+.55*cool+.063*tooth);
  float inked=(.27+.82*signal)*exposure*ao;
  if(hair) inked*=.81*sat(.28+mark.y);
  if(ink) inked*=.1;
  if(skin) inked*=.62;
  if(metal) inked*=.55;
  vec3 accent=mix(vec3(.87,.22,.094),vec3(1.,.45,.117),lit*visibility);
  float red=.19*plane+.37*sunScreen+.31*tip;
  vec3 fill=mix(vec3(.09,.23,.52),vec3(.45,.15,.46),night);
  vec3 warm=mix(accent,vec3(.164,.445,.906),night);
  c+=inked*(warm*red+fill*(.12+.38*skipped)*opposing*(1.-.84*plane));
  if(kind==DENIM){
    // Pull a broad, angular reflection up each leg. The crease below
    // the knee interrupts it and the side seam catches the last colour.
    float calf=ss(471.,374.,rest.y);
    float thigh=ss(509.,602.,rest.y);
    float bias=abs(rest.y-476.)*.043;
    float outside=ss(7.,39.,mark.x+.09*(rest.y-479.)+11.*tooth);
    float hem=ss(237.,308.,rest.y)*ss(841.,719.,rest.y);
    float strand=ss(.20,.40,edge+.08*tooth+.087*outside);
    float scrape=ss(.105,.41,dot(N,vec3(-.81,.13,.57))+.09*tooth);
    float denimLight=(.36+signal*.55)*hem*(.43+.55*max(thigh,calf))*ao;
    vec3 dyeLight=mix(vec3(.124,.235,.586),vec3(.104,.32,.62),night);
    float chalk=ss(.05,.47,sin(bias*.94+.04*mark.x)+.34*tooth);
    c+=dyeLight*denimLight*(.28+.52*strand)*(.32+.39*scrape+.27*outside)*
       (.82+.18*chalk)*(1.-.72*lamp);
    c+=warm*denimLight*.14*strand*outside*sunward*(.51+.49*chalk);
  }
  if(kind==HOOD) c+=vec3(.22,.033,.048)*signal*(.51+.56*openness);
  if(skin) c+=vec3(.25,.107,.089)*signal*ao*(.57+.48*facingUp+.22*sky);
  if(kind==PRINT) c+=dye*pigment*(.29+.13*night)*signal;
  c=mix(base,c,paint);
  if(kind==FACE && rest.z>53.) c=portrait(c,mark,lamp,sky);

  if(kind==HAND){
    float a=clamp(.45*max(fwidth(mark.x),fwidth(mark.y)),.005,2.);
    vec2 q=abs(mark);
    float shape=pow(pow(q.x,3.1)+pow(q.y,3.1),1./3.1);
    float nail=ss(1.+a,1.-a,shape)*ss(-.9,.9,polish.x)*ss(.38,.8,polish.y);
    vec3 lacquer=polish.y>2.5 ? vec3(.19,.81,.76) :
      polish.y>1.5 ? vec3(.84,.16,.085) : vec3(.12,.10,.21);
    c=mix(c,lacquer*(.43+.23*sky+.37*lamp)+vec3(.24,.17,.19)*ss(.78,.97,spec),nail);
    vec2 p=vec2(abs(rest.x)-541.,rest.z-152.);
    float fleck=lineAA(length(p-vec2(3.,9.)),1.54,1.1*a);
    fleck+=lineAA(length(p-vec2(8.,6.)),.75,a)+lineAA(length(p-vec2(9.,9.)),.88,a);
    fleck+=flick(p,vec2(1.,11.),vec2(11.,15.),1.21,a);
    c=mix(c,vec3(.14,.72,.71)*(.63+.46*lamp),sat(fleck)*ss(996.,1009.,rest.y));
  }
  #ifdef CITY_LIGHTS
  if(lightCount>0&&!ink){
    vec3 pool=vec3(0.);
    for(int i=0;i<6;i++){
      if(i>=lightCount) break;
      vec3 delta=lantern[i].xyz-worldPoint;
      float d2=dot(delta,delta);
      float range=1.-d2*lantern[i].w;
      if(range<=0.) continue;
      vec3 L=delta*inversesqrt(d2+.001);
      vec3 lightColour=flare[i].rgb*flare[i].w*range*range;
      float sheen=sat(dot(N,normalize(V+L+.001)));
      float hit=ss(.897,.971,sheen+.01*tooth);
      float diffuseLamp=sat(.12+.88*dot(N,L));
      vec3 diffuseTint=mix(dye,c,.47);
      vec3 fabricLamp=.62*diffuseTint+(hair?.033:.057);
      pool+=lightColour*(diffuseLamp*fabricLamp
        +hit*(metal?.57:skin?.05:.082)*(.43+.57*edge));
    }
    c+=pool*(.54+.58*night)*ao*(1.-.72*pocket);
  }
  #endif
  #ifdef PANELS
  if(!ink && panelCast[0].w+panelCast[2].w>.001){
    vec3 reflection=vec3(0.);
    for(int j=0;j<3;j++){
      vec4 m=panelCast[j];
      float faceLight=sat(dot(m.xyz,N)+.16*m.w);
      float line=ss(.28,.57,faceLight+.10*tooth)*ss(.17,.79,edge);
      reflection[j]=faceLight*(.172+.56*dye[j])+.315*line;
    }
    c+=reflection*(.41+.69*night)*(.3+.7*ao)*(1.-.64*pocket)*paint;
  }
  #endif
  if(damp.y>0.){
    float height=worldPoint.y-damp.x;
    // Very low camera angles magnify small depth errors on the large
    // water plane. Keep the cut on the animated figure at the actual tide.
    if(height<-.0015) discard;
    float wet=ss(-.28,.91,damp.y+.16*scuff)*ss(0.,.33,damp.y);
    float glaze=ss(.48,.59,N.y+.33*edge+.17*cool+.094*tooth);
    float shine=ss(.86,.93,N.y+.3*rim+.14*tooth);
    float slick=ss(.904,.973,spec+.032*tooth)*hot;
    float varnish=wet*(hair?.33:skin?.21:ink?.12:.68)*exposure;
    vec3 sheen=mix(vec3(.46,.57,.85),vec3(.19,.38,.81),night);
    c*=1.-.17*varnish;
    c+=varnish*(sheen*(.13*glaze+.24*shine)+.66*slick*vec3(1.13,.75,.36));
    float meniscus=ss(.032,.003,height+.016*tooth);
    vec3 waterlight=mix(vec3(.77,.74,.89),vec3(.31,.46,.76),night);
    c=mix(c,waterlight,.63*meniscus);
  }
  float pressure=hair?.44:skin?.42:metal?.28:.65;
  float grain=1.+.114*tooth+.10*fibre*(1.-.63*ss(.11,.82,lamp));
  c*=mix(1.,grain,pressure*paint);
  // The opaque figure leaves a coverage mask for the final ink pass.
  gl_FragColor=vec4(max(c,vec3(.005)),0.);
}
`,Fo=84;function S3(i,e){const t=new ui,n=new kn(new Float32Array(Fo*12),3).setUsage(Ru),s=new kn(new Float32Array(Fo*16),4).setUsage(Ru),r=[],o=[];for(let p=0;p<Fo;p++){const m=p*4;r.push(0,-1,-1,.28,0,1,1,.21),o.push(m,m+2,m+1,m,m+3,m+2)}t.setAttribute("position",n),t.setAttribute("arc",s),t.setAttribute("uv",new ci(r,2)),t.setIndex(o),t.setDrawRange(0,0);const a=new Li({name:"River spray",uniforms:{night:e.night},side:mi,vertexShader:`
      attribute vec4 arc;
      varying float light;
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        vec2 v=(mat3(viewMatrix)*arc.xyz).xy;
        float speed=length(v);
        vec2 d=v/max(speed,.001);
        p.xy+=arc.w*(vec2(d.y,-d.x)*uv.x+uv.y*d*min(3.8,1.+speed*.65));
        light=.46+.42*uv.y-.36*uv.x;
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      uniform float night;
      varying float light;
      void main(){
        vec3 low=mix(vec3(.48,.58,.83),vec3(.23,.28,.53),night);
        vec3 high=mix(vec3(1.15,.97,.88),vec3(.57,.72,.94),night);
        gl_FragColor=vec4(mix(low,high,smoothstep(.36,.48,light)),1.);
      }
    `}),c=new gi(t,a);c.name="Drops from sleeves and laces",c.frustumCulled=!1,c.visible=!1,i.add(c);const l=Array.from({length:Fo},()=>({p:he(),v:he(),age:1}));let h=0;function u(p,m,b){const g=l[h];h=(h+1)%Fo,g.age=0,g.p.copy(p),g.v.copy(m),g.r=b}function d(p,m,b){let g=0;b&&(h=0);for(const f of l){if(b&&(f.age=1),f.age>=.5)continue;if(f.age+=p,f.p.addScaledVector(f.v,p),f.v.y-=p*14,f.p.y<m-.006){f.age=1;continue}const w=f.r*(1-E(.19,.5,f.age));for(let M=0;M<4;M++,g++)n.setXYZ(g,f.p.x,f.p.y,f.p.z),s.setXYZW(g,f.v.x,f.v.y,f.v.z,w)}c.visible=g>0,t.setDrawRange(0,6*g/4),n.needsUpdate=s.needsUpdate=!0}return{add:u,step:d}}function Gp(i,e,t,n){const s=S3(i,n),r=n.damp.value,o=["middle_03_l","middle_03_r","foot_l","foot_r","head"].map(b=>({joint:e.find(g=>g.name===b),p:he(),v:he(),before:he(),last:-1})),a=he();let c,l=!1,h=0,u=0;const d={active:!1,update:m};function p(b,g,f,w=!1){const{p:M,v:_}=b;for(let S=0;S<g;S++){const y=.11+.33*c();a.set(_.x*y+(c()-.5)*2.4,.38+c()*f,_.z*y+(c()-.5)*2.4),s.add(M,a,(.003+.008*c())*(w?.72:1))}}function m(b,g,f,w){if(f||!c){c=$s(91213),h=-20,l=!1;for(const S of o)S.last=-2}const M=w?.mode==="swim";M&&(u=w.water??i.position.y+.72),l&&!M&&(h=b);const _=b-h;if(r.set(M?u:w?.water??-1e4,M?1:1-E(.15,5.5,_)),d.active=M||_<5.5,M||_<.33)for(const[S,y]of o.entries()){const{p:R,v:C,before:v}=y;if(R.setFromMatrixPosition(y.joint.matrixWorld),g>0&&(l||!M))if(C.subVectors(R,v).multiplyScalar(1/g),M){const x=S<2?0:S<4?.04:0,T=u-x,D=v.y>T&&R.y<=T,L=R.y>T&&v.y<=T;if((D||L)&&S!==4&&b-y.last>.085&&w.age>.16){y.last=b,S<2&&D&&(t.stroke=S===0?1:-1);const P=E(.32,2.7,Math.abs(C.y));R.y=u+.005,p(y,S<2?3+Math.floor(P*(D?9:4)):3,.73+1.42*P),R.setFromMatrixPosition(y.joint.matrixWorld)}}else R.y>u&&(l||c()<.24*(1-_/.33))&&p(y,l?4:1,1.04,!0);v.copy(R)}(M||_<.9||f)&&s.step(g,u,f),l=M}return d}function Wp({bones:i,bind:e}){const t=[],n=r=>i.findIndex(o=>o.name===r);for(const r of[1,-1]){const o=r>0?"_l":"_r",a=n("ball"+o),c=he().setFromMatrixPosition(e[n("foot"+o)]).add(he(-r*.007,-.078,.218)).applyMatrix4(e[a].clone().invert());t.push({point:c,bone:i[a]})}for(const r of[1,-1]){const o=i[n(r>0?"middle_02_l":"middle_02_r")];t.push({bone:o,point:he(.025,.009,0).multiplyScalar(r)})}const s=t.map(()=>he());return()=>{for(let r=0;r<4;r++)s[r].copy(t[r].point).applyMatrix4(t[r].bone.matrixWorld);return s}}const w3=24,uc=12,E3=8,T3=.5,A3=.36,dc=i=>i<0?0:i>1?1:i,Wr=(i,e,t)=>{const n=dc((t-i)/(e-i));return n*n*(3-2*n)},R3=.75,bf=.44,C3=.78,L3=34,P3=40,D3=110,I3=.05,k3=.7,N3=.5,U3=.3,$a=1,F3=.4,Fl=2.5,O3=34,B3=34,z3=.45,H3=.88,V3=1.2;function G3(){let i=0,e=!1,t=0,n=$a,s=0,r=Fl,o=!1,a=0,c=0,l,h,u,d=0,p=!1,m=!1,b=!1,g=!1;function f(){i=t=s=a=c=d=0,r=Fl,n=$a,e=p=m=o=b=g=!1,l=h=u=void 0,_.value=_.peak=0,_.rate=uc}function w(S=1){_.value=i=dc(i+.15*dc(S))}function M(S,y,R=!0){if(!y||!(S>0))return _;const C=y.velocity,v=C?Math.hypot(C.x,C.y,C.z):y.speed||0,x=y.mode,T=y.anchor||null,D=y.move||null,L=x==="air"||x==="jump"||x==="swing",P=x==="ground"||x==="land",N=L&&!y.wall&&y.hoist==null,U=m&&(x!==l||T!==h||D!==u),Y=!!y.wall||x==="wall"||x==="vault";if(N){const Q=v+L3*Wr(P3,D3,y.clearance??0),ie=bf*Wr(14,44,Q)+(C3-bf)*Wr(50,66,Q);i<ie?i=Math.min(ie,i+S*R3*Wr(14,44,Q)):i-=S*(I3+.1*(1-Wr(6,14,v))),D==="corner"&&(i+=S*.35)}else P?i-=S*(v<2?.5:.25):x==="swim"?i-=S:i-=S*.5;if(m&&(P&&!b&&u!=="point"&&D!=="launch"&&(i*=k3),Y&&!g&&(i*=N3)),m){if(l==="swing"&&x==="air"&&!D){const se=y.releaseQuality??(C&&v>1?Wr(.1,.5,C.y/v):0);i+=.4*Math.max(0,se-.45)}D!==u&&(D==="zip"&&d>25&&(i+=.08),D==="launch"&&(i+=.12*(y.releaseQuality??.5)));const Q=p&&d>=B3&&v<=z3*d&&!P,ie=P&&!(l==="ground"||l==="land")&&u!=="point"&&(y.impact??0)>=O3;s>0&&(o?!P:U)&&(s=0),(Q||ie)&&(i*=Q?.4:.5,r>=Fl&&(s=F3,o=ie,r=0))}i=dc(i),n+=S,e?(t=0,i<A3&&n>=$a&&(e=!1,n=0)):i<T3?t=0:(t+=S,(U||t>=U3)&&n>=$a&&(e=!0,n=0)),s=Math.max(0,s-S),r+=S,c=i>=H3?c+S:0;const F=c>=V3&&!s?1:0;return a+=(F-a)*(1-Math.exp(-S*(F?2.5:4))),a<1e-4&&(a=0),l=x,h=T,u=D,d=v,p=N,m=!0,b=P,g=Y,_.value=i,_.peak=a,_.rate=s>0&&R?E3:e?w3:uc,_}const _={value:0,rate:uc,peak:0,step:M,reset:f,reward:w};return _}const _f=.07;function W3(){try{const i=new URLSearchParams(globalThis.location?.search??"").get("twos");if(i!=null)return i!=="0"&&i!=="off"}catch{}return!0}const xu={twos:W3(),rate:uc},Go=2,Hh=1,Zr=0;function j3(i,e){if(!i)return Zr;if(e)return Go;switch(i.mode){case"jump":return i.age<.12?Hh:Go;case"air":return Go;case"swing":return i.hoist!=null?Zr:Go;case"ground":case"land":return i.beam?Zr:Hh;default:return Zr}}function jp(i){const e=i.length,t=new Float64Array(e*7),n=new Float64Array(e*7),s=i.map(M=>!/^(root|hip|upperleg|lowerleg|foot|ball)/.test(M.name));let r=!1,o=0,a=-1,c,l,h,u,d=Zr,p=!0;const m=G3();function b(M){for(let _=0,S=0;_<e;_++,S+=7){const{quaternion:y,position:R}=i[_];M[S]=y.x,M[S+1]=y.y,M[S+2]=y.z,M[S+3]=y.w,M[S+4]=R.x,M[S+5]=R.y,M[S+6]=R.z}}function g(M,_){for(let S=0,y=0;S<e;S++,y+=7)_&&!s[S]||(i[S].quaternion.set(M[y],M[y+1],M[y+2],M[y+3]),i[S].position.set(M[y+4],M[y+5],M[y+6]))}function f(){r&&g(t,!1),r=!1}function w(M,_,S,y,R){S&&m.reset();const C=j3(y,R),{rate:v}=m.step(_,y,C===Go),x=xu.twos?C:Zr,T=S||p||x!==d||y.mode!==c||R!==u||(y.hand||0)!==l||(y.anchor||null)!==h;return d=x,c=y?.mode,l=y?.hand||0,h=y?.anchor||null,u=R,p=!1,!x||!(_>0)?(p=!0,!1):(T&&(a=M),T||M-a<_f||M-o>=1/v-1e-6?(o=M-a<_f?M:o+Math.floor((M-o)*v+1e-6)/v,b(n),!1):(b(t),g(n,x===Hh),r=!0,!0))}return{restore:f,apply:w,pace:m}}function q3(i){const e=i.geometry,t=new ui;for(const[n,s]of Object.entries(e.attributes))t.setAttribute(n,s);return t.setIndex(e.index),t.name="shadow",i.userData.shadow=t,t}function X3({work:i=null}={}){let e=!1,t=null,n=0;const s=[],r=new Map,o=i??((c,l)=>{t??=new Worker(new URL(""+new URL("shade-worker-OCrXWlPD.js",import.meta.url).href,import.meta.url),{type:"module"}),t.onmessage??=({data:u})=>{r.get(u.id)?.(u.index),r.delete(u.id),r.size||(t.terminate(),t=null)};const h=n++;return t.postMessage({id:h,index:Uint32Array.from(c),position:Float32Array.from(l)}),new Promise(u=>r.set(h,u))}),a=c=>{const l=c.userData.shadow,h=c.geometry;return o(h.index.array,h.getAttribute("position").array).then(u=>{if(!u?.length)return;const d=h.index.array instanceof Uint16Array?Uint16Array.from(u):u;l.setIndex(new kn(d,1))}).catch(u=>console.warn("figure shadow",u))};return{add(c){return q3(c),e?a(c):(s.push(c),null)},begin(){return e?Promise.resolve():(e=!0,Promise.all(s.splice(0).map(a)))}}}const qp=X3(),{min:K3,max:Ol,sqrt:Y3,sin:xf,cos:vf,exp:Z3}=Math,J3=[["ball",.045,-.084,.196,.01],["ball",-.045,-.084,.196,.01],["ball",0,-.05,.2,.018],["ball",.05,-.084,.12,.01],["ball",-.05,-.084,.12,.01],["foot",.035,-.084,-.05,.01],["foot",-.035,-.084,-.05,.01],["foot",0,-.02,-.03,.035]],Q3=[[0,.062],[.5,.062]],$3=[[0,.055],[.5,.045]],eM=[["head",0,.18,-.01,.14],["head",0,.21,-.09,.15],["spine_03",0,.02,-.01,.17],["hip",0,0,0,.15],["upperarm_l",.01,0,0,.07],["upperarm_r",-.01,0,0,.07]],Bl=1e-5,tM=16,nM=.34,iM=[0,.1,-.1,.2,-.2,.32,-.32],sM=[0,.3,-.3,.6,-.6,.9,-.9,1.25,-1.25,1.6,-1.6],yf=.05;function Xp({table:i,root:e,feet:t,eyes:n}){const{bones:s,bind:r}=i,o=ce=>s.findIndex(de=>de.name===ce),a=ce=>he().setFromMatrixPosition(r[o(ce)]),c=(ce,de,ye,je,Ce,Qe)=>({bone:s[o(ce)],r:Qe,offset:he(),point:a(de).add(he(ye,je,Ce)).applyMatrix4(r[o(ce)].clone().invert())}),l=(ce,de,ye,je,Ce)=>{const[Qe,St,Lt]=ce.map(o),G=ce.map(a);return{upper:s[Qe],lower:s[St],end:s[Lt],tips:de,joints:ye,l1:G[0].distanceTo(G[1]),l2:G[1].distanceTo(G[2]),shift:he(),twist:0,sides:new Map,mirror:je,bendsForward:Ce}},h=["_l","_r"].map((ce,de)=>l(["upperleg"+ce,"lowerleg"+ce,"foot"+ce],J3.map(([ye,je,Ce,Qe,St])=>c(ye+ce,"foot"+ce,je,Ce,Qe,St)),Q3,de?-1:1,1)),u=["_l","_r"].map((ce,de)=>l(["upperarm"+ce,"lowerarm"+ce,"hand"+ce],[c("hand"+ce,"hand"+ce,(de?-1:1)*.025,-.03,.025,.03),c("middle_01"+ce,"middle_01"+ce,0,0,0,.016),c("middle_03"+ce,"middle_03"+ce,(de?-1:1)*.004,-.014,.006,.009)],$3,de?-1:1,-1)),d=eM.map(([ce,de,ye,je,Ce])=>({...c(ce,ce,de,ye,je,Ce),offset:he()})),p=s[o("hip")],m=new Map,b=he(),f=[p,...[...h,...u].flatMap(ce=>[ce.upper,ce.lower,ce.end])].map(ce=>({b:ce,q:ce.quaternion.clone()})),w=he(),M=[he(),he()],_=he();let S=!1;function y(){if(S){for(const{b:ce,q:de}of f)ce.quaternion.copy(de);p.position.copy(w),M.forEach((ce,de)=>t[de].copy(ce)),n.copy(_),S=!1}}function R(){if(!S){for(const{b:ce,q:de}of f)de.copy(ce.quaternion);w.copy(p.position),M.forEach((ce,de)=>ce.copy(t[de])),_.copy(n),S=!0}}const C=he(),v=he(),x=he(),T=he();function D(ce,de,ye){for(const{offset:je,r:Ce}of de)if(ce.depth(C.copy(je).add(ye),Ce)>.0015)return!1;return!0}function L(ce,de,ye,je,Ce){let Qe=!1;for(let St=0;St<6;St++){let Lt=!1;for(const{offset:G,r:A}of de)v.copy(C.copy(G).add(ye)),ce.confine(C,A,je)&&(C.sub(v),Ce&&(C.y=Ol(0,C.y)),!(C.lengthSq()<1e-10)&&(ye.add(C),Lt=Qe=!0));if(!Lt)break}return Qe||je.clear(),Qe}function P(ce,de,ye,je,Ce,Qe){Qe>0&&je.lengthSq()<Ce.lengthSq()&&(T.copy(je).lerp(Ce,Qe),T.lengthSq()>Bl**2&&D(ce,de,x.copy(ye).add(T))&&je.copy(T)),Ce.copy(je)}const N=he(),U=he(),Y=he(),F=he(),Q=he(),ie=he(),se=he(),ge=he(),we=he(),V=he(),X=he(),O=he(),W=new yn,q=new yn,ae=new yn,re=new yn;function Ee(ce,de,ye){W.setFromUnitVectors(de.normalize(),ye.normalize()),ce.getWorldQuaternion(q).premultiply(W),ce.parent.getWorldQuaternion(ae),ce.quaternion.copy(ae.invert()).multiply(q),ce.updateMatrixWorld(!0)}function qe(ce,de){let ye=0;for(const[je,Ce]of de.joints)ye+=ce.depth(V.copy(Q).lerp(ie,je),Ce);return ye}function z(ce,de,ye,je,Ce,Qe,St){const{upper:Lt,lower:G,end:A,tips:ee,shift:ue}=de;N.setFromMatrixPosition(Lt.matrixWorld),U.setFromMatrixPosition(G.matrixWorld),Y.setFromMatrixPosition(A.matrixWorld);for(const Be of ee)Be.offset.copy(Be.point).applyMatrix4(Be.bone.matrixWorld).sub(Y);F.copy(N),X.copy(Y),je&&X.sub(ye),ie.copy(X),L(ce,ee,ie,de.sides),O.copy(ie).sub(X),P(ce,ee,X,O,ue,Ce),ie.copy(X).add(O);const me=de.l1+de.l2-.003,ve=.17;se.copy(ie).sub(F);let Pe=se.length();(Pe>me||Pe<ve)&&(Pe=K3(me,Ol(ve,Pe)),se.setLength(Pe),ie.copy(F).add(se));const He=ie.distanceToSquared(Y)<Bl**2;if(He)Q.copy(U);else{se.normalize(),we.copy(Y).sub(N).normalize(),ge.copy(U).sub(N),ge.addScaledVector(we,-ge.dot(we)),ge.lengthSq()<4e-4&&ge.copy(Qe).multiplyScalar(de.bendsForward),ge.applyQuaternion(W.setFromUnitVectors(we,se)),ge.addScaledVector(se,-ge.dot(se)).normalize();const Be=(de.l1**2-de.l2**2+Pe*Pe)/(2*Pe),ot=Y3(Ol(0,de.l1**2-Be*Be));Q.copy(F).addScaledVector(se,Be).addScaledVector(ge,ot)}let Ke=qe(ce,de),Fe=0;const Ae=de.twist*Ce;if(Ke>.002||Math.abs(Ae)>.01){se.copy(ie).sub(F).normalize();const Be=Q.clone().sub(F).dot(se),ot=F.clone().addScaledVector(se,Be),nt=Q.clone().sub(ot),Xe=se.clone().cross(nt),_t=De=>{Q.copy(ot).addScaledVector(nt,vf(De)).addScaledVector(Xe,xf(De))};let ne=1/0;const ze=(De,$e)=>{_t(De);const Ne=qe(ce,de),Re=Ne+$e+Math.abs(De)*.002+Math.abs(De-Ae)*.002;return Re<ne&&(ne=Re,Fe=De,Ke=Ne),Ne<.002};if(!ze(Ae,0)){for(const De of iM)ze(Ae+De,0);if(Ke>yf)for(const De of sM)ze(De,yf)}_t(Fe)}return de.twist=Fe,He&&!Fe?(St&&St.add(ye),Ke):(R(),St&&St.add(ie).sub(Y).add(ye),A.getWorldQuaternion(re),Ee(Lt,we.copy(U).sub(N),ge.copy(Q).sub(F)),U.setFromMatrixPosition(G.matrixWorld),Y.setFromMatrixPosition(A.matrixWorld),Ee(G,we.copy(Y).sub(U),ge.copy(ie).sub(U)),G.getWorldQuaternion(ae),A.quaternion.copy(ae.invert()).multiply(re),A.updateMatrixWorld(!0),Ke)}function Me(ce,de,ye,je){const Ce=de||!(ce>0)?0:Z3(-ce*tM);if(de){b.setScalar(0);for(const G of[...h,...u])G.shift.setScalar(0),G.twist=0,G.sides.clear();m.clear()}if(!je.solids.length){b.setScalar(0);for(const G of[...h,...u])G.shift.setScalar(0),G.twist=0;return}const Qe=he(xf(e.rotation.y),0,vf(e.rotation.y));for(const G of d)G.offset.copy(G.point).applyMatrix4(G.bone.matrixWorld);const St=he();L(je,d,St,m,!0),St.clampLength(0,nM),P(je,d,he(),St,b,Ce);const Lt=!ye||ye.mode==="ground"||ye.mode==="land";St.lengthSq()>Bl**2&&(R(),p.parent.getWorldQuaternion(ae),p.position.add(C.copy(St).applyQuaternion(ae.invert())),n.add(St),e.updateMatrixWorld(!0)),h.forEach((G,A)=>z(je,G,St,Lt,Ce,Qe,t[A])),u.forEach(G=>z(je,G,St,!1,Ce,Qe)),S&&e.updateMatrixWorld(!0)}return{apply:Me,restore:y}}const Wo=()=>new yn,qs=(i,e,t)=>Wo().setFromEuler(new Ci(i,e,t,"YXZ")),aa=.52,Vh=.13,Gh=-.2,Kp=(Vh-Gh)/aa;function rM(i,e){const t=i,n=t-e;if(t<0)return{dz:.096*Z(t)-.05*(1-Le(t)),sole:.096*Le(t)-.05*Z(t)};let s=.129*(1-Le(t))+.065*Z(t)+.044*(1-Le(n))+.031*Z(n);.045*Z(n)>.018*Le(n)&&(s+=Math.hypot(.045,.018)-.045*Le(n)-.018*Z(n));const r=.065*Le(t)+.129*Z(t)+.031*Le(n)+.044*Z(n)+ke(0,.045*Z(n)-.018*Le(n));return{dz:s,sole:r}}const Fn=(i,e={})=>({x:i*.12,z:0,lift:0,yaw:i*.16,pitch:0,bend:0,knee:.17,...e}),Cn=(i={})=>({up:-.15,out:.33,cross:.17,elbow:.36,wrist:0,fist:.25,point:0,twist:0,thumb:null,shrug:0,roll:0,straight:0,...i});function Ki(){return{cx:0,cy:0,cz:-.02,hip:[.03,0,0],chest:[.03,0,0],neck:[.06,0,0],head:[.02,0,0],spin:0,lean:0,travel:0,legs:[Fn(1),Fn(-1)],arms:[Cn(),Cn()]}}function oM(i){const e=Ki(),t=E(0,.4,i);return e.cx=.03,e.head=[.38*t,-.12,.05],e.neck=[.15*t,-.06,0],e.chest=[.06,-.1,.03],e.legs=[Fn(1,{x:.15,yaw:.35}),Fn(-1,{x:-.05,z:.05,pitch:.45,bend:.3,yaw:-.1,knee:-.1})],e.arms=[Cn({up:-.25,out:.75,elbow:.42,wrist:.2,fist:.15}),Cn({up:2.01,out:-.27,cross:-1.21,elbow:1.95,wrist:-.12,fist:.15})],e}function Mf(i){const e=Ki(),t=Math.floor(i/aa),n=i/aa%1,s=E(0,1,n),r=t%2?1:-1;return e.legs=[1,-1].map(o=>{const a=o===r,c=a?I(Vh,Gh,n):I(Gh,Vh,n),l=a?E(.9,1,n):1-E(.85,1,n);return Fn(o,{x:o*.09,z:c,yaw:o*.06,pitch:I(0,.95,l),bend:I(0,.75,l),lift:a?0:.012*Z(Oe*n),knee:o*(a?.05:.3)})}),e.travel=Kp,e.cy=-.035-.012*Z(Oe*n),e.hip=[.02,.05*r*(1-2*s),.02*Z(Oe*n)],e.chest=[.12,-.03*r,0],e.neck=[.02,0,0],e.head=[-.05,.1*Z(i*1.3),.04*Z(Oe*n)],e.arms=[1,-1].map(o=>Cn({up:.1+.12*o*r*(1-2*s),out:.42,elbow:1.05,cross:.3,wrist:.2,fist:.35})),e}const Yp=1;function Wh(i){const e=Ki(),t=Yp,n=E(0,t,i);e.spin=i<t?3*Oe*n:0;const s=E(0,.12,i)-E(t,t+.2,i);return e.cy=.02*s,e.legs=[Fn(1,{x:.04,pitch:.9*s,bend:.6*s,yaw:.05}),Fn(-1,{x:-.06,z:-.05,lift:.06*s,pitch:.7*s,bend:.4*s,knee:-.6*s})],e.arms=[1,-1].map(()=>Cn({up:I(-.15,.5,s),out:I(.33,.2,s),elbow:I(.36,1.6,s),cross:I(.17,.5,s),fist:.7})),e.head=[.05,0,0],e}function aM(i){const e=Ki(),t=E(.05,.3,i)-E(1.55,1.8,i);return e.legs=[1,-1].map(n=>Fn(n,{x:n*.07,yaw:n*.05,pitch:1.25*t,bend:1.15*t,knee:-n*.25*t})),e.cy=.01*t,e.chest=[.02,0,0],e.head=[-.08*t,.25*t,-.08*t],e.arms=[1,-1].map(()=>Cn({up:-.1,out:I(.33,.62,t),elbow:.5,fist:.4})),e}function cM(i){const e=Ki(),t=E(.05,.18,i)-E(.32,.5,i),n=E(.45,.65,i);return e.cx=.04,e.legs=[Fn(1,{x:.12,yaw:.2,pitch:.15*t,bend:.1*t}),Fn(-1,{x:-.17,z:I(0,.42,t),lift:.38*t,pitch:-.3*t,yaw:-.25,knee:-.2})],e.hip=[I(.03,-.12,t),-.1*t,.05*t],e.chest=[I(.03,-.05,t)-.06*n,-.08*n,.06*n],e.head=[-.25*n,-.2*n,.05*n],e.arms=[Cn({up:I(-.15,.3,t),out:I(.33,.9,ke(t,n)),elbow:I(.36,1.9,n),cross:I(.17,.7,n),fist:.5}),Cn({up:I(I(-.15,.6,t),2.7,n),out:I(.33,.55,n),elbow:I(.36,.44,n),cross:I(.17,-.1,n),fist:.9,point:n})],e}function lM(i){const e=Ki(),t=E(.1,.7,i)-E(1.55,2.05,i);return e.lean=.62*t,e.legs=[1,-1].map(n=>Fn(n,{x:n*.1,yaw:n*.04,knee:n*.02})),e.chest=[-.05*t,0,0],e.head=[-.12*t,0,0],e.arms=[1,-1].map(()=>Cn({up:-.25,out:.3,elbow:.4,fist:.3})),e}const jh=.5;function Zp(i,e=0,t=0){const n=Ki(),s=i/jh,r=Z(Oe*s),o=Je(Le(Oe*s)),a=.02+e*.03;return n.cx=.075*r,n.cy=-.045-a*(1-o)-e*.02,n.legs=[1,-1].map(c=>{const l=kt(-c*r);return Fn(c,{x:c*.075,yaw:c*.1,pitch:.55*l,bend:.4*l,knee:-c*.4*l+.08})}),n.hip=[.06+.03*e,.12*r,-.24*r],n.chest=[.03,-.08*r,.16*r],n.neck=[.04,0,.06*r],n.head=[.03+.05*t*Z(Oe*s/4),.1*r+.1*t*Le(Oe*s/4),.14*r],n.arms=[1,-1].map(()=>Cn({up:.91,out:3.39,cross:1.76,elbow:-1.18,wrist:-.31,fist:.1})),n}const hM=i=>Zp(i),uM=i=>Zp(i,1,1),dM=[.75,1.15,1.55];function fM(i){const e=Ki(),t=E(.1,.45,i)-E(2.05,2.45,i),n=dM.reduce((o,a)=>ke(o,i>=a?Math.exp(-(i-a)*14):0),0)*t,s=1.15*t;e.legs=[Fn(1,{x:I(.12,.13,t),z:I(0,-.05,t),yaw:.16+s*.75}),Fn(-1,{x:I(-.12,-.11,t),z:I(0,.05,t),yaw:-.16+s*.6})],e.hip=[.03,s*.85,0],e.chest=[.03-.03*n,s,0],e.neck=[.04,s*.55,0],e.head=[.02-.02*n,.12*t,0];const r={up:1.68,out:1.31,cross:.11,elbow:-.05,wrist:.47,twist:.63};return e.arms=[Cn({up:I(-.15,-.3,t),out:I(.33,.22,t),elbow:I(.36,.55,t),cross:.1,fist:.45}),Cn({up:I(-.15,r.up,t)+.15*n,out:I(.33,r.out,t),cross:I(.17,r.cross,t),elbow:I(.36,r.elbow,t)+.08*n,wrist:I(0,r.wrist,t)+.25*n,fist:I(.25,1,t),point:t,twist:r.twist*t,thumb:I(.075,-.2,t)})],e}const xr={waveUp:{up:4.22,out:1.8,cross:.69,elbow:-1.37,wrist:.9,twist:-2.69,fist:.05},waveSwing:{up:-.34,out:-.16,cross:.18,elbow:.29,wrist:-.11,twist:-.05},heart:{up:2.5,out:.01,cross:-1.32,elbow:2.02,wrist:2,twist:1.82,fist:.35,point:.65,thumb:.65,shrug:.45},guard:{up:.6,out:1.07,cross:1.5,elbow:1.7,wrist:.02,twist:-1.87,fist:1,straight:1,roll:1.26},guardL:{up:1.02,out:.11,cross:.07,elbow:2.82,wrist:-.09,twist:1.83,fist:1,straight:1,roll:2.71},punchR:{up:2.92,out:1.47,cross:1.52,elbow:-.87,wrist:.39,twist:.23,fist:1,straight:1,roll:1.81},punchL:{up:2.86,out:1.37,cross:1.2,elbow:.51,wrist:.45,twist:1.05,fist:1,straight:1,roll:3.29}};function pM(i){const e=Ki(),t=E(.05,.35,i)-E(2.2,2.5,i),n=Z(It*i/.55)*E(.25,.45,i)*t;e.cx=-.03*t,e.legs=[Fn(1,{x:.14,yaw:.2,pitch:.25*t,bend:.2*t,knee:-.1}),Fn(-1,{x:-.11})],e.hip=[.03,-.05*t,.06*t],e.chest=[.02,.05*t,-.04*t],e.head=[.02,.08*t,.1*t+.03*n];const s=xr.waveUp,r=xr.waveSwing;return e.arms=[Cn(),Cn({up:I(-.15,s.up,t)+r.up*n,out:I(.33,s.out,t)+r.out*n,cross:I(.17,s.cross,t)+r.cross*n,elbow:I(.36,s.elbow,t)+r.elbow*n,wrist:s.wrist*t+r.wrist*n,twist:s.twist*t+r.twist*n,fist:I(.25,s.fist,t)})],e}function mM(i){const e=Ki(),t=E(.05,.45,i)-E(2.85,3.2,i),n=Z(Oe*i/.8)*t;e.cx=.03*n,e.legs=[1,-1].map(r=>Fn(r,{x:r*.1,yaw:r*.12,pitch:.25*kt(-r*n),bend:.2*kt(-r*n)})),e.hip=[.03,0,-.06*n],e.chest=[.02-.04*t,0,.05*n],e.head=[.02-.06*t,.05*n,.14*n];const s=xr.heart;return e.arms=[1,-1].map(()=>Cn({...s,up:I(-.15,s.up,t),out:I(.33,s.out,t),cross:I(.17,s.cross,t),elbow:I(.36,s.elbow,t),wrist:s.wrist*t,twist:s.twist*t,fist:I(.25,s.fist,t),point:s.point*t,thumb:I(.075,s.thumb,t),shrug:s.shrug*t})),e}const gM=[.6,1.05,2.25],bM=[1.45,2.6],Sf=(i,e)=>E(e,e+.08,i)-E(e+.14,e+.32,i);function _M(i){const e=Ki(),t=gM.reduce((o,a)=>ke(o,Sf(i,a)),0),n=bM.reduce((o,a)=>ke(o,Sf(i,a)),0),s=Je(Z(Oe*i/.32)),r=-.38-.12*t+.6*n;return e.cy=-.06+.022*s,e.cz=-.02+.04*t+.05*n,e.legs=[Fn(1,{x:.13,z:.13,yaw:.25,pitch:.1+.15*n,bend:.1,knee:.25}),Fn(-1,{x:-.13,z:-.12,yaw:-.45+.35*n,pitch:.25+.4*n,bend:.2+.3*n,knee:.3})],e.hip=[.06,r*.7,0],e.chest=[.12+.04*n,r,0],e.neck=[.1,r*.5,0],e.head=[.12,-r*.3,0],e.arms=[fo(Cn(xr.guardL),Cn(xr.punchL),t),fo(Cn(xr.guard),Cn(xr.punchR),n)],e}const wf=[{id:"moonwalk",label:"Moonwalk",steps:[[oM,1.6],[Mf,aa*8],[Wh,1.3],[aM,1.9],[cM,1.5],[lM,2.2],[Mf,aa*8],[Wh,1.3]]},{id:"sway",label:"Hip sway",steps:[[hM,jh*16],[uM,jh*16]]},{id:"gun",label:"Finger gun",steps:[[fM,2.8]]},{id:"wave",label:"Wave",steps:[[pM,2.7]]},{id:"heart",label:"Heart",steps:[[mM,3.4]]},{id:"box",label:"Boxing",steps:[[_M,3.2]]}].map(i=>({...i,length:i.steps.reduce((e,[,t])=>e+t,0)})),Ef=.22;function fo(i,e,t){if(t<=0)return i;if(t>=1)return e;if(typeof i=="number")return I(i,e,t);if(i==null||e==null)return t<.5?i:e;if(Array.isArray(i))return i.map((s,r)=>fo(s,e[r],t));const n={};for(const s in i)n[s]=fo(i[s],e[s],t);return n}function Tf({steps:i,length:e},t){const n=Math.floor(t/e);let s=t-n*e;for(let r=0;r<i.length;r++){const[o,a]=i[r];if(s<a||r===i.length-1){let c=o(s);if(s>a-Ef){const[l]=i[(r+1)%i.length];c=fo(c,l(0),E(a-Ef,a,s))}return{spec:c,move:o,u:s,key:n*i.length+r}}s-=a}}function Jp(i){const{joints:e,legs:t,pose:n}=i,s=Object.values(e),r=s.map(M=>M.b.quaternion.clone()),o=he();let a=0,c=0,l=!1,h=0,u=0,d=-1,p=!1,m=wf[0],b=null,g=null;function f(M){const _=L=>qs(0,M.spin,0).multiply(L),S=he(0,0,-.05),y=Wo().setFromAxisAngle(he(1,0,0),M.lean),R=L=>L.sub(S).applyQuaternion(y).add(S).applyAxisAngle(qt,M.spin),C=L=>_(y.clone().multiply(L)),v=R(he(M.cx,.923+M.cy,M.cz)),x=C(qs(...M.hip));e.hip.b.position.copy(v),n("hip",x);for(const[L,P]of t.entries()){const N=M.legs[L],{dz:U,sole:Y}=rM(N.pitch,N.bend),Q=he(N.x+Z(N.yaw)*U,Y+N.lift,N.z+Le(N.yaw)*U).applyAxisAngle(qt,M.spin),ie=P.socket.clone().applyQuaternion(x).add(v);P.solve(ie,Q,M.spin+N.yaw,N.pitch,N.bend,N.knee+M.spin)}const T=C(qs(...M.chest)),D=L=>C(qs(...M.hip.map((P,N)=>I(P,M.chest[N],L))));n("spine_01",D(.4)),n("spine_02",D(.75)),n("spine_03",T),n("neck",C(qs(...M.neck))),n("head",C(qs(...M.head)));for(const[L,P]of t.entries()){const N=P.side,U=N>0?"_l":"_r",Y=M.arms[L],F=(ge,we,V)=>T.clone().multiply(qs(-ge,-N*V,N*(we-Oe*.25)));n("shoulder"+U,T.clone().multiply(qs(0,-N*.048,N*(Y.shrug-.038)))),n("upperarm"+U,F(Y.up,Y.out,Y.cross));const Q=(ge,we)=>we?ge.multiply(Wo().setFromAxisAngle(qt,N*we)):ge,ie=Q(F(Y.up+Y.elbow-.436,Y.out-.14,Y.cross),Y.twist*.6),se=Q(F(Y.up+Y.elbow+Y.wrist-.436,Y.out-.2,Y.cross+.095),Y.twist);if(Y.straight&&se.slerp(ie,Y.straight),Y.roll){const ge=e["hand"+U].p.clone().sub(e["lowerarm"+U].p).normalize().applyQuaternion(ie),we=Wo().setFromAxisAngle(ge,N*Y.roll);ie.premultiply(we),se.premultiply(we)}n("lowerarm"+U,ie),n("hand"+U,se);for(const ge of["index","middle","ring","pinky","thumb"]){const we=ge==="index"?I(Y.fist,.04,Y.point):ge==="thumb"?Y.thumb??Y.fist*.3:Y.fist;for(let V=1;V<=3;V++){const{b:X,local:O}=e[ge+"_0"+V+U];X.quaternion.copy(O).multiply(Wo().setFromAxisAngle(oi,we*[0,.52,1.15,.639][V]))}}}}function w(M,_,S,y){if((y||!_||S>Kp+1.5)&&(l=!1),a=y?0:kt(a+(l?M:-M)/.35),l||(u=0),w.turned=p,p=!1,a<=0)return c=h=0,d=-1,!1;c+=M,s.forEach((x,T)=>r[T].copy(x.b.quaternion)),o.copy(e.hip.b.position);let{spec:R}=Tf(m,c);b&&c<.3?R=fo(b,R,E(0,.3,c)):b=null,g=R;const C=Tf(m,c+ke(M,1/60));l&&C.move===Wh&&C.u>=Yp&&d!==C.key&&(d=C.key,u=Oe),f(R);const v=E(0,1,a);return h=l?R.travel*v:0,v<1&&(s.forEach((x,T)=>x.b.quaternion.copy(r[T].slerp(x.b.quaternion,v))),e.hip.b.position.lerpVectors(o,e.hip.b.position,v)),!0}return w.toggle=()=>(l=!l,l),w.play=M=>{const _=wf.find(S=>S.id===M);if(!_){l=!1;return}b=l&&a>0?g:null,m=_,c=0,d=-1,u=0,l=!0},Object.defineProperty(w,"current",{get:()=>l?m.id:null}),w.flip=()=>{const M=u;return u=0,p=M!==0,M},w.turned=!1,Object.defineProperty(w,"active",{get:()=>l}),Object.defineProperty(w,"travel",{get:()=>h}),w}const ti=i=>({value:i});function xM(i,e,t,n=null){const s=Vv(i);e.scan=ti(s.source.material.map);const r=s.finish(y3(e,t.portrait,t.accent),n??g3(s,t));t.accent&&yM(r,t.accent),r.castShadow=!0,r.customDepthMaterial=zp(e);const o=[1,-1].map(a=>{const{p:c,w:l}=t3(s,a),h=[];for(let u=0;u<l.length;u+=2){const d=s.index[l[u]],p=c.clone().multiplyScalar(.001).applyMatrix4(r.skeleton.boneInverses[d]);h.push({point:p,bone:s.bones[d],weight:l[u+1]})}return h});return{actor:r,bones:s.bones,bind:s.bind,exits:o}}const vM=[60,222,211];function yM(i,e){const t=i.geometry.getAttribute("pigment").array,n=[e>>16,e>>8&255,e&255].map(r=>r/255),s=[];for(let r=0;r<t.length;r+=4)vM.every((o,a)=>Math.abs(t[r+a]*255-o)<.5)&&(s.push(r),t.set(n,r));i.userData.accent={at:s,own:n}}function MM(i,e={},t={},n=null){const s=new Wi;s.name="Rook",s.add(i.scene),t.height&&i.scene.scale.setScalar(t.height);const r={sun:ti(new te(.26,.225,-.94).normalize()),paint:ti(1),wind:ti(.65),night:ti(0),lit:ti(1),time:ti(0),...e,art:ti(b3()),twill:ti(_3()),look:ti(new Wt),motion:ti(new Wt),recognition:ti(new te),flow:ti(new te),curlLag:ti(new te),damp:ti(new wt(-1e4,0))},{actor:o,bones:a,bind:c,exits:l}=xM(i,r,t,n);qp.add(o);const h=[new te,new te],u=new te,d={bones:a,bind:c},p=Lp({table:d,root:s,uniforms:r,feet:h,eyes:u}),m=Jp(d.rig),b=Op(d,s),g=jp(a),f=Sp(),w=Xp({table:d,root:s,feet:h,eyes:u}),M=[new te,new te],_=new te,S=new te,y=new te(0,1,0);let R;const C={root:s,update:L,wear:T,feet:h,eyes:u,wrists:M,action:null,limits:null,wallContacts:Wp(d),cadence:xu,pace:g.pace,get outfit(){return v},toggleDance:m.toggle,playDance:m.play,get danceName(){return m.current},get dancing(){return m.active},get travel(){return m.travel},flipDance:m.flip,pattern:D};let v=ri,x=null;function T(P){if(typeof P=="string"&&(P=Vy(P)),P||=ri,P===v)return;const N=o.geometry.getAttribute("pigment");x??=N.array.slice(),Jy(N.array,x,o.userData.parts,P);const U=o.userData.accent;if(U)for(const Y of U.at)N.array.set(U.own,Y);N.needsUpdate=!0,P.trousers!==v.trousers&&x3(r.twill.value,P),v=P}function D(){s.updateMatrixWorld(!0);const P=a.find(U=>!U.parent?.isBone),N=s.matrixWorld.clone().invert().multiply(P.parent.matrixWorld);return x??=o.geometry.getAttribute("pigment").array.slice(),{mesh:o,bones:a,bind:c,exits:l,uniforms:r,hang:N,cut:x,parts:o.userData.parts,accent:o.userData.accent}}function L(P,N,U,Y,F){C.action=F,F=f(F,N,Y),w.restore(),g.restore(),p(P,N,U,Y,F);const Q=m(N,!F||F.mode==="ground",U,Y);Q&&s.updateMatrixWorld(!0),b(N,Y,r.curlLag.value);const ie=Q&&!m.travel;g.apply(P,N,Y,F,h.stunt||(m.turned?"turn":ie?"dance":null))&&s.updateMatrixWorld(!0);const se=F?.velocity||_.set(0,0,U).applyAxisAngle(y,s.rotation.y);S.lerp(se,Y?1:1-Math.exp(-N*13)),r.flow.value.copy(S).applyAxisAngle(y,-s.rotation.y);for(let ge=0;ge<2;ge++){M[ge].setScalar(0);for(const{point:we,bone:V,weight:X}of l[ge])M[ge].addScaledVector(_.copy(we).applyMatrix4(V.matrixWorld),X)}h.stroke=0,(F?.mode==="swim"||R?.active||Y&&R)&&(R??=Gp(s,a,h,r),R.update(P,N,Y,F))}return C}const SM=`
uniform vec2 mist;
vec3 air(vec3 rgb, vec3 worldPoint){
  vec3 rayB = worldPoint - cameraPosition;
  float reachB = length(rayB);
  rayB *= 1./max(.025,reachB);
  vec2 azB = rayB.xz*inversesqrt(dot(rayB.xz,rayB.xz)+.00001);
  float westB = dot(azB,normalize(sun.xz))*smoothstep(.025,.682,length(rayB.xz));
  float forwardB = clamp(westB*.5+.5,0.,1.);
  float sunsetB = pow(forwardB,4.);
  float haloB = pow(max(0.,dot(rayB,normalize(vec3(sun.x,.115,sun.z)))),9.);
  float roofB = smoothstep(-21.,34.,min(worldPoint.y,(worldPoint.y+cameraPosition.y)*.5));
  float lowerB = 1.-smoothstep(-25.,5.,worldPoint.y);
  // A vertical drop through a canyon sees a thinner column of dusty
  // air than a horizontal view spanning the same distance.
  float deckB = smoothstep(24.,287.,cameraPosition.y);
  // Distance is painted as flats. Past the nearest rows every block is
  // one of a few tones, lit, roof or shade, and each row back is a
  // step flatter and a step deeper in the air than the row in front.
  // The step is taken on the map, so a tower is one flat from its foot
  // to its crown. A share of the lit windows stays as sparkle.
  float shelfB = 0.;
  if(mist.x>.001){
    float planB = length(worldPoint.xz-cameraPosition.xz);
    float rowB = log2(max(planB,1.)/mix(100.,190.,deckB))*1.5;
    float backB = floor(rowB);
    shelfB = clamp((backB+smoothstep(.78,1.,rowB-backB))*.2,0.,1.);
  }
  if(shelfB>.001){
    float topB = max(rgb.r,max(rgb.g,rgb.b));
    // A far row stands in the open light whatever shade the viewer is in.
    float lateB = mix(night,mist.y,shelfB);
    vec3 shadeFlatB = mix(vec3(.47,.37,.72),vec3(.07,.09,.235),lateB);
    vec3 litFlatB = vec3(1.02,.70,.52);
    #ifdef FACETS
      // The flat a block takes comes from which way its wall faces, not
      // from what is drawn on it, so a wall of windows is one tone.
      vec3 faceB = cross(dFdx(worldPoint),dFdy(worldPoint));
      faceB *= inversesqrt(dot(faceB,faceB)+1e-12);
      float levelB = smoothstep(.5,.8,abs(faceB.y));
      float sunnyB = smoothstep(.0,.28,dot(faceB,normalize(sun)))*(1.-lateB);
      vec3 roofFlatB = mix(shadeFlatB*.8,shadeFlatB*1.22+vec3(.1,.03,0.)*(1.-lateB),smoothstep(.2,.55,topB));
      vec3 flatB = mix(mix(shadeFlatB,litFlatB,sunnyB),roofFlatB,levelB);
    #else
      // Where the air is worked out at the corners of a shape there is
      // no wall to read, and the colour itself says lit or shade.
      vec3 flatB = mix(shadeFlatB,litFlatB,smoothstep(-.06,.2,rgb.r-rgb.b+.35*(topB-.7))*(1.-lateB));
    #endif
    vec3 cellB = floor(worldPoint*vec3(.17,.31,.17));
    float pickB = fract(sin(dot(cellB,vec3(12.9898,78.233,37.719)))*43758.5453);
    float sparkB = smoothstep(.95,1.4,topB)*step(pickB,mix(.34,1.,lateB));
    rgb = mix(rgb,flatB,mix(.9,.6,lateB)*mist.x*pow(shelfB,.7)*(1.-sparkB));
  }
  float towerB = deckB*(1.-smoothstep(1080.,2850.,reachB));
  float diveB = smoothstep(.13,.92,-rayB.y);
  float columnB = max(0.,reachB-4.5)*(1.-.475*smoothstep(.41,1.,-rayB.y));
  float distanceB = columnB*(1.-towerB*(.41+.24*diveB));
  float horizonB = smoothstep(42.,510.,reachB);
  float depthB=distanceB*(.00357+lowerB*.00228+sunsetB*.00104)/(1.+distanceB*.00129);
  float hazeB = 1.-exp(-depthB*(1.-.235*towerB));
  hazeB = 1.-(1.-hazeB)*(1.-.55*mist.x*shelfB*sqrt(shelfB));
  float acrossB=smoothstep(-.46,.64,rayB.x);
  vec3 eastB = mix(vec3(.286,.483,.628),vec3(.383,.36,.639),acrossB);
  vec3 glowB = mix(eastB,vec3(.72,.42,.496),sunsetB);
  glowB = mix(glowB, vec3(.877,.48,.546),sunsetB*roofB);
  glowB = mix(glowB,vec3(.54,.629,.825)+vec3(.42,.045,-.16)*sunsetB,horizonB*(.55+.42*roofB));
  glowB = mix(glowB, mix(vec3(.256,.4,.547),vec3(.407,.307,.524),acrossB),lowerB*.57);
  glowB += vec3(.202,.174,.133)*haloB*(.25+roofB*.75);
  vec3 darkB = mix(vec3(.095,.102,.249),vec3(.235,.208,.45),roofB);
  darkB += vec3(.28,.105,.024)*haloB;
  vec3 fogB = mix(glowB,darkB,night);
  // From the observation deck the open air above a roof is clear.
  // Pools of cold light gather between the rows below. Separate the
  // illuminated upper stories from those pools, even a mile away.
  float layerB = smoothstep(-36.,345.,worldPoint.y+.155*reachB);
  float rakeB = smoothstep(.27,.99,westB);
  vec3 inkB = mix(vec3(.072,.139,.335),vec3(.172,.107,.295),acrossB);
  vec3 highB = mix(vec3(.274,.486,.742),vec3(.501,.347,.632),acrossB);
  vec3 shadeB = mix(inkB,highB,.12+.85*layerB);
  vec3 rimB = mix(vec3(.203,.132,.315),vec3(.814,.325,.418),layerB);
  vec3 sunsetAirB = mix(shadeB,rimB,rakeB);
  sunsetAirB += vec3(.366,.196,.067)*haloB*(.14+.86*layerB);
  vec3 indigoB = mix(vec3(.044,.061,.194),vec3(.12,.158,.375),layerB);
  indigoB += vec3(.223,.071,.041)*haloB;
  fogB=mix(fogB,mix(sunsetAirB,indigoB,night),deckB*(1.-smoothstep(1170.,2670.,reachB)));
  float glimmerB=smoothstep(.45,1.31,max(rgb.r,max(rgb.g,rgb.b)));
  float preserveB=.17*clamp(max(rgb.r,max(rgb.g,rgb.b))-1.,0.,1.);
  preserveB+=glimmerB*towerB*(.295+.35*night);
  vec3 washedB = mix(rgb,fogB,hazeB*(1.-preserveB));
  // Seen from above, the streets sink into a flat mist of rose and
  // blue and only the roofs and upper stories stay drawn.
  if(mist.x>0.){
    float dropB = max(0.,cameraPosition.y-worldPoint.y);
    float sunkB = mist.x*.7*(1.-exp(-dropB*.011))*exp(-max(0.,worldPoint.y+21.)*.029);
    vec3 mistB = mix(mix(vec3(.37,.41,.80),vec3(.72,.42,.64),forwardB),vec3(.065,.10,.30),night);
    washedB = mix(washedB,mistB,sunkB*(1.-min(1.,preserveB+.5*glimmerB)));
  }
  // Against the light each row of buildings is a paler, flatter shape
  // than the one in front, until the last burns out into the sky.
  // Only the shaded side fades. A lit cornice keeps its gold.
  vec3 burntB = washedB;
  if(mist.x>0.){
    float burnB = mist.x*sunsetB*(1.-night)*(1.-exp(-max(0.,reachB-30.)*.0026));
    float shadedB = 1.-smoothstep(.3,.62,max(washedB.r,max(washedB.g,washedB.b)));
    vec3 emberB = mix(vec3(.80,.47,.60),vec3(1.06,.68,.55),haloB);
    burntB = mix(washedB,emberB,.66*burnB*shadedB*(1.-min(1.,preserveB)));
  }
  return burntB;
}
`,Ti=i=>({value:i}),Ms=()=>new te;function Af(i){return!!i?.scene?.getObjectByName("spider-native")}const wM=`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 pigment;
varying vec3 vNormal, vToEye;
varying vec2 vUv;
void main(){
  vUv=uv;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 world=modelMatrix*vec4(transformed,1.);
  vNormal=normalize(mat3(modelMatrix)*objectNormal);
  vToEye=world.xyz-cameraPosition;
  gl_Position=projectionMatrix*viewMatrix*world;
}`,EM=`
uniform vec3 sun;
uniform float night, lit;
uniform sampler2D map;
varying vec3 vNormal, vToEye;
varying vec2 vUv;
float sat(float a){return clamp(a,0.,1.);}
float ss(float a,float b,float v){
  float w=sat((v-a)/(b-a));
  return w*w*(3.-2.*w);
}
void main(){
  vec3 N=normalize(vNormal);
  vec3 V=normalize(vToEye);
  if(dot(V,N)<0.) N=-N;
  vec3 dye=texture2D(map,vUv).rgb;
  // The game's palette for a figure at dusk (player/layers.js): a warm
  // key on the sun side, a cool sky above, the street's bounce below.
  float diffuse=dot(sun,N);
  float sky=ss(-.63,.85,N.y);
  float cool=sat(dot(N,vec3(-.834,.503,.212)));
  float below=ss(-.23,-.81,N.y);
  float available=lit*(1.-night);
  float key=available*sat(.04+.96*diffuse);
  float lamp=(.47*sat(diffuse)+.25*ss(.57,.76,diffuse))*available;
  float soft=ss(-.42,.71,N.y)+.1*ss(.45,.78,cool);
  vec3 bounce=vec3(.048,.063,.159)*(.28*ss(.24,.31,cool+.29*N.y)+.72*cool)*(.54+.38*sky);
  vec3 duskAmbient=vec3(.006,.001,.02)+.028*soft+below*vec3(.009,.019,.052);
  vec3 low=vec3(.42,.39,.58)+vec3(.17,.14,.15)*soft;
  vec3 c=dye*(low*.94+key*.42+vec3(.43,.327,.14)*lamp)+duskAmbient+bounce;
  // The suit's edge against the painted sky, and a whisper of the city's
  // light once the sun is gone.
  float edge=1.-sat(dot(N,V));
  c+=dye*edge*.16*available;
  c+=dye*vec3(.05,.07,.12)*night*.6;
  // Alpha 0 marks the figure, as the game's own character shaders do
  // (player/layers.js): the final pass lifts the actor mask from the
  // scene buffer's alpha, keeping the speed echoes and the world's
  // occlusion terms off his body and drawing his outline instead.
  gl_FragColor=vec4(c,0.);
}`;function TM(i){return i=i.replace("void main(){",`${SM}
varying float crowdFade;
void main(){
  vec2 crowdCell=mod(floor(gl_FragCoord.xy),4.);
  if(crowdFade<mod(crowdCell.x*4.+crowdCell.y*7.,16.)/16.+1./32.)discard;`),i.replace("gl_FragColor=vec4(c,0.);",`c=air(c,cameraPosition-vToEye*.3);
  gl_FragColor=vec4(max(c,vec3(.005)),0.);`)}function AM({sun:i,night:e,lit:t},n){return n&&(n.colorSpace=ws),new Li({name:"Spider suit",uniforms:{sun:i,night:e,lit:t,map:{value:n}},vertexShader:wM,fragmentShader:EM,side:mi})}function Qp(i,e={},t={}){const n=new Wi;n.name="Spider-Man",n.add(i.scene),t.height&&i.scene.scale.setScalar(t.height);const s=i.scene.getObjectByProperty("isSkinnedMesh",!0);if(!s)throw Error("Spider pack has no skinned mesh");s.material=AM(e,s.material.map),s.name="Spider-Man",s.frustumCulled=!1,s.castShadow=!0,s.customDepthMaterial=zp(e),qp.add(s);const r={sun:Ti(Ms().set(.26,.225,-.94).normalize()),paint:Ti(1),wind:Ti(.65),night:Ti(0),lit:Ti(1),time:Ti(0),...e,look:Ti(new Wt),motion:Ti(new Wt),recognition:Ti(new te),flow:Ti(new te),curlLag:Ti(new te),damp:Ti(new wt(-1e4,0))},o=s.skeleton.bones,a=s.skeleton.boneInverses.map(L=>L.clone().invert()),c={bones:o,bind:a},l=L=>o.find(P=>P.name===L),h=["hand_l","hand_r"].map(L=>{const P=l(L);if(!P)throw Error("Spider rig has no "+L);return[{point:new te,bone:P,weight:1}]}),u=[Ms(),Ms()],d=Ms(),p=Lp({table:c,root:n,uniforms:r,feet:u,eyes:d}),m=Jp(c.rig),b=Op(c,n),g=jp(o),f=Sp(),w=Xp({table:c,root:n,feet:u,eyes:d}),M=[Ms(),Ms()],_=Ms(),S=Ms(),y=Ms().set(0,1,0);let R;const C={root:n,update:x,wear:v,feet:u,eyes:d,wrists:M,action:null,limits:null,wallContacts:Wp(c),cadence:xu,pace:g.pace,get outfit(){return null},toggleDance:m.toggle,playDance:m.play,get danceName(){return m.current},get dancing(){return m.active},get travel(){return m.travel},flipDance:m.flip,pattern:T};function v(){}function x(L,P,N,U,Y){C.action=Y,Y=f(Y,P,U),w.restore(),g.restore(),p(L,P,N,U,Y);const F=m(P,!Y||Y.mode==="ground",N,U);F&&n.updateMatrixWorld(!0),b(P,U,r.curlLag.value);const Q=F&&!m.travel;g.apply(L,P,U,Y,u.stunt||(m.turned?"turn":Q?"dance":null))&&n.updateMatrixWorld(!0);const ie=Y?.velocity||_.set(0,0,N).applyAxisAngle(y,n.rotation.y);S.lerp(ie,U?1:1-Math.exp(-P*13)),r.flow.value.copy(S).applyAxisAngle(y,-n.rotation.y);for(let se=0;se<2;se++){M[se].setScalar(0);for(const{point:ge,bone:we,weight:V}of h[se])M[se].addScaledVector(_.copy(ge).applyMatrix4(we.matrixWorld),V)}u.stroke=0,(Y?.mode==="swim"||R?.active||U&&R)&&(R??=Gp(n,o,u,r),R.update(L,P,U,Y))}function T(){n.updateMatrixWorld(!0);const L=o.find(N=>!N.parent?.isBone),P=n.matrixWorld.clone().invert().multiply(L.parent.matrixWorld);return{mesh:D(),bones:o,bind:a,exits:h,uniforms:r,hang:P,cut:null,parts:null,accent:null,kind:"spider",figureFragment:TM}}function D(){return s}if(typeof location<"u"&&location.search.includes("spiderprobe")){const L=U=>{const Y=U.quaternion;return[+Y.x.toFixed(3),+Y.y.toFixed(3),+Y.z.toFixed(3),+Y.w.toFixed(3)]},P=U=>o.find(Y=>Y.name===U),N=()=>{n.updateMatrixWorld(!0);const U=new Mt;new Mt().elements;let Y=0,F="";for(let se=0;se<o.length;se++){U.multiplyMatrices(o[se].matrixWorld,a[se]);const ge=Math.max(Math.abs(U.elements[0]-1),Math.abs(U.elements[5]-1),Math.abs(U.elements[10]-1),Math.abs(U.elements[12]),Math.abs(U.elements[13]),Math.abs(U.elements[14]));ge>Y&&(Y=ge,F=o[se].name)}const Q={},ie=s.geometry.getAttribute("skinIndex").array;for(let se=0;se<ie.length;se++)Q[o[ie[se]].name]=(Q[o[ie[se]].name]??0)+1;return{worst:+Y.toFixed(4),worstName:F,slots:Q}};window.__spider={root:n,info:()=>(n.updateMatrixWorld(!0),{engine:"movement",bones:o.length,hip:L(P("hip")),thighL:L(P("upperleg_l")),armR:L(P("upperarm_r")),hipP:[+P("hip").position.x.toFixed(3),+P("hip").position.y.toFixed(3),+P("hip").position.z.toFixed(3)]}),bindCheck:N}}return C}function RM(i){return!!i?.scene?.getObjectByName("native-person")}function CM(i,e={},t={}){const n=i.scene.getObjectByProperty("isSkinnedMesh",!0),s=n?.parent?.name??n?.name??"Native",r=Qp(i,e,t);if(r.root.name=s,typeof location<"u"&&location.search.includes("nativeprobe")){const o=i.scene.getObjectByProperty("isSkinnedMesh",!0),a=()=>{const c={},l=o.geometry.getAttribute("skinIndex").array,h=o.geometry.getAttribute("skinWeight").array,u=o.skeleton.bones.map(d=>d.name);for(let d=0;d<l.length;d++)h[d]>.01&&(c[u[l[d]]]=(c[u[l[d]]]??0)+1);return{slots:c,count:Object.keys(c).length}};window.__native={root:r.root,name:s,bindCheck:a}}return r}const $p={spider:"Spider-Man (TASM2)",gwen:"Spider-Gwen",miles:"Miles Morales","miles-fn":"Miles (Fortnite)",tam:"Tam",nia:"Nia"},em=[["Motion",["idle","walk","run","sprint","skid","perch"]],["Air",["jump","fall","dive","wallrun","swim"]],["Swing",["swing-point","swing-corner","zip"]],["Landings",["land-step","land-crouch","land-roll","land-three"]],["Dances",["dance-moonwalk","dance-sway","dance-gun","dance-wave","dance-heart","dance-box"]],["Tricks",["trick-flip","trick-back","trick-front","trick-twist","trick-barrel"]]],LM=i=>em.find(([,e])=>e.includes(i))?.[0]||"Other",Jr=document.getElementById("view"),vu=new Ox({canvas:Jr,antialias:!0});vu.setPixelRatio(Math.min(devicePixelRatio,2));const er=new V1;er.background=new Et(1053720);er.fog=new su(1053720,14,40);const po=new si(45,1,.1,120);po.position.set(2.4,1.55,3.6);const Lc=new zx(po,Jr);Lc.target.set(0,.95,0);Lc.enableDamping=!0;er.add(new I0(10335432,1712683,1.25));const tm=new dp(16773855,2.1);tm.position.set(3,5,2);er.add(tm);const PM=new eg(12,24,2766145,1844270);er.add(PM);function nm(){const i=Jr.clientWidth||Jr.parentElement.clientWidth,e=Jr.clientHeight||Jr.parentElement.clientHeight;vu.setSize(i,e,!1),po.aspect=i/Math.max(1,e),po.updateProjectionMatrix()}addEventListener("resize",nm);let _n=null,Wn=null,vr=!1;const zl=new Map,hi=i=>document.querySelector(i),Es=hi("#loading");function DM(i,e){const t=new URLSearchParams;i&&t.set("model",i),e&&t.set("anim",e),history.replaceState(null,"","#"+t.toString())}function IM(i,e,t,n,s){const r=[];for(let c=0;c<t.frames.length;c++)r.push(c/t.fps);const o=[],a=[];if(t.frames[0]?.root){const c=new te(t.frames[0].root[0],t.frames[0].root[1],t.frames[0].root[2]),l=new yn(t.frames[0].root[3],t.frames[0].root[4],t.frames[0].root[5],t.frames[0].root[6]).invert(),h=[],u=[];for(const d of t.frames){const p=new te(d.root[0],d.root[1],d.root[2]).sub(c).applyQuaternion(l),m=new yn(d.root[3],d.root[4],d.root[5],d.root[6]).multiply(l);h.push(p.x,p.y,p.z),u.push(m.x,m.y,m.z,m.w)}a.push(new Qs("__caproot__.position",r,h)),o.push(new Js("__caproot__.quaternion",r,u))}for(let c=0;c<e.names.length;c++){const l=n[e.names[c]]?.[0];if(!l)continue;const h=t.frames.map(p=>p.bones.slice(c*7,c*7+7)),u=[],d=[];for(const p of h)u.push(p[0],p[1],p[2],p[3]),d.push(p[4],p[5],p[6]);l.quaternion.x,l.quaternion.y,l.quaternion.z,l.quaternion.w,l.position.x,l.position.y,l.position.z,o.push(new Js(e.names[c]+".quaternion",r,u)),a.push(new Qs(e.names[c]+".position",r,d))}return new xc(t.name,t.duration,[...o,...a])}function kM(i){return{mode:"ground",age:0,velocity:i.feet&&i.feet[0]?i.feet[0].clone().setScalar(0):new te,hand:0,anchor:null,wall:null,support:null,grade:null,sample:null,impact:0,tension:0,dive:!1,touchdown:1/0,rise:0,crest:0,clearance:25,boundary:!1,ascent:null,hoist:null,holdDist:0,catchAge:1/0,catchSpeed:0,releaseRise:0,releaseQuality:0,move:null,moveAge:0,flow:0,releaseAge:1/0,hang:0,speed:0,swivel:0,cornerLeft:null,cornerRight:null,runWall:null}}async function im(i){if(zl.has(i))return zl.get(i);Es.textContent=`loading ${$p[i]||i}…`,Es.style.display="flex";const[e,t]=await Promise.all([Ov(i),fetch(`./data/${i}.json?v=133922628f`).then(w=>w.ok?w.json():{names:[],rest:[],clips:{}})]),n=e.scene;let s=n,r=e.animations??[];const o=n.getObjectByProperty("isSkinnedMesh",!0)?.material;try{const w=Af(e),M=RM(e),_=w?Qp(e,{},{}):M?CM(e,{},{}):MM(e,{},{});if(!_?.root)throw new Error("builder returned no rig");(w||M)&&_.update(0,1/30,0,!0,kM(_)),s=_.root,r=[];const S=new Tc({color:13620958,roughness:.72,metalness:.08,skinning:!0});s.traverse(y=>{if(y.isSkinnedMesh){y.frustumCulled=!1;const R=y.geometry;R.getAttribute("pigment")&&(R.setAttribute("color",R.getAttribute("pigment")),S.vertexColors=!0),Af(e)?y.material=o||y.material:y.material=S}})}catch(w){console.warn("rig build fell back to the raw pack for",i,w),s=n}const a={};s.traverse(w=>{(a[w.name]??=[]).push(w)});const c=new Mn;c.name="__caproot__";const l=new Wi;l.add(c),c.add(s);const h=new md(l),u=new Map;for(const w of r)u.set("pack:"+w.name,h.clipAction(w));const d={};for(const[w]of em)d[w]=[];for(const[w,M]of Object.entries(t.clips||{})){const _=IM(i,t,M,a);u.set(w,h.clipAction(_)),(d[LM(w)]??=[]).push({name:w,duration:M.duration,kind:"procedural"})}for(const w of r)(d.Pack??=[]).push({name:"pack:"+w.name,duration:w.duration,kind:"baked"});let p=null;if(i==="spider")try{const w=await(await fetch("./data/spider-asm2/index.json?v=133922628f")).json(),M=Object.entries(w.clips).map(([_,S])=>({name:"asm2:"+_,duration:S.duration,kind:"asm2"}));if(M.length){const _=new Promise((S,y)=>{new vp().load("./data/spider-asm2/spiderman-animations.gltf?v=133922628f",R=>{const C=R.scene,v=new qi().setFromObject(C),x=1.75/Math.max(1e-6,v.max.y-v.min.y);C.scale.setScalar(x),C.position.set(-(v.min.x+v.max.x)/2*x,-v.min.y*x,-(v.min.z+v.max.z)/2*x);const T=new Wi;T.name="__asm2__",T.add(C),T.visible=!1,T.traverse(D=>{D.isSkinnedMesh&&(D.frustumCulled=!1)}),p.holder=T,p.mixer=new md(C),p.clipsByName=Object.fromEntries(R.animations.map(D=>[D.name,D])),l.add(T),p.boneHelper=new bd(C),p.boneHelper.visible=!1,l.add(p.boneHelper),S(p)},void 0,y)});p={index:w,ready:_,active:!1},_.catch(S=>console.warn("asm2 model failed to load",S)),d.ASM2=M}}catch(w){console.warn("asm2 index unavailable",w)}const m=new bd(s);m.visible=!1,l.add(m),s.updateMatrixWorld(!0);const b=new qi().setFromObject(s),g=b.getCenter(new te);if(c.position.set(-g.x,-b.min.y,-g.z),t.bindModel&&s!==n){const w=s.getObjectByProperty("isSkinnedMesh",!0);if(w&&w.skeleton&&w.skeleton.bones.length===t.bindModel.count){const M={};w.skeleton.bones.forEach((_,S)=>{M[_.name]=S}),t.bindModel.names.forEach((_,S)=>{const y=M[_];y!=null&&w.skeleton.boneInverses[y].fromArray(t.bindModel.inverses[S])})}else console.warn("[bind] bindModel count mismatch",w?.skeleton?.bones?.length,t.bindModel.count)}const f={id:i,scene:s,mixer:h,actions:u,groups:d,helper:m,holder:l,baked:r};return p&&(f.asm2=p),zl.set(i,f),window.__viewer=f,Es.style.display="none",f}function sm(i){_n&&er.remove(_n.holder),_n=i,er.add(i.holder),Lc.target.set(0,.95,0),po.position.set(2.4,1.55,3.6)}function Pc(i){if(!_n)return;Wn&&(Wn.action.stop(),Wn=null);const e=_n.actions.get(i);if(!e)return;const t=i.startsWith("asm2:");_n.scene.visible=!t,_n.asm2&&(_n.asm2.active=t,_n.asm2.ready.then(s=>{s.holder.visible=s.active,s.boneHelper&&(s.boneHelper.visible=hi("#bones").checked&&s.active)}).catch(()=>{})),e.reset().setLoop(Bf,1/0),e.paused=vr,e.play();const n=e.getClip();Wn={action:e,name:i,duration:n.duration},hi("#scrub").value=0;for(const s of document.querySelectorAll("#side button"))s.classList.toggle("on",s.dataset.anim===i);DM("model="+_n.id,"anim="+i.replace(/^pack:/,""))}async function NM(i){const e=_n;if(!e?.asm2)return;if(e.actions.has(i))return e.actions.get(i);const t=i.slice(5),n=await e.asm2.ready,s=n.clipsByName[t];if(!s)throw new Error("no asm2 clip "+t);const r=n.mixer.clipAction(s);return e.actions.set(i,r),r}async function rm(i){Es.textContent=`loading the original model + ${i.slice(5)}…`,Es.style.display="flex";try{await NM(i),Pc(i)}catch(e){console.error(e),Es.textContent="asm2 load failed: "+String(e).slice(0,80),setTimeout(()=>Es.style.display="none",2500);return}Es.style.display="none"}function UM(i){const e=hi("#chars");e.innerHTML="";for(const t of i){const n=document.createElement("button");n.textContent=$p[t]||t,n.dataset.id=t,n.onclick=async()=>{for(const o of e.children)o.classList.toggle("on",o===n);const s=await im(t);sm(s),am(s);const r=location.hash.match(/anim=([\w:-]+)/)?.[1];r&&r.startsWith("asm2:")&&s.asm2?rm(r):Pc(r&&s.actions.has(r)?r:om(s))},e.appendChild(n)}}function om(i){for(const[,e]of Object.entries(i.groups))if(e.length)return e[0].name;return null}function am(i){const e=hi("#groups");e.innerHTML="";for(const[t,n]of Object.entries(i.groups)){if(!n.length)continue;const s=document.createElement("h2");if(s.textContent=t+(t==="Pack"?" clips":""),e.appendChild(s),t==="ASM2"){const r=document.createElement("input");r.id="asm2filter",r.placeholder="filter (swing, electro, grapple…)",r.oninput=()=>{const o=r.value.trim().toLowerCase();for(const a of e.querySelectorAll("button[data-asm2]"))a.style.display=!o||a.dataset.anim.slice(5).includes(o)?"":"none"},e.appendChild(r)}for(const r of n.sort((o,a)=>o.name<a.name?-1:1)){const o=document.createElement("button");o.dataset.anim=r.name,r.kind==="asm2"?(o.dataset.asm2="1",o.innerHTML=`${r.name.slice(5)}<small>${r.duration.toFixed(1)}s</small>`,o.onclick=()=>rm(r.name)):(o.innerHTML=`${r.name.replace(/^pack:/,"")}<small>${r.duration.toFixed(1)}s</small>`,o.onclick=()=>Pc(r.name)),e.appendChild(o)}}}const FM=new H0;function cm(){if(requestAnimationFrame(cm),Lc.update(),_n){const i=Math.min(FM.getDelta(),.1);if(_n.mixer.update(i),_n.asm2?.mixer&&_n.asm2.mixer.update(i),Wn&&!vr){const e=Wn.action.time%Wn.duration;hi("#scrub").value=e/Wn.duration,hi("#time").textContent=e.toFixed(1)+"s"}}vu.render(er,po)}hi("#play").onclick=()=>{vr=!vr,hi("#play").textContent=vr?"▶":"⏸",Wn&&(Wn.action.paused=vr)};hi("#scrub").oninput=i=>{Wn&&(Wn.action.paused=!0,Wn.action.time=i.target.value*Wn.duration,_n.mixer.update(0),_n.asm2?.mixer&&_n.asm2.active&&_n.asm2.mixer.update(0),hi("#time").textContent=(i.target.value*Wn.duration).toFixed(1)+"s")};hi("#scrub").onchange=()=>{Wn&&(Wn.action.paused=vr)};hi("#speed").oninput=i=>{_n&&(_n.mixer.timeScale=+i.target.value)};hi("#bones").onchange=i=>{_n&&(_n.helper.visible=i.target.checked),_n?.asm2?.boneHelper&&(_n.asm2.boneHelper.visible=i.target.checked&&_n.asm2.active)};(async()=>{nm(),cm();let i=["spider"];try{i=await(await fetch("./data/catalog.json?v=133922628f")).json()}catch{}UM(i);const e=location.hash.match(/model=([\w-]+)/)?.[1],t=i.includes(e)?e:i[0];for(const r of[...hi("#chars").children])r.dataset.id===t&&r.classList.add("on");const n=await im(t);sm(n),am(n);const s=location.hash.match(/anim=([\w:-]+)/)?.[1];Pc(s&&n.actions.has(s)?s:om(n))})().catch(i=>{Es.textContent="failed to load: "+String(i).slice(0,120),console.error(i)});
