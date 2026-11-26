(()=>{var Sl="170";var tu=0,ec=1,nu=2;var lh=1,El=2,Nn=3,jn=0,wt=1,vt=2,bn=0,Wi=1,Wt=2,tc=3,nc=4,iu=5,pi=100,su=101,ru=102,ou=103,au=104,lu=200,cu=201,hu=202,uu=203,jo=204,ea=205,du=206,fu=207,pu=208,mu=209,gu=210,_u=211,vu=212,xu=213,yu=214,ta=0,na=1,ia=2,Zi=3,sa=4,ra=5,oa=6,aa=7,ch=0,Mu=1,bu=2,Qn=0,Tl=1,wl=2,Al=3,Rl=4,Su=5,Cl=6,ks=7;var hh=300,$i=301,Ki=302,la=303,ca=304,Kr=306,Ot=1e3,_i=1001,ha=1002,Jt=1003,Eu=1004;var $s=1005;var rn=1006,xo=1007;var Bn=1008;var kn=1009,uh=1010,dh=1011,Cs=1012,Il=1013,vi=1014,Mn=1015,jt=1016,Pl=1017,Ll=1018,Ji=1020,fh=35902,ph=1021,mh=1022,Vt=1023,gh=1024,_h=1025,Xi=1026,Qi=1027,Dl=1028,Ul=1029,vh=1030,Nl=1031;var Fl=1033,Mr=33776,br=33777,Sr=33778,Er=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,_a=37496,va=37808,xa=37809,ya=37810,Ma=37811,ba=37812,Sa=37813,Ea=37814,Ta=37815,wa=37816,Aa=37817,Ra=37818,Ca=37819,Ia=37820,Pa=37821,Tr=36492,La=36494,Da=36495,xh=36283,Ua=36284,Na=36285,Fa=36286;var wr=2300,Ba=2301,yo=2302,ic=2400,sc=2401,rc=2402;var Tu=3200,Bl=3201;var yh=0,wu=1,yn="",_t="srgb",as="srgb-linear",Jr="linear",st="srgb";var Ai=7680;var oc=519,Au=512,Ru=513,Cu=514,Mh=515,Iu=516,Pu=517,Lu=518,Du=519,ac=35044,qt=35048;var lc="300 es",On=2e3,Ar=2001,ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,Oa=180/Math.PI;function ls(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function Uu(s,e){return(s%e+e)%e}function bo(s,e,t){return(1-t)*s+t*e}function gs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var W=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class s{constructor(e,t,n,i,r,o,a,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,h)}set(e,t,n,i,r,o,a,l,h){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],M=i[4],v=i[7],P=i[2],A=i[5],x=i[8];return r[0]=o*_+a*y+l*P,r[3]=o*p+a*M+l*A,r[6]=o*m+a*v+l*x,r[1]=h*_+c*y+u*P,r[4]=h*p+c*M+u*A,r[7]=h*m+c*v+u*x,r[2]=d*_+f*y+g*P,r[5]=d*p+f*M+g*A,r[8]=d*m+f*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-n*r*c+n*a*l+i*r*h-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*h-c*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(c*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*l-h*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-i*h,i*l,-i*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},So=new We;function bh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nu(){let s=Rr("canvas");return s.style.display="block",s}var cc={};function Ss(s){s in cc||(cc[s]=!0,console.warn(s))}function Fu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Bu(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ou(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ke={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?Jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hc=[.64,.33,.3,.6,.15,.06],uc=[.2126,.7152,.0722],dc=[.3127,.329],fc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[as]:{primaries:hc,whitePoint:dc,transfer:Jr,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:uc,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:hc,whitePoint:dc,transfer:st,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:uc,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}});var Ri,Ha=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=Rr("canvas")),Ri.width=e.width,Ri.height=e.height;let n=Ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hu=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Eo(i[o].image)):r.push(Eo(i[o]))}else r=Eo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Eo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ku=0,Xt=class s extends ei{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_i,i=_i,r=rn,o=Bn,a=Vt,l=kn,h=s.DEFAULT_ANISOTROPY,c=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ls(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ot:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ot:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=hh;Xt.DEFAULT_ANISOTROPY=1;var Mt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,v=(f+1)/2,P=(m+1)/2,A=(c+d)/4,x=(u+_)/4,I=(g+p)/4;return M>v&&M>P?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=x/n):v>P?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=I/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=x/r,i=I/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-c)/y,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Cr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||h!==f||c!==g){let p=1-a,m=l*d+h*f+c*g+u*_,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let P=Math.sqrt(M),A=Math.atan2(P,m*y);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}let v=a*y;if(l=l*p+d*v,h=h*p+f*v,c=c*p+g*v,u=u*p+_*v,p===1-a){let P=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=P,h*=P,c*=P,u*=P}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+c*u+l*f-h*d,e[t+1]=l*g+c*d+h*u-a*f,e[t+2]=h*g+c*f+a*d-l*u,e[t+3]=c*g-a*u-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+o*a+i*h-r*l,this._y=i*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-i*a,this._w=o*c-n*a-i*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*i-a*n),c=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=i+l*u+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new L,mc=new ti,zn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(e.matrixWorld),this.union(Ks)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),Js.subVectors(this.max,_s),Ci.subVectors(e.a,_s),Ii.subVectors(e.b,_s),Pi.subVectors(e.c,_s),Yn.subVectors(Ii,Ci),qn.subVectors(Pi,Ii),ai.subVectors(Ci,Pi);let t=[0,-Yn.z,Yn.y,0,-qn.z,qn.y,0,-ai.z,ai.y,Yn.z,0,-Yn.x,qn.z,0,-qn.x,ai.z,0,-ai.x,-Yn.y,Yn.x,0,-qn.y,qn.x,0,-ai.y,ai.x,0];return!wo(t,Ci,Ii,Pi,Js)||(t=[1,0,0,0,1,0,0,0,1],!wo(t,Ci,Ii,Pi,Js))?!1:(Qs.crossVectors(Yn,qn),t=[Qs.x,Qs.y,Qs.z],wo(t,Ci,Ii,Pi,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},In=[new L,new L,new L,new L,new L,new L,new L,new L],un=new L,Ks=new zn,Ci=new L,Ii=new L,Pi=new L,Yn=new L,qn=new L,ai=new L,_s=new L,Js=new L,Qs=new L,li=new L;function wo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){li.fromArray(s,r);let a=i.x*Math.abs(li.x)+i.y*Math.abs(li.y)+i.z*Math.abs(li.z),l=e.dot(li),h=t.dot(li),c=n.dot(li);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var zu=new zn,vs=new L,Ao=new L,xi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Ao)),this.expandByPoint(vs.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new L,Ro=new L,js=new L,Zn=new L,Co=new L,er=new L,Io=new L,Ga=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ro.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(Ro);let r=e.distanceTo(t)*.5,o=-this.direction.dot(js),a=Zn.dot(this.direction),l=-Zn.dot(js),h=Zn.lengthSq(),c=Math.abs(1-o*o),u,d,f,g;if(c>0)if(u=o*l-a,d=o*a-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let _=1/c;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ro).addScaledVector(js,d),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,i=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,i=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,r){Co.subVectors(t,e),er.subVectors(n,e),Io.crossVectors(Co,er);let o=this.direction.dot(Io),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zn.subVectors(this.origin,e);let l=a*this.direction.dot(er.crossVectors(Zn,er));if(l<0)return null;let h=a*this.direction.dot(Co.cross(Zn));if(h<0||l+h>o)return null;let c=-a*Zn.dot(Io);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class s{constructor(e,t,n,i,r,o,a,l,h,c,u,d,f,g,_,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,h,c,u,d,f,g,_,p)}set(e,t,n,i,r,o,a,l,h,c,u,d,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Li.setFromMatrixColumn(e,0).length(),r=1/Li.setFromMatrixColumn(e,1).length(),o=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*c,f=o*u,g=a*c,_=a*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=f+g*h,t[5]=d-_*h,t[9]=-a*l,t[2]=_-d*h,t[6]=g+f*h,t[10]=o*l}else if(e.order==="YXZ"){let d=l*c,f=l*u,g=h*c,_=h*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*h,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*c,f=l*u,g=h*c,_=h*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*c,t[9]=_-d*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*c,f=o*u,g=a*c,_=a*u;t[0]=l*c,t[4]=g*h-f,t[8]=d*h+_,t[1]=l*u,t[5]=_*h+d,t[9]=f*h-g,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*h,g=a*l,_=a*h;t[0]=l*c,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*h,g=a*l,_=a*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+_,t[5]=o*c,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*c,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gu,e,Vu)}lookAt(e,t,n){let i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),$n.crossVectors(n,$t),$n.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),$n.crossVectors(n,$t)),$n.normalize(),tr.crossVectors($t,$n),i[0]=$n.x,i[4]=tr.x,i[8]=$t.x,i[1]=$n.y,i[5]=tr.y,i[9]=$t.y,i[2]=$n.z,i[6]=tr.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],M=n[7],v=n[11],P=n[15],A=i[0],x=i[4],I=i[8],E=i[12],b=i[1],C=i[5],O=i[9],F=i[13],k=i[2],$=i[6],z=i[10],ee=i[14],V=i[3],ne=i[7],pe=i[11],ae=i[15];return r[0]=o*A+a*b+l*k+h*V,r[4]=o*x+a*C+l*$+h*ne,r[8]=o*I+a*O+l*z+h*pe,r[12]=o*E+a*F+l*ee+h*ae,r[1]=c*A+u*b+d*k+f*V,r[5]=c*x+u*C+d*$+f*ne,r[9]=c*I+u*O+d*z+f*pe,r[13]=c*E+u*F+d*ee+f*ae,r[2]=g*A+_*b+p*k+m*V,r[6]=g*x+_*C+p*$+m*ne,r[10]=g*I+_*O+p*z+m*pe,r[14]=g*E+_*F+p*ee+m*ae,r[3]=y*A+M*b+v*k+P*V,r[7]=y*x+M*C+v*$+P*ne,r[11]=y*I+M*O+v*z+P*pe,r[15]=y*E+M*F+v*ee+P*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*u-i*h*u-r*a*d+n*h*d+i*a*f-n*l*f)+_*(+t*l*f-t*h*d+r*o*d-i*o*f+i*h*c-r*l*c)+p*(+t*h*u-t*a*f-r*o*u+n*o*f+r*a*c-n*h*c)+m*(-i*a*c-t*l*u+t*a*d+i*o*u-n*o*d+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=u*p*h-_*d*h+_*l*f-a*p*f-u*l*m+a*d*m,M=g*d*h-c*p*h-g*l*f+o*p*f+c*l*m-o*d*m,v=c*_*h-g*u*h+g*a*f-o*_*f-c*a*m+o*u*m,P=g*u*l-c*_*l-g*a*d+o*_*d+c*a*p-o*u*p,A=t*y+n*M+i*v+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/A;return e[0]=y*x,e[1]=(_*d*r-u*p*r-_*i*f+n*p*f+u*i*m-n*d*m)*x,e[2]=(a*p*r-_*l*r+_*i*h-n*p*h-a*i*m+n*l*m)*x,e[3]=(u*l*r-a*d*r-u*i*h+n*d*h+a*i*f-n*l*f)*x,e[4]=M*x,e[5]=(c*p*r-g*d*r+g*i*f-t*p*f-c*i*m+t*d*m)*x,e[6]=(g*l*r-o*p*r-g*i*h+t*p*h+o*i*m-t*l*m)*x,e[7]=(o*d*r-c*l*r+c*i*h-t*d*h-o*i*f+t*l*f)*x,e[8]=v*x,e[9]=(g*u*r-c*_*r-g*n*f+t*_*f+c*n*m-t*u*m)*x,e[10]=(o*_*r-g*a*r+g*n*h-t*_*h-o*n*m+t*a*m)*x,e[11]=(c*a*r-o*u*r-c*n*h+t*u*h+o*n*f-t*a*f)*x,e[12]=P*x,e[13]=(c*_*i-g*u*i+g*n*d-t*_*d-c*n*p+t*u*p)*x,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*x,e[15]=(o*u*i-c*a*i+c*n*l-t*u*l-o*n*d+t*a*d)*x,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*o,0,h*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,g=r*u,_=o*c,p=o*u,m=a*u,y=l*h,M=l*c,v=l*u,P=n.x,A=n.y,x=n.z;return i[0]=(1-(_+m))*P,i[1]=(f+v)*P,i[2]=(g-M)*P,i[3]=0,i[4]=(f-v)*A,i[5]=(1-(d+m))*A,i[6]=(p+y)*A,i[7]=0,i[8]=(g+M)*x,i[9]=(p-y)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Li.set(i[0],i[1],i[2]).length(),o=Li.set(i[4],i[5],i[6]).length(),a=Li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],dn.copy(this);let h=1/r,c=1/o,u=1/a;return dn.elements[0]*=h,dn.elements[1]*=h,dn.elements[2]*=h,dn.elements[4]*=c,dn.elements[5]*=c,dn.elements[6]*=c,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=On){let l=this.elements,h=2*r/(t-e),c=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===On)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ar)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=On){let l=this.elements,h=1/(t-e),c=1/(n-i),u=1/(o-r),d=(t+e)*h,f=(n+i)*c,g,_;if(a===On)g=(o+r)*u,_=-2*u;else if(a===Ar)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Li=new L,dn=new pt,Gu=new L(0,0,0),Vu=new L(1,1,1),$n=new L,tr=new L,$t=new L,gc=new pt,_c=new ti,Sn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wu=0,vc=new L,Di=new ti,Ln=new pt,nr=new L,xs=new L,Xu=new L,Yu=new ti,xc=new L(1,0,0),yc=new L(0,1,0),Mc=new L(0,0,1),bc={type:"added"},qu={type:"removed"},Ui={type:"childadded",child:null},Po={type:"childremoved",child:null},ot=class s extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Sn,n=new ti,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new We}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(Mc,e)}translateOnAxis(e,t){return vc.copy(e).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(Mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(xs,nr,this.up):Ln.lookAt(nr,xs,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Ln),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qu),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Yu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ot.DEFAULT_UP=new L(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new L,Dn=new L,Lo=new L,Un=new L,Ni=new L,Fi=new L,Sc=new L,Do=new L,Uo=new L,No=new L,Fo=new Mt,Bo=new Mt,Oo=new Mt,mi=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){fn.subVectors(i,t),Dn.subVectors(n,t),Lo.subVectors(e,t);let o=fn.dot(fn),a=fn.dot(Dn),l=fn.dot(Lo),h=Dn.dot(Dn),c=Dn.dot(Lo),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,g=(o*c-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Fo.setScalar(0),Bo.setScalar(0),Oo.setScalar(0),Fo.fromBufferAttribute(e,t),Bo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Fo,r.x),o.addScaledVector(Bo,r.y),o.addScaledVector(Oo,r.z),o}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Dn.subVectors(e,t),fn.cross(Dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),fn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ni.subVectors(i,n),Fi.subVectors(r,n),Do.subVectors(e,n);let l=Ni.dot(Do),h=Fi.dot(Do);if(l<=0&&h<=0)return t.copy(n);Uo.subVectors(e,i);let c=Ni.dot(Uo),u=Fi.dot(Uo);if(c>=0&&u<=c)return t.copy(i);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(n).addScaledVector(Ni,o);No.subVectors(e,r);let f=Ni.dot(No),g=Fi.dot(No);if(g>=0&&f<=g)return t.copy(r);let _=f*h-l*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(n).addScaledVector(Fi,a);let p=c*g-f*u;if(p<=0&&u-c>=0&&f-g>=0)return Sc.subVectors(r,i),a=(u-c)/(u-c+(f-g)),t.copy(i).addScaledVector(Sc,a);let m=1/(p+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Ho(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var j=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Uu(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ho(o,r,e+1/3),this.g=Ho(o,r,e),this.b=Ho(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Ke.fromWorkingColorSpace(Bt.copy(this),e),Math.round(Pt(Bt.r*255,0,255))*65536+Math.round(Pt(Bt.g*255,0,255))*256+Math.round(Pt(Bt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Bt.copy(this),t);let n=Bt.r,i=Bt.g,r=Bt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=_t){Ke.fromWorkingColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,i=Bt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(ir);let n=bo(Kn.h,ir.h,t),i=bo(Kn.s,ir.s,t),r=bo(Kn.l,ir.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new j;j.NAMES=Sh;var Zu=0,yi=class extends ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ls(),this.name="",this.blending=Wi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=ea,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},St=class extends yi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new L,sr=new W,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var Lr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$u=0,sn=new pt,ko=new ot,Bi=new L,Kt=new zn,ys=new zn,It=new L,At=class s extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bh(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return ko.lookAt(e),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(Kt.min,ys.min),Kt.expandByPoint(It),It.addVectors(Kt.max,ys.max),Kt.expandByPoint(It)):(Kt.expandByPoint(ys.min),Kt.expandByPoint(ys.max))}Kt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)It.fromBufferAttribute(a,h),l&&(Bi.fromBufferAttribute(e,h),It.add(Bi)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let h=new L,c=new L,u=new L,d=new W,f=new W,g=new W,_=new L,p=new L;function m(I,E,b){h.fromBufferAttribute(n,I),c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(C),a[I].add(_),a[E].add(_),a[b].add(_),l[I].add(p),l[E].add(p),l[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,E=y.length;I<E;++I){let b=y[I],C=b.start,O=b.count;for(let F=C,k=C+O;F<k;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new L,v=new L,P=new L,A=new L;function x(I){P.fromBufferAttribute(i,I),A.copy(P);let E=a[I];M.copy(E),M.sub(P.multiplyScalar(P.dot(E))).normalize(),v.crossVectors(A,E);let C=v.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,C)}for(let I=0,E=y.length;I<E;++I){let b=y[I],C=b.start,O=b.count;for(let F=C,k=C+O;F<k;F+=3)x(e.getX(F+0)),x(e.getX(F+1)),x(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,h=new L,c=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,p),a.add(c),l.add(c),h.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let m=0;m<c;m++)d[g++]=h[f++]}return new Tt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=e(l,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(e.data))}c.length>0&&(i[l]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ec=new pt,ci=new Ga,rr=new xi,Tc=new L,or=new L,ar=new L,lr=new L,zo=new L,cr=new L,wc=new L,hr=new L,ce=class extends ot{constructor(e=new At,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){cr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(zo.fromBufferAttribute(u,e),o?cr.addScaledVector(zo,c):cr.addScaledVector(zo.sub(t),c))}t.add(cr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),ci.copy(e.ray).recast(e.near),!(rr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(rr,Tc)===null||ci.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(Ec.copy(r).invert(),ci.copy(e.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,P=M;v<P;v+=3){let A=a.getX(v),x=a.getX(v+1),I=a.getX(v+2);i=ur(this,m,e,n,h,c,u,A,x,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);i=ur(this,o,e,n,h,c,u,y,M,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,P=M;v<P;v+=3){let A=v,x=v+1,I=v+2;i=ur(this,m,e,n,h,c,u,A,x,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,M=p+1,v=p+2;i=ur(this,o,e,n,h,c,u,y,M,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Ku(s,e,t,n,i,r,o,a){let l;if(e.side===wt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===jn,a),l===null)return null;hr.copy(a),hr.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(hr);return h<t.near||h>t.far?null:{distance:h,point:hr.clone(),object:s}}function ur(s,e,t,n,i,r,o,a,l,h){s.getVertexPosition(a,or),s.getVertexPosition(l,ar),s.getVertexPosition(h,lr);let c=Ku(s,e,t,n,or,ar,lr,wc);if(c){let u=new L;mi.getBarycoord(wc,or,ar,lr,u),i&&(c.uv=mi.getInterpolatedAttribute(i,a,l,h,u,new W)),r&&(c.uv1=mi.getInterpolatedAttribute(r,a,l,h,u,new W)),o&&(c.normal=mi.getInterpolatedAttribute(o,a,l,h,u,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new L,materialIndex:0};mi.getNormal(or,ar,lr,d.normal),c.face=d,c.barycoord=u}return c}var Pe=class s extends At{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(u,2));function g(_,p,m,y,M,v,P,A,x,I,E){let b=v/x,C=P/I,O=v/2,F=P/2,k=A/2,$=x+1,z=I+1,ee=0,V=0,ne=new L;for(let pe=0;pe<z;pe++){let ae=pe*C-F;for(let De=0;De<$;De++){let et=De*b-O;ne[_]=et*y,ne[p]=ae*M,ne[m]=k,h.push(ne.x,ne.y,ne.z),ne[_]=0,ne[p]=0,ne[m]=A>0?1:-1,c.push(ne.x,ne.y,ne.z),u.push(De/x),u.push(1-pe/I),ee+=1}}for(let pe=0;pe<I;pe++)for(let ae=0;ae<x;ae++){let De=d+ae+$*pe,et=d+ae+$*(pe+1),Z=d+(ae+1)+$*(pe+1),re=d+(ae+1)+$*pe;l.push(De,et,re),l.push(et,Z,re),V+=6}a.addGroup(f,V,E),f+=V,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ji(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(s){let e={};for(let t=0;t<s.length;t++){let n=ji(s[t]);for(let i in n)e[i]=n[i]}return e}function Ju(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Eh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var ii={clone:ji,merge:Ht},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,at=class extends yi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Ju(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ur=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new L,Ac=new W,Rc=new W,kt=class extends Ur{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,Rc),t.subVectors(Rc,Ac)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oi=-90,Hi=1,Va=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(Oi,Hi,e,t);i.layers=this.layers,this.add(i);let r=new kt(Oi,Hi,e,t);r.layers=this.layers,this.add(r);let o=new kt(Oi,Hi,e,t);o.layers=this.layers,this.add(o);let a=new kt(Oi,Hi,e,t);a.layers=this.layers,this.add(a);let l=new kt(Oi,Hi,e,t);l.layers=this.layers,this.add(l);let h=new kt(Oi,Hi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Nr=class extends Xt{constructor(e,t,n,i,r,o,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,n,i,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Nr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pe(5,5,5),r=new at({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:bn});r.uniforms.tEquirect.value=t;let o=new ce(i,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=rn),new Va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Go=new L,ed=new L,td=new We,Fn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Go.subVectors(n,t).cross(ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Go),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||td.getNormalMatrix(e),i=this.coplanarPoint(Go).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hi=new xi,dr=new L,Is=class{constructor(e=new Fn,t=new Fn,n=new Fn,i=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],h=i[4],c=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-r,d-h,p-f,v-m).normalize(),n[1].setComponents(l+r,d+h,p+f,v+m).normalize(),n[2].setComponents(l+o,d+c,p+g,v+y).normalize(),n[3].setComponents(l-o,d-c,p-g,v-y).normalize(),n[4].setComponents(l-a,d-u,p-_,v-M).normalize(),t===On)n[5].setComponents(l+a,d+u,p+_,v+M).normalize();else if(t===Ar)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(dr.x=i.normal.x>0?e.max.x:e.min.x,dr.y=i.normal.y>0?e.max.y:e.min.y,dr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(dr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Th(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function nd(s){let e=new WeakMap;function t(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(s.bindBuffer(h,a),u.length===0)s.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:i,remove:r,update:o}}var Yt=class s extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,u=e/a,d=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<c;m++){let y=m*d-o;for(let M=0;M<h;M++){let v=M*u-r;g.push(v,-y,0),_.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let M=y+h*m,v=y+h*(m+1),P=y+1+h*(m+1),A=y+1+h*m;f.push(M,v,A),f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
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
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ef=`PhysicalMaterial material;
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
#endif`,tf=`struct PhysicalMaterial {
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
}`,nf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wf=`#ifdef USE_NORMALMAP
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
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,If=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gf=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,hp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,up=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,yp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,bp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Ip=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:od,alphatest_fragment:ad,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:dd,begin_vertex:fd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:vd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Md,color_fragment:bd,color_pars_fragment:Sd,color_pars_vertex:Ed,color_vertex:Td,common:wd,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Id,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:Ud,envmap_fragment:Nd,envmap_common_pars_fragment:Fd,envmap_pars_fragment:Bd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:$d,envmap_vertex:Hd,fog_vertex:kd,fog_pars_vertex:zd,fog_fragment:Gd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:qd,lights_pars_begin:Zd,lights_toon_fragment:Kd,lights_toon_pars_fragment:Jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:jd,lights_physical_fragment:ef,lights_physical_pars_fragment:tf,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:rf,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:hf,map_pars_fragment:uf,map_particle_fragment:df,map_particle_pars_fragment:ff,metalnessmap_fragment:pf,metalnessmap_pars_fragment:mf,morphinstance_vertex:gf,morphcolor_vertex:_f,morphnormal_vertex:vf,morphtarget_pars_vertex:xf,morphtarget_vertex:yf,normal_fragment_begin:Mf,normal_fragment_maps:bf,normal_pars_fragment:Sf,normal_pars_vertex:Ef,normal_vertex:Tf,normalmap_pars_fragment:wf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:Rf,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:If,opaque_fragment:Pf,packing:Lf,premultiplied_alpha_fragment:Df,project_vertex:Uf,dithering_fragment:Nf,dithering_pars_fragment:Ff,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:Of,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:kf,shadowmap_vertex:zf,shadowmask_pars_fragment:Gf,skinbase_vertex:Vf,skinning_pars_vertex:Wf,skinning_vertex:Xf,skinnormal_vertex:Yf,specularmap_fragment:qf,specularmap_pars_fragment:Zf,tonemapping_fragment:$f,tonemapping_pars_fragment:Kf,transmission_fragment:Jf,transmission_pars_fragment:Qf,uv_pars_fragment:jf,uv_pars_vertex:ep,uv_vertex:tp,worldpos_vertex:np,background_vert:ip,background_frag:sp,backgroundCube_vert:rp,backgroundCube_frag:op,cube_vert:ap,cube_frag:lp,depth_vert:cp,depth_frag:hp,distanceRGBA_vert:up,distanceRGBA_frag:dp,equirect_vert:fp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:_p,meshbasic_frag:vp,meshlambert_vert:xp,meshlambert_frag:yp,meshmatcap_vert:Mp,meshmatcap_frag:bp,meshnormal_vert:Sp,meshnormal_frag:Ep,meshphong_vert:Tp,meshphong_frag:wp,meshphysical_vert:Ap,meshphysical_frag:Rp,meshtoon_vert:Cp,meshtoon_frag:Ip,points_vert:Pp,points_frag:Lp,shadow_vert:Dp,shadow_frag:Up,sprite_vert:Np,sprite_frag:Fp},ue={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},xn={basic:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new j(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ht([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ht([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new j(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ht([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ht([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ht([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ht([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ht([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ht([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ht([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ht([ue.lights,ue.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};xn.physical={uniforms:Ht([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var fr={r:0,b:0,g:0},ui=new Sn,Bp=new pt;function Op(s,e,t,n,i,r,o){let a=new j(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1,v=g(y);v===null?m(a,l):v&&v.isColor&&(m(v,1),M=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===Kr)?(c===void 0&&(c=new ce(new Pe(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:ji(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ui.copy(M.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bp.makeRotationFromEuler(ui)),c.material.toneMapped=Ke.getTransfer(v.colorSpace)!==st,(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new ce(new Yt(2,2),new at({name:"BackgroundMaterial",uniforms:ji(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Ke.getTransfer(v.colorSpace)!==st,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,M){y.getRGB(fr,Eh(s)),n.buffers.color.setClear(fr.r,fr.g,fr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p}}function Hp(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,C,O,F,k){let $=!1,z=u(F,O,C);r!==z&&(r=z,h(r.object)),$=f(b,F,O,k),$&&g(b,F,O,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(b,C,O,F),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function h(b){return s.bindVertexArray(b)}function c(b){return s.deleteVertexArray(b)}function u(b,C,O){let F=O.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let $=k[C.id];$===void 0&&($={},k[C.id]=$);let z=$[F];return z===void 0&&(z=d(l()),$[F]=z),z}function d(b){let C=[],O=[],F=[];for(let k=0;k<t;k++)C[k]=0,O[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,C,O,F){let k=r.attributes,$=C.attributes,z=0,ee=O.getAttributes();for(let V in ee)if(ee[V].location>=0){let pe=k[V],ae=$[V];if(ae===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),pe===void 0||pe.attribute!==ae||ae&&pe.data!==ae.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function g(b,C,O,F){let k={},$=C.attributes,z=0,ee=O.getAttributes();for(let V in ee)if(ee[V].location>=0){let pe=$[V];pe===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(pe=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(pe=b.instanceColor));let ae={};ae.attribute=pe,pe&&pe.data&&(ae.data=pe.data),k[V]=ae,z++}r.attributes=k,r.attributesNum=z,r.index=F}function _(){let b=r.newAttributes;for(let C=0,O=b.length;C<O;C++)b[C]=0}function p(b){m(b,0)}function m(b,C){let O=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;O[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),k[b]!==C&&(s.vertexAttribDivisor(b,C),k[b]=C)}function y(){let b=r.newAttributes,C=r.enabledAttributes;for(let O=0,F=C.length;O<F;O++)C[O]!==b[O]&&(s.disableVertexAttribArray(O),C[O]=0)}function M(b,C,O,F,k,$,z){z===!0?s.vertexAttribIPointer(b,C,O,k,$):s.vertexAttribPointer(b,C,O,F,k,$)}function v(b,C,O,F){_();let k=F.attributes,$=O.getAttributes(),z=C.defaultAttributeValues;for(let ee in $){let V=$[ee];if(V.location>=0){let ne=k[ee];if(ne===void 0&&(ee==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),ee==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){let pe=ne.normalized,ae=ne.itemSize,De=e.get(ne);if(De===void 0)continue;let et=De.buffer,Z=De.type,re=De.bytesPerElement,Se=Z===s.INT||Z===s.UNSIGNED_INT||ne.gpuType===Il;if(ne.isInterleavedBufferAttribute){let le=ne.data,Ue=le.stride,He=ne.offset;if(le.isInstancedInterleavedBuffer){for(let Be=0;Be<V.locationSize;Be++)m(V.location+Be,le.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Be=0;Be<V.locationSize;Be++)p(V.location+Be);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Be=0;Be<V.locationSize;Be++)M(V.location+Be,ae/V.locationSize,Z,pe,Ue*re,(He+ae/V.locationSize*Be)*re,Se)}else{if(ne.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)m(V.location+le,ne.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let le=0;le<V.locationSize;le++)p(V.location+le);s.bindBuffer(s.ARRAY_BUFFER,et);for(let le=0;le<V.locationSize;le++)M(V.location+le,ae/V.locationSize,Z,pe,ae*re,ae/V.locationSize*le*re,Se)}}else if(z!==void 0){let pe=z[ee];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(V.location,pe);break;case 3:s.vertexAttrib3fv(V.location,pe);break;case 4:s.vertexAttrib4fv(V.location,pe);break;default:s.vertexAttrib1fv(V.location,pe)}}}}y()}function P(){I();for(let b in n){let C=n[b];for(let O in C){let F=C[O];for(let k in F)c(F[k].object),delete F[k];delete C[O]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let O in C){let F=C[O];for(let k in F)c(F[k].object),delete F[k];delete C[O]}delete n[b.id]}function x(b){for(let C in n){let O=n[C];if(O[b.id]===void 0)continue;let F=O[b.id];for(let k in F)c(F[k].object),delete F[k];delete O[b.id]}}function I(){E(),o=!0,r!==i&&(r=i,h(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function kp(s,e,t){let n;function i(h){n=h}function r(h,c){s.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,u){u!==0&&(s.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function a(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,n,1)}function l(h,c,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)o(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Vt&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let I=x===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==kn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==Mn&&!I)}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:P,maxSamples:A}}function Gp(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Fn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?c(null):h();else{let y=r?0:n,M=y*4,v=m.clippingState||null;l.value=v,v=c(g,d,M,f);for(let P=0;P!==M;++P)v[P]=t[P];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Vp(s){let e=new WeakMap;function t(o,a){return a===la?o.mapping=$i:a===ca&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===la||a===ca)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Wa(l.height);return h.fromEquirectangularTexture(s,o),e.set(o,h),o.addEventListener("dispose",i),t(h.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var es=class extends Ur{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gi=4,Cc=[.125,.215,.35,.446,.526,.582],gi=20,Vo=new es,Ic=new j,Wo=null,Xo=0,Yo=0,qo=!1,fi=(1+Math.sqrt(5))/2,ki=1/fi,Pc=[new L(-fi,ki,0),new L(fi,ki,0),new L(-ki,0,fi),new L(ki,0,fi),new L(0,fi,-ki),new L(0,fi,ki),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ts=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,Yo),this._renderer.xr.enabled=qo,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:jt,format:Vt,colorSpace:as,depthBuffer:!1},i=Lc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wp(r)),this._blurMaterial=Xp(r,e,t)}return i}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Vo)}_sceneToCubeUV(e,t,n,i){let a=new kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Ic),c.toneMapping=Qn,c.autoClear=!1;let f=new St({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),g=new ce(new Pe,f),_=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(Ic),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let M=this._cubeSize;pr(i,y*M,m>2?M:0,M,M),c.setRenderTarget(i),_&&c.render(g,a),c.render(e,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===$i||e.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dc());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;pr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pc[(i-r-1)%Pc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new ce(this._lodPlanes[i],h),d=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gi-1),_=r/g,p=isFinite(r)?1+Math.floor(c*_):gi;p>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${gi}`);let m=[],y=0;for(let x=0;x<gi;++x){let I=x/_,E=Math.exp(-I*I/2);m.push(E),x===0?y+=E:x<p&&(y+=2*E)}for(let x=0;x<m.length;x++)m[x]=m[x]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let v=this._sizeLods[i],P=3*v*(i>M-Gi?i-M+Gi:0),A=4*(this._cubeSize-v);pr(t,P,A,3*v,2*v),l.setRenderTarget(t),l.render(u,Vo)}};function Wp(s){let e=[],t=[],n=[],i=s,r=s-Gi+1+Cc.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Gi?l=Cc[o-s+Gi-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*f),M=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let A=0;A<f;A++){let x=A%3*2/3-1,I=A>2?0:-1,E=[x,I,0,x+2/3,I,0,x+2/3,I+1,0,x,I,0,x+2/3,I+1,0,x,I+1,0];y.set(E,_*g*A),M.set(d,p*g*A);let b=[A,A,A,A,A,A];v.set(b,m*g*A)}let P=new At;P.setAttribute("position",new Tt(y,_)),P.setAttribute("uv",new Tt(M,p)),P.setAttribute("faceIndex",new Tt(v,m)),e.push(P),i>Gi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lc(s,e,t){let n=new Dt(s,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Xp(s,e,t){let n=new Float32Array(gi),i=new L(0,1,0);return new at({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Dc(){return new at({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Uc(){return new at({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function Yp(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===la||l===ca,c=l===$i||l===Ki;if(h||c){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ts(s)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||c&&f&&i(f)?(t===null&&(t=new ts(s)),u=h?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qp(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Zp(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],s.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let M=0,v=y.length;M<v;M+=3){let P=y[M+0],A=y[M+1],x=y[M+2];d.push(P,A,A,x,x,P)}}else if(g!==void 0){let y=g.array;_=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let P=M+0,A=M+1,x=M+2;d.push(P,A,A,x,x,P)}}else return;let p=new(bh(d)?Dr:Lr)(d,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function $p(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function h(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function c(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)h(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y]*_[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Kp(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Jp(s,e,t){let n=new WeakMap,i=new Mt;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*P*4*u),x=new Ir(A,v,P,u);x.type=Mn,x.needsUpdate=!0;let I=M*4;for(let b=0;b<u;b++){let C=p[b],O=m[b],F=y[b],k=v*P*4*b;for(let $=0;$<C.count;$++){let z=$*I;f===!0&&(i.fromBufferAttribute(C,$),A[k+z+0]=i.x,A[k+z+1]=i.y,A[k+z+2]=i.z,A[k+z+3]=0),g===!0&&(i.fromBufferAttribute(O,$),A[k+z+4]=i.x,A[k+z+5]=i.y,A[k+z+6]=i.z,A[k+z+7]=0),_===!0&&(i.fromBufferAttribute(F,$),A[k+z+8]=i.x,A[k+z+9]=i.y,A[k+z+10]=i.z,A[k+z+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new W(v,P)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Qp(s,e,t,n){let i=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=e.get(l,c);if(i.get(u)!==h&&(e.update(u),i.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==h&&(d.update(),i.set(d,h))}return u}function o(){i=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Fr=class extends Xt{constructor(e,t,n,i,r,o,a,l,h,c=Xi){if(c!==Xi&&c!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Xi&&(n=vi),n===void 0&&c===Qi&&(n=Ji),super(null,i,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wh=new Xt,Nc=new Fr(1,1),Ah=new Ir,Rh=new za,Ch=new Nr,Fc=[],Bc=[],Oc=new Float32Array(16),Hc=new Float32Array(9),kc=new Float32Array(4);function cs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Fc[i];if(r===void 0&&(r=new Float32Array(i),Fc[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ct(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qr(s,e){let t=Bc[e];t===void 0&&(t=new Int32Array(e),Bc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function jp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function em(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Ct(t,e)}}function tm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Ct(t,e)}}function nm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Ct(t,e)}}function im(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;kc.set(n),s.uniformMatrix2fv(this.addr,!1,kc),Ct(t,n)}}function sm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Hc.set(n),s.uniformMatrix3fv(this.addr,!1,Hc),Ct(t,n)}}function rm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Oc.set(n),s.uniformMatrix4fv(this.addr,!1,Oc),Ct(t,n)}}function om(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function am(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Ct(t,e)}}function lm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Ct(t,e)}}function cm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Ct(t,e)}}function hm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function um(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Ct(t,e)}}function dm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Ct(t,e)}}function fm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Ct(t,e)}}function pm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Nc.compareFunction=Mh,r=Nc):r=wh,t.setTexture2D(e||r,i)}function mm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rh,i)}function gm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ch,i)}function _m(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ah,i)}function vm(s){switch(s){case 5126:return jp;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return om;case 35667:case 35671:return am;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}function xm(s,e){s.uniform1fv(this.addr,e)}function ym(s,e){let t=cs(e,this.size,2);s.uniform2fv(this.addr,t)}function Mm(s,e){let t=cs(e,this.size,3);s.uniform3fv(this.addr,t)}function bm(s,e){let t=cs(e,this.size,4);s.uniform4fv(this.addr,t)}function Sm(s,e){let t=cs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Em(s,e){let t=cs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Tm(s,e){let t=cs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wm(s,e){s.uniform1iv(this.addr,e)}function Am(s,e){s.uniform2iv(this.addr,e)}function Rm(s,e){s.uniform3iv(this.addr,e)}function Cm(s,e){s.uniform4iv(this.addr,e)}function Im(s,e){s.uniform1uiv(this.addr,e)}function Pm(s,e){s.uniform2uiv(this.addr,e)}function Lm(s,e){s.uniform3uiv(this.addr,e)}function Dm(s,e){s.uniform4uiv(this.addr,e)}function Um(s,e,t){let n=this.cache,i=e.length,r=Qr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||wh,r[o])}function Nm(s,e,t){let n=this.cache,i=e.length,r=Qr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Rh,r[o])}function Fm(s,e,t){let n=this.cache,i=e.length,r=Qr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ch,r[o])}function Bm(s,e,t){let n=this.cache,i=e.length,r=Qr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ah,r[o])}function Om(s){switch(s){case 5126:return xm;case 35664:return ym;case 35665:return Mm;case 35666:return bm;case 35674:return Sm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return wm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Im;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Bm}}var Xa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}},Ya=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Om(t.type)}},qa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Zo=/(\w+)(\])?(\[|\.)?/g;function zc(s,e){s.seq.push(e),s.map[e.id]=e}function Hm(s,e,t){let n=s.name,i=n.length;for(Zo.lastIndex=0;;){let r=Zo.exec(n),o=Zo.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===i){zc(t,h===void 0?new Xa(a,s,e):new Ya(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new qa(a),zc(t,u)),t=u}}}var qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Hm(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Gc(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var km=37297,zm=0;function Gm(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vc=new We;function Vm(s){Ke._getMatrix(Vc,Ke.workingColorSpace,s);let e=`mat3( ${Vc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Jr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wc(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Gm(s.getShaderSource(e),o)}else return i}function Wm(s,e){let t=Vm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xm(s,e){let t;switch(e){case Tl:t="Linear";break;case wl:t="Reinhard";break;case Al:t="Cineon";break;case Rl:t="ACESFilmic";break;case Cl:t="AgX";break;case ks:t="Neutral";break;case Su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mr=new L;function Ym(){Ke.getLuminanceCoefficients(mr);let s=mr.x.toFixed(4),e=mr.y.toFixed(4),t=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Zm(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $m(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Es(s){return s!==""}function Xc(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(s){return s.replace(Km,Qm)}var Jm=new Map;function Qm(s,e){let t=Ye[e];if(t===void 0){let n=Jm.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Za(t)}var jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(s){return s.replace(jm,e0)}function e0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zc(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===El?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function n0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $i:case Ki:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function s0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ch:e="ENVMAP_BLENDING_MULTIPLY";break;case Mu:e="ENVMAP_BLENDING_MIX";break;case bu:e="ENVMAP_BLENDING_ADD";break}return e}function r0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function o0(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=t0(t),h=n0(t),c=i0(t),u=s0(t),d=r0(t),f=qm(t),g=Zm(r),_=i.createProgram(),p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Es).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`)):(p=[Zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),m=[Zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Xm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Wm("linearToOutputTexel",t.outputColorSpace),Ym(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Es).join(`
`)),o=Za(o),o=Xc(o,t),o=Yc(o,t),a=Za(a),a=Xc(a,t),a=Yc(a,t),o=qc(o),a=qc(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+p+o,v=y+m+a,P=Gc(i,i.VERTEX_SHADER,M),A=Gc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,P),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function x(C){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(P).trim(),k=i.getShaderInfoLog(A).trim(),$=!0,z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,P,A);else{let ee=Wc(i,P,"vertex"),V=Wc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+ee+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||k==="")&&(z=!1);z&&(C.diagnostics={runnable:$,programLog:O,vertexShader:{log:F,prefix:p},fragmentShader:{log:k,prefix:m}})}i.deleteShader(P),i.deleteShader(A),I=new qi(i,_),E=$m(i,_)}let I;this.getUniforms=function(){return I===void 0&&x(this),I};let E;this.getAttributes=function(){return E===void 0&&x(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,km)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}var a0=0,$a=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ka(e),t.set(e,n)),n}},Ka=class{constructor(e){this.id=a0++,this.code=e,this.usedTimes=0}};function l0(s,e,t,n,i,r,o){let a=new Pr,l=new $a,h=new Set,c=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return h.add(E),E===0?"uv":`uv${E}`}function p(E,b,C,O,F){let k=O.fog,$=F.geometry,z=E.isMeshStandardMaterial?O.environment:null,ee=(E.isMeshStandardMaterial?t:e).get(E.envMap||z),V=ee&&ee.mapping===Kr?ee.image.height:null,ne=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ae=pe!==void 0?pe.length:0,De=0;$.morphAttributes.position!==void 0&&(De=1),$.morphAttributes.normal!==void 0&&(De=2),$.morphAttributes.color!==void 0&&(De=3);let et,Z,re,Se;if(ne){let rt=xn[ne];et=rt.vertexShader,Z=rt.fragmentShader}else et=E.vertexShader,Z=E.fragmentShader,l.update(E),re=l.getVertexShaderID(E),Se=l.getFragmentShaderID(E);let le=s.getRenderTarget(),Ue=s.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,Be=F.isBatchedMesh===!0,je=!!E.map,J=!!E.matcap,se=!!ee,R=!!E.aoMap,Ce=!!E.lightMap,te=!!E.bumpMap,ye=!!E.normalMap,he=!!E.displacementMap,Ne=!!E.emissiveMap,ve=!!E.metalnessMap,w=!!E.roughnessMap,S=E.anisotropy>0,B=E.clearcoat>0,Y=E.dispersion>0,Q=E.iridescence>0,q=E.sheen>0,Ee=E.transmission>0,de=S&&!!E.anisotropyMap,xe=B&&!!E.clearcoatMap,Ze=B&&!!E.clearcoatNormalMap,ie=B&&!!E.clearcoatRoughnessMap,Me=Q&&!!E.iridescenceMap,Fe=Q&&!!E.iridescenceThicknessMap,Oe=q&&!!E.sheenColorMap,be=q&&!!E.sheenRoughnessMap,Je=!!E.specularMap,Xe=!!E.specularColorMap,ct=!!E.specularIntensityMap,D=Ee&&!!E.transmissionMap,fe=Ee&&!!E.thicknessMap,X=!!E.gradientMap,K=!!E.alphaMap,_e=E.alphaTest>0,me=!!E.alphaHash,Ge=!!E.extensions,yt=Qn;E.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(yt=s.toneMapping);let Nt={shaderID:ne,shaderType:E.type,shaderName:E.name,vertexShader:et,fragmentShader:Z,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:Se,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Be,batchingColor:Be&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:as,alphaToCoverage:!!E.alphaToCoverage,map:je,matcap:J,envMap:se,envMapMode:se&&ee.mapping,envMapCubeUVHeight:V,aoMap:R,lightMap:Ce,bumpMap:te,normalMap:ye,displacementMap:d&&he,emissiveMap:Ne,normalMapObjectSpace:ye&&E.normalMapType===wu,normalMapTangentSpace:ye&&E.normalMapType===yh,metalnessMap:ve,roughnessMap:w,anisotropy:S,anisotropyMap:de,clearcoat:B,clearcoatMap:xe,clearcoatNormalMap:Ze,clearcoatRoughnessMap:ie,dispersion:Y,iridescence:Q,iridescenceMap:Me,iridescenceThicknessMap:Fe,sheen:q,sheenColorMap:Oe,sheenRoughnessMap:be,specularMap:Je,specularColorMap:Xe,specularIntensityMap:ct,transmission:Ee,transmissionMap:D,thicknessMap:fe,gradientMap:X,opaque:E.transparent===!1&&E.blending===Wi&&E.alphaToCoverage===!1,alphaMap:K,alphaTest:_e,alphaHash:me,combine:E.combine,mapUv:je&&_(E.map.channel),aoMapUv:R&&_(E.aoMap.channel),lightMapUv:Ce&&_(E.lightMap.channel),bumpMapUv:te&&_(E.bumpMap.channel),normalMapUv:ye&&_(E.normalMap.channel),displacementMapUv:he&&_(E.displacementMap.channel),emissiveMapUv:Ne&&_(E.emissiveMap.channel),metalnessMapUv:ve&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:de&&_(E.anisotropyMap.channel),clearcoatMapUv:xe&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(E.sheenRoughnessMap.channel),specularMapUv:Je&&_(E.specularMap.channel),specularColorMapUv:Xe&&_(E.specularColorMap.channel),specularIntensityMapUv:ct&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:fe&&_(E.thicknessMap.channel),alphaMapUv:K&&_(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ye||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(je||K),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ue,skinning:F.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:De,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,decodeVideoTexture:je&&E.map.isVideoTexture===!0&&Ke.getTransfer(E.map.colorSpace)===st,decodeVideoTextureEmissive:Ne&&E.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(E.emissiveMap.colorSpace)===st,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===vt,flipSided:E.side===wt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ge&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&E.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Nt.vertexUv1s=h.has(1),Nt.vertexUv2s=h.has(2),Nt.vertexUv3s=h.has(3),h.clear(),Nt}function m(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let C in E.defines)b.push(C),b.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(y(b,E),M(b,E),b.push(s.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function M(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let b=g[E.type],C;if(b){let O=xn[b];C=ii.clone(O.uniforms)}else C=E.uniforms;return C}function P(E,b){let C;for(let O=0,F=c.length;O<F;O++){let k=c[O];if(k.cacheKey===b){C=k,++C.usedTimes;break}}return C===void 0&&(C=new o0(s,b,E,r),c.push(C)),C}function A(E){if(--E.usedTimes===0){let b=c.indexOf(E);c[b]=c[c.length-1],c.pop(),E.destroy()}}function x(E){l.remove(E)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:P,releaseProgram:A,releaseShaderCache:x,programs:c,dispose:I}}function c0(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function h0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function $c(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Kc(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,p){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function a(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function h(u,d){t.length>1&&t.sort(u||h0),n.length>1&&n.sort(d||$c),i.length>1&&i.sort(d||$c)}function c(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:c,sort:h}}function u0(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Kc,s.set(n,[o])):i>=r.length?(o=new Kc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function d0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new j};break;case"SpotLight":t={position:new L,direction:new L,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new j,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new j,groundColor:new j};break;case"RectAreaLight":t={color:new j,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function f0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var p0=0;function m0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function g0(s){let e=new d0,t=f0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);let i=new L,r=new pt,o=new pt;function a(h){let c=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,y=0,M=0,v=0,P=0,A=0,x=0;h.sort(m0);for(let E=0,b=h.length;E<b;E++){let C=h[E],O=C.color,F=C.intensity,k=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=O.r*F,u+=O.g*F,d+=O.b*F;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],F);x++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,V=t.get(C);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=z,f++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(O).multiplyScalar(F),z.distance=k,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[_]=z;let ee=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,ee.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=ee.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=$,v++}_++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(O).multiplyScalar(F),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=z,p++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let ee=C.shadow,V=t.get(C);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,V.shadowCameraNear=ee.camera.near,V.shadowCameraFar=ee.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=z,g++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(F),z.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[m]=z,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==y||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==P||I.numLightProbes!==x)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=x,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=y,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=P,I.numLightProbes=x,n.version=p0++)}function l(h,c){let u=0,d=0,f=0,g=0,_=0,p=c.matrixWorldInverse;for(let m=0,y=h.length;m<y;m++){let M=h[m];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function Jc(s){let e=new g0(s),t=[],n=[];function i(c){h.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function l(c){e.setupView(t,c)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _0(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Jc(s),e.set(i,[a])):r>=o.length?(a=new Jc(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ps=class extends yi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends yi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},v0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`;function y0(s,e,t){let n=new Is,i=new W,r=new W,o=new Mt,a=new Ps({depthPacking:Bl}),l=new Ja,h={},c=t.maxTextureSize,u={[jn]:wt,[wt]:jn,[vt]:vt},d=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:v0,fragmentShader:x0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let m=this.type;this.render=function(A,x,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let E=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),O=s.state;O.setBlending(bn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=m!==Nn&&this.type===Nn,k=m===Nn&&this.type!==Nn;for(let $=0,z=A.length;$<z;$++){let ee=A[$],V=ee.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ne=V.getFrameExtents();if(i.multiply(ne),r.copy(V.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/ne.x),i.x=r.x*ne.x,V.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/ne.y),i.y=r.y*ne.y,V.mapSize.y=r.y)),V.map===null||F===!0||k===!0){let ae=this.type!==Nn?{minFilter:Jt,magFilter:Jt}:{};V.map!==null&&V.map.dispose(),V.map=new Dt(i.x,i.y,ae),V.map.texture.name=ee.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let pe=V.getViewportCount();for(let ae=0;ae<pe;ae++){let De=V.getViewport(ae);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),O.viewport(o),V.updateMatrices(ee,ae),n=V.getFrustum(),v(x,I,V.camera,ee,this.type)}V.isPointLightShadow!==!0&&this.type===Nn&&y(V,I),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(E,b,C)};function y(A,x){let I=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Dt(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(x,null,I,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(x,null,I,f,_,null)}function M(A,x,I,E){let b=null,C=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)b=C;else if(b=I.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let O=b.uuid,F=x.uuid,k=h[O];k===void 0&&(k={},h[O]=k);let $=k[F];$===void 0&&($=b.clone(),k[F]=$,x.addEventListener("dispose",P)),b=$}if(b.visible=x.visible,b.wireframe=x.wireframe,E===Nn?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=s.properties.get(b);O.light=I}return b}function v(A,x,I,E,b){if(A.visible===!1)return;if(A.layers.test(x.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Nn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let F=e.update(A),k=A.material;if(Array.isArray(k)){let $=F.groups;for(let z=0,ee=$.length;z<ee;z++){let V=$[z],ne=k[V.materialIndex];if(ne&&ne.visible){let pe=M(A,ne,E,b);A.onBeforeShadow(s,A,x,I,F,pe,V),s.renderBufferDirect(I,null,F,pe,A,V),A.onAfterShadow(s,A,x,I,F,pe,V)}}}else if(k.visible){let $=M(A,k,E,b);A.onBeforeShadow(s,A,x,I,F,$,null),s.renderBufferDirect(I,null,F,$,A,null),A.onAfterShadow(s,A,x,I,F,$,null)}}let O=A.children;for(let F=0,k=O.length;F<k;F++)v(O[F],x,I,E,b)}function P(A){A.target.removeEventListener("dispose",P);for(let I in h){let E=h[I],b=A.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var M0={[ta]:na,[ia]:oa,[sa]:aa,[Zi]:ra,[na]:ta,[oa]:ia,[aa]:sa,[ra]:Zi};function b0(s,e){function t(){let D=!1,fe=new Mt,X=null,K=new Mt(0,0,0,0);return{setMask:function(_e){X!==_e&&!D&&(s.colorMask(_e,_e,_e,_e),X=_e)},setLocked:function(_e){D=_e},setClear:function(_e,me,Ge,yt,Nt){Nt===!0&&(_e*=yt,me*=yt,Ge*=yt),fe.set(_e,me,Ge,yt),K.equals(fe)===!1&&(s.clearColor(_e,me,Ge,yt),K.copy(fe))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function n(){let D=!1,fe=!1,X=null,K=null,_e=null;return{setReversed:function(me){if(fe!==me){let Ge=e.get("EXT_clip_control");fe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let yt=_e;_e=null,this.setClear(yt)}fe=me},getReversed:function(){return fe},setTest:function(me){me?le(s.DEPTH_TEST):Ue(s.DEPTH_TEST)},setMask:function(me){X!==me&&!D&&(s.depthMask(me),X=me)},setFunc:function(me){if(fe&&(me=M0[me]),K!==me){switch(me){case ta:s.depthFunc(s.NEVER);break;case na:s.depthFunc(s.ALWAYS);break;case ia:s.depthFunc(s.LESS);break;case Zi:s.depthFunc(s.LEQUAL);break;case sa:s.depthFunc(s.EQUAL);break;case ra:s.depthFunc(s.GEQUAL);break;case oa:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=me}},setLocked:function(me){D=me},setClear:function(me){_e!==me&&(fe&&(me=1-me),s.clearDepth(me),_e=me)},reset:function(){D=!1,X=null,K=null,_e=null,fe=!1}}}function i(){let D=!1,fe=null,X=null,K=null,_e=null,me=null,Ge=null,yt=null,Nt=null;return{setTest:function(rt){D||(rt?le(s.STENCIL_TEST):Ue(s.STENCIL_TEST))},setMask:function(rt){fe!==rt&&!D&&(s.stencilMask(rt),fe=rt)},setFunc:function(rt,cn,Rn){(X!==rt||K!==cn||_e!==Rn)&&(s.stencilFunc(rt,cn,Rn),X=rt,K=cn,_e=Rn)},setOp:function(rt,cn,Rn){(me!==rt||Ge!==cn||yt!==Rn)&&(s.stencilOp(rt,cn,Rn),me=rt,Ge=cn,yt=Rn)},setLocked:function(rt){D=rt},setClear:function(rt){Nt!==rt&&(s.clearStencil(rt),Nt=rt)},reset:function(){D=!1,fe=null,X=null,K=null,_e=null,me=null,Ge=null,yt=null,Nt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,y=null,M=null,v=null,P=null,A=null,x=new j(0,0,0),I=0,E=!1,b=null,C=null,O=null,F=null,k=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=ee>=1):V.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=ee>=2);let ne=null,pe={},ae=s.getParameter(s.SCISSOR_BOX),De=s.getParameter(s.VIEWPORT),et=new Mt().fromArray(ae),Z=new Mt().fromArray(De);function re(D,fe,X,K){let _e=new Uint8Array(4),me=s.createTexture();s.bindTexture(D,me),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<X;Ge++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(fe+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return me}let Se={};Se[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(Zi),te(!1),ye(ec),le(s.CULL_FACE),R(bn);function le(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function Ue(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function He(D,fe){return u[D]!==fe?(s.bindFramebuffer(D,fe),u[D]=fe,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=fe),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Be(D,fe){let X=f,K=!1;if(D){X=d.get(fe),X===void 0&&(X=[],d.set(fe,X));let _e=D.textures;if(X.length!==_e.length||X[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Ge=_e.length;me<Ge;me++)X[me]=s.COLOR_ATTACHMENT0+me;X.length=_e.length,K=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,K=!0);K&&s.drawBuffers(X)}function je(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let J={[pi]:s.FUNC_ADD,[su]:s.FUNC_SUBTRACT,[ru]:s.FUNC_REVERSE_SUBTRACT};J[ou]=s.MIN,J[au]=s.MAX;let se={[lu]:s.ZERO,[cu]:s.ONE,[hu]:s.SRC_COLOR,[jo]:s.SRC_ALPHA,[gu]:s.SRC_ALPHA_SATURATE,[pu]:s.DST_COLOR,[du]:s.DST_ALPHA,[uu]:s.ONE_MINUS_SRC_COLOR,[ea]:s.ONE_MINUS_SRC_ALPHA,[mu]:s.ONE_MINUS_DST_COLOR,[fu]:s.ONE_MINUS_DST_ALPHA,[_u]:s.CONSTANT_COLOR,[vu]:s.ONE_MINUS_CONSTANT_COLOR,[xu]:s.CONSTANT_ALPHA,[yu]:s.ONE_MINUS_CONSTANT_ALPHA};function R(D,fe,X,K,_e,me,Ge,yt,Nt,rt){if(D===bn){_===!0&&(Ue(s.BLEND),_=!1);return}if(_===!1&&(le(s.BLEND),_=!0),D!==iu){if(D!==p||rt!==E){if((m!==pi||v!==pi)&&(s.blendEquation(s.FUNC_ADD),m=pi,v=pi),rt)switch(D){case Wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wt:s.blendFunc(s.ONE,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,M=null,P=null,A=null,x.set(0,0,0),I=0,p=D,E=rt}return}_e=_e||fe,me=me||X,Ge=Ge||K,(fe!==m||_e!==v)&&(s.blendEquationSeparate(J[fe],J[_e]),m=fe,v=_e),(X!==y||K!==M||me!==P||Ge!==A)&&(s.blendFuncSeparate(se[X],se[K],se[me],se[Ge]),y=X,M=K,P=me,A=Ge),(yt.equals(x)===!1||Nt!==I)&&(s.blendColor(yt.r,yt.g,yt.b,Nt),x.copy(yt),I=Nt),p=D,E=!1}function Ce(D,fe){D.side===vt?Ue(s.CULL_FACE):le(s.CULL_FACE);let X=D.side===wt;fe&&(X=!X),te(X),D.blending===Wi&&D.transparent===!1?R(bn):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function te(D){b!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),b=D)}function ye(D){D!==tu?(le(s.CULL_FACE),D!==C&&(D===ec?s.cullFace(s.BACK):D===nu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ue(s.CULL_FACE),C=D}function he(D){D!==O&&(z&&s.lineWidth(D),O=D)}function Ne(D,fe,X){D?(le(s.POLYGON_OFFSET_FILL),(F!==fe||k!==X)&&(s.polygonOffset(fe,X),F=fe,k=X)):Ue(s.POLYGON_OFFSET_FILL)}function ve(D){D?le(s.SCISSOR_TEST):Ue(s.SCISSOR_TEST)}function w(D){D===void 0&&(D=s.TEXTURE0+$-1),ne!==D&&(s.activeTexture(D),ne=D)}function S(D,fe,X){X===void 0&&(ne===null?X=s.TEXTURE0+$-1:X=ne);let K=pe[X];K===void 0&&(K={type:void 0,texture:void 0},pe[X]=K),(K.type!==D||K.texture!==fe)&&(ne!==X&&(s.activeTexture(X),ne=X),s.bindTexture(D,fe||Se[D]),K.type=D,K.texture=fe)}function B(){let D=pe[ne];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ze(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(D){et.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function be(D){Z.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Je(D,fe){let X=h.get(fe);X===void 0&&(X=new WeakMap,h.set(fe,X));let K=X.get(D);K===void 0&&(K=s.getUniformBlockIndex(fe,D.name),X.set(D,K))}function Xe(D,fe){let K=h.get(fe).get(D);l.get(fe)!==K&&(s.uniformBlockBinding(fe,K,D.__bindingPointIndex),l.set(fe,K))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},ne=null,pe={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,y=null,M=null,v=null,P=null,A=null,x=new j(0,0,0),I=0,E=!1,b=null,C=null,O=null,F=null,k=null,et.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ue,bindFramebuffer:He,drawBuffers:Be,useProgram:je,setBlending:R,setMaterial:Ce,setFlipSided:te,setCullFace:ye,setLineWidth:he,setPolygonOffset:Ne,setScissorTest:ve,activeTexture:w,bindTexture:S,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:Me,texImage3D:Fe,updateUBOMapping:Je,uniformBlockBinding:Xe,texStorage2D:Ze,texStorage3D:ie,texSubImage2D:q,texSubImage3D:Ee,compressedTexSubImage2D:de,compressedTexSubImage3D:xe,scissor:Oe,viewport:be,reset:ct}}function Qc(s,e,t,n){let i=S0(n);switch(t){case ph:return s*e;case gh:return s*e;case _h:return s*e*2;case Dl:return s*e/i.components*i.byteLength;case Ul:return s*e/i.components*i.byteLength;case vh:return s*e*2/i.components*i.byteLength;case Nl:return s*e*2/i.components*i.byteLength;case mh:return s*e*3/i.components*i.byteLength;case Vt:return s*e*4/i.components*i.byteLength;case Fl:return s*e*4/i.components*i.byteLength;case Mr:case br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sr:case Er:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case da:case pa:return Math.max(s,16)*Math.max(e,8)/4;case ua:case fa:return Math.max(s,8)*Math.max(e,8)/2;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Pa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tr:case La:case Da:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xh:case Ua:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Na:case Fa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S0(s){switch(s){case kn:case uh:return{byteLength:1,components:1};case Cs:case dh:case jt:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case vi:case Il:case Mn:return{byteLength:4,components:1};case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function E0(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new W,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return f?new OffscreenCanvas(w,S):Rr("canvas")}function _(w,S,B){let Y=1,Q=ve(w);if((Q.width>B||Q.height>B)&&(Y=B/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let q=Math.floor(Y*Q.width),Ee=Math.floor(Y*Q.height);u===void 0&&(u=g(q,Ee));let de=S?g(q,Ee):u;return de.width=q,de.height=Ee,de.getContext("2d").drawImage(w,0,0,q,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Ee+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function p(w){return w.generateMipmaps}function m(w){s.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(w,S,B,Y,Q=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=S;if(S===s.RED&&(B===s.FLOAT&&(q=s.R32F),B===s.HALF_FLOAT&&(q=s.R16F),B===s.UNSIGNED_BYTE&&(q=s.R8)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.R8UI),B===s.UNSIGNED_SHORT&&(q=s.R16UI),B===s.UNSIGNED_INT&&(q=s.R32UI),B===s.BYTE&&(q=s.R8I),B===s.SHORT&&(q=s.R16I),B===s.INT&&(q=s.R32I)),S===s.RG&&(B===s.FLOAT&&(q=s.RG32F),B===s.HALF_FLOAT&&(q=s.RG16F),B===s.UNSIGNED_BYTE&&(q=s.RG8)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RG8UI),B===s.UNSIGNED_SHORT&&(q=s.RG16UI),B===s.UNSIGNED_INT&&(q=s.RG32UI),B===s.BYTE&&(q=s.RG8I),B===s.SHORT&&(q=s.RG16I),B===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RGB8UI),B===s.UNSIGNED_SHORT&&(q=s.RGB16UI),B===s.UNSIGNED_INT&&(q=s.RGB32UI),B===s.BYTE&&(q=s.RGB8I),B===s.SHORT&&(q=s.RGB16I),B===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),B===s.UNSIGNED_INT&&(q=s.RGBA32UI),B===s.BYTE&&(q=s.RGBA8I),B===s.SHORT&&(q=s.RGBA16I),B===s.INT&&(q=s.RGBA32I)),S===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),S===s.RGBA){let Ee=Q?Jr:Ke.getTransfer(Y);B===s.FLOAT&&(q=s.RGBA32F),B===s.HALF_FLOAT&&(q=s.RGBA16F),B===s.UNSIGNED_BYTE&&(q=Ee===st?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(w,S){let B;return w?S===null||S===vi||S===Ji?B=s.DEPTH24_STENCIL8:S===Mn?B=s.DEPTH32F_STENCIL8:S===Cs&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===Ji?B=s.DEPTH_COMPONENT24:S===Mn?B=s.DEPTH_COMPONENT32F:S===Cs&&(B=s.DEPTH_COMPONENT16),B}function P(w,S){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==Jt&&w.minFilter!==rn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function A(w){let S=w.target;S.removeEventListener("dispose",A),I(S),S.isVideoTexture&&c.delete(S)}function x(w){let S=w.target;S.removeEventListener("dispose",x),b(S)}function I(w){let S=n.get(w);if(S.__webglInit===void 0)return;let B=w.source,Y=d.get(B);if(Y){let Q=Y[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(w),Object.keys(Y).length===0&&d.delete(B)}n.remove(w)}function E(w){let S=n.get(w);s.deleteTexture(S.__webglTexture);let B=w.source,Y=d.get(B);delete Y[S.__cacheKey],o.memory.textures--}function b(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let Q=0;Q<S.__webglFramebuffer[Y].length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[Y][Q]);else s.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)s.deleteFramebuffer(S.__webglFramebuffer[Y]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=w.textures;for(let Y=0,Q=B.length;Y<Q;Y++){let q=n.get(B[Y]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(w)}let C=0;function O(){C=0}function F(){let w=C;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),C+=1,w}function k(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function $(w,S){let B=n.get(w);if(w.isVideoTexture&&he(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,w,S);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function z(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Z(B,w,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function ee(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Z(B,w,S);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function V(w,S){let B=n.get(w);if(w.version>0&&B.__version!==w.version){re(B,w,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}let ne={[Ot]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[ha]:s.MIRRORED_REPEAT},pe={[Jt]:s.NEAREST,[Eu]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[xo]:s.LINEAR_MIPMAP_NEAREST,[Bn]:s.LINEAR_MIPMAP_LINEAR},ae={[Au]:s.NEVER,[Du]:s.ALWAYS,[Ru]:s.LESS,[Mh]:s.LEQUAL,[Cu]:s.EQUAL,[Lu]:s.GEQUAL,[Iu]:s.GREATER,[Pu]:s.NOTEQUAL};function De(w,S){if(S.type===Mn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===rn||S.magFilter===xo||S.magFilter===$s||S.magFilter===Bn||S.minFilter===rn||S.minFilter===xo||S.minFilter===$s||S.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ne[S.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ne[S.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ne[S.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,pe[S.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jt||S.minFilter!==$s&&S.minFilter!==Bn||S.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function et(w,S){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",A));let Y=S.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let q=k(S);if(q!==w.__cacheKey){Q[q]===void 0&&(Q[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[q].usedTimes++;let Ee=Q[w.__cacheKey];Ee!==void 0&&(Q[w.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(S)),w.__cacheKey=q,w.__webglTexture=Q[q].texture}return B}function Z(w,S,B){let Y=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=s.TEXTURE_3D);let Q=et(w,S),q=S.source;t.bindTexture(Y,w.__webglTexture,s.TEXTURE0+B);let Ee=n.get(q);if(q.version!==Ee.__version||Q===!0){t.activeTexture(s.TEXTURE0+B);let de=Ke.getPrimaries(Ke.workingColorSpace),xe=S.colorSpace===yn?null:Ke.getPrimaries(S.colorSpace),Ze=S.colorSpace===yn||de===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let ie=_(S.image,!1,i.maxTextureSize);ie=Ne(S,ie);let Me=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),Oe=M(S.internalFormat,Me,Fe,S.colorSpace,S.isVideoTexture);De(Y,S);let be,Je=S.mipmaps,Xe=S.isVideoTexture!==!0,ct=Ee.__version===void 0||Q===!0,D=q.dataReady,fe=P(S,ie);if(S.isDepthTexture)Oe=v(S.format===Qi,S.type),ct&&(Xe?t.texStorage2D(s.TEXTURE_2D,1,Oe,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ie.width,ie.height,0,Me,Fe,null));else if(S.isDataTexture)if(Je.length>0){Xe&&ct&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,Je[0].width,Je[0].height);for(let X=0,K=Je.length;X<K;X++)be=Je[X],Xe?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,be.width,be.height,Me,Fe,be.data):t.texImage2D(s.TEXTURE_2D,X,Oe,be.width,be.height,0,Me,Fe,be.data);S.generateMipmaps=!1}else Xe?(ct&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,ie.width,ie.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,Me,Fe,ie.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,ie.width,ie.height,0,Me,Fe,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Oe,Je[0].width,Je[0].height,ie.depth);for(let X=0,K=Je.length;X<K;X++)if(be=Je[X],S.format!==Vt)if(Me!==null)if(Xe){if(D)if(S.layerUpdates.size>0){let _e=Qc(be.width,be.height,S.format,S.type);for(let me of S.layerUpdates){let Ge=be.data.subarray(me*_e/be.data.BYTES_PER_ELEMENT,(me+1)*_e/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,me,be.width,be.height,1,Me,Ge)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,ie.depth,Me,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Oe,be.width,be.height,ie.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,ie.depth,Me,Fe,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Oe,be.width,be.height,ie.depth,0,Me,Fe,be.data)}else{Xe&&ct&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,Je[0].width,Je[0].height);for(let X=0,K=Je.length;X<K;X++)be=Je[X],S.format!==Vt?Me!==null?Xe?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Oe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,be.width,be.height,Me,Fe,be.data):t.texImage2D(s.TEXTURE_2D,X,Oe,be.width,be.height,0,Me,Fe,be.data)}else if(S.isDataArrayTexture)if(Xe){if(ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Oe,ie.width,ie.height,ie.depth),D)if(S.layerUpdates.size>0){let X=Qc(ie.width,ie.height,S.format,S.type);for(let K of S.layerUpdates){let _e=ie.data.subarray(K*X/ie.data.BYTES_PER_ELEMENT,(K+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,Me,Fe,_e)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(S.isData3DTexture)Xe?(ct&&t.texStorage3D(s.TEXTURE_3D,fe,Oe,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(S.isFramebufferTexture){if(ct)if(Xe)t.texStorage2D(s.TEXTURE_2D,fe,Oe,ie.width,ie.height);else{let X=ie.width,K=ie.height;for(let _e=0;_e<fe;_e++)t.texImage2D(s.TEXTURE_2D,_e,Oe,X,K,0,Me,Fe,null),X>>=1,K>>=1}}else if(Je.length>0){if(Xe&&ct){let X=ve(Je[0]);t.texStorage2D(s.TEXTURE_2D,fe,Oe,X.width,X.height)}for(let X=0,K=Je.length;X<K;X++)be=Je[X],Xe?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Me,Fe,be):t.texImage2D(s.TEXTURE_2D,X,Oe,Me,Fe,be);S.generateMipmaps=!1}else if(Xe){if(ct){let X=ve(ie);t.texStorage2D(s.TEXTURE_2D,fe,Oe,X.width,X.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Fe,ie)}else t.texImage2D(s.TEXTURE_2D,0,Oe,Me,Fe,ie);p(S)&&m(Y),Ee.__version=q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function re(w,S,B){if(S.image.length!==6)return;let Y=et(w,S),Q=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+B);let q=n.get(Q);if(Q.version!==q.__version||Y===!0){t.activeTexture(s.TEXTURE0+B);let Ee=Ke.getPrimaries(Ke.workingColorSpace),de=S.colorSpace===yn?null:Ke.getPrimaries(S.colorSpace),xe=S.colorSpace===yn||Ee===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ze=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let K=0;K<6;K++)!Ze&&!ie?Me[K]=_(S.image[K],!0,i.maxCubemapSize):Me[K]=ie?S.image[K].image:S.image[K],Me[K]=Ne(S,Me[K]);let Fe=Me[0],Oe=r.convert(S.format,S.colorSpace),be=r.convert(S.type),Je=M(S.internalFormat,Oe,be,S.colorSpace),Xe=S.isVideoTexture!==!0,ct=q.__version===void 0||Y===!0,D=Q.dataReady,fe=P(S,Fe);De(s.TEXTURE_CUBE_MAP,S);let X;if(Ze){Xe&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Je,Fe.width,Fe.height);for(let K=0;K<6;K++){X=Me[K].mipmaps;for(let _e=0;_e<X.length;_e++){let me=X[_e];S.format!==Vt?Oe!==null?Xe?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e,0,0,me.width,me.height,Oe,me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e,Je,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e,0,0,me.width,me.height,Oe,be,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e,Je,me.width,me.height,0,Oe,be,me.data)}}}else{if(X=S.mipmaps,Xe&&ct){X.length>0&&fe++;let K=ve(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Je,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Xe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Me[K].width,Me[K].height,Oe,be,Me[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Je,Me[K].width,Me[K].height,0,Oe,be,Me[K].data);for(let _e=0;_e<X.length;_e++){let Ge=X[_e].image[K].image;Xe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e+1,0,0,Ge.width,Ge.height,Oe,be,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e+1,Je,Ge.width,Ge.height,0,Oe,be,Ge.data)}}else{Xe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Oe,be,Me[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Je,Oe,be,Me[K]);for(let _e=0;_e<X.length;_e++){let me=X[_e];Xe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e+1,0,0,Oe,be,me.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e+1,Je,Oe,be,me.image[K])}}}p(S)&&m(s.TEXTURE_CUBE_MAP),q.__version=Q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Se(w,S,B,Y,Q,q){let Ee=r.convert(B.format,B.colorSpace),de=r.convert(B.type),xe=M(B.internalFormat,Ee,de,B.colorSpace),Ze=n.get(S),ie=n.get(B);if(ie.__renderTarget=S,!Ze.__hasExternalTextures){let Me=Math.max(1,S.width>>q),Fe=Math.max(1,S.height>>q);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,xe,Me,Fe,S.depth,0,Ee,de,null):t.texImage2D(Q,q,xe,Me,Fe,0,Ee,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,Q,ie.__webglTexture,0,te(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,Q,ie.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(w,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,w),S.depthBuffer){let Y=S.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,q=v(S.stencilBuffer,Q),Ee=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=te(S);ye(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,q,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,w)}else{let Y=S.textures;for(let Q=0;Q<Y.length;Q++){let q=Y[Q],Ee=r.convert(q.format,q.colorSpace),de=r.convert(q.type),xe=M(q.internalFormat,Ee,de,q.colorSpace),Ze=te(S);B&&ye(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,xe,S.width,S.height):ye(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze,xe,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,xe,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let Q=Y.__webglTexture,q=te(S);if(S.depthTexture.format===Xi)ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Qi)ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function He(w){let S=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Y}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ue(S.__webglFramebuffer,w)}else if(B){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=s.createRenderbuffer(),le(S.__webglDepthbuffer[Y],w,!1);else{let Q=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),le(S.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(w,S,B){let Y=n.get(w);S!==void 0&&Se(Y.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&He(w)}function je(w){let S=w.texture,B=n.get(w),Y=n.get(S);w.addEventListener("dispose",x);let Q=w.textures,q=w.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=S.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[de]=[];for(let xe=0;xe<S.mipmaps.length;xe++)B.__webglFramebuffer[de][xe]=s.createFramebuffer()}else B.__webglFramebuffer[de]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)B.__webglFramebuffer[de]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let de=0,xe=Q.length;de<xe;de++){let Ze=n.get(Q[de]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&ye(w)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){let xe=Q[de];B.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[de]);let Ze=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),Me=M(xe.internalFormat,Ze,ie,xe.colorSpace,w.isXRRenderTarget===!0),Fe=te(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,Me,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,B.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),le(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),De(s.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)Se(B.__webglFramebuffer[de][xe],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,xe);else Se(B.__webglFramebuffer[de],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(S)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,xe=Q.length;de<xe;de++){let Ze=Q[de],ie=n.get(Ze);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),De(s.TEXTURE_2D,Ze),Se(B.__webglFramebuffer,w,Ze,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),p(Ze)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,Y.__webglTexture),De(de,S),S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)Se(B.__webglFramebuffer[xe],w,S,s.COLOR_ATTACHMENT0,de,xe);else Se(B.__webglFramebuffer,w,S,s.COLOR_ATTACHMENT0,de,0);p(S)&&m(de),t.unbindTexture()}w.depthBuffer&&He(w)}function J(w){let S=w.textures;for(let B=0,Y=S.length;B<Y;B++){let Q=S[B];if(p(Q)){let q=y(w),Ee=n.get(Q).__webglTexture;t.bindTexture(q,Ee),m(q),t.unbindTexture()}}}let se=[],R=[];function Ce(w){if(w.samples>0){if(ye(w)===!1){let S=w.textures,B=w.width,Y=w.height,Q=s.COLOR_BUFFER_BIT,q=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(w),de=S.length>1;if(de)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[xe]);let Ze=n.get(S[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ze,0)}s.blitFramebuffer(0,0,B,Y,0,0,B,Y,Q,s.NEAREST),l===!0&&(se.length=0,R.length=0,se.push(s.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(se.push(q),R.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[xe]);let Ze=n.get(S[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,Ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function te(w){return Math.min(i.maxSamples,w.samples)}function ye(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function he(w){let S=o.render.frame;c.get(w)!==S&&(c.set(w,S),w.update())}function Ne(w,S){let B=w.colorSpace,Y=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==as&&B!==yn&&(Ke.getTransfer(B)===st?(Y!==Vt||Q!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function ve(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=z,this.setTexture3D=ee,this.setTextureCube=V,this.rebindTextures=Be,this.setupRenderTarget=je,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ye}function T0(s,e){function t(n,i=yn){let r,o=Ke.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return s.BYTE;if(n===dh)return s.SHORT;if(n===Cs)return s.UNSIGNED_SHORT;if(n===Il)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===jt)return s.HALF_FLOAT;if(n===ph)return s.ALPHA;if(n===mh)return s.RGB;if(n===Vt)return s.RGBA;if(n===gh)return s.LUMINANCE;if(n===_h)return s.LUMINANCE_ALPHA;if(n===Xi)return s.DEPTH_COMPONENT;if(n===Qi)return s.DEPTH_STENCIL;if(n===Dl)return s.RED;if(n===Ul)return s.RED_INTEGER;if(n===vh)return s.RG;if(n===Nl)return s.RG_INTEGER;if(n===Fl)return s.RGBA_INTEGER;if(n===Mr||n===br||n===Sr||n===Er)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ma||n===ga)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_a)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===va||n===xa||n===ya||n===Ma||n===ba||n===Sa||n===Ea||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===va)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===La||n===Da)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xh||n===Ua||n===Na||n===Fa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Qa=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(h,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},A0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R0=`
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

}`,ja=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Xt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new at({vertexShader:A0,fragmentShader:R0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends ei{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,_=new ja,p=t.getContextAttributes(),m=null,y=null,M=[],v=[],P=new W,A=null,x=new kt;x.viewport=new Mt;let I=new kt;I.viewport=new Mt;let E=[x,I],b=new Qa,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=M[Z];return re===void 0&&(re=new Ts,M[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=M[Z];return re===void 0&&(re=new Ts,M[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=M[Z];return re===void 0&&(re=new Ts,M[Z]=re),re.getHandSpace()};function F(Z){let re=v.indexOf(Z.inputSource);if(re===-1)return;let Se=M[re];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,h||o),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",$);for(let Z=0;Z<M.length;Z++){let re=v[Z];re!==null&&(v[Z]=null,M[Z].disconnect(re))}C=null,O=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,y=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",k),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){let re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Dt(f.framebufferWidth,f.framebufferHeight,{format:Vt,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let re=null,Se=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?Qi:Xi,Se=p.stencil?Ji:vi);let Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ue),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Dt(d.textureWidth,d.textureHeight,{format:Vt,type:kn,depthTexture:new Fr(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Z){for(let re=0;re<Z.removed.length;re++){let Se=Z.removed[re],le=v.indexOf(Se);le>=0&&(v[le]=null,M[le].disconnect(Se))}for(let re=0;re<Z.added.length;re++){let Se=Z.added[re],le=v.indexOf(Se);if(le===-1){for(let He=0;He<M.length;He++)if(He>=v.length){v.push(Se),le=He;break}else if(v[He]===null){v[He]=Se,le=He;break}if(le===-1)break}let Ue=M[le];Ue&&Ue.connect(Se)}}let z=new L,ee=new L;function V(Z,re,Se){z.setFromMatrixPosition(re.matrixWorld),ee.setFromMatrixPosition(Se.matrixWorld);let le=z.distanceTo(ee),Ue=re.projectionMatrix.elements,He=Se.projectionMatrix.elements,Be=Ue[14]/(Ue[10]-1),je=Ue[14]/(Ue[10]+1),J=(Ue[9]+1)/Ue[5],se=(Ue[9]-1)/Ue[5],R=(Ue[8]-1)/Ue[0],Ce=(He[8]+1)/He[0],te=Be*R,ye=Be*Ce,he=le/(-R+Ce),Ne=he*-R;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ne),Z.translateZ(he),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ue[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let ve=Be+he,w=je+he,S=te-Ne,B=ye+(le-Ne),Y=J*je/w*ve,Q=se*je/w*ve;Z.projectionMatrix.makePerspective(S,B,Y,Q,ve,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ne(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let re=Z.near,Se=Z.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(Se=_.depthFar)),b.near=I.near=x.near=re,b.far=I.far=x.far=Se,(C!==b.near||O!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,O=b.far),x.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,b.layers.mask=x.layers.mask|I.layers.mask;let le=Z.parent,Ue=b.cameras;ne(b,le);for(let He=0;He<Ue.length;He++)ne(Ue[He],le);Ue.length===2?V(b,x,I):b.projectionMatrix.copy(x.projectionMatrix),pe(Z,b,le)};function pe(Z,re,Se){Se===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Oa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let ae=null;function De(Z,re){if(c=re.getViewerPose(h||o),g=re,c!==null){let Se=c.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let le=!1;Se.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let He=0;He<Se.length;He++){let Be=Se[He],je=null;if(f!==null)je=f.getViewport(Be);else{let se=u.getViewSubImage(d,Be);je=se.viewport,He===0&&(e.setRenderTargetTextures(y,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(y))}let J=E[He];J===void 0&&(J=new kt,J.layers.enable(He),J.viewport=new Mt,E[He]=J),J.matrix.fromArray(Be.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Be.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(je.x,je.y,je.width,je.height),He===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(J)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){let He=u.getDepthInformation(Se[0]);He&&He.isValid&&He.texture&&_.init(e,He,i.renderState)}}for(let Se=0;Se<M.length;Se++){let le=v[Se],Ue=M[Se];le!==null&&Ue!==void 0&&Ue.update(le,re,h||o)}ae&&ae(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let et=new Th;et.setAnimationLoop(De),this.setAnimationLoop=function(Z){ae=Z},this.dispose=function(){}}},di=new Sn,C0=new pt;function I0(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Eh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,M):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===wt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===wt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,di.copy(v),di.x*=-1,di.y*=-1,di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),p.envMapRotation.value.setFromMatrix4(C0.makeRotationFromEuler(di)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function P0(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let v=M.program;n.uniformBlockBinding(y,v)}function h(y,M){let v=i[y.id];v===void 0&&(g(y),v=c(y),i[y.id]=v,y.addEventListener("dispose",p));let P=M.program;n.updateUBOMapping(y,P);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function c(y){let M=u();y.__bindingPointIndex=M;let v=s.createBuffer(),P=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=i[y.id],v=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,x=v.length;A<x;A++){let I=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,b=I.length;E<b;E++){let C=I[E];if(f(C,A,E,P)===!0){let O=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],k=0;for(let $=0;$<F.length;$++){let z=F[$],ee=_(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,O+k,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,k),k+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,M,v,P){let A=y.value,x=M+"_"+v;if(P[x]===void 0)return typeof A=="number"||typeof A=="boolean"?P[x]=A:P[x]=A.clone(),!0;{let I=P[x];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return P[x]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(y){let M=y.uniforms,v=0,P=16;for(let x=0,I=M.length;x<I;x++){let E=Array.isArray(M[x])?M[x]:[M[x]];for(let b=0,C=E.length;b<C;b++){let O=E[b],F=Array.isArray(O.value)?O.value:[O.value];for(let k=0,$=F.length;k<$;k++){let z=F[k],ee=_(z),V=v%P,ne=V%ee.boundary,pe=V+ne;v+=ne,pe!==0&&P-pe<ee.storage&&(v+=P-pe),O.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=ee.storage}}}let A=v%P;return A>0&&(v+=P-A),y.__size=v,y.__cache={},this}function _(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:h,dispose:m}}var Br=class{constructor(e={}){let{canvas:t=Nu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=Qn,this.toneMappingExposure=1;let v=this,P=!1,A=0,x=0,I=null,E=-1,b=null,C=new Mt,O=new Mt,F=null,k=new j(0),$=0,z=t.width,ee=t.height,V=1,ne=null,pe=null,ae=new Mt(0,0,z,ee),De=new Mt(0,0,z,ee),et=!1,Z=new Is,re=!1,Se=!1,le=new pt,Ue=new pt,He=new L,Be=new Mt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function se(){return I===null?V:1}let R=n;function Ce(T,U){return t.getContext(T,U)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sl}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",me,!1),R===null){let U="webgl2";if(R=Ce(U,T),R===null)throw Ce(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let te,ye,he,Ne,ve,w,S,B,Y,Q,q,Ee,de,xe,Ze,ie,Me,Fe,Oe,be,Je,Xe,ct,D;function fe(){te=new qp(R),te.init(),Xe=new T0(R,te),ye=new zp(R,te,e,Xe),he=new b0(R,te),ye.reverseDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Ne=new Kp(R),ve=new c0,w=new E0(R,te,he,ve,ye,Xe,Ne),S=new Vp(v),B=new Yp(v),Y=new nd(R),ct=new Hp(R,Y),Q=new Zp(R,Y,Ne,ct),q=new Qp(R,Q,Y,Ne),Oe=new Jp(R,ye,w),ie=new Gp(ve),Ee=new l0(v,S,B,te,ye,ct,ie),de=new I0(v,ve),xe=new u0,Ze=new _0(te),Fe=new Op(v,S,B,he,q,f,l),Me=new y0(v,q,ye),D=new P0(R,Ne,ye,he),be=new kp(R,te,Ne),Je=new $p(R,te,Ne),Ne.programs=Ee.programs,v.capabilities=ye,v.extensions=te,v.properties=ve,v.renderLists=xe,v.shadowMap=Me,v.state=he,v.info=Ne}fe();let X=new el(v,R);this.xr=X,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(z,ee,!1))},this.getSize=function(T){return T.set(z,ee)},this.setSize=function(T,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,ee=U,t.width=Math.floor(T*V),t.height=Math.floor(U*V),H===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(z*V,ee*V).floor()},this.setDrawingBufferSize=function(T,U,H){z=T,ee=U,V=H,t.width=Math.floor(T*H),t.height=Math.floor(U*H),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,U,H,G){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,U,H,G),he.viewport(C.copy(ae).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,U,H,G){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,U,H,G),he.scissor(O.copy(De).multiplyScalar(V).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(T){he.setScissorTest(et=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(T=!0,U=!0,H=!0){let G=0;if(T){let N=!1;if(I!==null){let oe=I.texture.format;N=oe===Fl||oe===Nl||oe===Ul}if(N){let oe=I.texture.type,ge=oe===kn||oe===vi||oe===Cs||oe===Ji||oe===Pl||oe===Ll,Te=Fe.getClearColor(),we=Fe.getClearAlpha(),ke=Te.r,Ve=Te.g,Ae=Te.b;ge?(g[0]=ke,g[1]=Ve,g[2]=Ae,g[3]=we,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=ke,_[1]=Ve,_[2]=Ae,_[3]=we,R.clearBufferiv(R.COLOR,0,_))}else G|=R.COLOR_BUFFER_BIT}U&&(G|=R.DEPTH_BUFFER_BIT),H&&(G|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",me,!1),xe.dispose(),Ze.dispose(),ve.dispose(),S.dispose(),B.dispose(),q.dispose(),ct.dispose(),D.dispose(),Ee.dispose(),X.dispose(),X.removeEventListener("sessionstart",Yl),X.removeEventListener("sessionend",ql),oi.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Ne.autoReset,U=Me.enabled,H=Me.autoUpdate,G=Me.needsUpdate,N=Me.type;fe(),Ne.autoReset=T,Me.enabled=U,Me.autoUpdate=H,Me.needsUpdate=G,Me.type=N}function me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){let U=T.target;U.removeEventListener("dispose",Ge),yt(U)}function yt(T){Nt(T),ve.remove(T)}function Nt(T){let U=ve.get(T).programs;U!==void 0&&(U.forEach(function(H){Ee.releaseProgram(H)}),T.isShaderMaterial&&Ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,H,G,N,oe){U===null&&(U=je);let ge=N.isMesh&&N.matrixWorld.determinant()<0,Te=Qh(T,U,H,G,N);he.setMaterial(G,ge);let we=H.index,ke=1;if(G.wireframe===!0){if(we=Q.getWireframeAttribute(H),we===void 0)return;ke=2}let Ve=H.drawRange,Ae=H.attributes.position,tt=Ve.start*ke,ht=(Ve.start+Ve.count)*ke;oe!==null&&(tt=Math.max(tt,oe.start*ke),ht=Math.min(ht,(oe.start+oe.count)*ke)),we!==null?(tt=Math.max(tt,0),ht=Math.min(ht,we.count)):Ae!=null&&(tt=Math.max(tt,0),ht=Math.min(ht,Ae.count));let dt=ht-tt;if(dt<0||dt===1/0)return;ct.setup(N,G,Te,H,we);let zt,nt=be;if(we!==null&&(zt=Y.get(we),nt=Je,nt.setIndex(zt)),N.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*se()),nt.setMode(R.LINES)):nt.setMode(R.TRIANGLES);else if(N.isLine){let Ie=G.linewidth;Ie===void 0&&(Ie=1),he.setLineWidth(Ie*se()),N.isLineSegments?nt.setMode(R.LINES):N.isLineLoop?nt.setMode(R.LINE_LOOP):nt.setMode(R.LINE_STRIP)}else N.isPoints?nt.setMode(R.POINTS):N.isSprite&&nt.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ie=N._multiDrawStarts,Cn=N._multiDrawCounts,it=N._multiDrawCount,hn=we?Y.get(we).bytesPerElement:1,wi=ve.get(G).currentProgram.getUniforms();for(let Zt=0;Zt<it;Zt++)wi.setValue(R,"_gl_DrawID",Zt),nt.render(Ie[Zt]/hn,Cn[Zt])}else if(N.isInstancedMesh)nt.renderInstances(tt,dt,N.count);else if(H.isInstancedBufferGeometry){let Ie=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Cn=Math.min(H.instanceCount,Ie);nt.renderInstances(tt,dt,Cn)}else nt.render(tt,dt)};function rt(T,U,H){T.transparent===!0&&T.side===vt&&T.forceSinglePass===!1?(T.side=wt,T.needsUpdate=!0,Zs(T,U,H),T.side=jn,T.needsUpdate=!0,Zs(T,U,H),T.side=vt):Zs(T,U,H)}this.compile=function(T,U,H=null){H===null&&(H=T),m=Ze.get(H),m.init(U),M.push(m),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),T!==H&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let G=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let oe=N.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){let Te=oe[ge];rt(Te,H,N),G.add(Te)}else rt(oe,H,N),G.add(oe)}),M.pop(),m=null,G},this.compileAsync=function(T,U,H=null){let G=this.compile(T,U,H);return new Promise(N=>{function oe(){if(G.forEach(function(ge){ve.get(ge).currentProgram.isReady()&&G.delete(ge)}),G.size===0){N(T);return}setTimeout(oe,10)}te.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let cn=null;function Rn(T){cn&&cn(T)}function Yl(){oi.stop()}function ql(){oi.start()}let oi=new Th;oi.setAnimationLoop(Rn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(T){cn=T,X.setAnimationLoop(T),T===null?oi.stop():oi.start()},X.addEventListener("sessionstart",Yl),X.addEventListener("sessionend",ql),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,U,I),m=Ze.get(T,M.length),m.init(U),M.push(m),Ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Ue),Se=this.localClippingEnabled,re=ie.init(this.clippingPlanes,Se),p=xe.get(T,y.length),p.init(),y.push(p),X.enabled===!0&&X.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&vo(oe,U,-1/0,v.sortObjects)}vo(T,U,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(ne,pe),J=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,J&&Fe.addToRenderList(p,T),this.info.render.frame++,re===!0&&ie.beginShadows();let H=m.state.shadowsArray;Me.render(H,T,U),re===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=p.opaque,N=p.transmissive;if(m.setupLights(),U.isArrayCamera){let oe=U.cameras;if(N.length>0)for(let ge=0,Te=oe.length;ge<Te;ge++){let we=oe[ge];$l(G,N,T,we)}J&&Fe.render(T);for(let ge=0,Te=oe.length;ge<Te;ge++){let we=oe[ge];Zl(p,T,we,we.viewport)}}else N.length>0&&$l(G,N,T,U),J&&Fe.render(T),Zl(p,T,U);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(v,T,U),ct.resetDefaultState(),E=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],re===!0&&ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function vo(T,U,H,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){G&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ue);let ge=q.update(T),Te=T.material;Te.visible&&p.push(T,ge,Te,H,Be.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){let ge=q.update(T),Te=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Be.copy(ge.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(Ue)),Array.isArray(Te)){let we=ge.groups;for(let ke=0,Ve=we.length;ke<Ve;ke++){let Ae=we[ke],tt=Te[Ae.materialIndex];tt&&tt.visible&&p.push(T,ge,tt,H,Be.z,Ae)}}else Te.visible&&p.push(T,ge,Te,H,Be.z,null)}}let oe=T.children;for(let ge=0,Te=oe.length;ge<Te;ge++)vo(oe[ge],U,H,G)}function Zl(T,U,H,G){let N=T.opaque,oe=T.transmissive,ge=T.transparent;m.setupLightsView(H),re===!0&&ie.setGlobalState(v.clippingPlanes,H),G&&he.viewport(C.copy(G)),N.length>0&&qs(N,U,H),oe.length>0&&qs(oe,U,H),ge.length>0&&qs(ge,U,H),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function $l(T,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Dt(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?jt:kn,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let oe=m.state.transmissionRenderTarget[G.id],ge=G.viewport||C;oe.setSize(ge.z,ge.w);let Te=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(k),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),J&&Fe.render(H);let we=v.toneMapping;v.toneMapping=Qn;let ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),re===!0&&ie.setGlobalState(v.clippingPlanes,G),qs(T,H,G),w.updateMultisampleRenderTarget(oe),w.updateRenderTargetMipmap(oe),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ae=0,tt=U.length;Ae<tt;Ae++){let ht=U[Ae],dt=ht.object,zt=ht.geometry,nt=ht.material,Ie=ht.group;if(nt.side===vt&&dt.layers.test(G.layers)){let Cn=nt.side;nt.side=wt,nt.needsUpdate=!0,Kl(dt,H,G,zt,nt,Ie),nt.side=Cn,nt.needsUpdate=!0,Ve=!0}}Ve===!0&&(w.updateMultisampleRenderTarget(oe),w.updateRenderTargetMipmap(oe))}v.setRenderTarget(Te),v.setClearColor(k,$),ke!==void 0&&(G.viewport=ke),v.toneMapping=we}function qs(T,U,H){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,oe=T.length;N<oe;N++){let ge=T[N],Te=ge.object,we=ge.geometry,ke=G===null?ge.material:G,Ve=ge.group;Te.layers.test(H.layers)&&Kl(Te,U,H,we,ke,Ve)}}function Kl(T,U,H,G,N,oe){T.onBeforeRender(v,U,H,G,N,oe),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(v,U,H,G,T,oe),N.transparent===!0&&N.side===vt&&N.forceSinglePass===!1?(N.side=wt,N.needsUpdate=!0,v.renderBufferDirect(H,U,G,N,T,oe),N.side=jn,N.needsUpdate=!0,v.renderBufferDirect(H,U,G,N,T,oe),N.side=vt):v.renderBufferDirect(H,U,G,N,T,oe),T.onAfterRender(v,U,H,G,N,oe)}function Zs(T,U,H){U.isScene!==!0&&(U=je);let G=ve.get(T),N=m.state.lights,oe=m.state.shadowsArray,ge=N.state.version,Te=Ee.getParameters(T,N.state,oe,U,H),we=Ee.getProgramCacheKey(Te),ke=G.programs;G.environment=T.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(T.isMeshStandardMaterial?B:S).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",Ge),ke=new Map,G.programs=ke);let Ve=ke.get(we);if(Ve!==void 0){if(G.currentProgram===Ve&&G.lightsStateVersion===ge)return Ql(T,Te),Ve}else Te.uniforms=Ee.getUniforms(T),T.onBeforeCompile(Te,v),Ve=Ee.acquireProgram(Te,we),ke.set(we,Ve),G.uniforms=Te.uniforms;let Ae=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=ie.uniform),Ql(T,Te),G.needsLights=eu(T),G.lightsStateVersion=ge,G.needsLights&&(Ae.ambientLightColor.value=N.state.ambient,Ae.lightProbe.value=N.state.probe,Ae.directionalLights.value=N.state.directional,Ae.directionalLightShadows.value=N.state.directionalShadow,Ae.spotLights.value=N.state.spot,Ae.spotLightShadows.value=N.state.spotShadow,Ae.rectAreaLights.value=N.state.rectArea,Ae.ltc_1.value=N.state.rectAreaLTC1,Ae.ltc_2.value=N.state.rectAreaLTC2,Ae.pointLights.value=N.state.point,Ae.pointLightShadows.value=N.state.pointShadow,Ae.hemisphereLights.value=N.state.hemi,Ae.directionalShadowMap.value=N.state.directionalShadowMap,Ae.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ae.spotShadowMap.value=N.state.spotShadowMap,Ae.spotLightMatrix.value=N.state.spotLightMatrix,Ae.spotLightMap.value=N.state.spotLightMap,Ae.pointShadowMap.value=N.state.pointShadowMap,Ae.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ve,G.uniformsList=null,Ve}function Jl(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=qi.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Ql(T,U){let H=ve.get(T);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Qh(T,U,H,G,N){U.isScene!==!0&&(U=je),w.resetTextureUnits();let oe=U.fog,ge=G.isMeshStandardMaterial?U.environment:null,Te=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:as,we=(G.isMeshStandardMaterial?B:S).get(G.envMap||ge),ke=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ve=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,ht=!!H.morphAttributes.color,dt=Qn;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(dt=v.toneMapping);let zt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=zt!==void 0?zt.length:0,Ie=ve.get(G),Cn=m.state.lights;if(re===!0&&(Se===!0||T!==b)){let nn=T===b&&G.id===E;ie.setState(G,T,nn)}let it=!1;G.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Cn.state.version||Ie.outputColorSpace!==Te||N.isBatchedMesh&&Ie.batching===!1||!N.isBatchedMesh&&Ie.batching===!0||N.isBatchedMesh&&Ie.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ie.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ie.instancing===!1||!N.isInstancedMesh&&Ie.instancing===!0||N.isSkinnedMesh&&Ie.skinning===!1||!N.isSkinnedMesh&&Ie.skinning===!0||N.isInstancedMesh&&Ie.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ie.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ie.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ie.instancingMorph===!1&&N.morphTexture!==null||Ie.envMap!==we||G.fog===!0&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ie.numPlanes||Ie.numIntersection!==ie.numIntersection)||Ie.vertexAlphas!==ke||Ie.vertexTangents!==Ve||Ie.morphTargets!==Ae||Ie.morphNormals!==tt||Ie.morphColors!==ht||Ie.toneMapping!==dt||Ie.morphTargetsCount!==nt)&&(it=!0):(it=!0,Ie.__version=G.version);let hn=Ie.currentProgram;it===!0&&(hn=Zs(G,U,N));let wi=!1,Zt=!1,ps=!1,ft=hn.getUniforms(),vn=Ie.uniforms;if(he.useProgram(hn.program)&&(wi=!0,Zt=!0,ps=!0),G.id!==E&&(E=G.id,Zt=!0),wi||b!==T){he.buffers.depth.getReversed()?(le.copy(T.projectionMatrix),Bu(le),Ou(le),ft.setValue(R,"projectionMatrix",le)):ft.setValue(R,"projectionMatrix",T.projectionMatrix),ft.setValue(R,"viewMatrix",T.matrixWorldInverse);let Wn=ft.map.cameraPosition;Wn!==void 0&&Wn.setValue(R,He.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&ft.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ft.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Zt=!0,ps=!0)}if(N.isSkinnedMesh){ft.setOptional(R,N,"bindMatrix"),ft.setOptional(R,N,"bindMatrixInverse");let nn=N.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ft.setValue(R,"boneTexture",nn.boneTexture,w))}N.isBatchedMesh&&(ft.setOptional(R,N,"batchingTexture"),ft.setValue(R,"batchingTexture",N._matricesTexture,w),ft.setOptional(R,N,"batchingIdTexture"),ft.setValue(R,"batchingIdTexture",N._indirectTexture,w),ft.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&ft.setValue(R,"batchingColorTexture",N._colorsTexture,w));let ms=H.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&Oe.update(N,H,hn),(Zt||Ie.receiveShadow!==N.receiveShadow)&&(Ie.receiveShadow=N.receiveShadow,ft.setValue(R,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(vn.envMap.value=we,vn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(vn.envMapIntensity.value=U.environmentIntensity),Zt&&(ft.setValue(R,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&jh(vn,ps),oe&&G.fog===!0&&de.refreshFogUniforms(vn,oe),de.refreshMaterialUniforms(vn,G,V,ee,m.state.transmissionRenderTarget[T.id]),qi.upload(R,Jl(Ie),vn,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qi.upload(R,Jl(Ie),vn,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ft.setValue(R,"center",N.center),ft.setValue(R,"modelViewMatrix",N.modelViewMatrix),ft.setValue(R,"normalMatrix",N.normalMatrix),ft.setValue(R,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let nn=G.uniformsGroups;for(let Wn=0,Xn=nn.length;Wn<Xn;Wn++){let jl=nn[Wn];D.update(jl,hn),D.bind(jl,hn)}}return hn}function jh(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function eu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,U,H){ve.get(T.texture).__webglTexture=U,ve.get(T.depthTexture).__webglTexture=H;let G=ve.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let H=ve.get(T);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,H=0){I=T,A=U,x=H;let G=!0,N=null,oe=!1,ge=!1;if(T){let we=ve.get(T);if(we.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(R.FRAMEBUFFER,null),G=!1;else if(we.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(we.__hasExternalTextures)w.rebindTextures(T,ve.get(T.texture).__webglTexture,ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ae=T.depthTexture;if(we.__boundDepthTexture!==Ae){if(Ae!==null&&ve.has(Ae)&&(T.width!==Ae.image.width||T.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}let ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ge=!0);let Ve=ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?N=Ve[U][H]:N=Ve[U],oe=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?N=ve.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?N=Ve[H]:N=Ve,C.copy(T.viewport),O.copy(T.scissor),F=T.scissorTest}else C.copy(ae).multiplyScalar(V).floor(),O.copy(De).multiplyScalar(V).floor(),F=et;if(he.bindFramebuffer(R.FRAMEBUFFER,N)&&G&&he.drawBuffers(T,N),he.viewport(C),he.scissor(O),he.setScissorTest(F),oe){let we=ve.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,we.__webglTexture,H)}else if(ge){let we=ve.get(T.texture),ke=U||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,we.__webglTexture,H||0,ke)}E=-1},this.readRenderTargetPixels=function(T,U,H,G,N,oe,ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){he.bindFramebuffer(R.FRAMEBUFFER,Te);try{let we=T.texture,ke=we.format,Ve=we.type;if(!ye.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&H>=0&&H<=T.height-N&&R.readPixels(U,H,G,N,Xe.convert(ke),Xe.convert(Ve),oe)}finally{let we=I!==null?ve.get(I).__webglFramebuffer:null;he.bindFramebuffer(R.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(T,U,H,G,N,oe,ge){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){let we=T.texture,ke=we.format,Ve=we.type;if(!ye.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-G&&H>=0&&H<=T.height-N){he.bindFramebuffer(R.FRAMEBUFFER,Te);let Ae=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ae),R.bufferData(R.PIXEL_PACK_BUFFER,oe.byteLength,R.STREAM_READ),R.readPixels(U,H,G,N,Xe.convert(ke),Xe.convert(Ve),0);let tt=I!==null?ve.get(I).__webglFramebuffer:null;he.bindFramebuffer(R.FRAMEBUFFER,tt);let ht=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Fu(R,ht,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ae),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,oe),R.deleteBuffer(Ae),R.deleteSync(ht),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,H=0){T.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-H),N=Math.floor(T.image.width*G),oe=Math.floor(T.image.height*G),ge=U!==null?U.x:0,Te=U!==null?U.y:0;w.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,ge,Te,N,oe),he.unbindTexture()},this.copyTextureToTexture=function(T,U,H=null,G=null,N=0){T.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let oe,ge,Te,we,ke,Ve,Ae,tt,ht,dt=T.isCompressedTexture?T.mipmaps[N]:T.image;H!==null?(oe=H.max.x-H.min.x,ge=H.max.y-H.min.y,Te=H.isBox3?H.max.z-H.min.z:1,we=H.min.x,ke=H.min.y,Ve=H.isBox3?H.min.z:0):(oe=dt.width,ge=dt.height,Te=dt.depth||1,we=0,ke=0,Ve=0),G!==null?(Ae=G.x,tt=G.y,ht=G.z):(Ae=0,tt=0,ht=0);let zt=Xe.convert(U.format),nt=Xe.convert(U.type),Ie;U.isData3DTexture?(w.setTexture3D(U,0),Ie=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Ie=R.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Ie=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let Cn=R.getParameter(R.UNPACK_ROW_LENGTH),it=R.getParameter(R.UNPACK_IMAGE_HEIGHT),hn=R.getParameter(R.UNPACK_SKIP_PIXELS),wi=R.getParameter(R.UNPACK_SKIP_ROWS),Zt=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,dt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,we),R.pixelStorei(R.UNPACK_SKIP_ROWS,ke),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ve);let ps=T.isDataArrayTexture||T.isData3DTexture,ft=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let vn=ve.get(T),ms=ve.get(U),nn=ve.get(vn.__renderTarget),Wn=ve.get(ms.__renderTarget);he.bindFramebuffer(R.READ_FRAMEBUFFER,nn.__webglFramebuffer),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,Wn.__webglFramebuffer);for(let Xn=0;Xn<Te;Xn++)ps&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ve.get(T).__webglTexture,N,Ve+Xn),T.isDepthTexture?(ft&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ve.get(U).__webglTexture,N,ht+Xn),R.blitFramebuffer(we,ke,oe,ge,Ae,tt,oe,ge,R.DEPTH_BUFFER_BIT,R.NEAREST)):ft?R.copyTexSubImage3D(Ie,N,Ae,tt,ht+Xn,we,ke,oe,ge):R.copyTexSubImage2D(Ie,N,Ae,tt,ht+Xn,we,ke,oe,ge);he.bindFramebuffer(R.READ_FRAMEBUFFER,null),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ft?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Ie,N,Ae,tt,ht,oe,ge,Te,zt,nt,dt.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Ie,N,Ae,tt,ht,oe,ge,Te,zt,dt.data):R.texSubImage3D(Ie,N,Ae,tt,ht,oe,ge,Te,zt,nt,dt):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,N,Ae,tt,oe,ge,zt,nt,dt.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,N,Ae,tt,dt.width,dt.height,zt,dt.data):R.texSubImage2D(R.TEXTURE_2D,N,Ae,tt,oe,ge,zt,nt,dt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Cn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,it),R.pixelStorei(R.UNPACK_SKIP_PIXELS,hn),R.pixelStorei(R.UNPACK_SKIP_ROWS,wi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Zt),N===0&&U.generateMipmaps&&R.generateMipmap(Ie),he.unbindTexture()},this.copyTextureToTexture3D=function(T,U,H=null,G=null,N=0){return T.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,H,G,N)},this.initRenderTarget=function(T){ve.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){A=0,x=0,I=null,he.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}},Or=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new j(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ns=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var is=class extends Xt{constructor(e=null,t=1,n=1,i,r,o,a,l,h=Jt,c=Jt,u,d){super(null,o,a,l,h,c,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zi=new pt,jc=new pt,gr=[],eh=new zn,L0=new pt,Ms=new ce,bs=new xi,mt=class extends ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),eh.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),bs.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zi),jc.multiplyMatrices(n,zi),Ms.matrixWorld=jc,Ms.raycast(e,gr);for(let o=0,a=gr.length;o<a;o++){let l=gr[o];l.instanceId=r,l.object=this,t.push(l)}gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(i*this.count),i,this.count,Dl,Mn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pn=class extends Xt{constructor(e,t,n,i,r,o,a,l,h){super(e,t,n,i,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),h=n[i]-o,h<0)a=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let c=n[i],d=n[i+1]-c,f=(o-c)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new W:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,i=[],r=[],o=[],a=new L,l=new pt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Pt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Pt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ls=class extends on{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new W){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends Ls{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){i(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var _r=new L,$o=new Hl,Ko=new Hl,Jo=new Hl,nl=class extends on{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=i[(a-1)%r]:(_r.subVectors(i[0],i[1]).add(i[0]),h=_r);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(_r.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=_r),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),$o.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,_,p),Ko.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,_,p),Jo.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,_,p)}else this.curveType==="catmullrom"&&($o.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Ko.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Jo.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set($o.calc(l),Ko.calc(l),Jo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function th(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function D0(s,e){let t=1-s;return t*t*e}function U0(s,e){return 2*(1-s)*s*e}function N0(s,e){return s*s*e}function ws(s,e,t,n){return D0(s,e)+U0(s,t)+N0(s,n)}function F0(s,e){let t=1-s;return t*t*t*e}function B0(s,e){let t=1-s;return 3*t*t*s*e}function O0(s,e){return 3*(1-s)*s*s*e}function H0(s,e){return s*s*s*e}function As(s,e,t,n,i){return F0(s,e)+B0(s,t)+O0(s,n)+H0(s,i)}var Hr=class extends on{constructor(e=new W,t=new W,n=new W,i=new W){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new W){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(As(e,i.x,r.x,o.x,a.x),As(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends on{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(As(e,i.x,r.x,o.x,a.x),As(e,i.y,r.y,o.y,a.y),As(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kr=class extends on{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends on{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends on{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ws(e,i.x,r.x,o.x),ws(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends on{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ws(e,i.x,r.x,o.x),ws(e,i.y,r.y,o.y),ws(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new W){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],h=i[o],c=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(th(a,l.x,h.x,c.x,u.x),th(a,l.y,h.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new W().fromArray(i))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:nl,CubicBezierCurve:Hr,CubicBezierCurve3:il,EllipseCurve:Ls,LineCurve:kr,LineCurve3:sl,QuadraticBezierCurve:zr,QuadraticBezierCurve3:rl,SplineCurve:Gr}),al=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ol[i.type]().fromJSON(i))}return this}},Ds=class extends al{constructor(e){super(),this.type="Path",this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new kr(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new zr(this.currentPoint.clone(),new W(e,t),new W(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Hr(this.currentPoint.clone(),new W(e,t),new W(n,i),new W(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let h=new Ls(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},an=class s extends At{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Pt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/t,u=new L,d=new W,f=new L,g=new L,_=new L,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){let M=n+y*c*i,v=Math.sin(M),P=Math.cos(M);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*v,u.y=e[A].y,u.z=e[A].x*P,o.push(u.x,u.y,u.z),d.x=y/t,d.y=A/(e.length-1),a.push(d.x,d.y);let x=l[3*A+0]*v,I=l[3*A+1],E=l[3*A+0]*P;h.push(x,I,E)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,P=v,A=v+e.length,x=v+e.length+1,I=v+1;r.push(P,A,I),r.push(x,I,A)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Us=class s extends an{constructor(e=1,t=1,n=4,i=8){let r=new Ds;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Vr=class s extends At{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new L,c=new W;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lt=class s extends At{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],d=[],f=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function y(){let v=new L,P=new L,A=0,x=(t-e)/n;for(let I=0;I<=r;I++){let E=[],b=I/r,C=b*(t-e)+e;for(let O=0;O<=i;O++){let F=O/i,k=F*l+a,$=Math.sin(k),z=Math.cos(k);P.x=C*$,P.y=-b*n+p,P.z=C*z,u.push(P.x,P.y,P.z),v.set($,x,z).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-b),E.push(g++)}_.push(E)}for(let I=0;I<i;I++)for(let E=0;E<r;E++){let b=_[E][I],C=_[E+1][I],O=_[E+1][I+1],F=_[E][I+1];(e>0||E!==0)&&(c.push(b,C,F),A+=3),(t>0||E!==r-1)&&(c.push(C,O,F),A+=3)}h.addGroup(m,A,0),m+=A}function M(v){let P=g,A=new W,x=new L,I=0,E=v===!0?e:t,b=v===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),g++;let C=g;for(let O=0;O<=i;O++){let k=O/i*l+a,$=Math.cos(k),z=Math.sin(k);x.x=E*z,x.y=p*b,x.z=E*$,u.push(x.x,x.y,x.z),d.push(0,b,0),A.x=$*.5+.5,A.y=z*.5*b+.5,f.push(A.x,A.y),g++}for(let O=0;O<i;O++){let F=P+O,k=C+O;v===!0?c.push(k,k+1,F):c.push(k+1,k,F),I+=3}h.addGroup(m,I,v===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class s extends lt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ll=class s extends At{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),h(n),c(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new L,v=new L,P=new L;for(let A=0;A<t.length;A+=3)f(t[A+0],M),f(t[A+1],v),f(t[A+2],P),l(M,v,P,y)}function l(y,M,v,P){let A=P+1,x=[];for(let I=0;I<=A;I++){x[I]=[];let E=y.clone().lerp(v,I/A),b=M.clone().lerp(v,I/A),C=A-I;for(let O=0;O<=C;O++)O===0&&I===A?x[I][O]=E:x[I][O]=E.clone().lerp(b,O/C)}for(let I=0;I<A;I++)for(let E=0;E<2*(A-I)-1;E++){let b=Math.floor(E/2);E%2===0?(d(x[I][b+1]),d(x[I+1][b]),d(x[I][b])):(d(x[I][b+1]),d(x[I+1][b+1]),d(x[I+1][b]))}}function h(y){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function c(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=p(y)/2/Math.PI+.5,P=m(y)/Math.PI+.5;o.push(v,1-P)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],P=o[y+4],A=Math.max(M,v,P),x=Math.min(M,v,P);A>.9&&x<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let y=new L,M=new L,v=new L,P=new L,A=new W,x=new W,I=new W;for(let E=0,b=0;E<r.length;E+=9,b+=6){y.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),A.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),P.copy(y).add(M).add(v).divideScalar(3);let C=p(P);_(A,b+0,y,C),_(x,b+2,M,C),_(I,b+4,v,C)}}function _(y,M,v,P){P<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=P/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var En=class extends Ds{constructor(e){super(e),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ds().fromJSON(i))}return this}},k0={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ih(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,u,d,f;if(n&&(r=X0(s,e,r,t)),s.length>80*t){a=h=s[0],l=c=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return Ns(r,o,t,a,l,f,0),o}};function Ih(s,e,t,n,i){let r,o;if(i===ng(s,e,t,n)>0)for(r=e;r<t;r+=n)o=nh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=nh(r,s[r],s[r+1],o);return o&&jr(o,o.next)&&(Bs(o),o=o.next),o}function Mi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(jr(t,t.next)||xt(t.prev,t,t.next)===0)){if(Bs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ns(s,e,t,n,i,r,o){if(!s)return;!o&&r&&K0(s,n,i,r);let a=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,r?G0(s,n,i,r):z0(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(h.i/t|0),Bs(s),s=h.next,a=h.next;continue}if(s=h,s===a){o?o===1?(s=V0(Mi(s),e,t),Ns(s,e,t,n,i,r,2)):o===2&&W0(s,e,t,n,i,r):Ns(Mi(s),e,t,n,i,r,1);break}}}function z0(s){let e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,h=n.y,c=i<r?i<o?i:o:r<o?r:o,u=a<l?a<h?a:h:l<h?l:h,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>h?a:h:l>h?l:h,g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=f&&Vi(i,a,r,l,o,h,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function G0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(xt(i,r,o)>=0)return!1;let a=i.x,l=r.x,h=o.x,c=i.y,u=r.y,d=o.y,f=a<l?a<h?a:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,_=a>l?a>h?a:h:l>h?l:h,p=c>u?c>d?c:d:u>d?u:d,m=cl(f,g,e,t,n),y=cl(_,p,e,t,n),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&Vi(a,c,l,u,h,d,M.x,M.y)&&xt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Vi(a,c,l,u,h,d,v.x,v.y)&&xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&Vi(a,c,l,u,h,d,M.x,M.y)&&xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Vi(a,c,l,u,h,d,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function V0(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!jr(i,r)&&Ph(i,n,n.next,r)&&Fs(i,r)&&Fs(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Bs(n),Bs(n.next),n=s=r),n=n.next}while(n!==s);return Mi(n)}function W0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j0(o,a)){let l=Lh(o,a);o=Mi(o,o.next),l=Mi(l,l.next),Ns(o,e,t,n,i,r,0),Ns(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function X0(s,e,t,n){let i=[],r,o,a,l,h;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,h=Ih(s,a,l,n,!1),h===h.next&&(h.steiner=!0),i.push(Q0(h));for(i.sort(Y0),r=0;r<i.length;r++)t=q0(i[r],t);return t}function Y0(s,e){return s.x-e.x}function q0(s,e){let t=Z0(s,e);if(!t)return e;let n=Lh(t,s);return Mi(n,n.next),Mi(t,t.next)}function Z0(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,h=i.y,c=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Vi(o<h?r:n,o,l,h,o<h?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Fs(t,s)&&(u<c||u===c&&(t.x>i.x||t.x===i.x&&$0(i,t)))&&(i=t,c=u)),t=t.next;while(t!==a);return i}function $0(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function K0(s,e,t,n){let i=s;do i.z===0&&(i.z=cl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,J0(i)}function J0(s){let e,t,n,i,r,o,a,l,h=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<h&&(a++,n=n.nextZ,!!n);e++);for(l=h;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,h*=2}while(o>1);return s}function cl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Q0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Vi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function j0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!eg(s,e)&&(Fs(s,e)&&Fs(e,s)&&tg(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||jr(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function jr(s,e){return s.x===e.x&&s.y===e.y}function Ph(s,e,t,n){let i=xr(xt(s,e,t)),r=xr(xt(s,e,n)),o=xr(xt(t,n,s)),a=xr(xt(t,n,e));return!!(i!==r&&o!==a||i===0&&vr(s,t,e)||r===0&&vr(s,n,e)||o===0&&vr(t,s,n)||a===0&&vr(t,e,n))}function vr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function xr(s){return s>0?1:s<0?-1:0}function eg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ph(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Fs(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function tg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Lh(s,e){let t=new hl(s.i,s.x,s.y),n=new hl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nh(s,e,t,n){let i=new hl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function hl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ng(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Rs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ih(e),sh(n,e);let o=e.length;t.forEach(ih);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,sh(n,t[l]);let a=k0.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ih(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function sh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Vn=class s extends At{constructor(e=new En([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new $e(i,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ig,M,v=!1,P,A,x,I;m&&(M=m.getSpacedPoints(c),v=!0,d=!1,P=m.computeFrenetFrames(c,!1),A=new L,x=new L,I=new L),d||(p=0,f=0,g=0,_=0);let E=a.extractPoints(h),b=E.shape,C=E.holes;if(!Rs.isClockWise(b)){b=b.reverse();for(let J=0,se=C.length;J<se;J++){let R=C[J];Rs.isClockWise(R)&&(C[J]=R.reverse())}}let F=Rs.triangulateShape(b,C),k=b;for(let J=0,se=C.length;J<se;J++){let R=C[J];b=b.concat(R)}function $(J,se,R){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(se,R)}let z=b.length,ee=F.length;function V(J,se,R){let Ce,te,ye,he=J.x-se.x,Ne=J.y-se.y,ve=R.x-J.x,w=R.y-J.y,S=he*he+Ne*Ne,B=he*w-Ne*ve;if(Math.abs(B)>Number.EPSILON){let Y=Math.sqrt(S),Q=Math.sqrt(ve*ve+w*w),q=se.x-Ne/Y,Ee=se.y+he/Y,de=R.x-w/Q,xe=R.y+ve/Q,Ze=((de-q)*w-(xe-Ee)*ve)/(he*w-Ne*ve);Ce=q+he*Ze-J.x,te=Ee+Ne*Ze-J.y;let ie=Ce*Ce+te*te;if(ie<=2)return new W(Ce,te);ye=Math.sqrt(ie/2)}else{let Y=!1;he>Number.EPSILON?ve>Number.EPSILON&&(Y=!0):he<-Number.EPSILON?ve<-Number.EPSILON&&(Y=!0):Math.sign(Ne)===Math.sign(w)&&(Y=!0),Y?(Ce=-Ne,te=he,ye=Math.sqrt(S)):(Ce=he,te=Ne,ye=Math.sqrt(S/2))}return new W(Ce/ye,te/ye)}let ne=[];for(let J=0,se=k.length,R=se-1,Ce=J+1;J<se;J++,R++,Ce++)R===se&&(R=0),Ce===se&&(Ce=0),ne[J]=V(k[J],k[R],k[Ce]);let pe=[],ae,De=ne.concat();for(let J=0,se=C.length;J<se;J++){let R=C[J];ae=[];for(let Ce=0,te=R.length,ye=te-1,he=Ce+1;Ce<te;Ce++,ye++,he++)ye===te&&(ye=0),he===te&&(he=0),ae[Ce]=V(R[Ce],R[ye],R[he]);pe.push(ae),De=De.concat(ae)}for(let J=0;J<p;J++){let se=J/p,R=f*Math.cos(se*Math.PI/2),Ce=g*Math.sin(se*Math.PI/2)+_;for(let te=0,ye=k.length;te<ye;te++){let he=$(k[te],ne[te],Ce);le(he.x,he.y,-R)}for(let te=0,ye=C.length;te<ye;te++){let he=C[te];ae=pe[te];for(let Ne=0,ve=he.length;Ne<ve;Ne++){let w=$(he[Ne],ae[Ne],Ce);le(w.x,w.y,-R)}}}let et=g+_;for(let J=0;J<z;J++){let se=d?$(b[J],De[J],et):b[J];v?(x.copy(P.normals[0]).multiplyScalar(se.x),A.copy(P.binormals[0]).multiplyScalar(se.y),I.copy(M[0]).add(x).add(A),le(I.x,I.y,I.z)):le(se.x,se.y,0)}for(let J=1;J<=c;J++)for(let se=0;se<z;se++){let R=d?$(b[se],De[se],et):b[se];v?(x.copy(P.normals[J]).multiplyScalar(R.x),A.copy(P.binormals[J]).multiplyScalar(R.y),I.copy(M[J]).add(x).add(A),le(I.x,I.y,I.z)):le(R.x,R.y,u/c*J)}for(let J=p-1;J>=0;J--){let se=J/p,R=f*Math.cos(se*Math.PI/2),Ce=g*Math.sin(se*Math.PI/2)+_;for(let te=0,ye=k.length;te<ye;te++){let he=$(k[te],ne[te],Ce);le(he.x,he.y,u+R)}for(let te=0,ye=C.length;te<ye;te++){let he=C[te];ae=pe[te];for(let Ne=0,ve=he.length;Ne<ve;Ne++){let w=$(he[Ne],ae[Ne],Ce);v?le(w.x,w.y+M[c-1].y,M[c-1].x+R):le(w.x,w.y,u+R)}}}Z(),re();function Z(){let J=i.length/3;if(d){let se=0,R=z*se;for(let Ce=0;Ce<ee;Ce++){let te=F[Ce];Ue(te[2]+R,te[1]+R,te[0]+R)}se=c+p*2,R=z*se;for(let Ce=0;Ce<ee;Ce++){let te=F[Ce];Ue(te[0]+R,te[1]+R,te[2]+R)}}else{for(let se=0;se<ee;se++){let R=F[se];Ue(R[2],R[1],R[0])}for(let se=0;se<ee;se++){let R=F[se];Ue(R[0]+z*c,R[1]+z*c,R[2]+z*c)}}n.addGroup(J,i.length/3-J,0)}function re(){let J=i.length/3,se=0;Se(k,se),se+=k.length;for(let R=0,Ce=C.length;R<Ce;R++){let te=C[R];Se(te,se),se+=te.length}n.addGroup(J,i.length/3-J,1)}function Se(J,se){let R=J.length;for(;--R>=0;){let Ce=R,te=R-1;te<0&&(te=J.length-1);for(let ye=0,he=c+p*2;ye<he;ye++){let Ne=z*ye,ve=z*(ye+1),w=se+Ce+Ne,S=se+te+Ne,B=se+te+ve,Y=se+Ce+ve;He(w,S,B,Y)}}}function le(J,se,R){l.push(J),l.push(se),l.push(R)}function Ue(J,se,R){Be(J),Be(se),Be(R);let Ce=i.length/3,te=y.generateTopUV(n,i,Ce-3,Ce-2,Ce-1);je(te[0]),je(te[1]),je(te[2])}function He(J,se,R,Ce){Be(J),Be(se),Be(Ce),Be(se),Be(R),Be(Ce);let te=i.length/3,ye=y.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);je(ye[0]),je(ye[1]),je(ye[3]),je(ye[1]),je(ye[2]),je(ye[3])}function Be(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function je(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ol[i.type]().fromJSON(i)),new s(n,e.options)}},ig={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],h=e[i*3],c=e[i*3+1];return[new W(r,o),new W(a,l),new W(h,c)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[n*3],c=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new W(o,1-l),new W(h,1-u),new W(d,1-g),new W(_,1-m)]:[new W(a,1-l),new W(c,1-u),new W(f,1-g),new W(p,1-m)]}};function sg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ss=class s extends ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Os=class s extends At{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],h=[],c=[],u=e,d=(t-e)/i,f=new L,g=new W;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,c.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let p=_*(n+1);for(let m=0;m<n;m++){let y=m+p,M=y,v=y+n+1,P=y+n+2,A=y+1;a.push(M,v,A),a.push(v,P,A)}}this.setIndex(a),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var mn=class s extends At{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new L,d=new L,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],M=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){let A=P/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(A+v,1-M),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let M=c[m][y+1],v=c[m][y],P=c[m+1][y],A=c[m+1][y+1];(m!==0||o>0)&&f.push(M,v,A),(m!==n-1||l<Math.PI)&&f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rs=class s extends At{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],h=[],c=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let _=g/i*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/i),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let _=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wr=class extends at{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ze=class extends yi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new j(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new j(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new j(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function yr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function rg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var os=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends os{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:r=e,a=2*t-n;break;case rc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:o=e,l=2*n-t;break;case rc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let P=0;P!==a;++P)r[P]=m*o[c+P]+y*o[h+P]+M*o[l+P]+v*o[u+P];return r}},dl=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(n-t)/(i-t),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},fl=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&rg(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ba;var bi=class extends gn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=wr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends gn{};pl.prototype.ValueTypeName="color";var ml=class extends gn{};ml.prototype.ValueTypeName="number";var gl=class extends os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),h=e*a;for(let c=h+a;h!==c;h+=4)ti.slerpFlat(r,0,o,h-a,o,h,l);return r}},Xr=class extends gn{InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends gn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=wr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends gn{};_l.prototype.ValueTypeName="vector";var vl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},og=new vl,xl=class{constructor(e){this.manager=e!==void 0?e:og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new j(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qr=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qo=new pt,rh=new L,oh=new L,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oh),t.updateMatrixWorld(),Qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ml=class extends yl{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ah(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ah();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ah(){return performance.now()}var kl="\\[\\]\\.:\\/",ag=new RegExp("["+kl+"]","g"),zl="[^"+kl+"]",lg="[^"+kl.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",zl),hg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),fg=new RegExp("^"+cg+hg+ug+dg+"$"),pg=["material","materials","bones","map"],bl=class{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(e){let t=fg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[i];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=bl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bg=new Float32Array(1);var $r=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);var eo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var en=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},mg=new es(-1,1,1,-1,0,1),Gl=class extends At{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}},gg=new Gl,si=class{constructor(e){this._mesh=new ce(gg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var to=class extends en{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof at?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ii.clone(e.uniforms),this.material=new at({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new si(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var zs=class extends en{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},no=class extends en{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var io=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new Dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new to(eo),this.copyPass.material.blending=bn,this.clock=new Zr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zs!==void 0&&(o instanceof zs?n=!0:o instanceof no&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var so=class extends en{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new j}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Dh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var hs=class s extends en{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new W(e.x,e.y):new W(256,256),this.clearColor=new j(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Dt(r,o,{type:jt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Dt(r,o,{type:jt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Dt(r,o,{type:jt});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Dh;this.highPassUniforms=ii.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new at({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new W(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=eo;this.copyUniforms=ii.clone(c.uniforms),this.blendMaterial=new at({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Wt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new j,this.oldClearAlpha=1,this.basic=new St,this.fsQuad=new si(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new W(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new at({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new at({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};hs.BlurDirectionX=new W(1,0);hs.BlurDirectionY=new W(0,1);var Uh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ro=class extends en{constructor(){super();let e=Uh;this.uniforms=ii.clone(e.uniforms),this.material=new Wr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new si(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===st&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ks&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wn=[{id:"stadium",skyTop:new j("#0c4a6e"),skyMid:new j("#0284c7"),skyBot:new j("#fde68a"),fog:new j("#7dd3fc"),tileA:new j("#cbd5e1"),tileB:new j("#94a3b8"),railA:new j("#fbbf24"),railB:new j("#06b6d4"),arch:new j("#f59e0b"),accent:"#fbbf24",sunColor:"#fff4e0",sunIntensity:2.5,sunElevDeg:48,hemiSky:"#e0f2fe",hemiGround:"#64748b",hemiIntensity:.65,rimColor:"#9fd8ff",rimIntensity:1.25,fogDensity:.0017,exposure:1},{id:"temple",skyTop:new j("#431407"),skyMid:new j("#c2410c"),skyBot:new j("#fed7aa"),fog:new j("#fdba74"),tileA:new j("#fde68a"),tileB:new j("#d97706"),railA:new j("#f59e0b"),railB:new j("#14b8a6"),arch:new j("#fbbf24"),accent:"#f97316",sunColor:"#ffd2a1",sunIntensity:2.2,sunElevDeg:28,hemiSky:"#ffc58a",hemiGround:"#5b3a1e",hemiIntensity:.62,rimColor:"#ffb36b",rimIntensity:1.05,fogDensity:.0021,exposure:1.02},{id:"metro",skyTop:new j("#0f172a"),skyMid:new j("#312e81"),skyBot:new j("#38bdf8"),fog:new j("#1e293b"),tileA:new j("#94a3b8"),tileB:new j("#64748b"),railA:new j("#22d3ee"),railB:new j("#ec4899"),arch:new j("#22d3ee"),accent:"#22d3ee",sunColor:"#b9c8ff",sunIntensity:1.15,sunElevDeg:34,hemiSky:"#3b3f8f",hemiGround:"#0b1020",hemiIntensity:.7,rimColor:"#ff4fd8",rimIntensity:1.4,fogDensity:.0015,exposure:1.1},{id:"crown",skyTop:new j("#1e1b4b"),skyMid:new j("#b91c1c"),skyBot:new j("#fde047"),fog:new j("#fca5a5"),tileA:new j("#fef3c7"),tileB:new j("#eab308"),railA:new j("#fbbf24"),railB:new j("#ef4444"),arch:new j("#fbbf24"),accent:"#fbbf24",sunColor:"#ffe08a",sunIntensity:2.55,sunElevDeg:38,hemiSky:"#fde68a",hemiGround:"#1e1b4b",hemiIntensity:.68,rimColor:"#fbbf24",rimIntensity:1.45,fogDensity:.0018,exposure:1.04}],Nh={foundry:0,skyline:1,storm:2,orbital:3};function Vl(s,e,t){let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}function Wl(s,e="auto",t=450){if(e&&e!=="auto"&&Nh[e]!==void 0){let a=Nh[e];return{idx:a,nextIdx:a,blend:0,zone:wn[a],nextZone:wn[a]}}let n=Math.max(0,Math.min(100,s/Math.max(50,t)*100)),i=0,r=0,o=0;return n<25?(i=0,r=1,o=Vl(20,25,n)):n<50?(i=1,r=2,o=Vl(45,50,n)):n<75?(i=2,r=3,o=Vl(70,75,n)):(i=3,r=3,o=0),{idx:i,nextIdx:r,blend:o,zone:wn[i],nextZone:wn[r]}}function Fh(s){let e=new ns,t=new mn(24,16,12),n=new at({side:wt,uniforms:{uTop:{value:s.skyTop.clone()},uMid:{value:s.skyMid.clone()},uBot:{value:s.skyBot.clone()}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBot; varying vec3 vD;
      void main(){
        float h = clamp(vD.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBot, uMid, smoothstep(0.32, 0.58, h));
        col = mix(col, uTop, smoothstep(0.58, 0.94, h));
        gl_FragColor = vec4(col * 1.15, 1.0);
      }
    `});e.add(new ce(t,n));let i=new ce(new mn(2.2,8,8),new St({color:new j(s.sunColor).multiplyScalar(6.5)}));i.position.set(8,12,-12),e.add(i);let r=new Yt(8,2.5),o=new St({color:new j(s.rimColor||"#ffffff").multiplyScalar(2.4),side:vt}),a=new ce(r,o);a.position.set(-14,7,2),a.lookAt(0,0,0);let l=new ce(r,o);return l.position.set(14,7,2),l.lookAt(0,0,0),e.add(a,l),e}function Bh(){let s=new mn(460,32,24),e={uTopColor:{value:wn[0].skyTop.clone()},uMidColor:{value:wn[0].skyMid.clone()},uBotColor:{value:wn[0].skyBot.clone()},uSunDir:{value:new L(.32,.44,-.84).normalize()}},t=new at({side:wt,depthWrite:!1,fog:!1,uniforms:e,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uBotColor;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBotColor, uMidColor, smoothstep(0.38, 0.62, h));
        col = mix(col, uTopColor, smoothstep(0.62, 0.94, h));
        float sunAmt = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
        col += vec3(1.0, 0.92, 0.72) * pow(sunAmt, 42.0) * 0.55;
        col += vec3(1.0, 0.85, 0.62) * pow(sunAmt, 6.0) * 0.14;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),n=new ce(s,t);return n.frustumCulled=!1,{mesh:n,uniforms:e}}var Ei={uCurveOrigin:{value:new L(0,0,0)},uCurveAmount:{value:55e-5},uCurveBend:{value:12e-5},uFarCurveScale:{value:.3}},Gs=`
uniform vec3 uCurveOrigin;
uniform float uCurveAmount;
uniform float uCurveBend;
uniform float uFarCurveScale;
`,Vs=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 curveWorld = modelMatrix * mvPosition;
float curveD = min(0.0, curveWorld.z - uCurveOrigin.z);
float curveK = mix(1.0, uFarCurveScale, smoothstep(22.0, 70.0, abs(curveWorld.x)));
curveWorld.y -= uCurveAmount * curveK * curveD * curveD;
curveWorld.x += uCurveBend * curveD * curveD;
mvPosition = viewMatrix * curveWorld;
gl_Position = projectionMatrix * mvPosition;
`;function Ws(s){s.uniforms.uCurveOrigin=Ei.uCurveOrigin,s.uniforms.uCurveAmount=Ei.uCurveAmount,s.uniforms.uCurveBend=Ei.uCurveBend,s.uniforms.uFarCurveScale=Ei.uFarCurveScale}function Le(s,e="curved_v7",t=null){return s.customProgramCacheKey=()=>e,s.onBeforeCompile=(n,i)=>{Ws(n),typeof t=="function"&&t(n,i);let r=Gs+n.vertexShader.replace("#include <project_vertex>",Vs);r=r.replace("#include <worldpos_vertex>",`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
        vec4 worldPosition = curveWorld;
      #endif`),n.vertexShader=r},s}function us(s=null,e="curved_depth_v7"){let t=new Ps({depthPacking:Bl});return Le(t,e,s)}function Oh(){let s=document.createElement("canvas");s.width=512,s.height=512;let e=s.getContext("2d"),t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"#1e293b"),t.addColorStop(.5,"#334155"),t.addColorStop(1,"#1e293b"),e.fillStyle=t,e.fillRect(0,0,512,512);let n=4219;for(let o=0;o<3600;o++){n=n*1664525+1013904223>>>0;let a=n&511,l=n>>>9&511,h=n>>>18&1;e.fillStyle=h?"rgba(255,255,255,0.065)":"rgba(2,6,23,0.14)",e.fillRect(a,l,2,2)}e.fillStyle="rgba(15, 23, 42, 0.35)";for(let o=0;o<512;o+=128)e.fillRect(0,o,512,4),e.fillStyle="rgba(255, 255, 255, 0.08)",e.fillRect(0,o+4,512,2),e.fillStyle="rgba(15, 23, 42, 0.35)";e.fillStyle="rgba(248, 250, 252, 0.52)";let i=[102,205,307,410];for(let o=0;o<i.length;o++){let a=i[o];for(let l=18;l<512;l+=128)e.fillRect(a-3,l,6,72)}e.fillStyle="rgba(251, 191, 36, 0.82)",e.fillRect(10,0,10,512),e.fillRect(492,0,10,512);let r=new pn(s);return r.wrapS=Ot,r.wrapT=Ot,r.colorSpace=_t,r.anisotropy=4,r}function Hh(){let s=document.createElement("canvas");s.width=256,s.height=256;let e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#94a3b8"),t.addColorStop(.5,"#cbd5e1"),t.addColorStop(1,"#64748b"),e.fillStyle=t,e.fillRect(0,0,256,256);for(let i=0;i<256;i+=4)e.fillStyle=i%8===0?"rgba(255,255,255,0.10)":"rgba(15,23,42,0.08)",e.fillRect(0,i,256,2);e.strokeStyle="rgba(15, 23, 42, 0.35)",e.lineWidth=4,e.strokeRect(6,6,244,244),e.fillStyle="#334155",[20,236].forEach(i=>{[20,128,236].forEach(r=>{e.beginPath(),e.arc(i,r,5,0,Math.PI*2),e.fill()})});let n=new pn(s);return n.wrapS=Ot,n.wrapT=Ot,n.colorSpace=_t,n}function kh(){let s=document.createElement("canvas");s.width=256,s.height=256;let e=s.getContext("2d");e.fillStyle="#78716c",e.fillRect(0,0,256,256);let t=9187;for(let i=0;i<1600;i++){t=t*1664525+1013904223>>>0;let r=t&255,o=t>>>8&255,a=2+(t>>>16&5);e.fillStyle=t>>>20&1?"rgba(214, 211, 209, 0.18)":"rgba(41, 37, 36, 0.25)",e.fillRect(r,o,a,a)}e.strokeStyle="rgba(28, 25, 23, 0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(20,40),e.lineTo(110,95),e.lineTo(190,60),e.moveTo(40,180),e.lineTo(140,145),e.lineTo(230,210),e.stroke();let n=new pn(s);return n.wrapS=Ot,n.wrapT=Ot,n.colorSpace=_t,n}function zh(){return lo("#fbbf24","#18181b")}function Xl(){let s=document.createElement("canvas");s.width=256,s.height=256;let e=s.getContext("2d");e.fillStyle="#082f49",e.fillRect(0,0,256,256);for(let n=30;n<256;n+=76)e.fillStyle="#22d3ee",e.beginPath(),e.moveTo(28,n+48),e.lineTo(128,n),e.lineTo(228,n+48),e.lineTo(200,n+66),e.lineTo(128,n+30),e.lineTo(56,n+66),e.closePath(),e.fill();let t=new pn(s);return t.wrapS=Ot,t.wrapT=Ot,t.colorSpace=_t,t}function Gh(){let s=document.createElement("canvas");s.width=256,s.height=64;let e=s.getContext("2d"),t=32;for(let i=0;i<2;i++)for(let r=0;r<8;r++)e.fillStyle=(r+i)%2===0?"#0f172a":"#ffffff",e.fillRect(r*t,i*t,t,t);let n=new pn(s);return n.colorSpace=_t,n}function lo(s="#ffffff",e="#ff3b7f"){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle=s,n.fillRect(0,0,256,256),n.fillStyle=e;for(let r=-256;r<512;r+=64)n.beginPath(),n.moveTo(r,0),n.lineTo(r+32,0),n.lineTo(r+288,256),n.lineTo(r+256,256),n.closePath(),n.fill();let i=new pn(t);return i.wrapS=Ot,i.wrapT=Ot,i.colorSpace=_t,i}function oo(s,e,t){let n=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=n^n>>>13|0,n=Math.imul(n,1274126177)>>>0,(n&65535)/65535}function ds(s,e,t,n){let i=s*t,r=e*t,o=Math.floor(i),a=Math.floor(r),l=i-o,h=r-a,c=l*l*(3-2*l),u=h*h*(3-2*h),d=(o%t+t)%t,f=(a%t+t)%t,g=(d+1)%t,_=(f+1)%t,p=oo(d,f,n),m=oo(g,f,n),y=oo(d,_,n),M=oo(g,_,n);return(p*(1-c)+m*c)*(1-u)+(y*(1-c)+M*c)*u}function Ti({size:s=128,seed:e=101,kind:t="asphalt",strength:n=2}={}){let i=s*s,r=new Float32Array(i),o=new Uint8Array(i*4),a=new Uint8Array(i*4);for(let c=0;c<s;c++){let u=c/s;for(let d=0;d<s;d++){let f=d/s,g=.5,_=.72,p=.05;if(t==="asphalt"){let v=ds(f,u,16,e),P=ds(f,u,48,e+19),A=Math.abs(u-.5)<.015?-.35:0;g=Math.max(0,Math.min(1,.55*v+.45*P+A)),_=Math.abs(f*5%1-.5)<.08?.52:.76-g*.14,p=.04}else if(t==="steel"){let v=ds(f*.25,u,32,e),P=f<.04||f>.96||u<.04||u>.96?-.25:0;g=Math.max(0,Math.min(1,.6+(v-.5)*.35+P)),_=.28+(1-v)*.14,p=.92}else if(t==="painted"){let v=ds(f,u,10,e),P=v>.78?1:0;g=.5+(v-.5)*.25,_=P?.25:.42,p=P?.9:.25}else if(t==="rubber")g=.35+(.5+.5*Math.sin(f*Math.PI*16))*.45,_=.84,p=.02;else if(t==="sandstone"){let v=ds(f,u,8,e),P=ds(f,u,24,e+37),A=Math.abs(v-.5)<.04?-.35:0;g=Math.max(0,Math.min(1,.6*v+.4*P+A)),_=.9,p=0}let m=c*s+d;r[m]=g;let y=Math.round(Math.max(110,Math.min(255,(.65+.35*g)*255))),M=m*4;o[M]=y,o[M+1]=Math.round(Math.max(0,Math.min(1,_))*255),o[M+2]=Math.round(Math.max(0,Math.min(1,p))*255),o[M+3]=255}}for(let c=0;c<s;c++){let u=(c-1+s)%s,d=(c+1)%s;for(let f=0;f<s;f++){let g=(f-1+s)%s,_=(f+1)%s,p=(r[c*s+_]-r[c*s+g])*n,m=(r[d*s+f]-r[u*s+f])*n,y=1/Math.sqrt(p*p+m*m+1),M=(c*s+f)*4;a[M]=Math.round((-p*y*.5+.5)*255),a[M+1]=Math.round((-m*y*.5+.5)*255),a[M+2]=Math.round((y*.5+.5)*255),a[M+3]=255}}let l=new is(a,s,s,Vt),h=new is(o,s,s,Vt);for(let c=0;c<2;c++){let u=c===0?l:h;u.wrapS=Ot,u.wrapT=Ot,u.generateMipmaps=!0,u.minFilter=Bn,u.magFilter=rn,u.colorSpace=yn,u.needsUpdate=!0}return{normal:l,orm:h}}var ao=class{constructor(e=64){this.maxSlots=e,this.safeMode=!1,this.epoch=0,this.version=0,this.redactedKeys=new Set,this.textures=new Map,this.initialCache=new Map,this.inFlight=new Set,this.uploadQueue=[],this.failedAt=new Map,this.defaultTexture=this._makePlaceholderTexture("?","#334155")}setSafeMode(e){let t=!!e;this.safeMode!==t&&(this.safeMode=t,t&&this.clearAllNonDefault())}clearAllNonDefault(){this.epoch+=1,this.version+=1;for(let e of this.textures.values())e.dispose();this.textures.clear(),this.uploadQueue.length=0}_matchesKeys(e,t){let n=e.toLowerCase();return t.some(i=>{let r=String(i||"").trim().toLowerCase();return r?n.includes(encodeURIComponent(r).toLowerCase())||n.includes(r):!1})}redactKeys(e){if(!(!e||!e.length)){this.version+=1;for(let t of e){let n=String(t||"").trim().toLowerCase();n&&this.redactedKeys.add(n)}for(let[t,n]of this.textures.entries())this._matchesKeys(t,e)&&(n.dispose(),this.textures.delete(t));this.uploadQueue=this.uploadQueue.filter(t=>!this._matchesKeys(t.targetUrl,e))}}_getInitialTexture(e="u"){let t=String(e||"u").trim(),n="\u0130";for(let c=0;c<t.length;c++){let u=t[c];if(/[a-zA-Z0-9\u00C0-\u024F\u0400-\u04FF]/.test(u)){n=u.toUpperCase();break}}let i=["#ff3b7f","#0ea5e9","#8b5cf6","#10b981","#f59e0b","#ec4899"],r=0;for(let c=0;c<t.length;c++)r=r*31+t.charCodeAt(c)>>>0;let o=i[r%i.length],a=`${n}_${o}`,l=this.initialCache.get(a);if(l)return l;let h=this._makePlaceholderTexture(n,o);for(this.initialCache.set(a,h);this.initialCache.size>64;){let c=this.initialCache.keys().next().value,u=this.initialCache.get(c);u&&u.dispose(),this.initialCache.delete(c)}return h}_makePlaceholderTexture(e="?",t="#1e293b"){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle=t,i.beginPath(),i.arc(64,64,56,0,Math.PI*2),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=7,i.stroke(),i.fillStyle="#ffffff",i.font="900 54px Segoe UI, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,64,67);let r=new pn(n);return r.colorSpace=_t,r}getTexture(e,t="user"){let n=String(t||"user").trim().replace(/\//g,"_")||"user",i=this.safeMode||!e?`/api/avatar/fallback/${encodeURIComponent(n)}.svg`:e;if(this.redactedKeys.size>0){let a=Array.from(this.redactedKeys);if(this._matchesKeys(i,a)||this._matchesKeys(n,a))return this.defaultTexture}let r=this.textures.get(i);if(r)return this.textures.delete(i),this.textures.set(i,r),r;let o=this.failedAt.get(i);return o&&performance.now()-o<1e4?this._getInitialTexture(n):(this.inFlight.has(i)||this._fetchAndQueue(i,n),this._getInitialTexture(n))}async _fetchAndQueue(e,t){this.inFlight.add(e);let n=this.epoch;try{let i=await fetch(e,{mode:"cors"});if(!i.ok){let a=`/api/avatar/fallback/${encodeURIComponent(t)}.svg`;e!==a&&(i=await fetch(a))}if(!i.ok){this._markFailed(e);return}let r=await i.blob(),o=URL.createObjectURL(r);try{let a=new Image;if(a.decoding="async",await new Promise((l,h)=>{a.onload=l,a.onerror=h,a.src=o}),n!==this.epoch||this.redactedKeys.size>0&&this._matchesKeys(e,Array.from(this.redactedKeys)))return;this.uploadQueue.push({targetUrl:e,img:a,reqEpoch:n})}finally{URL.revokeObjectURL(o)}}catch{this._markFailed(e)}finally{this.inFlight.delete(e)}}_markFailed(e){for(this.failedAt.set(e,performance.now());this.failedAt.size>this.maxSlots;)this.failedAt.delete(this.failedAt.keys().next().value)}processUploads(e=1){let t=0;for(;this.uploadQueue.length>0&&t<e;){let n=this.uploadQueue.shift();if(n.reqEpoch!==this.epoch||this.redactedKeys.size>0&&this._matchesKeys(n.targetUrl,Array.from(this.redactedKeys)))continue;t+=1;let i=document.createElement("canvas");i.width=128,i.height=128;let r=i.getContext("2d");r.clearRect(0,0,128,128),r.save(),r.beginPath(),r.arc(64,64,56,0,Math.PI*2),r.clip(),r.drawImage(n.img,8,8,112,112),r.restore(),r.strokeStyle="#ffffff",r.lineWidth=7,r.beginPath(),r.arc(64,64,57,0,Math.PI*2),r.stroke();let o=new pn(i);o.colorSpace=_t,this._put(n.targetUrl,o)}}_put(e,t){for(this.textures.has(e)&&(this.textures.get(e).dispose(),this.textures.delete(e)),this.textures.set(e,t);this.textures.size>this.maxSlots;){let n=this.textures.keys().next().value,i=this.textures.get(n);i&&i.dispose(),this.textures.delete(n)}}dispose(){this.clearAllNonDefault();for(let e of this.initialCache.values())e.dispose();this.initialCache.clear(),this.defaultTexture.dispose()}};function fs(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new At,h=0;for(let c=0;c<s.length;++c){let u=s[c],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=s[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Vh(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[c].length;++_)f.push(o[c][_][d]);let g=Vh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Vh(s){let e,t,n,i=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let o=new e(r),a=new Tt(o,t,n),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<t;g++){let _=c.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(c.array,l);l+=c.count*t}return i!==void 0&&(a.gpuType=i),a}function qe(s,{pos:e=[0,0,0],rot:t=[0,0,0],scale:n=[1,1,1],dropUv:i=!1}={}){let r=s.index?s.toNonIndexed():s.clone();return(n[0]!==1||n[1]!==1||n[2]!==1)&&r.scale(n[0],n[1],n[2]),t[0]&&r.rotateX(t[0]),t[1]&&r.rotateY(t[1]),t[2]&&r.rotateZ(t[2]),(e[0]||e[1]||e[2])&&r.translate(e[0],e[1],e[2]),i&&r.getAttribute("uv")&&r.deleteAttribute("uv"),r.getAttribute("uv1")&&r.deleteAttribute("uv1"),r.getAttribute("uv2")&&r.deleteAttribute("uv2"),r.computeVertexNormals(),r}function Lt(s){let e=[],t=!1;for(let i=0;i<s.length;i++){let r=s[i];if(!r)continue;let o=r.index?r.toNonIndexed():r;o.getAttribute("uv")&&(t=!0),e.push(o)}if(t)for(let i=0;i<e.length;i++){let r=e[i];if(!r.getAttribute("uv")){let o=r.getAttribute("position").count;r.setAttribute("uv",new Tt(new Float32Array(o*2),2))}}let n=fs(e,!1);for(let i=0;i<s.length;i++)s[i]&&s[i].dispose();return n}var co=class{constructor(e,t={}){this.scene=e,this.sharedDepthMat=us(),this.steelPbr=Ti({size:128,seed:211,kind:"steel",strength:2.2}),this.paintedPbr=Ti({size:128,seed:317,kind:"painted",strength:1.8}),this.rubberPbr=Ti({size:128,seed:419,kind:"rubber",strength:2.4}),this.stonePbr=Ti({size:128,seed:523,kind:"sandstone",strength:2.6}),this.chromeMat=Le(new ze({color:"#e2e8f0",normalMap:this.steelPbr.normal,roughnessMap:this.steelPbr.orm,metalnessMap:this.steelPbr.orm,aoMap:this.steelPbr.orm,roughness:.25,metalness:.92}),"v7_chrome"),this.trussMat=Le(new ze({color:"#64748b",normalMap:this.steelPbr.normal,roughnessMap:this.steelPbr.orm,metalnessMap:this.steelPbr.orm,roughness:.42,metalness:.85}),"v7_truss"),this.paintedRedMat=Le(new ze({map:t.stripeTex||null,color:"#ffffff",normalMap:this.paintedPbr.normal,roughnessMap:this.paintedPbr.orm,metalnessMap:this.paintedPbr.orm,roughness:.35,metalness:.35}),"v7_painted_red"),this.hazardMat=Le(new ze({map:t.hazardTex||null,color:"#ffffff",normalMap:this.paintedPbr.normal,roughnessMap:this.paintedPbr.orm,roughness:.38,metalness:.3}),"v7_hazard"),this.rubberDarkMat=Le(new ze({color:"#1e293b",normalMap:this.rubberPbr.normal,roughnessMap:this.rubberPbr.orm,roughness:.85,metalness:.05}),"v7_rubber_dark"),this.darkGlassMat=Le(new ni({color:"#091124",roughness:.08,metalness:.85,clearcoat:1}),"v7_dark_glass"),this.headlightMat=Le(new ze({color:"#fef08a",emissive:"#fbbf24",emissiveIntensity:2,roughness:.15}),"v7_headlight"),this.beaconMat=Le(new ze({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:1.8,roughness:.15}),"v7_beacon"),this.axeBladeMat=Le(new ze({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:.4,normalMap:this.steelPbr.normal,roughness:.22,metalness:.78}),"v7_axe_blade"),this.bumperFoamMat=Le(new ni({color:"#ec4899",emissive:"#db2777",emissiveIntensity:.35,normalMap:this.rubberPbr.normal,roughness:.25,clearcoat:.85}),"v7_bumper_foam"),this.thrusterFlameMat=Le(new St({color:"#fb923c",transparent:!0,opacity:.85,blending:Wt,side:vt,depthWrite:!1}),"v7_pad_flame"),this.shardPool=[],this._shardDummy=new ot,this._initGlassShards()}_initGlassShards(){let e=new Qt(.28,.55,3),t=Le(new ni({color:"#7dd3fc",emissive:"#38bdf8",emissiveIntensity:.35,transparent:!0,opacity:.78,roughness:.08,clearcoat:1}),"v7_glass_shard");this.shardInst=new mt(e,t,120),this.shardInst.instanceMatrix.setUsage(qt),this.shardInst.frustumCulled=!1,this.shardInst.count=0,this.scene.add(this.shardInst);for(let n=0;n<120;n++)this.shardPool.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,life:0})}spawnGlassShards(e,t,n=16){let i=0;for(let r=0;r<this.shardPool.length&&i<n;r++){let o=this.shardPool[r];o.active||(o.active=!0,o.x=e+(Math.random()-.5)*2.8,o.y=.05+Math.random()*.3,o.z=t+(Math.random()-.5)*14,o.vx=(Math.random()-.5)*6.5,o.vy=2+Math.random()*5,o.vz=(Math.random()-.5)*6.5,o.rx=Math.random()*6,o.ry=Math.random()*6,o.life=1.4,i+=1)}}updateShards(e){if(e<=0)return;let t=0,n=this._shardDummy;for(let i=0;i<this.shardPool.length;i++){let r=this.shardPool[i];if(r.active){if(r.life-=e,r.life<=0){r.active=!1;continue}r.vy-=26*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.rx+=7*e,r.ry+=5.5*e,n.position.set(r.x,r.y,r.z),n.rotation.set(r.rx,r.ry,0),n.scale.setScalar(Math.min(1,r.life*1.4)),n.updateMatrix(),this.shardInst.setMatrixAt(t++,n.matrix)}}this.shardInst.count=t,t>0&&(this.shardInst.instanceMatrix.needsUpdate=!0)}buildTramBarrierGroup(e=2.75,t=3.3,n=4.4){let i=new ut,r=[],o=new En,a=n*.5;o.moveTo(-a,.25),o.lineTo(a,.25),o.lineTo(a-.35,t-.45),o.quadraticCurveTo(a-.45,t,a-1,t),o.lineTo(-a+1,t),o.quadraticCurveTo(-a+.45,t,-a+.35,t-.45),o.closePath();let l=new Vn(o,{depth:e-.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});r.push(qe(l,{pos:[-(e-.16)*.5,0,0],rot:[0,Math.PI*.5,0]})),r.push(qe(new Pe(1.5,.35,1.8),{pos:[0,t+.17,0]}));let h=new ce(Lt(r),this.paintedRedMat);h.castShadow=!0,h.customDepthMaterial=this.sharedDepthMat,i.add(h);let c=new Pe(e-.45,1.05,.14),u=new ce(c,this.darkGlassMat);u.position.set(0,t*.62,a-.16);let d=new ce(c,this.darkGlassMat);d.position.set(0,t*.62,-(a-.16)),i.add(u,d);let f=new Pe(e+.06,.55,.35),g=new ce(f,this.hazardMat);g.position.set(0,.28,a+.02),i.add(g);let _=new lt(.22,.22,.14,10);return _.rotateX(Math.PI*.5),[-.85,.85].forEach(p=>{let m=new ce(_,this.headlightMat);m.position.set(p,.85,a+.06),i.add(m)}),i}buildTwinHurdleGroup(e=2.75,t=1.05,n=4.4){let i=new ut,r=n*.5,o=[],a=new lt(.14,.16,t,8);[-e*.45,e*.45].forEach(_=>{[-r+.3,r-.3].forEach(p=>{o.push(qe(a,{pos:[_,t*.5,p]}))})});let l=new ce(Lt(o),this.trussMat);i.add(l);let h=[],c=new Pe(e,.44,.46);h.push(qe(c,{pos:[0,t-.22,r-.3]})),h.push(qe(c,{pos:[0,t-.22,-(r-.3)]}));let u=new ce(Lt(h),this.hazardMat);u.castShadow=!0,u.customDepthMaterial=this.sharedDepthMat,i.add(u);let d=new Pe(.18,.22,n),f=new ce(d,this.beaconMat);f.position.set(-e*.46,t-.22,0);let g=new ce(d,this.beaconMat);return g.position.set(e*.46,t-.22,0),i.add(f,g),i}buildSweeperAssembly(e,t,n){let i=[new W(.05,0),new W(.95,0),new W(.86,.45),new W(.76,1.05),new W(.45,1.15),new W(.05,1.15)],r=new ce(new an(i,16),this.trussMat);r.position.set(t,0,n),e.add(r);let o=new ce(new rs(.92,.08,8,20),this.beaconMat);o.rotation.x=Math.PI/2,o.position.set(t,.16,n),e.add(o);let a=new ce(new Os(3.35,3.65,28),Le(new St({color:"#ef4444",transparent:!0,opacity:.24,side:vt,depthWrite:!1}),"v7_sweep_ring"));a.rotation.x=-Math.PI/2,a.position.set(t,.025,n),e.add(a);let l=new ut;l.position.set(t,.66,n);let h=[],c=3.55;for(let g=0;g<=28;g++){let _=-c+g/28*(c*2),p=.22+.075*Math.abs(Math.sin(g/28*Math.PI*7));h.push(new W(g===0||g===28?.04:p,_))}let u=new an(h,12);u.rotateZ(Math.PI/2);let d=new ce(u,this.paintedRedMat);d.castShadow=!0,d.customDepthMaterial=this.sharedDepthMat;let f=new ce(new lt(.18,.24,.34,10),this.beaconMat);return f.position.y=.68,l.add(d,f),e.add(l),l}buildHammerGantry(e,t,n){let i=[],r=new Pe(.7,8.6,.9);i.push(qe(r,{pos:[-t*.5-.35,4.3,n]})),i.push(qe(r,{pos:[t*.5+.35,4.3,n]})),i.push(qe(new Pe(t+1.8,.85,1.1),{pos:[0,8.4,n]})),i.push(qe(new lt(.75,.75,1.4,12),{pos:[-3.5,8.2,n],rot:[Math.PI*.5,0,0]})),i.push(qe(new lt(.75,.75,1.4,12),{pos:[3.5,8.2,n],rot:[Math.PI*.5,0,0]}));let o=new ce(Lt(i),this.trussMat);e.add(o)}buildHammerPendulum(e,t,n){let i=new ut;i.position.set(t,8.1,n);let r=[];r.push(qe(new lt(.13,.13,6.4,8),{pos:[0,-3.2,0]}));let o=new rs(.18,.055,5,10);for(let f=0;f<12;f++)r.push(qe(o,{pos:[0,-.5-f*.48,0],rot:[0,f%2===0?0:Math.PI*.5,0]}));let a=new ce(Lt(r),this.chromeMat),l=[];l.push(qe(new lt(.62,.62,4.6,12),{pos:[0,-6.55,0],rot:[Math.PI*.5,0,0]}));let h=new En;h.moveTo(.4,.65),h.quadraticCurveTo(1.22,0,.4,-.65),h.lineTo(.25,-.35),h.lineTo(.25,.35),h.closePath();let c=new Vn(h,{depth:4.1,bevelEnabled:!1});l.push(qe(c,{pos:[0,-6.55,-2.05]})),l.push(qe(c,{pos:[0,-6.55,2.05],rot:[0,Math.PI,0]}));let u=new ce(Lt(l),this.axeBladeMat);u.castShadow=!0,u.customDepthMaterial=this.sharedDepthMat,i.add(a,u),e.add(i);let d=new ce(new Os(.55,1.28,20),Le(new St({color:"#ef4444",transparent:!0,opacity:.62,side:vt,depthWrite:!1}),"v7_hammer_shadow"));return d.rotation.x=-Math.PI/2,d.position.set(t,.025,n),e.add(d),{pivot:i,shadow:d}}buildPistonAssembly(e,t,n,i){let r=new ce(new Pe(2.8,2.6,4.6),this.trussMat);r.position.set(t*(i*.5+1.4),1.3,n),e.add(r);let o=new ut;o.position.set(t*(i*.5+2.2),1.15,n);let a=[];a.push(qe(new Pe(1.6,2.2,4.4),{pos:[0,0,0]})),a.push(qe(new lt(.32,.32,4.8,10),{pos:[t*2.4,0,0],rot:[0,0,Math.PI*.5]}));let l=new ce(Lt(a),this.hazardMat);l.castShadow=!0,l.customDepthMaterial=this.sharedDepthMat;let h=new ce(new Pe(.28,2.05,4.25),this.rubberDarkMat);return h.position.set(-t*.85,0,0),o.add(l,h),e.add(o),o}buildPopBumper(e,t){let n=new ut;n.position.set(e,0,t);let i=[new W(.05,0),new W(1.12,0),new W(.95,.45),new W(1.16,.72),new W(1.16,1.32),new W(.88,1.56),new W(.05,1.65)],r=new ce(new an(i,18),this.bumperFoamMat);r.castShadow=!0,r.customDepthMaterial=this.sharedDepthMat;let o=new ce(new lt(.78,.92,.16,14),this.beaconMat);o.position.y=1.68;let a=new ce(new rs(1.15,.11,8,18),this.chromeMat);return a.rotation.x=Math.PI/2,a.position.y=1,n.add(r,o,a),n}buildDisplacedBoulderGeo(e=1.15,t=77){let n=new ss(e,2),i=n.getAttribute("position");for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r),c=1+Math.sin(o*3.1+t)*Math.cos(a*3.7-t*.5)*Math.sin(l*2.9+t*.3)*.16;i.setXYZ(r,o*c,a*c,l*c)}return n.computeVertexNormals(),n}};var ho=class{constructor(e,t){this.scene=e,this.obsKit=t,this.uTime={value:0},this.underGroup=new ut,this.zoneGroups=[new ut,new ut,new ut,new ut],this.scene.add(this.underGroup);for(let n=0;n<4;n++)this.scene.add(this.zoneGroups[n]);this._initMaterials(),this._initGlobalHorizonAndClouds(),this._initFloatingProps()}_initMaterials(){this.girderMat=this.obsKit.trussMat,this.pillarMat=Le(new ze({color:"#475569",normalMap:this.obsKit.stonePbr.normal,roughnessMap:this.obsKit.stonePbr.orm,roughness:.78,metalness:.25}),"v7_pier_mat"),this.stoneWorldMat=Le(new ze({color:"#b45309",normalMap:this.obsKit.stonePbr.normal,roughnessMap:this.obsKit.stonePbr.orm,roughness:.9,metalness:.05}),"v7_canyon_mat"),this.standMat=Le(new ze({color:"#1e293b",roughness:.7,metalness:.35}),"v7_grandstand"),this.goldTrimMat=Le(new ze({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.45,metalness:.75,roughness:.22}),"v7_gold_trim"),this.floodBeamMat=Le(new St({color:"#e0f2fe",transparent:!0,opacity:.08,blending:Wt,side:vt,depthWrite:!1}),"v7_flood_beam")}_initGlobalHorizonAndClouds(){let e=new lt(360,360,75,48,1,!0),t=new at({side:wt,transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTopCol:{value:new j("#1e293b")},uBotCol:{value:new j("#7dd3fc")}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform vec3 uTopCol; uniform vec3 uBotCol; varying vec2 vUv;
        void main(){
          float ridge = 0.25 + 0.16 * sin(vUv.x * 37.7) + 0.11 * sin(vUv.x * 87.9 + 1.2) + 0.07 * sin(vUv.x * 163.0);
          float bldg = step(0.68, fract(sin(floor(vUv.x * 96.0) * 12.9898) * 43758.5453)) * 0.18;
          float hLine = clamp(ridge + bldg, 0.05, 0.72);
          if (vUv.y > hLine) discard;
          float alpha = smoothstep(hLine, hLine - 0.06, vUv.y) * 0.55;
          vec3 col = mix(uBotCol, uTopCol, smoothstep(0.0, hLine, vUv.y));
          gl_FragColor = vec4(col, alpha);
        }
      `});this.horizonMesh=new ce(e,t),this.horizonMesh.position.y=-12,this.horizonMesh.frustumCulled=!1,this.scene.add(this.horizonMesh);let n=new Yt(520,520,1,1);n.rotateX(-Math.PI/2);let i=new at({transparent:!0,depthWrite:!1,uniforms:{uTime:this.uTime,uColA:{value:new j("#f8fafc")},uColB:{value:new j("#93c5fd")}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float uTime; uniform vec3 uColA; uniform vec3 uColB; varying vec2 vUv;
        float n2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float snoise(vec2 p){
          vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(n2(i), n2(i+vec2(1.,0.)), f.x), mix(n2(i+vec2(0.,1.)), n2(i+vec2(1.,1.)), f.x), f.y);
        }
        void main(){
          vec2 p = vUv * 8.5 + vec2(0.0, -uTime * 0.05);
          float v = 0.55*snoise(p) + 0.3*snoise(p*2.1) + 0.15*snoise(p*4.3);
          float d = smoothstep(0.55, 0.1, length(vUv - 0.5));
          vec3 col = mix(uColB, uColA, smoothstep(0.32, 0.72, v));
          gl_FragColor = vec4(col, d * 0.65);
        }
      `});this.cloudFloorMesh=new ce(n,i),this.cloudFloorMesh.position.y=-34,this.cloudFloorMesh.frustumCulled=!1,this.scene.add(this.cloudFloorMesh)}_initFloatingProps(){this.monorailMesh=new ce(new Pe(2.6,2.2,26),this.obsKit.paintedRedMat),this.monorailMesh.frustumCulled=!1,this.monorailMesh.visible=!1,this.scene.add(this.monorailMesh)}_clearGroup(e){let t=new Set;for(e.traverse(n=>{(n.isMesh||n.isInstancedMesh)&&n.geometry&&!t.has(n.geometry)&&(t.add(n.geometry),n.geometry.dispose())});e.children.length>0;)e.remove(e.children[0])}buildWorld(e,t,n){this._clearGroup(this.underGroup);for(let i=0;i<4;i++)this._clearGroup(this.zoneGroups[i]);this._buildBridgeUnderStructure(e,n),this._buildStadiumZone(0,n*.27),this._buildTempleZone(n*.24,n*.52),this._buildMetroZone(n*.49,n*.77),this._buildCrownZone(n*.74,n+14)}_buildBridgeUnderStructure(e,t){let n=[],i=qe(new Pe(Qe-2.6,.25,.25),{rot:[0,.55,0]}),r=qe(new Pe(Qe-2.6,.25,.25),{rot:[0,-.55,0]}),o=Lt([i,r]),a=[],l=[];for(let c=0;c<e.length;c++){let u=e[c],d=(u.endM-u.startM)*Re,f=-((u.startM+u.endM)*.5)*Re,g=Math.max(2,Math.round(d/4)),_=new Pe(.95,1.3,d,1,1,g);n.push(qe(_,{pos:[-6.4,-1.7,f]})),n.push(qe(_,{pos:[6.4,-1.7,f]}));for(let p=u.startM+1.5;p<u.endM-1;p+=3.2)a.push(-p*Re);for(let p=Math.ceil(u.startM/25)*25;p<u.endM;p+=25)l.push(-p*Re)}if(n.length>0){let c=new ce(Lt(n),this.girderMat);c.frustumCulled=!1,this.underGroup.add(c)}if(a.length>0){let c=new mt(o,this.girderMat,a.length),u=new ot;for(let d=0;d<a.length;d++)u.position.set(0,-1.65,a[d]),u.updateMatrix(),c.setMatrixAt(d,u.matrix);c.instanceMatrix.needsUpdate=!0,c.frustumCulled=!1,this.underGroup.add(c)}if(l.length>0){let c=[];c.push(qe(new lt(1.1,1.8,56,8),{pos:[0,-30,0]})),c.push(qe(new Pe(Qe+1.2,1.6,3.2),{pos:[0,-2.5,0]}));let u=Lt(c),d=new mt(u,this.pillarMat,l.length),f=new ot;for(let g=0;g<l.length;g++)f.position.set(0,0,l[g]),f.updateMatrix(),d.setMatrixAt(g,f.matrix);d.instanceMatrix.needsUpdate=!0,d.frustumCulled=!1,this.underGroup.add(d)}let h=[];for(let c=35;c<t-20;c+=90)h.push(-c*Re);if(h.length>0){let c=[];c.push(qe(new Pe(1.8,42,2.2),{pos:[-10.8,12,0]})),c.push(qe(new Pe(1.8,42,2.2),{pos:[10.8,12,0]})),c.push(qe(new Pe(23.4,2.2,2.2),{pos:[0,29,0]})),c.push(qe(new Pe(23.4,1.6,1.8),{pos:[0,17,0]}));let u=Lt(c),d=new mt(u,this.obsKit.paintedRedMat,h.length),f=new ot;for(let g=0;g<h.length;g++)f.position.set(0,0,h[g]),f.updateMatrix(),d.setMatrixAt(g,f.matrix);d.instanceMatrix.needsUpdate=!0,d.frustumCulled=!1,this.underGroup.add(d)}}_buildStadiumZone(e,t){let n=this.zoneGroups[0],i=new ot,r=[];for(let v=0;v<6;v++)r.push(qe(new Pe(2.6,1.6,26),{pos:[v*2.4,v*1.6,0]}));let o=Lt(r),a=12,l=new mt(o,this.standMat,a),h=t-e;for(let v=0;v<a;v++){let P=v%2===0?1:-1,A=e+8+Math.floor(v/2)*(h/6);i.position.set(P*14.5,-1.5,-A*Re),i.rotation.set(0,P>0?0:Math.PI,0),i.updateMatrix(),l.setMatrixAt(v,i.matrix)}l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,n.add(l);let c=new Pe(.42,.9,.42),u=Le(new ze({color:"#ffffff",roughness:.65}),"v7_spectators",v=>{v.uniforms.uSpecTime=this.uTime,v.vertexShader=`uniform float uSpecTime;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
             transformed.y += abs(sin(uSpecTime * 6.5 + float(gl_InstanceID) * 1.37)) * 0.42;`)}),d=960,f=new mt(c,u,d),g=["#fbbf24","#38bdf8","#f43f5e","#10b981","#a855f7","#ffffff"],_=new j;for(let v=0;v<d;v++){let P=v%a,A=P%2===0?1:-1,x=Math.floor(v/a)%6,I=e+8+Math.floor(P/2)*(h/6)+(v*7%15-7)*.5;i.position.set(A*(14.5+x*2.4),-.3+x*1.6,-I*Re),i.rotation.set(0,0,0),i.updateMatrix(),f.setMatrixAt(v,i.matrix),_.set(g[v%g.length]),f.setColorAt(v,_)}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.frustumCulled=!1,n.add(f);let p=new Qt(7.5,28,12,1,!0),m=new mt(p,this.floodBeamMat,8),y=Lt([qe(new Pe(.9,22,.9),{pos:[0,11,0]}),qe(new Pe(5.2,1.8,.8),{pos:[0,22,0]})]),M=new mt(y,this.obsKit.trussMat,8);for(let v=0;v<8;v++){let P=v%2===0?1:-1,A=e+12+Math.floor(v/2)*(h/4);i.position.set(P*12.2,0,-A*Re),i.rotation.set(0,P*.25,P*.2),i.updateMatrix(),M.setMatrixAt(v,i.matrix),i.position.set(P*5.8,10,-A*Re),i.rotation.set(0,0,-P*.45),i.updateMatrix(),m.setMatrixAt(v,i.matrix)}M.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,M.frustumCulled=!1,m.frustumCulled=!1,n.add(M,m)}_buildTempleZone(e,t){let n=this.zoneGroups[1],i=new ot,r=t-e,o=new Qt(16,48,7,4),a=o.getAttribute("position");for(let d=0;d<a.count;d++){let f=a.getY(d),g=Math.sin(a.getX(d)*.6+f*.3)*1.8;a.setX(d,a.getX(d)+g)}o.computeVertexNormals();let l=new mt(o,this.stoneWorldMat,14);for(let d=0;d<14;d++){let f=d%2===0?1:-1,g=e+6+Math.floor(d/2)*(r/7);i.position.set(f*(26+d%3*4),4,-g*Re),i.rotation.set(0,d*1.1,0),i.scale.set(1,.8+d%3*.25,1.3),i.updateMatrix(),l.setMatrixAt(d,i.matrix)}l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,n.add(l);let h=[qe(new Pe(2.6,14,2.6),{pos:[0,7,0]}),qe(new Pe(3.1,1.6,3.1),{pos:[0,14.5,0]})],c=Lt(h),u=new mt(c,this.goldTrimMat,12);for(let d=0;d<12;d++){let f=d%2===0?1:-1,g=e+10+Math.floor(d/2)*(r/6);i.position.set(f*12.5,0,-g*Re),i.rotation.set(0,0,0),i.scale.setScalar(1),i.updateMatrix(),u.setMatrixAt(d,i.matrix)}u.instanceMatrix.needsUpdate=!0,u.frustumCulled=!1,n.add(u)}_buildMetroZone(e,t){let n=this.zoneGroups[2],i=new ot,r=t-e,o=new Pe(1,1,1);o.translate(0,.5,0);let a=new at({uniforms:{uFogCol:{value:new j("#1e293b")},uCurveOrigin:{value:new L},uCurveAmount:{value:55e-5},uCurveBend:{value:12e-5},uFarCurveScale:{value:.3}},vertexShader:`
          ${Gs}
          varying vec2 vUv;
          varying float vDist;
          varying float vId;
          void main() {
            vUv = uv;
            vId = float(gl_InstanceID);
            vec3 transformed = position;
            ${Vs}
            vDist = -curveWorld.z;
          }
        `,fragmentShader:`
          varying vec2 vUv;
          varying float vId;
          float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          void main() {
            vec2 grid = floor(vUv * vec2(7.0, 26.0));
            float lit = step(0.54, h2(grid + vId * 3.1));
            float cyan = step(0.5, fract(vId * 0.37));
            vec3 winCol = mix(vec3(0.14, 0.85, 0.98), vec3(0.96, 0.3, 0.65), cyan);
            vec3 baseCol = vec3(0.06, 0.09, 0.17);
            vec2 f = fract(vUv * vec2(7.0, 26.0));
            float frame = step(0.22, f.x) * step(f.x, 0.78) * step(0.25, f.y) * step(f.y, 0.78);
            vec3 col = mix(baseCol, winCol * (0.85 + 0.5 * vUv.y), lit * frame);
            gl_FragColor = vec4(col, 1.0);
          }
        `});Ws({uniforms:a.uniforms});let l=90,h=new mt(o,a,l);for(let c=0;c<l;c++){let u=c%2===0?1:-1,d=Math.floor(c/2),f=e+d/45*r,g=18+c%5*9.5,_=38+c*29%78,p=7+c%4*2.5;i.position.set(u*g,-22,-f*Re),i.rotation.set(0,0,0),i.scale.set(p,_,p),i.updateMatrix(),h.setMatrixAt(c,i.matrix)}h.instanceMatrix.needsUpdate=!0,h.frustumCulled=!1,n.add(h)}_buildCrownZone(e,t){let n=this.zoneGroups[3],i=new ot,r=t-e,o=new lt(1.1,1.8,52,10,1,!0),a=new mt(o,this.goldTrimMat,12);for(let l=0;l<12;l++){let h=l%2===0?1:-1,c=e+8+Math.floor(l/2)*(r/6);i.position.set(h*(15+l%3*4),16,-c*Re),i.rotation.set(0,0,0),i.scale.setScalar(1),i.updateMatrix(),a.setMatrixAt(l,i.matrix)}a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,n.add(a)}update(e,t,n,i){this.uTime.value=t;let r=-e*Re;this.horizonMesh.position.z=r,this.cloudFloorMesh.position.z=r-40;let{zone:o,nextZone:a,blend:l}=n;this.horizonMesh.material.uniforms.uBotCol.value.copy(o.fog).lerp(a.fog,l),this.horizonMesh.material.uniforms.uTopCol.value.copy(o.skyTop).lerp(a.skyTop,l);let h=Math.max(0,Math.min(1,e/Math.max(100,i)));if(this.zoneGroups[0].visible=h<.34,this.zoneGroups[1].visible=h>=.16&&h<.59,this.zoneGroups[2].visible=h>=.41&&h<.84,this.zoneGroups[3].visible=h>=.66,this.zoneGroups[2].visible){this.monorailMesh.visible=!0;let c=i*.49+t*18%(i*.28);this.monorailMesh.position.set(-14.5,9.5,-c*Re)}else this.monorailMesh.visible=!1}};var Re=3.2,Qe=16,tn=[-6,-3,0,3,6],An=[-5.4,-1.8,1.8,5.4];function _g(s){let e=s>>>0||1337;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var uo=class{constructor(e,t,n=null){this.scene=e,this.pfpCache=t,this.particles=n,this.asphaltTex=Oh(),this.asphaltTex.repeat.set(1,2),this.asphaltPbr=Ti({size:128,seed:101,kind:"asphalt",strength:2.2}),this.metalTex=Hh(),this.stoneTex=kh(),this.hazardTex=zh(),this.boostTex=Xl(),this.boostTex.repeat.set(1,2),this.neonRailTex=Xl(),this.neonRailTex.repeat.set(1,6),this.finishTex=Gh(),this.stripeTex=lo("#ffffff","#ef4444"),this.cpStripeTex=lo("#ffffff","#10b981"),this.sharedDepthMat=us(),this.slabMat=Le(new ze({map:this.asphaltTex,normalMap:this.asphaltPbr.normal,roughnessMap:this.asphaltPbr.orm,aoMap:this.asphaltPbr.orm,color:"#e2e8f0",roughness:.78,metalness:.05}),"v7_slab"),this.leftRailMat=Le(new ze({color:"#475569",roughness:.3,metalness:.75}),"v7_rail_l"),this.rightRailMat=Le(new ze({color:"#475569",roughness:.3,metalness:.75}),"v7_rail_r"),this.neonRailMat=Le(new ze({map:this.neonRailTex,color:"#22d3ee",emissive:"#06b6d4",emissiveIntensity:1.85,roughness:.2}),"v7_neon_rail"),this.padMat=Le(new ze({map:this.boostTex,color:"#fef08a",emissive:"#f59e0b",emissiveIntensity:1.5,roughness:.2,polygonOffset:!0,polygonOffsetFactor:-1}),"v7_pad"),this.boostMat=Le(new ze({map:this.boostTex,color:"#cffafe",emissive:"#06b6d4",emissiveIntensity:1.65,roughness:.18,polygonOffset:!0,polygonOffsetFactor:-1}),"v7_boost"),this.goldPlatMat=Le(new ze({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.75,roughness:.22,metalness:.65,polygonOffset:!0,polygonOffsetFactor:-1}),"v7_gold_plat"),this.glassPaneMat=Le(new ni({color:"#7dd3fc",emissive:"#0284c7",emissiveIntensity:.24,transparent:!0,opacity:.66,roughness:.08,metalness:.1,clearcoat:1}),"v7_glass_pane"),this.glassBezelMat=Le(new ze({color:"#cbd5e1",roughness:.25,metalness:.85}),"v7_glass_bezel"),this.templeMat=Le(new ze({map:this.stoneTex,color:"#d6d3d1",roughness:.88}),"v7_temple_p"),this.obsKit=new co(e,{stripeTex:this.stripeTex,hazardTex:this.hazardTex}),this.scenery=new ho(e,this.obsKit),this.courseGroup=new ut,this.scene.add(this.courseGroup),this.segments=[],this._deckChunks=[],this.boulderZones=[],this.boulders=[],this._boulderSpawnAcc=0,this._currentElapsed=0,this._totalMeters=450,this._buildBoulderPool(),this.cpGates=[],this._buildCheckpointGates(),this.finishGate=this._buildFinishGate(),this.scarTotems=[],this._buildScarTotems(),this.buildCourse(20261126,450,90)}_disableFrustumCulling(e){e.traverse(t=>{(t.isMesh||t.isSprite)&&(t.frustumCulled=!1)})}resetScarTextures(){for(let e=0;e<this.scarTotems.length;e++)this.scarTotems[e].faceMat.map=this.pfpCache.defaultTexture}_buildBoulderPool(){let e=this.obsKit.buildDisplacedBoulderGeo(1.15,33),t=new lt(.95,.95,2.3,16);t.rotateZ(Math.PI/2);let n=Le(new ze({map:this.stoneTex,normalMap:this.obsKit.stonePbr.normal,roughnessMap:this.obsKit.stonePbr.orm,color:"#d6d3d1",roughness:.85,metalness:.05}),"v7_boulder_stone"),i=Le(new ze({map:this.stoneTex,color:"#581c87",emissive:"#f97316",emissiveIntensity:.9,roughness:.35}),"v7_boulder_boss"),r=Le(new ze({map:this.stripeTex,normalMap:this.obsKit.paintedPbr.normal,color:"#ffffff",roughness:.32,metalness:.4}),"v7_boulder_drum");for(let o=0;o<24;o++){let a=new ut,l=o%3===1,h=o%5===0?i:l?r:n,c=new ce(l?t:e,h);c.castShadow=!0,c.customDepthMaterial=this.sharedDepthMat,a.add(c),a.visible=!1,this._disableFrustumCulling(a),this.scene.add(a),this.boulders.push({active:!1,grp:a,meters:0,x:0,speedM:7.5,isBoss:!1,rotX:0})}}_buildCheckpointGates(){let e=new lt(.45,.55,7.6,12),t=new Pe(Qe+2,1.15,.8),n=Le(new ze({map:this.cpStripeTex,color:"#ffffff",roughness:.25,metalness:.25}),"v7_cp_shared");for(let i=0;i<12;i++){let r=new ut,o=new ce(e,n);o.position.set(-Qe/2-.4,3.8,0);let a=new ce(e,n);a.position.set(Qe/2+.4,3.8,0);let l=new ce(t,Le(new ze({color:"#10b981",emissive:"#10b981",emissiveIntensity:.65,roughness:.25}),"v7_cp_bar"));l.position.set(0,7.4,0),r.add(o,a,l),r.visible=!1,this._disableFrustumCulling(r),this.scene.add(r),this.cpGates.push({grp:r,barMat:l.material})}}_buildFinishGate(){let e=new ut,t=Le(new ze({color:"#fbbf24",roughness:.2,metalness:.72}),"v7_fin_p"),n=new lt(.65,.9,11.2,14),i=new ce(n,t);i.position.set(-Qe/2-.5,5.6,0);let r=new ce(n,t);r.position.set(Qe/2+.5,5.6,0);let o=new ce(new Pe(Qe+2.4,2.3,.9),Le(new ze({map:this.finishTex,roughness:.22}),"v7_fin_banner"));o.position.set(0,10.2,0);let a=new ce(new Pe(Qe,.02,1.8),Le(new ze({map:this.finishTex,roughness:.4}),"v7_fin_floor"));a.position.set(0,.015,0);let l=new ce(new Yt(Qe,3.6),Le(new St({color:"#fbbf24",transparent:!0,opacity:.22,blending:Wt,side:vt,depthWrite:!1}),"v7_fin_laser"));l.position.set(0,1.8,0);let h=[qe(new lt(1.75,1.45,1.15,18),{pos:[0,0,0]})],c=new Qt(.45,1.35,8);for(let d=0;d<5;d++){let f=d*Math.PI*2/5;h.push(qe(c,{pos:[Math.cos(f)*1.25,1.1,Math.sin(f)*1.25]}))}let u=new ce(Lt(h),t);return u.position.set(0,13.6,0),e.add(i,r,o,a,l,u),this._disableFrustumCulling(e),this.scene.add(e),{grp:e,crown:u}}_buildScarTotems(){let e=new lt(.14,.14,2.2,8),t=new lt(.95,.95,.2,20);t.rotateX(Math.PI/2);let n=new Vr(.82,24);for(let i=0;i<12;i++){let r=new ut,o=new ce(e,Le(new ze({color:"#ff3b7f",roughness:.3}),"v7_scar_p"));o.position.y=1.1;let a=new ce(t,o.material);a.position.y=2.5;let l=Le(new St({map:this.pfpCache.defaultTexture}),"v7_scar_face"),h=new ce(n,l);h.position.set(0,2.5,.12),r.add(o,a,h),r.visible=!1,this._disableFrustumCulling(r),this.scene.add(r),this.scarTotems.push({grp:r,faceMat:l})}}_makeDeckWithRails(e,t,n=0,i=0){let r=t*Re,o=-n*Re,a=Math.max(2,Math.round(r/2.5));this._deckChunks.push({startM:i+n,endM:i+n+t});let l=new ce(new Pe(Qe,1.1,r,1,1,a),this.slabMat);l.position.set(0,-.55,o-r*.5),l.receiveShadow=!0,e.add(l);let h=new Pe(.62,.65,r,1,1,a),c=new ce(h,this.leftRailMat);c.position.set(-Qe/2-.31,.25,o-r*.5),c.customDepthMaterial=this.sharedDepthMat;let u=new ce(h,this.rightRailMat);u.position.set(Qe/2+.31,.25,o-r*.5),u.customDepthMaterial=this.sharedDepthMat;let d=new Pe(.24,.12,r,1,1,a),f=new ce(d,this.neonRailMat);f.position.set(-Qe/2-.31,.62,o-r*.5);let g=new ce(d,this.neonRailMat);g.position.set(Qe/2+.31,.62,o-r*.5),e.add(c,u,f,g)}buildCourse(e=20261126,t=450,n=90){this._totalMeters=t;let i=new Set;for(this.courseGroup.traverse(c=>{c.isMesh&&c.geometry&&!i.has(c.geometry)&&(i.add(c.geometry),c.geometry.dispose())});this.courseGroup.children.length>0;)this.courseGroup.remove(this.courseGroup.children[0]);this.segments.length=0,this._deckChunks.length=0,this.boulderZones.length=0;for(let c=0;c<this.boulders.length;c++)this.boulders[c].active=!1,this.boulders[c].grp.visible=!1;let r=_g(e),o=["HURDLE_GATES","SWEEPER","BOOST_CHICANE","SKY_GAP","HAMMER","GLASS_BRIDGE","PISTON_WALL","BOULDER_RUN"],a=0,l=0,h=Math.min(10,Math.max(6,Math.round(t*.08)));for(this._addSegment({startM:0,endM:h,type:"START"},r),a=h;a<t-10;){let c=t-10-a,u=Math.ceil((a+.1)/n)*n;if(u<t&&u-a<=5){let _=Math.min(t-10,u+2.5);this._addSegment({startM:a,endM:_,type:"SAFE_PAD"},r),a=_;continue}let d=o[l%o.length];l+=1;let f=d==="BOULDER_RUN"?15:d==="BOOST_CHICANE"||d==="GLASS_BRIDGE"||d==="PISTON_WALL"?13:12;if(c<f+2){this._addSegment({startM:a,endM:t-10,type:"SAFE_PAD"},r),a=t-10;break}let g=a+f;this._addSegment({startM:a,endM:g,type:d},r),a=g}this._addSegment({startM:a,endM:t+14,type:"FINISH"},r),this.finishGate.grp.position.set(0,0,-t*Re),this.finishGate.grp.scale.setScalar(1),this.scenery.buildWorld(this._deckChunks,this.segments,t),this.spawnGiftBarrelWave(Math.min(28,t*.35),2,!1)}_addSegment(e,t=Math.random){let{startM:n,endM:i,type:r}=e,o=new ut;o.position.set(0,0,-n*Re);let a={startM:n,endM:i,type:r,floorY:0,grp:o,padStartM:0,padEndM:0,gapStartM:0,gapEndM:0,sweeperMidM:0,sweeperSpeed:0,sweeperPhase:0,sweeperPivots:[],hammerMidM:0,hammerSpeed:0,hammerPhase:0,hammerPivots:[],hammerShadows:[],gateMidM:0,gateKinds:[],boostZones:[],bumpers:[],pistons:[],bridgeStartM:0,safeCols:[!0,!1,!0,!1],safeSide:1,glassPanes:[null,null,null,null],shatteredAt:[-999,-999,-999,-999]},l=i-n;if(r==="START"||r==="FINISH"||r==="SAFE_PAD"){if(this._makeDeckWithRails(o,l,0,n),r==="START"){let h=new ce(new Pe(Qe,.02,1.4),this.goldPlatMat);h.position.set(0,.015,-(l-1)*Re),o.add(h)}}else if(r==="HURDLE_GATES"){this._makeDeckWithRails(o,l,0,n),a.gateMidM=n+l*.55;let h=-(l*.55)*Re,c=["wall","wall","hurdle","hurdle","open"];for(let u=c.length-1;u>0;u--){let d=Math.floor(t()*(u+1)),f=c[u];c[u]=c[d],c[d]=f}a.gateKinds=c;for(let u=0;u<tn.length;u++){let d=c[u],f=tn[u];if(d==="wall"){let g=this.obsKit.buildTramBarrierGroup(2.75,3.3,4.4);g.position.set(f,0,h),o.add(g)}else if(d==="hurdle"){let g=this.obsKit.buildTwinHurdleGroup(2.75,1.05,4.4);g.position.set(f,0,h),o.add(g)}}}else if(r==="BOOST_CHICANE"){this._makeDeckWithRails(o,l,0,n),a.boostZones=[{x:-3,halfW:1.5,mStart:n+2.8,mEnd:n+6.8},{x:3,halfW:1.5,mStart:n+6.2,mEnd:n+10.2}];for(let h=0;h<a.boostZones.length;h++){let c=a.boostZones[h],u=new ce(new Pe(2.8,.02,(c.mEnd-c.mStart)*Re),this.boostMat);u.position.set(c.x,.015,-((c.mStart+c.mEnd)*.5-n)*Re),o.add(u)}a.bumpers=[{x:0,m:n+4.8,radius:1.05,hitAt:-99,mesh:null},{x:-4.6,m:n+8.6,radius:1.05,hitAt:-99,mesh:null},{x:4.6,m:n+8.6,radius:1.05,hitAt:-99,mesh:null}];for(let h=0;h<a.bumpers.length;h++){let c=a.bumpers[h],u=this.obsKit.buildPopBumper(c.x,-(c.m-n)*Re);o.add(u),c.mesh=u}}else if(r==="SWEEPER"){this._makeDeckWithRails(o,l,0,n),a.sweeperMidM=n+l*.52,a.sweeperSpeed=(t()>.5?1:-1)*(2.25+t()*.65),a.sweeperPhase=t()*Math.PI*2;let h=-(a.sweeperMidM-n)*Re;[-3.8,3.8].forEach(c=>{let u=this.obsKit.buildSweeperAssembly(o,c,h);a.sweeperPivots.push(u)})}else if(r==="HAMMER"){this._makeDeckWithRails(o,l,0,n),a.hammerMidM=n+l*.52,a.hammerSpeed=2+t()*.5,a.hammerPhase=t()*Math.PI*2;let h=-(a.hammerMidM-n)*Re;this.obsKit.buildHammerGantry(o,Qe,h),[-3.5,3.5].forEach((c,u)=>{let{pivot:d,shadow:f}=this.obsKit.buildHammerPendulum(o,c,h);a.hammerPivots.push({pivot:d,centerX:c,dir:u===0?1:-1}),a.hammerShadows.push(f)})}else if(r==="PISTON_WALL"){this._makeDeckWithRails(o,l,0,n),a.pistons=[{m:n+4.4,side:-1,phase:t()*Math.PI*2,speed:2.35,mesh:null},{m:n+8.6,side:1,phase:t()*Math.PI*2+1.8,speed:2.35,mesh:null}];for(let h=0;h<a.pistons.length;h++){let c=a.pistons[h];c.mesh=this.obsKit.buildPistonAssembly(o,c.side,-(c.m-n)*Re,Qe)}}else if(r==="GLASS_BRIDGE"){a.bridgeStartM=n+2.6,a.bridgeEndM=i-2;let u=[!0,!0,!1,!1];for(let m=u.length-1;m>0;m--){let y=Math.floor(t()*(m+1)),M=u[m];u[m]=u[y],u[y]=M}a.safeCols=u,a.safeSide=u[2]||u[3]?1:-1,this._makeDeckWithRails(o,2.6,0,n),this._makeDeckWithRails(o,2,l-2,n);let d=a.bridgeEndM-a.bridgeStartM,f=d*Re,g=-(2.6+d*.5)*Re,_=[-7.2,-3.6,0,3.6,7.2],p=new Pe(.28,.36,f);for(let m=0;m<_.length;m++){let y=new ce(p,this.glassBezelMat);y.position.set(_[m],-.22,g),o.add(y)}for(let m=0;m<An.length;m++){let y=new ce(new Pe(3.25,.18,f-.35,1,1,4),this.glassPaneMat);y.position.set(An[m],-.09,g),o.add(y),a.glassPanes[m]=y}}else if(r==="SKY_GAP"){let d=Math.max(1.5,l-10);a.padStartM=n+4.4,a.padEndM=n+6.4,a.gapStartM=n+6.4,a.gapEndM=n+10,this._makeDeckWithRails(o,6.4,0,n),this._makeDeckWithRails(o,d,10,n);let f=new ce(new Pe(Qe-1,.02,2*Re),this.padMat);f.position.set(0,.015,-(5.4*Re)),o.add(f);let g=new lt(.32,.45,.9,10),_=new Qt(.38,1.4,8,1,!0);[-Qe*.5-.55,Qe*.5+.55].forEach(m=>{let y=new ce(g,this.obsKit.chromeMat);y.rotation.x=.7,y.position.set(m,.5,-(6.1*Re));let M=new ce(_,this.obsKit.thrusterFlameMat);M.rotation.x=.7+Math.PI,M.position.set(m,-.35,-(6.1*Re)+.65),o.add(y,M)});let p=new ce(new Pe(Qe,.03,.8),this.goldPlatMat);p.position.set(0,.015,-(10*Re+.4)),o.add(p)}else if(r==="BOULDER_RUN"){this._makeDeckWithRails(o,l,0,n);let h=-(l*.88)*Re,c=[qe(new Pe(1.7,8.2,1.7),{pos:[-Qe/2-.1,4.1,h]}),qe(new Pe(1.7,8.2,1.7),{pos:[Qe/2+.1,4.1,h]}),qe(new Pe(Qe+2.6,2,2),{pos:[0,8.6,h]})],u=new ce(Lt(c),this.templeMat);o.add(u),this.boulderZones.push(a)}this._disableFrustumCulling(o),this.courseGroup.add(o),this.segments.push(a)}getHammerX(e,t,n){let i=e.hammerPivots[t],r=i?i.centerX:t===0?-3.5:3.5,o=i?i.dir:t===0?1:-1;return r+Math.sin(n*e.hammerSpeed+e.hammerPhase)*2.85*o}getSweeperAngle(e,t,n){let i=t===0?1:-1;return(n*e.sweeperSpeed+e.sweeperPhase)*i}getPistonReachX(e,t){return Math.max(0,Math.sin(t*e.speed+e.phase))*5.2}spawnGiftBarrelWave(e,t=1,n=!1){let i=0,r=[...tn].sort(()=>Math.random()-.5);for(let o=0;o<this.boulders.length&&i<t;o++){let a=this.boulders[o];a.active||(a.active=!0,a.meters=e+14+i*3.8,a.x=r[i%r.length],a.speedM=n?8.8:6.8,a.isBoss=!!n,a.rotX=0,a.grp.scale.setScalar(n?1.55:1),a.grp.visible=!0,a.grp.position.set(a.x,n?1.65:1.08,-a.meters*Re),i+=1)}}_findSegment(e){for(let t=0;t<this.segments.length;t++){let n=this.segments[t];if(e>=n.startM&&e<n.endM)return n}return this.segments[this.segments.length-1]||null}findSafeRespawn(e){let t=Math.max(1,e-1.5);for(let n=t;n>=.5;n-=.75){let i=this._findSegment(n);if(i){if(i.type==="SKY_GAP"){if(n<i.padStartM-.4)return{meters:n,laneX:0};continue}if(i.type==="GLASS_BRIDGE"){if(n<i.bridgeStartM-.3)return{meters:n,laneX:0};continue}return{meters:n,laneX:0}}}return{meters:1.5,laneX:0}}sampleGround(e,t,n=this._currentElapsed){let i=this._findSegment(e);if(!i)return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1};if(Math.abs(t)>Qe*.5+.35)return{hasFloor:!1,floorY:-10,isJumpPad:!1,isBoostPad:!1};if(i.type==="SKY_GAP")return e<=i.gapStartM?{hasFloor:!0,floorY:0,isJumpPad:e>=i.padStartM,isBoostPad:!1}:e>=i.gapEndM?{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1}:{hasFloor:!1,floorY:-10,isJumpPad:!1,isBoostPad:!1};if(i.type==="GLASS_BRIDGE"){if(e<i.bridgeStartM||e>=i.bridgeEndM)return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1};let r=-1,o=99;for(let l=0;l<An.length;l++){let h=Math.abs(t-An[l]);h<o&&(o=h,r=l)}if(r<0||o>1.72)return{hasFloor:!1,floorY:-10,isJumpPad:!1,isBoostPad:!1};if(i.safeCols[r])return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1};let a=n-i.shatteredAt[r];return a>=0&&a<3.5?{hasFloor:!1,floorY:-10,isJumpPad:!1,isBoostPad:!1}:{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1,fragileSeg:i,fragileCol:r}}if(i.type==="BOOST_CHICANE")for(let r=0;r<i.boostZones.length;r++){let o=i.boostZones[r];if(e>=o.mStart&&e<=o.mEnd&&Math.abs(t-o.x)<=o.halfW)return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!0}}return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1}}shatterGlass(e,t=0,n=null,i=this._currentElapsed){if(!e)return;let r=i-e.shatteredAt[t];if(r>=0&&r<3.5)return;e.shatteredAt[t]=i;let o=e.glassPanes[t];o&&(o.visible=!1);let a=An[t]||0,l=-((e.bridgeStartM+e.bridgeEndM)*.5)*Re;this.obsKit&&this.obsKit.spawnGlassShards(a,l,14),n&&n.burst(a,.2,l,"#7dd3fc",16,7,16)}checkObstacleCollisions(e,t,n,i=this._currentElapsed){for(let o=0;o<this.boulders.length;o++){let a=this.boulders[o];if(a.active&&Math.abs(a.meters-e)<(a.isBoss?.5:.38)&&Math.abs(a.x-t)<(a.isBoss?1.55:1.15)&&n<(a.isBoss?2.4:1.75))return{hit:!0,kind:"boulder",pushMeters:a.isBoss?4.2:2.8,vx:(t>=a.x?1:-1)*5.2}}let r=this._findSegment(e);if(!r)return{hit:!1};if(r.type==="HURDLE_GATES"&&Math.abs(e-r.gateMidM)<.72)for(let o=0;o<tn.length;o++){let a=r.gateKinds[o];if(a!=="open"&&Math.abs(t-tn[o])<1.38){if(a==="wall"&&n<3.2)return{hit:!0,kind:"wall",pushMeters:3,vx:(t>=0?-1:1)*4.5};if(a==="hurdle"&&n<1)return{hit:!0,kind:"hurdle",pushMeters:2.2,vx:0}}}if(r.type==="BOOST_CHICANE")for(let o=0;o<r.bumpers.length;o++){let a=r.bumpers[o],l=(e-a.m)*Re,h=t-a.x;if(h*h+l*l<(a.radius+.45)*(a.radius+.45)&&n<1.7)return a.hitAt=i,{hit:!0,kind:"bumper",pushMeters:.9,vx:(h>=0?1:-1)*8.2}}if(r.type==="SWEEPER"){let o=e-r.sweeperMidM;if(Math.abs(o)<1.35&&n<.98){let a=o*Re,l=[-3.8,3.8];for(let h=0;h<2;h++){let c=t-l[h],u=this.getSweeperAngle(r,h,i),d=Math.cos(u),f=Math.sin(u),g=Math.abs(c*d+a*f),_=Math.abs(-c*f+a*d);if(g<3.55&&_<.55)return{hit:!0,kind:"sweeper",pushMeters:2.6,vx:Math.sin(u)*5.2}}}}if(r.type==="HAMMER"&&Math.abs(e-r.hammerMidM)<.82&&n<2.2)for(let o=0;o<2;o++){let a=this.getHammerX(r,o,i);if(Math.abs(t-a)<1.1)return{hit:!0,kind:"hammer",pushMeters:3.1,vx:(t>=a?1:-1)*6.5}}if(r.type==="PISTON_WALL"&&n<2.2)for(let o=0;o<r.pistons.length;o++){let a=r.pistons[o];if(Math.abs(e-a.m)<.72){let l=this.getPistonReachX(a,i),h=Qe*.5-l;if(a.side<0&&t<-h||a.side>0&&t>h)return{hit:!0,kind:"piston",pushMeters:2.2,vx:-a.side*7.5}}}return{hit:!1}}getAIAdvice(e,t,n=this._currentElapsed,i=.85,r=0){let o=!1,a=r,l=this._findSegment(e+2.4),h=this._findSegment(e),c=h||l,u=d=>{if(d){if(d.type==="SKY_GAP")a=Math.max(-5.8,Math.min(5.8,r)),e>=d.padStartM-.2&&e<=d.gapStartM+.2&&(o=!0);else if(d.type==="SWEEPER")Math.abs(d.sweeperMidM-(e+1))<1.15&&i>.22&&(o=!0);else if(d.type==="HURDLE_GATES"&&d.gateMidM>e-.5){let f=a,g=-999;for(let p=0;p<tn.length;p++){let m=d.gateKinds[p],y=(m==="open"?12:m==="hurdle"?6:-40)-Math.abs(tn[p]-r)*.6;y>g&&(g=y,f=tn[p])}a=f;let _=tn.reduce((p,m,y)=>Math.abs(m-t)<Math.abs(tn[p]-t)?y:p,0);d.gateKinds[_]==="hurdle"&&Math.abs(d.gateMidM-(e+1.1))<1.15&&i>.25&&(o=!0)}else if(d.type==="GLASS_BRIDGE")if(i>.28){let f=0,g=-999;for(let _=0;_<An.length;_++){let m=(d.safeCols[_]?20:-20)-Math.abs(An[_]-r)*.5;m>g&&(g=m,f=_)}a=An[f]}else a=An[Math.abs(Math.round(r))%An.length];else if(d.type==="HAMMER"&&Math.abs(d.hammerMidM-e)<4.5){let f=this.getHammerX(d,0,n+.3),g=this.getHammerX(d,1,n+.3);a=Math.abs(t-f)<Math.abs(t-g)?f<-3.5?-.4:-5.8:g>3.5?.4:5.8}else if(d.type==="PISTON_WALL")a=Math.max(-1.8,Math.min(1.8,r*.25));else if(d.type==="BOOST_CHICANE")for(let f=0;f<d.boostZones.length;f++){let g=d.boostZones[f];if(e<=g.mEnd&&g.mStart-e<4.5&&Math.abs(g.x-r)<3.6){a=g.x;break}}}};h&&h!==l?(u(h),l&&(l.type==="SKY_GAP"||l.type==="HURDLE_GATES"||l.type==="GLASS_BRIDGE")&&h.type!=="SKY_GAP"&&h.type!=="GLASS_BRIDGE"&&u(l)):u(c);for(let d=0;d<this.boulders.length;d++){let f=this.boulders[d];if(!f.active)continue;let g=f.meters-e;if(g>.4&&g<6.5&&Math.abs(f.x-a)<1.65){if(i>.2){let _=a,p=0;for(let m=0;m<tn.length;m++){let y=Math.abs(tn[m]-f.x);y>p&&(p=y,_=tn[m])}a=_}break}}return{targetLaneX:a,shouldJump:o}}update(e,t,n,i,r,o,a,l,h){this._currentElapsed=l,h>0&&(this.neonRailTex.offset.y=(this.neonRailTex.offset.y-h*1.6)%1,this.boostTex.offset.y=(this.boostTex.offset.y-h*2.2)%1);let{zone:c,nextZone:u,blend:d}=r;this.slabMat.color.copy(c.tileB).lerp(u.tileB,d),o&&o.enabled?this.neonRailMat.emissive.set(o.left_color||"#fbbf24"):this.neonRailMat.emissive.copy(c.railA).lerp(u.railA,d);for(let _=0;_<this.segments.length;_++){let p=this.segments[_],m=p.endM>=e-16&&p.startM<=e+56;if(p.grp.visible=m,!!m){if(p.type==="SWEEPER")for(let y=0;y<p.sweeperPivots.length;y++)p.sweeperPivots[y].rotation.y=this.getSweeperAngle(p,y,l);else if(p.type==="HAMMER")for(let y=0;y<p.hammerPivots.length;y++){let M=p.hammerPivots[y],v=this.getHammerX(p,y,l),P=v-M.centerX;M.pivot.rotation.z=Math.asin(Math.max(-.9,Math.min(.9,P/6.55))),p.hammerShadows[y]&&(p.hammerShadows[y].position.x=v)}else if(p.type==="PISTON_WALL")for(let y=0;y<p.pistons.length;y++){let M=p.pistons[y];if(!M.mesh)continue;let v=this.getPistonReachX(M,l);M.mesh.position.x=M.side*(Qe*.5+.85-v)}else if(p.type==="BOOST_CHICANE")for(let y=0;y<p.bumpers.length;y++){let M=p.bumpers[y];if(!M.mesh)continue;let v=l-M.hitAt,P=v>=0&&v<.4?1+.18*Math.exp(-9*v):1;M.mesh.scale.set(P,1/P,P)}else if(p.type==="GLASS_BRIDGE")for(let y=0;y<p.glassPanes.length;y++){let M=p.glassPanes[y];if(!M||p.safeCols[y])continue;let v=l-p.shatteredAt[y];M.visible=!(v>=0&&v<3.5)}}}if(h>0){if(this._boulderSpawnAcc+=h,this._boulderSpawnAcc>=1.25){this._boulderSpawnAcc=0;for(let _=0;_<this.boulderZones.length;_++){let p=this.boulderZones[_];if(p.endM>e-2&&p.startM<e+40){this.spawnGiftBarrelWave(p.endM-6,1,!1);break}}}for(let _=0;_<this.boulders.length;_++){let p=this.boulders[_];if(!p.active)continue;p.meters-=p.speedM*h,p.rotX+=p.speedM*h*3.5,this.sampleGround(p.meters,p.x,l).hasFloor?p.dropY=0:p.dropY=(p.dropY||0)-18*h;let y=(p.isBoss?1.65:1.08)+(p.dropY||0);p.grp.position.set(p.x,y,-p.meters*Re),p.grp.rotation.x=p.rotX,(p.meters<e-20||y<-4)&&(p.active=!1,p.dropY=0,p.grp.visible=!1)}this.obsKit&&this.obsKit.updateShards(h)}this.scenery&&this.scenery.update(e,l,r,n);let f=0;for(let _=i;_<n&&f<this.cpGates.length;_+=i){let p=_-e;if(p>-22&&p<64){let m=this.cpGates[f++];m.grp.visible=!0,m.grp.position.z=-_*Re;let y=t>=_;m.barMat.color.set(y?"#10b981":"#fbbf24"),m.barMat.emissive.set(y?"#10b981":"#f59e0b")}}for(let _=f;_<this.cpGates.length;_++)this.cpGates[_].grp.visible=!1;this.finishGate.crown.rotation.y=l*2.1,this.finishGate.crown.position.y=13.6+Math.sin(l*3)*.45;let g=0;if(Array.isArray(a))for(let _=0;_<a.length&&g<this.scarTotems.length;_++){let p=a[_],m=p.meters-e;if(m<-20||m>55)continue;let y=this.scarTotems[g++];y.grp.visible=!0;let M=p.side<0?-1:1;y.grp.position.set(M*(Qe/2+1.2),0,-p.meters*Re);let v=this.pfpCache.getTexture(p.avatar_url,p.nickname||p.user_id);y.faceMat.map!==v&&(y.faceMat.map=v)}for(let _=g;_<this.scarTotems.length;_++)this.scarTotems[_].grp.visible=!1,this.scarTotems[_].faceMat.map=this.pfpCache.defaultTexture}};var Ut=320,fo=class{constructor(e){let t=new Pe(.28,.28,.28),n=new ze({color:"#ffffff",roughness:.25,metalness:.1});this.mesh=new mt(t,n,Ut),this.mesh.instanceMatrix.setUsage(qt),this.mesh.frustumCulled=!1,this.active=new Uint8Array(Ut),this.px=new Float32Array(Ut),this.py=new Float32Array(Ut),this.pz=new Float32Array(Ut),this.vx=new Float32Array(Ut),this.vy=new Float32Array(Ut),this.vz=new Float32Array(Ut),this.life=new Float32Array(Ut),this.maxLife=new Float32Array(Ut),this.size=new Float32Array(Ut),this.grav=new Float32Array(Ut),this.cursor=0,this.activeCount=0,this.dummy=new ot,this.tmpCol=new j;for(let i=0;i<Ut;i++)this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix),this.mesh.setColorAt(i,this.tmpCol.set("#ffffff"));e.add(this.mesh)}reset(){this.active.fill(0),this.activeCount=0;for(let e=0;e<Ut;e++)this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(e,this.dummy.matrix);this.mesh.instanceMatrix.needsUpdate=!0}burst(e,t,n,i,r=18,o=8,a=18){this.tmpCol.set(i);for(let l=0;l<r;l++){let h=this.cursor;this.cursor=(this.cursor+1)%Ut,this.active[h]=1,this.px[h]=e+(Math.random()-.5)*.6,this.py[h]=t+(Math.random()-.5)*.6,this.pz[h]=n+(Math.random()-.5)*.6;let c=Math.random()*Math.PI*2,u=o*(.45+Math.random()*.85);this.vx[h]=Math.cos(c)*u,this.vy[h]=2.5+Math.random()*o*.9,this.vz[h]=Math.sin(c)*u,this.life[h]=.45+Math.random()*.45,this.maxLife[h]=this.life[h],this.size[h]=.7+Math.random()*.9,this.grav[h]=a,this.mesh.setColorAt(h,this.tmpCol)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}confetti(e,t,n,i=40){let r=["#ff3b7f","#fbbf24","#00e5ff","#10b981","#a855f7"];for(let o=0;o<i;o++){let a=this.cursor;this.cursor=(this.cursor+1)%Ut,this.active[a]=1,this.px[a]=e+(Math.random()-.5)*4.5,this.py[a]=t+Math.random()*2.5,this.pz[a]=n+(Math.random()-.5)*3,this.vx[a]=(Math.random()-.5)*7,this.vy[a]=4+Math.random()*7,this.vz[a]=(Math.random()-.5)*7,this.life[a]=1.2+Math.random()*.9,this.maxLife[a]=this.life[a],this.size[a]=.9+Math.random()*.6,this.grav[a]=7.5,this.tmpCol.set(r[o%r.length]),this.mesh.setColorAt(a,this.tmpCol)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e,t){let n=0,i=!1;for(let r=0;r<Ut;r++){if(!this.active[r])continue;if(i=!0,this.life[r]-=e,this.life[r]<=0){this.active[r]=0,this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix);continue}n+=1,this.vy[r]-=this.grav[r]*e,this.px[r]+=this.vx[r]*e,this.py[r]+=this.vy[r]*e,this.pz[r]+=this.vz[r]*e;let o=Math.max(.01,this.life[r]/this.maxLife[r]*this.size[r]);this.dummy.position.set(this.px[r],this.py[r],this.pz[r]),this.dummy.rotation.set(t*5+r,t*4+r,0),this.dummy.scale.set(o,o,o),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix)}this.activeCount=n,i&&(this.mesh.instanceMatrix.needsUpdate=!0)}};var Xs={uTime:{value:0}};function bt(s,e,t,{pos:n=[0,0,0],rot:i=[0,0,0],scale:r=[1,1,1]}={}){let o=s.index?s.toNonIndexed():s.clone();(r[0]!==1||r[1]!==1||r[2]!==1)&&o.scale(r[0],r[1],r[2]),i[0]&&o.rotateX(i[0]),i[1]&&o.rotateY(i[1]),i[2]&&o.rotateZ(i[2]),(n[0]||n[1]||n[2])&&o.translate(n[0],n[1],n[2]),o.getAttribute("uv")&&o.deleteAttribute("uv"),o.getAttribute("uv1")&&o.deleteAttribute("uv1"),o.getAttribute("uv2")&&o.deleteAttribute("uv2"),o.computeVertexNormals();let a=o.getAttribute("position").count,l=new Float32Array(a),h=new Float32Array(a);return l.fill(e),h.fill(t),o.setAttribute("aPart",new Tt(l,1)),o.setAttribute("aMat",new Tt(h,1)),o}function Wh(s){let e=new En;e.moveTo(-.08,-.07),e.lineTo(.1,-.07),e.lineTo(.11,.01),e.lineTo(.03,.08),e.lineTo(-.18,.09),e.lineTo(-.22,.01),e.lineTo(-.19,-.07),e.closePath();let t=new Vn(e,{depth:.14,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1,steps:1});return t.translate(0,0,-.07),bt(t,s>0?8:10,3,{pos:[.15*s,.09,-.04],rot:[0,-Math.PI*.5,0]})}function vg(){let s=new En;s.moveTo(0,1.07),s.lineTo(.24,1.36),s.lineTo(.15,1.48),s.lineTo(0,1.38),s.lineTo(-.15,1.48),s.lineTo(-.24,1.36),s.closePath();let e=new Vn(s,{depth:.05,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:1});return bt(e,1,1,{pos:[0,0,-.22]})}function xg(){let s=new En;s.moveTo(.04,1.98),s.lineTo(-.18,2.09),s.lineTo(.14,2.13),s.lineTo(.22,1.96),s.closePath();let e=new Vn(s,{depth:.032,bevelEnabled:!1});return bt(e,2,1,{pos:[-.016,0,0],rot:[0,Math.PI*.5,0]})}function Xh(){let s=[],e=[new W(.06,.85),new W(.17,.88),new W(.19,.94),new W(.18,1.02),new W(.08,1.03)];s.push(bt(new an(e,10),0,4,{scale:[1,1,.78]}));let t=[new W(.15,1),new W(.19,1.1),new W(.26,1.28),new W(.29,1.42),new W(.22,1.52),new W(.09,1.57)];s.push(bt(new an(t,12),1,0,{scale:[1,1,.72]})),s.push(vg());let n=new mn(.125,8,5,0,Math.PI*2,0,Math.PI*.65);s.push(bt(n,1,1,{pos:[-.31,1.46,0]})),s.push(bt(n,1,1,{pos:[.31,1.46,0]})),s.push(bt(new Pe(.28,.34,.14),1,4,{pos:[0,1.28,.21]}));let i=new lt(.052,.075,.14,8,1,!1);s.push(bt(i,1,1,{pos:[-.085,1.09,.22],rot:[.16,0,0]})),s.push(bt(i,1,1,{pos:[.085,1.09,.22],rot:[.16,0,0]})),s.push(bt(new mn(.23,12,8),2,1,{pos:[0,1.79,0]}));let r=new mn(.238,10,6,Math.PI*1.15,Math.PI*.7,Math.PI*.34,Math.PI*.28);s.push(bt(r,2,2,{pos:[0,1.79,0]})),s.push(xg());let o=new Us(.068,.19,2,6);s.push(bt(o,3,0,{pos:[.33,1.32,0]})),s.push(bt(o,5,0,{pos:[-.33,1.32,0]}));let a=new Us(.06,.18,2,6),l=new mn(.08,6,4);s.push(bt(a,4,4,{pos:[.35,1.06,0]})),s.push(bt(l,4,1,{pos:[.35,.91,0]})),s.push(bt(a,6,4,{pos:[-.35,1.06,0]})),s.push(bt(l,6,1,{pos:[-.35,.91,0]}));let h=[new W(.074,.5),new W(.095,.68),new W(.105,.88)],c=new an(h,8);s.push(bt(c,7,4,{pos:[.15,0,0]})),s.push(bt(c,9,4,{pos:[-.15,0,0]}));let u=[new W(.062,.15),new W(.078,.34),new W(.075,.5)],d=new an(u,8);s.push(bt(d,8,0,{pos:[.15,0,0]})),s.push(bt(d,10,0,{pos:[-.15,0,0]})),s.push(Wh(1)),s.push(Wh(-1));let f=fs(s,!1);for(let g=0;g<s.length;g++)s[g].dispose();return f}var yg=`
attribute float aPart;
attribute float aMat;
attribute vec4 iAnim;
attribute vec3 iAccent;
uniform float uRigTime;
varying float vMat;
varying vec3 vAccent;
varying float vBoost;

mat3 rigRotX(float a){ float c = cos(a), s = sin(a); return mat3(1.0,0.0,0.0, 0.0,c,s, 0.0,-s,c); }
mat3 rigRotY(float a){ float c = cos(a), s = sin(a); return mat3(c,0.0,-s, 0.0,1.0,0.0, s,0.0,c); }
void rigAbout(inout mat3 R, inout vec3 T, mat3 M, vec3 c){ R = M * R; T = M * (T - c) + c; }

void evalRacerRig(out mat3 R, out vec3 T){
  R = mat3(1.0);
  T = vec3(0.0);
  float ph = iAnim.x;
  float air = iAnim.y;
  float bst = iAnim.z;
  float tmb = iAnim.w;
  bool isL = (aPart == 3.0 || aPart == 4.0 || aPart == 7.0 || aPart == 8.0);
  float sd = isL ? 1.0 : -1.0;
  float p = ph + (isL ? 0.0 : 3.14159265);
  float flail = sin(uRigTime * 20.0 + aPart * 1.9) * tmb * 0.85;

  if (aPart >= 7.0) {
    float hip = mix(0.65 * sin(p), 0.92, air) + flail * 0.6;
    float sBend = max(0.0, sin(p + 0.55));
    float knee = mix(-0.14 - 1.05 * sBend * sBend, -1.38, air);
    if (aPart == 8.0 || aPart == 10.0) rigAbout(R, T, rigRotX(knee), vec3(0.15 * sd, 0.50, 0.0));
    rigAbout(R, T, rigRotX(hip), vec3(0.15 * sd, 0.92, 0.0));
  } else if (aPart >= 3.0) {
    float sh = mix(-0.78 * sin(p) * (0.72 + 0.28 * bst), 2.2, air * 0.85) + flail;
    float el = 1.25 + 0.2 * sin(p);
    if (aPart == 4.0 || aPart == 6.0) rigAbout(R, T, rigRotX(el), vec3(0.35 * sd, 1.18, 0.0));
    rigAbout(R, T, rigRotX(sh), vec3(0.33 * sd, 1.46, 0.0));
  }

  if (aPart == 2.0) rigAbout(R, T, rigRotY(-0.07 * sin(ph)), vec3(0.0, 1.56, 0.0));
  if (aPart >= 1.0 && aPart <= 6.0) rigAbout(R, T, rigRotY(0.12 * sin(ph)), vec3(0.0, 1.0, 0.0));
  if (aPart != 0.0 && aPart < 7.0) rigAbout(R, T, rigRotX(-(0.16 + 0.24 * bst)), vec3(0.0, 0.92, 0.0));

  float bob = 0.075 * pow(max(0.0, 0.5 - 0.5 * cos(2.0 * ph)), 0.8) * (1.0 - air);
  T.y += bob;
}
`;function Yh(s){s.uniforms.uRigTime=Xs.uTime;let e=s.vertexShader.replace("#include <common>",`#include <common>
${yg}`);e.includes("#include <beginnormal_vertex>")&&(e=e.replace("#include <beginnormal_vertex>",`mat3 rRN; vec3 rTN; evalRacerRig(rRN, rTN);
       vec3 objectNormal = rRN * vec3( normal );`)),e=e.replace("#include <begin_vertex>",`vMat = aMat; vAccent = iAccent; vBoost = iAnim.z;
     mat3 rR; vec3 rT; evalRacerRig(rR, rT);
     vec3 transformed = rR * vec3( position ) + rT;`),s.vertexShader=e}function Mg(s){Yh(s);let e=s.fragmentShader;e.includes("#include <color_fragment>")&&(e=e.replace("#include <common>",`#include <common>
     varying float vMat;
     varying vec3 vAccent;
     varying float vBoost;`),e=e.replace("#include <color_fragment>",`#include <color_fragment>
     if (vMat > 3.5) {
       diffuseColor.rgb = vec3(0.08, 0.10, 0.14);
     } else if (vMat > 2.5) {
       diffuseColor.rgb = vec3(0.95, 0.97, 1.0);
     } else if (vMat > 1.5) {
       diffuseColor.rgb = vec3(0.03, 0.06, 0.14);
     } else if (vMat > 0.5) {
       diffuseColor.rgb = vAccent;
     }`),e=e.replace("#include <roughnessmap_fragment>",`float roughnessFactor = roughness;
     if (vMat > 3.5) roughnessFactor = 0.68;
     else if (vMat > 2.5) roughnessFactor = 0.55;
     else if (vMat > 1.5) roughnessFactor = 0.07;
     else if (vMat > 0.5) roughnessFactor = 0.25;
     else roughnessFactor = 0.42;`),e=e.replace("#include <metalnessmap_fragment>",`float metalnessFactor = metalness;
     if (vMat > 3.5) metalnessFactor = 0.08;
     else if (vMat > 2.5) metalnessFactor = 0.0;
     else if (vMat > 1.5) metalnessFactor = 0.92;
     else if (vMat > 0.5) metalnessFactor = 0.48;
     else metalnessFactor = 0.12;`),e=e.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
     float fres = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 3.0);
     vec3 rimCol = mix(vec3(0.15, 0.85, 1.0), vec3(1.0, 0.78, 0.12), step(1.1, vBoost));
     totalEmissiveRadiance += rimCol * fres * clamp(vBoost, 0.0, 1.6);`),s.fragmentShader=e)}function qh(){let s=Le(new ze({color:"#ffffff",roughness:.42,metalness:.15}),"v7_racer_rig_body",Mg),e=us(Yh,"v7_racer_rig_depth");return{bodyMat:s,shadowMat:e}}var ln=200,po=["Ay\u015Fe","Mert","Zeynep","Efekan","Kaan","Selin","Emre","Buse","Yusuf","Defne","Arda","Melis","Burak","Eda","Tar\u0131k","\u0130rem","Furkan","Ece","Can","Berna","Sinan","Dila","Kerem","Nazl\u0131","\xD6mer","Su","Alp","Ceren","Bar\u0131\u015F","Sude","Tuna","Ela","Onur","Hazal","Emir","Maya","Deniz","Eren","Asl\u0131","Yi\u011Fit","Cem","Nisa","Umut","Azra","Berk","Ya\u011Fmur","Doruk","Lina","Poyraz","Ada"],Zh=["TR","VIP","PRO","GG","LIVE","X","99","TV","FAST","KING"],$h=["#38bdf8","#fbbf24","#f43f5e","#10b981","#a855f7","#fb7185","#22d3ee","#f97316","#84cc16","#ec4899"],Kh=["#ffffff","#fde047","#38bdf8","#f472b6","#34d399","#fb923c","#c084fc","#f8fafc","#22d3ee","#facc15"],_n={anchorPct:.3,catchStart:3,catchFull:26,catchMax:.38,dragStart:9,dragFull:22,dragMax:.24,graceSec:4,capMult:2.9};function ri(s,e,t){return s<e?e:s>t?t:s}function Ys(s,e,t){let n=ri((t-s)/(e-s),0,1);return n*n*(3-2*n)}var mo=class{constructor(e,t=null,n=100){this.scene=e,this.pfpCache=t,this.MAX_RACERS=ln,this.activeCount=ri(n||100,20,ln),this.deferSync=!1,this.racers=[],this.sortedIndices=new Int32Array(ln),this.leaderSlot=0,this.prevLeaderId="",this._projVec=new L,this._dummy=new ot,this._colorTmp=new j,this._bucketHead=new Int32Array(600),this._bucketNext=new Int32Array(ln),this._bucketItems=new Int32Array(ln),this._initInstancedMeshes(),this._initLeaderCrown(),this._initSlots(),this.resetCourse(0)}_initInstancedMeshes(){let e=Xh();this._animArray=new Float32Array(ln*4),this._accentArray=new Float32Array(ln*3),this._animAttr=new Gn(this._animArray,4),this._accentAttr=new Gn(this._accentArray,3),this._animAttr.setUsage(qt),this._accentAttr.setUsage(qt),e.setAttribute("iAnim",this._animAttr),e.setAttribute("iAccent",this._accentAttr);let{bodyMat:t,shadowMat:n}=qh();this.bodyInst=new mt(e,t,ln),this.bodyInst.instanceMatrix.setUsage(qt),this.bodyInst.frustumCulled=!1,this.bodyInst.castShadow=!0,this.bodyInst.customDepthMaterial=n,this.bodyInst.count=this.activeCount,this.scene.add(this.bodyInst);let i=new Yt(1.5,1.5);i.rotateX(-Math.PI/2),this._decalArray=new Float32Array(ln*2),this._decalAttr=new Gn(this._decalArray,2),this._decalAttr.setUsage(qt),i.setAttribute("iDecal",this._decalAttr);let r=new at({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{uCurveOrigin:new $r(new L)},vertexShader:`
        ${Gs}
        attribute vec2 iDecal;
        varying vec2 vUv;
        varying vec2 vDecal;
        void main() {
          vUv = uv;
          vDecal = iDecal;
          vec3 transformed = position;
          ${Vs}
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying vec2 vDecal;
        void main() {
          float r = length(vUv - 0.5) * 2.0;
          if (r > 1.0) discard;
          float shadow = smoothstep(0.95, 0.15, r) * 0.52 * vDecal.x;
          vec3 col = vec3(0.02, 0.04, 0.08);
          float alpha = shadow;
          if (vDecal.y > 0.5) {
            float ring = smoothstep(0.68, 0.78, r) * smoothstep(0.98, 0.86, r);
            vec3 rCol = vDecal.y > 1.5 ? vec3(1.0, 0.78, 0.14) : vec3(0.14, 0.85, 0.98);
            col = mix(col, rCol, ring);
            alpha = max(alpha, ring * 0.9);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `});Ws({uniforms:r.uniforms}),this.contactDecalInst=new mt(i,r,ln),this.contactDecalInst.instanceMatrix.setUsage(qt),this.contactDecalInst.frustumCulled=!1,this.scene.add(this.contactDecalInst);let o=new ss(1.18,1),a=Le(new at({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uTime:Xs.uTime},vertexShader:`
          varying vec3 vNormW;
          varying vec3 vViewW;
          void main() {
            vec3 transformed = position;
            vec3 normLocal = normal;
            #ifdef USE_INSTANCING
              normLocal = mat3(instanceMatrix) * normLocal;
            #endif
            #include <project_vertex>
            vNormW = normalize(mat3(modelMatrix) * normLocal);
            vViewW = normalize(cameraPosition - curveWorld.xyz);
          }
        `,fragmentShader:`
          uniform float uTime;
          varying vec3 vNormW;
          varying vec3 vViewW;
          void main() {
            float fres = pow(1.0 - clamp(abs(dot(normalize(vNormW), normalize(vViewW))), 0.0, 1.0), 2.2);
            float pulse = 0.75 + 0.25 * sin(uTime * 8.0);
            gl_FragColor = vec4(vec3(0.22, 0.85, 1.0) * pulse, fres * 0.75);
          }
        `}),"v7_shield_aura");this.auraInst=new mt(o,a,40),this.auraInst.instanceMatrix.setUsage(qt),this.auraInst.frustumCulled=!1,this.auraInst.count=0,this.scene.add(this.auraInst);let l=new Qt(.11,.65,8,1,!0);l.translate(0,-.32,0);let h=Le(new St({color:"#fbbf24",transparent:!0,opacity:.88,blending:Wt,side:vt,depthWrite:!1}),"v7_jet_flame");this.jetFlameInst=new mt(l,h,80),this.jetFlameInst.instanceMatrix.setUsage(qt),this.jetFlameInst.frustumCulled=!1,this.jetFlameInst.count=0,this.scene.add(this.jetFlameInst);let c=new Yt(.45,.9);c.rotateX(-Math.PI/2);let u=Le(new St({color:"#38bdf8",transparent:!0,opacity:.42,blending:Wt,side:vt,depthWrite:!1}),"v7_coin_trail");this.trailInst=new mt(c,u,288),this.trailInst.instanceMatrix.setUsage(qt),this.trailInst.frustumCulled=!1,this.trailInst.count=0,this.scene.add(this.trailInst);let d=new Yt(.62,.92,4,6);d.translate(0,-.46,0);let f=Le(new ze({color:"#fbbf24",roughness:.45,side:vt}),"v7_hero_cape",g=>{g.uniforms.uCapeTime=Xs.uTime,g.vertexShader=`uniform float uCapeTime;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
             float vRatio = clamp(-position.y / 0.92, 0.0, 1.0);
             transformed.z += 0.25 + pow(vRatio, 1.35) * (0.42 + 0.16 * sin(uCapeTime * 11.0 + vRatio * 4.0));`)});this.capeInst=new mt(d,f,24),this.capeInst.instanceMatrix.setUsage(qt),this.capeInst.frustumCulled=!1,this.capeInst.count=0,this.scene.add(this.capeInst)}_initLeaderCrown(){let e=[],t=new lt(.5,.38,.32,12);t.translate(0,.16,0),e.push(t.toNonIndexed());let n=new Qt(.13,.38,6);for(let a=0;a<5;a++){let l=a*Math.PI*2/5,h=n.toNonIndexed();h.translate(Math.cos(l)*.35,.42,Math.sin(l)*.35),e.push(h)}let i=fs(e,!1);for(let a=0;a<e.length;a++)e[a].dispose();t.dispose(),n.dispose();let r=Le(new ze({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.9,metalness:.85,roughness:.16}),"v7_leader_crown"),o=new ce(i,r);o.frustumCulled=!1,this.scene.add(o),this.leaderCrownGroup=o}_initSlots(){for(let e=0;e<ln;e++){let t=po[e%po.length],n=e<po.length?"":`_${Zh[Math.floor(e/po.length)%Zh.length]}${e}`,i=`${t}${n}`,r=$h[e%$h.length],o=Kh[e*3%Kh.length],a=.48+e*37%50/100,l=.94+e*19%17/100,h=-6.2+e*7%13*1.03;this.racers.push({slot:e,userId:`bot_${e}`,username:`bot_${e}`,nickname:i,avatarUrl:"",isReal:!1,color:r,accent:o,skill:a,speedBias:l,laneBias:h,meters:0,prevMeters:0,laneX:h,prevLaneX:h,vx:0,y:0,prevY:0,vy:0,hasFloor:!0,isGrounded:!0,gaitPhase:e*1.17%(Math.PI*2),airPose:0,draftT:0,surgeGrace:0,airMinSpeedM:0,tumbleTimer:0,invulnTimer:0,boostTimer:0,shieldTimer:0,hoverTimer:0,coinBoostTimer:0,coinBoostMult:1,coinsSpent:0,stuckTimer:0,progressAnchorM:0,maxStuckObserved:0,obstacleHits:0,prevRank:e+1,rank:e+1,finishedAt:0,phase:e*.77,trail:new Float32Array(24),trailHead:0,trailCount:0}),this.sortedIndices[e]=e}}setCrowdSize(e){let t=ri(Math.round(e||100),20,ln);t!==this.activeCount&&(this.activeCount=t)}resetCourse(e=0,t=1e3){for(let n=0;n<this.racers.length;n++){let i=this.racers[n],r=Math.floor(n/10),o=n%10;i.meters=Math.min(t,Math.max(.4,e+.6+(9-r)*.68)),i.prevMeters=i.meters,i.laneX=ri(-6.4+o*1.42+(r%2*.5-.25),-6.8,6.8),i.prevLaneX=i.laneX,i.laneBias=i.laneX,i.vx=0,i.y=0,i.prevY=0,i.vy=0,i.hasFloor=!0,i.isGrounded=!0,i.airPose=0,i.draftT=0,i.surgeGrace=0,i.airMinSpeedM=0,i.tumbleTimer=0,i.invulnTimer=.8,i.boostTimer=0,i.shieldTimer=0,i.hoverTimer=0,i.coinBoostTimer=0,i.coinBoostMult=1,i.stuckTimer=0,i.progressAnchorM=i.meters,i.maxStuckObserved=0,i.obstacleHits=0,i.finishedAt=0,i.prevRank=n+1,i.rank=n+1,i.trailCount=0,i.trailHead=0}this.prevLeaderId="",this.leaderSlot=0,this._resort(),this.syncInstances(0,1)}joinOrBoostViewer(e,t=0,n={}){let i=n.entryMode||"comment_or_coin",r=Math.max(1,n.minEntryCoins||1),o=e.type==="gift",a=o?Math.max(1,(e.coins||1)*(e.count||1)):0;if(i==="coins_only"&&(!o||a<r))return{accepted:!1,reason:"coins_only"};let l=e.user_id||e.username||`v_${Date.now()}`,h=(e.nickname||e.username||"\u0130zleyici").trim(),c=null;for(let _=0;_<this.activeCount;_++)if(this.racers[_].userId===l){c=this.racers[_];break}let u=!1;if(c)c.nickname=h,e.avatar_url&&(c.avatarUrl=e.avatar_url);else{let _=null;for(let y=this.activeCount-1;y>=0;y--){let M=this.racers[this.sortedIndices[y]];if(!M.isReal){_=M;break}}_||(_=this.racers[this.sortedIndices[this.activeCount-1]]),c=_,c.userId=l,c.username=e.username||l,c.nickname=h,c.avatarUrl=e.avatar_url||"",c.isReal=!0,c.skill=Math.max(.86,c.skill),c.speedBias=Math.max(1.04,c.speedBias);let p=this.getRankMeters(Math.floor(this.activeCount*_n.anchorPct)),m=Math.max(1.5,p-2+Math.random()*4);c.meters<m&&(c.meters=m,c.prevMeters=m,c.progressAnchorM=m,c.stuckTimer=0),c.color=o?"#fbbf24":"#22d3ee",c.accent="#ffffff",u=!0}let d=c.rank,f=0;if(o)c.coinsSpent+=a,c.surgeGrace=_n.graceSec,a>=100?(f=4,c.coinBoostMult=2.4,c.coinBoostTimer=Math.max(c.coinBoostTimer,10),c.shieldTimer=Math.max(c.shieldTimer,10),c.hoverTimer=Math.max(c.hoverTimer,4.5),c.y=Math.max(c.y,1.8)):a>=20?(f=3,c.coinBoostMult=Math.max(c.coinBoostMult,2.05),c.coinBoostTimer=Math.max(c.coinBoostTimer,8),c.shieldTimer=Math.max(c.shieldTimer,8),c.hoverTimer=Math.max(c.hoverTimer,3),c.y=Math.max(c.y,1.4)):a>=5?(f=2,c.coinBoostMult=Math.max(c.coinBoostMult,1.7),c.coinBoostTimer=Math.max(c.coinBoostTimer,6),c.shieldTimer=Math.max(c.shieldTimer,5)):(f=1,c.coinBoostMult=Math.max(c.coinBoostMult,1.45),c.coinBoostTimer=Math.max(c.coinBoostTimer,4),c.shieldTimer=Math.max(c.shieldTimer,2.5)),c.color="#f59e0b",c.accent="#fef08a";else{let _=e.type==="like"?Math.min(3.5,1.2+(e.count||1)*.12):2.2;c.boostTimer=Math.max(c.boostTimer,_),t>0&&(c.coinsSpent=Math.max(c.coinsSpent,t))}this._resort();let g=1;for(let _=0;_<this.activeCount;_++)this.racers[_].meters>c.meters&&(g+=1);return c.rank=g,{accepted:!0,joinedNew:u,racer:c,prevRank:d,newRank:g,tier:f,giftCoins:a}}scatterNear(e,t=7,n=2.6){let i=0;for(let r=0;r<this.activeCount;r++){let o=this.racers[r];Math.abs(o.meters-e)<=t&&o.shieldTimer<=0&&o.invulnTimer<=0&&(o.meters=Math.max(.5,o.meters-n),o.vy=11.5,o.isGrounded=!1,o.tumbleTimer=.5,o.invulnTimer=1,o.vx+=(o.laneX>=0?1:-1)*4.5,i+=1)}return i}getRankMeters(e){let t=Math.min(this.activeCount-1,Math.max(0,e)),n=this.sortedIndices[t]??0;return this.racers[n]?this.racers[n].meters:0}_resort(){let e=this.activeCount;for(let t=0;t<e;t++)this.sortedIndices[t]=t;for(let t=e>>1;t>0;t>>=1)for(let n=t;n<e;n++){let i=this.sortedIndices[n],r=this.racers[i],o=n;for(;o>=t;){let a=this.racers[this.sortedIndices[o-t]];if(!(r.finishedAt>0&&a.finishedAt>0&&r.finishedAt!==a.finishedAt?r.finishedAt<a.finishedAt:r.meters>a.meters))break;this.sortedIndices[o]=this.sortedIndices[o-t],o-=t}this.sortedIndices[o]=i}for(let t=0;t<e;t++)this.racers[this.sortedIndices[t]].rank=t+1;this.leaderSlot=this.sortedIndices[0]??0}update(e,t,n,i,r=450,o=null,a=1){let l=null,h=0,c="",u=36,d=this.activeCount,f=Math.min(this._bucketHead.length,Math.ceil((r+20)*.5)+2);this._bucketHead.fill(-1,0,f);for(let A=0;A<d;A++){let x=this.racers[A];if(x.prevMeters=x.meters,x.prevLaneX=x.laneX,x.prevY=x.y,x.meters>=r)continue;let I=ri(Math.floor(x.meters*.5),0,f-1);this._bucketNext[A]=this._bucketHead[I],this._bucketHead[I]=A}for(let A=0;A<f;A++){let x=this._bucketHead[A];if(x===-1)continue;let I=0;for(;x!==-1;)this._bucketItems[I++]=x,x=this._bucketNext[x];if(!(I<2)){for(let E=1;E<I;E++){let b=this._bucketItems[E],C=this.racers[b].laneX,O=E-1;for(;O>=0&&this.racers[this._bucketItems[O]].laneX>C;)this._bucketItems[O+1]=this._bucketItems[O],O--;this._bucketItems[O+1]=b}for(let E=0;E<I;E++){let b=this._bucketItems[E],C=this.racers[b],O=Math.min(I,E+6);for(let F=E+1;F<O;F++){let k=this.racers[this._bucketItems[F]],$=k.laneX-C.laneX;if($>=.95)break;if(Math.abs(C.y-k.y)<1.2){let ee=(.95-$)*3.6*e;C.laneX-=ee,k.laneX+=ee}let z=C.meters-k.meters;z>.4&&z<2.2?k.draftT=.25:-z>.4&&-z<2.2&&(C.draftT=.25)}}}}let g=Math.min(d-1,Math.floor(d*_n.anchorPct)),_=this.racers[this.sortedIndices[g]].meters,p=this.racers[this.leaderSlot].meters,m=Ys(r*.845,r*.89,p),y=1-m,M=1-.5*m;for(let A=0;A<d;A++){let x=this.racers[A];if(x.tumbleTimer>0&&(x.tumbleTimer=Math.max(0,x.tumbleTimer-e)),x.invulnTimer>0&&(x.invulnTimer=Math.max(0,x.invulnTimer-e)),x.boostTimer>0&&(x.boostTimer=Math.max(0,x.boostTimer-e)),x.shieldTimer>0&&(x.shieldTimer=Math.max(0,x.shieldTimer-e)),x.hoverTimer>0&&(x.hoverTimer=Math.max(0,x.hoverTimer-e)),x.draftT>0&&(x.draftT=Math.max(0,x.draftT-e)),x.coinBoostTimer>0?(x.coinBoostTimer=Math.max(0,x.coinBoostTimer-e),x.coinBoostTimer<=0&&(x.coinBoostMult=1)):x.surgeGrace>0&&(x.surgeGrace=Math.max(0,x.surgeGrace-e)),x.meters>=r){x.meters=r,x.finishedAt||(x.finishedAt=t,l||(l=x));continue}let I=.94+Math.sin(t*1.15+x.phase)*.08,E=x.coinBoostTimer>0?x.coinBoostMult:1,b=x.boostTimer>0?1.55:1,C=x.hoverTimer>0?1.25:1,O=_-x.meters,F=1;O>0&&(F+=_n.catchMax*Ys(_n.catchStart,_n.catchFull,O)*M);let k=x.coinBoostTimer>0||x.boostTimer>0||x.hoverTimer>0||!x.isGrounded&&x.airMinSpeedM>0;if(O<0){let ae=-O,De=Ys(5.5,11.5,ae)*(1-m);if(De>.001&&(E=1+(E-1)*(1-De*.92),b=1+(b-1)*(1-De*.85),C=1+(C-1)*(1-De*.9)),k)ae>9.5&&(F-=.18*Ys(9.5,14.5,ae)*y);else{let et=x.surgeGrace>0?1-x.surgeGrace/_n.graceSec:1;F-=_n.dragMax*Ys(_n.dragStart,_n.dragFull,ae)*y*et}}x.draftT>0&&(F*=1.05);let $=Math.min(_n.capMult,F*E*b*C),z=i*x.speedBias*I*$*a;if(x.tumbleTimer>0&&(z*=.25),!x.isGrounded&&x.airMinSpeedM>0&&(z=Math.max(z,x.airMinSpeedM)),x.meters=Math.min(r,x.meters+z*e),x.gaitPhase+=Math.PI*2*(1.6+.28*z)*e,x.meters>=r&&!x.finishedAt&&(x.finishedAt=t,l||(l=x)),x.meters>=x.progressAnchorM+1.5)x.progressAnchorM=x.meters,x.stuckTimer=0;else if(x.stuckTimer+=e,x.stuckTimer>x.maxStuckObserved&&(x.maxStuckObserved=x.stuckTimer),x.stuckTimer>=3.5){let ae=n.findSafeRespawn(x.meters+1);x.meters=Math.max(x.meters+.5,ae.meters),x.laneX=0,x.y=1.5,x.vy=12,x.isGrounded=!1,x.airMinSpeedM=Math.max(i,6),x.invulnTimer=1.4,x.tumbleTimer=0,x.progressAnchorM=x.meters,x.stuckTimer=0}let ee=n.getAIAdvice(x.meters,x.laneX,t,x.skill,x.laneBias),V=x.tumbleTimer>0?2.5:8.5;x.laneX+=(ee.targetLaneX-x.laneX)*Math.min(1,e*V),x.vx!==0&&(x.laneX+=x.vx*e,x.vx*=Math.pow(.05,e),Math.abs(x.vx)<.05&&(x.vx=0)),x.laneX=ri(x.laneX,-Qe*.5+.7,Qe*.5-.7);let ne=n.sampleGround(x.meters,x.laneX,t);x.hasFloor=!!ne.hasFloor,ne.isBoostPad&&(x.boostTimer=Math.max(x.boostTimer,1.5)),x.hoverTimer>0?(x.y+=(1.7-x.y)*Math.min(1,e*8),x.vy=0,x.isGrounded=!1):ne.hasFloor&&ne.isJumpPad&&x.y<=.65?(x.vy=18.5,x.y=Math.max(x.y,.25),x.isGrounded=!1,x.airMinSpeedM=Math.max(6.4,i*1.35)):(ee.shouldJump&&x.isGrounded&&(x.vy=14.5,x.isGrounded=!1,x.airMinSpeedM=Math.max(i,5.2)),x.vy-=u*e,x.y+=x.vy*e,ne.hasFloor&&x.y<=ne.floorY+.06&&x.vy<=0&&x.y>=ne.floorY-1.6?(x.y=ne.floorY,x.vy=0,x.isGrounded=!0,x.airMinSpeedM=0,ne.fragileSeg&&(n.shatterGlass(ne.fragileSeg,ne.fragileCol,o,t),x.isGrounded=!1)):(!ne.hasFloor||x.y>ne.floorY+.15)&&(x.isGrounded=!1));let pe=x.isGrounded?0:1;if(x.airPose+=(pe-x.airPose)*(1-Math.exp(-10*e)),x.coinBoostTimer>0||x.hoverTimer>0){let ae=(x.trailHead-1+12)%12*2;if(x.trailCount===0||Math.abs(x.meters-x.trail[ae+1])>=.45){let De=x.trailHead*2;x.trail[De]=x.laneX,x.trail[De+1]=x.meters,x.trailHead=(x.trailHead+1)%12,x.trailCount<12&&(x.trailCount+=1)}}else x.trailCount>0&&(x.trailCount=0);if(x.y<-3.5){let ae=n.findSafeRespawn(x.meters);x.meters=ae.meters,x.laneX=ae.laneX,x.vx=0,x.y=1.4,x.vy=2,x.isGrounded=!1,x.tumbleTimer=.35,x.invulnTimer=1.6,x.stuckTimer=0,x.progressAnchorM=ae.meters}else if(x.invulnTimer<=0&&x.tumbleTimer<=0&&x.hoverTimer<=0){let ae=n.checkObstacleCollisions(x.meters,x.laneX,x.y,t);if(ae.hit)if(x.obstacleHits+=1,h+=1,c=ae.kind,x.shieldTimer>0)x.invulnTimer=.7,o&&A<18&&o.burst(x.laneX,x.y+1.1,-x.meters*Re,"#38bdf8",6);else{let De=n.findSafeRespawn(Math.max(1,x.meters-ae.pushMeters*.65));x.meters=Math.max(.8,De.meters),x.vx+=ae.vx||0,x.vy=ae.kind==="bumper"?7.5:10.5,x.isGrounded=!1,x.tumbleTimer=ae.kind==="bumper"?.22:.48,x.invulnTimer=1.15,o&&h<=4&&o.burst(x.laneX,x.y+1,-x.meters*Re,"#ff3b7f",8)}}}for(let A=0;A<d;A++)this.racers[A].prevRank=this.racers[A].rank;this._resort();let v=this.racers[this.leaderSlot],P=null;return v&&this.prevLeaderId&&v.userId!==this.prevLeaderId&&v.meters>12&&(P=v),v&&(this.prevLeaderId=v.userId),this.deferSync||this.syncInstances(t,1),{leader:v,winner:l,leadChange:P,wipeouts:h,wipeoutKind:c}}syncInstances(e=0,t=1,n=null){Xs.uTime.value=e;let i=this._dummy,r=this.racers[this.leaderSlot],o=n!==null?n:r?r.meters:0,a=o-28,l=o+48,h=0,c=0,u=0,d=0,f=0,g=0;for(let _=0;_<this.activeCount;_++){let p=this.racers[_],m=p.prevMeters+(p.meters-p.prevMeters)*t;if(m<a||m>l)continue;let y=p.prevLaneX+(p.laneX-p.prevLaneX)*t,M=p.prevY+(p.y-p.prevY)*t,v=-m*Re,P=p.tumbleTimer>0?ri(p.tumbleTimer*2,0,1):0,A=p.coinBoostTimer>0?1.5:p.boostTimer>0?.85:0;i.position.set(y,M,v),i.rotation.set(p.tumbleTimer>0?p.tumbleTimer*10:0,0,ri(p.vx*.05,-.3,.3)),i.scale.setScalar(1.2),i.updateMatrix(),this.bodyInst.setMatrixAt(h,i.matrix),this._colorTmp.set(p.color),this.bodyInst.setColorAt(h,this._colorTmp);let x=h*3;this._colorTmp.set(p.accent),this._accentArray[x]=this._colorTmp.r,this._accentArray[x+1]=this._colorTmp.g,this._accentArray[x+2]=this._colorTmp.b;let I=h*4;if(this._animArray[I]=p.gaitPhase,this._animArray[I+1]=p.airPose,this._animArray[I+2]=A,this._animArray[I+3]=P,h+=1,p.hasFloor&&M>-1){let E=1.25/(1+Math.max(0,M)*.45);i.position.set(y,.02,v),i.rotation.set(0,0,0),i.scale.set(E,1,E),i.updateMatrix(),this.contactDecalInst.setMatrixAt(c,i.matrix);let b=c*2;this._decalArray[b]=Math.exp(-Math.max(0,M)*.6),this._decalArray[b+1]=p.isReal?p.coinsSpent>=20?2:1:0,c+=1}if((p.shieldTimer>0||p.coinBoostTimer>0)&&u<40&&(i.position.set(y,M+1.25,v),i.rotation.set(0,e*2.5,0),i.scale.setScalar(1.1),i.updateMatrix(),this.auraInst.setMatrixAt(u++,i.matrix)),(p.coinBoostTimer>0||p.hoverTimer>0||p.boostTimer>0)&&d+1<80){let E=(.7+.35*Math.sin(e*38+_))*(p.coinBoostTimer>0?1.25:.75);for(let b=-1;b<=1;b+=2)i.position.set(y+b*.1,M+1.22,v+.32),i.rotation.set(.55,0,0),i.scale.set(1,E,1),i.updateMatrix(),this.jetFlameInst.setMatrixAt(d++,i.matrix)}if(p.trailCount>1&&f<280)for(let E=0;E<p.trailCount&&f<288;E++){let b=(p.trailHead-1-E+12)%12*2,C=1-E/p.trailCount;i.position.set(p.trail[b],.04,-p.trail[b+1]*Re),i.rotation.set(0,0,0),i.scale.set(C,1,C),i.updateMatrix(),this.trailInst.setMatrixAt(f++,i.matrix)}(p.rank<=3||p.coinsSpent>=20)&&g<24&&(i.position.set(y,M+1.78,v+.24),i.rotation.set(.18,0,0),i.scale.setScalar(1.1),i.updateMatrix(),this.capeInst.setMatrixAt(g++,i.matrix))}if(this.bodyInst.count=h,this.bodyInst.instanceMatrix.needsUpdate=!0,this.bodyInst.instanceColor&&(this.bodyInst.instanceColor.needsUpdate=!0),this._animAttr.needsUpdate=!0,this._accentAttr.needsUpdate=!0,this.contactDecalInst.count=c,this.contactDecalInst.instanceMatrix.needsUpdate=!0,this._decalAttr.needsUpdate=!0,this.auraInst.count=u,this.auraInst.instanceMatrix.needsUpdate=!0,this.jetFlameInst.count=d,this.jetFlameInst.instanceMatrix.needsUpdate=!0,this.trailInst.count=f,this.trailInst.instanceMatrix.needsUpdate=!0,this.capeInst.count=g,this.capeInst.instanceMatrix.needsUpdate=!0,r&&this.leaderCrownGroup){let _=r.prevMeters+(r.meters-r.prevMeters)*t,p=r.prevLaneX+(r.laneX-r.prevLaneX)*t,m=r.prevY+(r.y-r.prevY)*t;this.leaderCrownGroup.position.set(p,m+2.75+Math.sin(e*5)*.12,-_*Re),this.leaderCrownGroup.rotation.y=e*2.6}}getLeader(){return this.racers[this.leaderSlot]||this.racers[0]}getTopStandings(e=10){let t=[],n=Math.min(e,this.activeCount);for(let i=0;i<n;i++){let r=this.racers[this.sortedIndices[i]];t.push({rank:i+1,rankDelta:r.prevRank>0?r.prevRank-(i+1):0,userId:r.userId,username:r.username,nickname:r.nickname,avatarUrl:r.avatarUrl,meters:r.meters,coinsSpent:r.coinsSpent,isReal:r.isReal,isBoosted:r.coinBoostTimer>0||r.boostTimer>0,color:r.color})}return t}getProjectedBadges(e,t,n,i=8,r=null){let o=[],a=new Set,l=[],h=this.racers[this.leaderSlot];h&&(a.add(h.userId),l.push(h));for(let c=0;c<this.activeCount&&l.length<i+6;c++){let u=this.racers[this.sortedIndices[c]];(u.coinBoostTimer>0||u.isReal||c<5)&&!a.has(u.userId)&&(a.add(u.userId),l.push(u))}for(let c=0;c<l.length&&o.length<i;c++){let u=l[c];if(this._projVec.set(u.laneX,u.y+2.85,-u.meters*Re),this._projVec.project(e),this._projVec.z>=1||this._projVec.z<-1)continue;let d=(this._projVec.x*.5+.5)*t,f=(-this._projVec.y*.5+.5)*n;if(d<105||d>820||f<290||f>1250)continue;let g=!1;if(Array.isArray(r))for(let p=0;p<r.length;p++){let m=r[p];if(d+58>m.x&&d-58<m.x+m.w&&f+18>m.y&&f-18<m.y+m.h){g=!0;break}}g||o.some(p=>Math.abs(p.sx-d)<112&&Math.abs(p.sy-f)<34)||o.push({userId:u.userId,username:u.username,avatarUrl:u.avatarUrl,name:u.nickname,rank:u.rank,sx:d,sy:f,isLeader:u.rank===1,isReal:u.isReal,boost:u.coinBoostTimer>0||u.boostTimer>0})}return o}};var go=class{constructor(e={}){this.enabled=!0,this.ttsEnabled=!0,this.volume=.95,this.muted=!1,this.forceMuted=!!e.forceMuted,this._speakTimer=null,this.activeText="\u{1F399}\uFE0F B\xDCY\xDCK PARKUR BA\u015ELADI! Y\xFCzlerce yar\u0131\u015F\xE7\u0131 zirveye ko\u015Fuyor!",this.activeTag="CANLI SP\u0130KER",this.activeMood="hype",this.activeTimer=4.5,this.maxTimer=4.5,this.currentPriority=0,this.queue=[],this.lastSpokenAt=-10,this.lastEventTimes=new Map,this._trVoice=null,this._voiceSearched=!1}setConfig(e={}){if(typeof e.commentator_enabled=="boolean"&&(this.enabled=e.commentator_enabled),typeof e.commentator_tts_enabled=="boolean"&&(this.ttsEnabled=e.commentator_tts_enabled),typeof e.commentator_volume=="number"&&(this.volume=Math.max(0,Math.min(1,e.commentator_volume))),this.muted=!!e.muted,(!this.enabled||!this.ttsEnabled||this.muted)&&typeof window<"u"&&window.speechSynthesis)try{window.speechSynthesis.cancel()}catch{}}_pick(e){return e[Math.floor(Math.random()*e.length)]}_canEnqueue(e,t,n){let i=this.lastEventTimes.get(e)??-999;return n-i<t?!1:(this.lastEventTimes.set(e,n),!0)}say(e,{priority:t=1,mood:n="hype",tag:i="SP\u0130KER",duration:r=4.2,elapsed:o=0}={}){if(!this.enabled||!e)return!1;let a={text:e,priority:t,mood:n,tag:i,duration:r,createdAt:o};return t>=4||this.activeTimer<=0||t>this.currentPriority?(this._activate(a,o),!0):(this.queue.length<3&&(this.queue.push(a),this.queue.sort((l,h)=>h.priority-l.priority)),!0)}_activate(e,t){this.activeText=e.text,this.activeMood=e.mood||"hype",this.activeTag=e.tag||"SP\u0130KER",this.activeTimer=e.duration||4.2,this.maxTimer=this.activeTimer,this.currentPriority=e.priority,this.lastSpokenAt=t,this._speak(e.text,e.priority)}_resolveVoice(){if(typeof window>"u"||!window.speechSynthesis)return null;if(this._voiceSearched&&this._trVoice)return this._trVoice;try{let e=window.speechSynthesis.getVoices();e&&e.length>0&&(this._voiceSearched=!0,this._trVoice=e.find(t=>/^tr/i.test(t.lang))||e.find(t=>/turkish|türkçe/i.test(t.name))||e[0])}catch{}return this._trVoice}_speak(e,t=1){if(this.forceMuted||!this.enabled||!this.ttsEnabled||this.muted||typeof window>"u"||!window.speechSynthesis||typeof window.SpeechSynthesisUtterance!="function")return;let n=String(e).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,"").replace(/\s+/g," ").trim();if(n)try{let i=window.speechSynthesis;if(this._speakTimer&&(clearTimeout(this._speakTimer),this._speakTimer=null),t>=4&&(i.speaking||i.pending)){i.cancel(),this._speakTimer=setTimeout(()=>{this._speakTimer=null,this._dispatchUtterance(i,n,t)},40);return}else if(i.speaking||i.pending)return;this._dispatchUtterance(i,n,t)}catch{}}_dispatchUtterance(e,t,n){try{let i=new window.SpeechSynthesisUtterance(t),r=this._resolveVoice();r&&(i.voice=r),i.lang="tr-TR",i.rate=n>=4?1.18:1.1,i.pitch=n>=4?1.12:1.05,i.volume=this.volume,e.speak(i)}catch{}}onRaceStart(e,t,n=0){let i=[`Yar\u0131\u015F #${e} start ald\u0131! ${t} yar\u0131\u015F\xE7\u0131 birden engellere h\xFCcum ediyor!`,`Ve start verildi! ${t} isim parkurda birbirini eziyor, heyecan tavan yapt\u0131!`,`Yar\u0131\u015F #${e} ba\u015Flad\u0131! Yorum at ya da jeton g\xF6nder, an\u0131nda yar\u0131\u015Fa dal!`];this.say(this._pick(i),{priority:2,mood:"start",tag:`YARI\u015E #${e}`,duration:4.5,elapsed:n})}onLeadChange(e,t,n=0){if(!this._canEnqueue("lead",4.5,n))return;let i=[`Liderlik el de\u011Fi\u015Ftirdi! ${e}, ${Math.floor(t)} metrede taht\u0131 devrald\u0131!`,`\u0130nan\u0131lmaz atak! ${e} \xF6n grubu yard\u0131 ge\xE7ti ve 1. s\u0131raya oturdu!`,`\u015Eimdi ekran ba\u015F\u0131nda herkes nefesini tuttu, ${e} liderli\u011Fe y\xFCkseldi!`];this.say(this._pick(i),{priority:3,mood:"lead",tag:"L\u0130DER DE\u011E\u0130\u015ET\u0130",duration:4,elapsed:n})}onCoinSurge(e,t,n,i,r=0){if(!this._canEnqueue(`coin_${e}`,2.5,r))return;let o=i>=3?[`AMAN TANRIM! ${e} ${t} jeton bast\u0131, roketleri ate\u015Fleyip #${n}. s\u0131raya u\xE7tu!`,`DESTEK YA\u011EDI! ${e} kalkan\u0131 a\xE7t\u0131, rakipleri eze eze #${n}. s\u0131raya f\u0131rlad\u0131!`]:[`${e} jeton ate\u015Fledi! +Turbo h\u0131z\u0131yla #${n}. s\u0131raya t\u0131rman\u0131yor!`,`Jeton deste\u011Fi geldi! ${e} nitro bas\u0131p \xF6n s\u0131ralar\u0131 zorluyor!`];this.say(this._pick(o),{priority:i>=3?4:3,mood:"coin",tag:`+${t} JETON TURBO`,duration:4.2,elapsed:r})}onMassWipeout(e,t,n=0){if(e<2||!this._canEnqueue("wipeout",5.5,n))return;let r={sweeper:"d\xF6nen s\xFCp\xFCr\xFCc\xFC",hammer:"dev balyoz",boulder:"dev kaya",piston:"piston duvar",wall:"\xE7elik barikat",hurdle:"engel"}[t]||"engel",o=[`ORTALIK KARI\u015ETI! ${e} yar\u0131\u015F\xE7\u0131 birden ${r} darbesiyle havaya u\xE7tu!`,`B\xFCy\xFCk \xE7arp\u0131\u015Fma! ${r} tam ${e} ki\u015Fiyi parkurda savurdu!`,`\u0130\u015Fte kaos budur! ${r} \xF6n\xFCnde adeta yaprak d\xF6k\xFCm\xFC ya\u015Fan\u0131yor!`];this.say(this._pick(o),{priority:2,mood:"chaos",tag:"B\xDCY\xDCK \xC7ARPI\u015EMA",duration:3.8,elapsed:n})}onFinalSprint(e,t,n=0){if(!this._canEnqueue("final",12,n))return;let i=[`SON ${Math.ceil(t)} METRE! ${e} \xF6nde ama her an devrilebilir, roketler konu\u015Fuyor!`,`F\u0130N\u0130\u015EE SON ADIMLAR! ${e} lider, arkadan dev takip var!`];this.say(this._pick(i),{priority:4,mood:"sprint",tag:"F\u0130NAL SPR\u0130NT\u0130",duration:4.4,elapsed:n})}onWinner(e,t,n=0){let i=t>1?`${t}. \u015Fampiyonlu\u011Fu`:"ilk \u015Fampiyonlu\u011Fu",r=[`VE \u015EAMP\u0130YON ${e}! \u0130nan\u0131lmaz fini\u015Fle ${i} ilan etti!`,`KUPAYI KALDIRDI! ${e} rakiplerini geride b\u0131rak\u0131p zafere ula\u015Ft\u0131!`];this.say(this._pick(r),{priority:5,mood:"win",tag:"\u{1F3C6} \u015EAMP\u0130YON",duration:5.5,elapsed:n})}onNewChallenger(e,t=0){if(!this._canEnqueue("challenger",6.5,t))return;let n=[`Ho\u015F geldin ${e}! Yorumunla yar\u0131\u015Fa kat\u0131ld\u0131n, bakal\u0131m \u0130lk 10'a girebilecek misin!`,`${e} parkura ini\u015F yapt\u0131! Be\u011Feni ve jetonlarla s\u0131ra atlama zaman\u0131!`];this.say(this._pick(n),{priority:1,mood:"join",tag:"YEN\u0130 YARI\u015E\xC7I",duration:3.5,elapsed:t})}testSpeak(e=0){let t="Yay\u0131n spikeri haz\u0131r! 100 yar\u0131\u015F\xE7\u0131 parkura f\u0131rl\u0131yor, jeton ve yorumlarla ilk 10 sava\u015F\u0131 ba\u015Fl\u0131yor!";return this._activate({text:t,priority:5,mood:"hype",tag:"SP\u0130KER TEST",duration:4.5,createdAt:e},e),t}update(e,t=0){if(this.enabled&&(this.activeTimer>0&&(this.activeTimer-=e,this.activeTimer<=0&&(this.currentPriority=0)),this.activeTimer<=0&&this.queue.length>0)){for(;this.queue.length>0&&t-this.queue[0].createdAt>5;)this.queue.shift();if(this.queue.length>0&&t-this.lastSpokenAt>=1.2){let n=this.queue.shift();this._activate(n,t)}}}getDisplayState(){return{enabled:this.enabled,activeText:this.activeText,tag:this.activeTag,mood:this.activeMood,isSpeaking:this.enabled&&this.activeTimer>0,speakProgress:this.maxTimer>0?Math.max(0,Math.min(1,this.activeTimer/this.maxTimer)):0}}};function Jh(s,e,t,n,i,r){let a=2/Math.max(1e-4,i),l=a*r,h=1/(1+l+.48*l*l+.235*l*l*l),c=s-e,u=(t[n]+a*c)*r;return t[n]=(t[n]-a*u)*h,e+(c+u)*h}var _o=class{constructor(e,t,n,i,r={}){this.webglCanvas=e,this.hudCanvas=t,this.hudCtx=t.getContext("2d"),this.avatars=n,this.audio=i,this.isPreview=!!r.isPreview,this.is3D=!0,this.W=1080,this.H=1920,this.SAFE={left:36,right:888,top:215,bottom:1320};let{clamp:o,lerp:a,graphemeTruncate:l}=window.SkyClimbUtils;this.clamp=o,this.lerp=a,this.graphemeTruncate=l,this.hudDpr=this.isPreview?.5:1,this.hudCanvas.width=Math.round(this.W*this.hudDpr),this.hudCanvas.height=Math.round(this.H*this.hudDpr),this.config={tower_height_meters:450,checkpoint_interval:90,uninterrupted_climb_seconds:90,crowd_size:100,entry_mode:"comment_or_coin",min_entry_coins:1,commentator_enabled:!0,commentator_tts_enabled:!0,commentator_volume:.95,base_rose_drop_min:2,base_rose_drop_max:15,max_boulders_on_screen:25,max_comment_blocks:2,comment_cooldown_sec:8,sound_volume:.85,sfx_volume:.85,music_volume:.35,ambient_music:!1,muted:!1,show_safe_zone:!1,fx_quality:"high",photosensitive_safe:!0,auto_fps_guard:!0,like_turbo_per_like:1.4,combo_window_sec:2.5,boss_pierces_shield:!0,cta_text:"\u{1F4AC} YAZ=KATIL \u2022 \u{1FA99} JETON=ROKET & ZAFER \u2022 \u{1F3C6} \u0130LK 10 CANLI",stream_title:"B\xDCY\xDCK PARKUR YARI\u015EI",streamer_name:"Yay\u0131nc\u0131",language:"tr",pfp_safe_mode:!1,idle_hazards_enabled:!0,team_mode:{enabled:!1},theme_override:"auto"};let h=typeof window<"u"&&window.location?new URLSearchParams(window.location.search):null;this._qaSeed=h&&h.get("seed")?Number(h.get("seed")):null,this._qaCrowd=h&&h.get("crowd")?Number(h.get("crowd")):null,this._qaWarpTo=h&&h.get("qa")==="1"&&h.get("warpTo")?Number(h.get("warpTo")):null,this._qaFreeze=h&&h.get("qa")==="1"&&h.get("freeze")==="1",this.towerLevel=1,this.worldSeed=this._qaSeed||20261126,this._qaCrowd&&(this.config.crowd_size=this._qaCrowd),this.resetEpoch=0,this.checkpointMeters=0,this.highestMeters=0,this.paused=!1,this.isSimulation=!0,this.pinnedRival="",this.lastFall=null,this.scars=[],this.pendingScars=[],this.pendingHighlights=[],this.highlightSeq=0,this.teamScores={left:0,right:0},this.saboteurs=[],this.saviors=[],this.winners=[],this.tugHistory=[],this.raceState="RACE",this.celebrateTimer=0,this.currentWinner=null,this._finalSprintAnnounced=!1,this.feverCharge=0,this.feverMode="NORMAL",this.hyperLockTimer=0,this.hyperCooldown=0,this.comboCount=0,this.comboTimer=0,this.trauma=0,this.fovImpulse=0,this.currentFov=50,this.camFocusM=0,this.camFocusX=0,this._camVel={m:0,x:0},this._surgeCamTimer=0,this._surgeUserId="",this._plateSmooth=new Map,this._scratchCol=new j,this.elapsed=0,this.acc=0,this.STEP=1/60,this.hud=new window.SkyClimbHUD(this.W,this.H,this.SAFE,100,860),this.commentator=new go({forceMuted:this.isPreview||!!(this.audio&&this.audio.forceMuted)}),this.frameTimes=[],this.fps=60,this.frameMs=16.6,this.p95Ms=16.6,this.slowDuration=0,this.bloomDegraded=!1,this.rafId=null,this.lastTs=0,this.onWinCallback=null,this._lastWonLevel=0,this._projVec=new L,this._initThree(),this._qaWarpTo&&this._qaWarpTo>0?(this._warpHeadlessly(this._qaWarpTo),this._qaFreeze&&(this.paused=!0)):this.commentator.onRaceStart(this.towerLevel,this.crowd.activeCount,0)}_warpHeadlessly(e){let t=this.STEP,n=this.clamp(e,1,(this.config.tower_height_meters||450)-2);for(let i=0;i<7500&&(this._step(t),!(this.meters>=n));i++);this.acc=0,this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0)}_initThree(){this.renderer=new Br({canvas:this.webglCanvas,antialias:!0,alpha:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});let e=!1;try{let r=this.renderer.getContext(),o=r.getExtension("WEBGL_debug_renderer_info");if(o){let a=String(r.getParameter(o.UNMASKED_RENDERER_WEBGL)||"");/swiftshader|llvmpipe|software/i.test(a)&&(e=!0)}}catch{}this.qualityTier=this.isPreview||e?2:0,this.useBloom=this.qualityTier===0;let t=this.isPreview?.5:this.qualityTier===0?1:.9;this.renderer.setPixelRatio(t),this.renderer.setSize(this.W,this.H,!1),this.renderer.toneMapping=ks,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=_t,this.renderer.shadowMap.enabled=!this.isPreview,this.renderer.shadowMap.type=El,this.renderer.info.autoReset=!1,this._reloadTimer=null,this.webglCanvas.addEventListener("webglcontextlost",r=>{r.preventDefault(),this._reloadTimer||(this._reloadTimer=setTimeout(()=>window.location.reload(),1500))}),this.webglCanvas.addEventListener("webglcontextrestored",()=>{this._reloadTimer&&(clearTimeout(this._reloadTimer),this._reloadTimer=null),this._rebuildEnvironment()}),this.scene=new ns,this.fog=new Or("#7dd3fc",.0017),this.scene.fog=this.fog,this.envTargets=[],this._rebuildEnvironment(),this.camera=new kt(50,this.W/this.H,.5,720),this.camera.setViewOffset(this.W,this.H,78,0,this.W,this.H),this.camera.position.set(0,20,88),this.camera.lookAt(0,.5,42.9),this.skyDome=Bh(),this.scene.add(this.skyDome.mesh),this.hemiLight=new qr("#e0f2fe","#64748b",.65),this.scene.add(this.hemiLight),this.sunLight=new Hs("#fff4e0",2.4),this.sunLight.position.set(16,36,22),this.sunLight.castShadow=!this.isPreview;let n=this.qualityTier===0?2048:1024;this.sunLight.shadow.mapSize.set(n,n),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=120;let i=28;if(this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new Hs("#9fd8ff",1.2),this.rimLight.position.set(-10,12,48),this.scene.add(this.rimLight),this.scene.add(this.rimLight.target),this.pfpCache=new ao(64),this.particles=new fo(this.scene),this.track=new uo(this.scene,this.pfpCache,this.particles),this.track.buildCourse(this.worldSeed,this.config.tower_height_meters||450,this.config.checkpoint_interval||90),this.crowd=new mo(this.scene,this.pfpCache,this.config.crowd_size||100),this.crowd.deferSync=!0,this.composer=null,this.bloomPass=null,!this.isPreview&&this.qualityTier===0){let r=new Dt(this.W,this.H,{samples:4,type:jt});this.composer=new io(this.renderer,r),this.composer.setSize(this.W,this.H),this.composer.addPass(new so(this.scene,this.camera)),this.bloomPass=new hs(new W(540,960),.45,.4,.92),this.composer.addPass(this.bloomPass),this.composer.addPass(new ro)}this.pausedEventQueue=[],this.renderer.compile(this.scene,this.camera),this.crowd.syncInstances(0,1,0),this._syncSceneToMeters(0)}get meters(){let e=this.crowd?this.crowd.getLeader():null;return e?e.meters:0}set meters(e){let t=Number(e||0),n=this.crowd?this.crowd.getLeader():null;n&&(n.meters=t,n.prevMeters=t,n.progressAnchorM=t)}start(){this.lastTs=performance.now();let e=t=>{let n=performance.now();try{let i=(t-this.lastTs)/1e3;if(this.lastTs=t,i>.5)this.acc=0;else{let a=this.clamp(i,0,.05);for(this.acc+=a;this.acc>=this.STEP;)this._step(this.STEP),this.acc-=this.STEP}this.pfpCache.processUploads(1),this.render(),this.audio&&!this.isPreview&&this.audio.updateMusic(this.meters,this.feverMode!=="NORMAL",this.paused);let r=performance.now()-n;this.frameTimes.push(r),this.frameTimes.length>60&&this.frameTimes.shift();let o=Math.max(.001,Math.min(.1,i));if(this.fps=this.lerp(this.fps,Math.min(120,1/o),.1),this.frameMs=r,this.frameTimes.length>=10){let a=[...this.frameTimes].sort((l,h)=>l-h);this.p95Ms=a[Math.floor(a.length*.95)]}this.config.auto_fps_guard&&this.useBloom&&!this.isPreview&&(this.p95Ms>20.8||this.fps<42?(this.slowDuration+=o,this.slowDuration>3&&(this.useBloom=!1,this.bloomDegraded=!0,this.slowDuration=0)):this.slowDuration=0)}catch(i){console.error("SkyClimb 3D frame error:",i)}this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stop(){this.rafId&&cancelAnimationFrame(this.rafId)}addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}recordHighlight(e,t,n,i,r,o=""){this.highlightSeq+=1,this.pendingHighlights.push({id:`${e}_${Date.now().toString(36)}_${this.highlightSeq}`,kind:e,title:t,subtitle:n,score:i,meters:Number(this.meters.toFixed(1)),actor:r||"",user_id:o||"",timestamp:Date.now()/1e3}),this.pendingHighlights.length>12&&this.pendingHighlights.shift()}getTelemetry(){return{fps:Number(this.fps.toFixed(1)),frame_ms:Number(this.frameMs.toFixed(2)),p95_ms:Number(this.p95Ms.toFixed(2)),active_boulders:this.track.boulders.filter(e=>e.active).length,active_particles:this.particles.activeCount,audio_state:this.audio?this.audio.getStateLabel():"none",climber_state:this.raceState,meters:Number(this.meters.toFixed(1)),fever_charge:Number(this.feverCharge.toFixed(1)),combo:this.comboCount}}consumeSyncExtras(){return{new_scars:this.pendingScars.splice(0,this.pendingScars.length),new_highlights:this.pendingHighlights.splice(0,this.pendingHighlights.length)}}_rebuildEnvironment(){if(!this.renderer||!this.scene)return;for(let t=0;t<this.envTargets.length;t++)this.envTargets[t]&&this.envTargets[t].dispose();this.envTargets.length=0;let e=new ts(this.renderer);for(let t=0;t<wn.length;t++){let n=Fh(wn[t]),i=e.fromScene(n,.02);this.envTargets.push(i),n.traverse(r=>{r.isMesh&&(r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose())})}e.dispose(),this.envTargets[0]&&(this.scene.environment=this.envTargets[0].texture,this.scene.environmentIntensity=.72)}applyConfig(e){if(!e)return;let t=this.config.fx_quality,n=!!this.config.pfp_safe_mode,i=this.config.tower_height_meters,r=this.config.checkpoint_interval;Object.assign(this.config,e),e.fx_quality!==void 0&&e.fx_quality!==t&&(this.bloomDegraded=!1),e.crowd_size!==void 0&&this.crowd&&this.crowd.setCrowdSize(e.crowd_size),this.track&&(this.config.tower_height_meters!==i||this.config.checkpoint_interval!==r)&&this.track.buildCourse(this.worldSeed,this.config.tower_height_meters||450,this.config.checkpoint_interval||90);let o=!!this.config.pfp_safe_mode;this.pfpCache.setSafeMode(o),o&&!n&&this.track.resetScarTextures(),this.avatars&&typeof this.avatars.setSafeMode=="function"&&this.avatars.setSafeMode(o),this.useBloom=!!this.composer&&!this.isPreview&&!this.bloomDegraded&&this.qualityTier===0&&this.config.fx_quality==="high",this.audio&&this.audio.setConfig(this.config),this.commentator&&this.commentator.setConfig(this.config)}applySnapshot(e){if(!e||this._qaWarpTo)return;let t=this.worldSeed;if(typeof e.reset_epoch=="number"&&(this.resetEpoch=e.reset_epoch),typeof e.world_seed=="number"&&(this.worldSeed=e.world_seed),typeof e.tower_level=="number"&&(this.towerLevel=Math.max(1,e.tower_level)),this._lastWonLevel=Math.min(this._lastWonLevel,Math.max(0,this.towerLevel-1)),typeof e.paused=="boolean"&&(this.paused=e.paused),typeof e.pinned_rival=="string"&&(this.pinnedRival=e.pinned_rival),e.last_fall!==void 0&&(this.lastFall=e.last_fall),Array.isArray(e.scars)&&(this.scars=e.scars),e.team_scores&&(this.teamScores=e.team_scores),typeof e.checkpoint_meters=="number"&&(this.checkpointMeters=e.checkpoint_meters),typeof e.highest_meters=="number"&&(this.highestMeters=e.highest_meters),Array.isArray(e.saboteurs)&&(this.saboteurs=e.saboteurs),Array.isArray(e.saviors)&&(this.saviors=e.saviors),Array.isArray(e.winners)&&(this.winners=e.winners),e.adapter_status&&(this.isSimulation=e.adapter_status.mode==="mock"),this.worldSeed!==t&&this.track.buildCourse(this.worldSeed,this.config.tower_height_meters||450,this.config.checkpoint_interval||90),typeof e.current_meters=="number"&&Math.abs(e.current_meters-this.meters)>14){let n=this.config.tower_height_meters||450;e.current_meters>=n-.2&&(this._lastWonLevel=Math.max(this._lastWonLevel,this.towerLevel));let i=this.clamp(e.current_meters,0,Math.max(0,n-7));this.crowd.resetCourse(i,n),this.camFocusM=Math.max(0,i-2),this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0)}}applyModerationRedact(e){if(!e||(Array.isArray(e.saboteurs)&&(this.saboteurs=e.saboteurs),Array.isArray(e.saviors)&&(this.saviors=e.saviors),Array.isArray(e.scars)&&(this.scars=e.scars),Array.isArray(e.winners)&&(this.winners=e.winners),e.last_fall!==void 0&&(this.lastFall=e.last_fall),typeof e.pinned_rival=="string"&&(this.pinnedRival=e.pinned_rival),e.action==="unban"||e.action==="unmute"))return;let t=e.keys||[];if(e.action==="scrub_avatars"){this.pfpCache.clearAllNonDefault(),this.track.resetScarTextures();return}if(this.pfpCache.redactKeys(t),this.track.resetScarTextures(),!t.length)return;let n=new Set(t.map(r=>String(r).toLowerCase())),i=(r,o)=>r&&n.has(String(r).toLowerCase())||o&&n.has(String(o).toLowerCase());this.hud.commentBlocks=this.hud.commentBlocks.filter(r=>!i(r.seed,r.nickname)),this.hud.activeBanner&&i(this.hud.activeBanner.seed,"")&&(this.hud.activeBanner=null),this.hud.bannerQueue=this.hud.bannerQueue.filter(r=>!i(r.seed,""));for(let r=0;r<this.crowd.racers.length;r++){let o=this.crowd.racers[r];(i(o.userId,o.nickname)||i(o.username,""))&&(o.nickname=`Yar\u0131\u015F\xE7\u0131_${o.slot+1}`,o.avatarUrl="")}}handleControlAction(e){if(!e)return;let t=e.action;if(t==="reset_round")typeof e.reset_epoch=="number"&&(this.resetEpoch=e.reset_epoch),typeof e.world_seed=="number"&&(this.worldSeed=e.world_seed),this.resetRound();else if(t==="reset_session")typeof e.reset_epoch=="number"&&(this.resetEpoch=e.reset_epoch),typeof e.world_seed=="number"&&(this.worldSeed=e.world_seed),this.resetSession();else if(t==="pause"||t==="panic_freeze")this.paused=!0,t==="panic_freeze"&&(this.pausedEventQueue.length=0);else if(t==="resume"){if(this.paused=!1,this.pausedEventQueue.length>0){let n=this.pausedEventQueue.splice(0,this.pausedEventQueue.length);for(let i=0;i<n.length;i++)this.enqueueEvent(n[i])}}else if(t==="set_rival")this.pinnedRival=e.text||"";else if(t==="clear_rival")this.pinnedRival="";else if(t==="jump_to"){let n=this.config.tower_height_meters||450,i=this.clamp(Number(e.value||n*.78),0,n-2);this._lastWonLevel=Math.min(this._lastWonLevel,Math.max(0,this.towerLevel-1)),this.raceState="RACE",this.crowd.resetCourse(i,n),this.camFocusM=Math.max(0,i-2),this.checkpointMeters=Math.floor(i/(this.config.checkpoint_interval||90))*(this.config.checkpoint_interval||90),this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0)}else if(t==="test_checkpoint"){let n=this.config.checkpoint_interval||90,i=this.config.tower_height_meters||450;this.raceState="RACE",this.crowd.resetCourse(n,i),this.camFocusM=Math.max(0,n-2),this.checkpointMeters=n,this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0),this.particles.burst(0,2,-n*Re,"#10b981",30),this.audio&&this.audio.playCheckpoint()}else if(t==="test_victory"){let n=this.config.tower_height_meters||450,i=Math.max(10,n-8.5);this._lastWonLevel=Math.min(this._lastWonLevel,Math.max(0,this.towerLevel-1)),this.raceState="RACE",this.crowd.resetCourse(i,n),this.camFocusM=Math.max(0,i-2),this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0)}else if(t==="test_fever")this.feverCharge=100,this.feverMode="HYPER",this.hyperLockTimer=6,this.hud.pushBanner("\u{1F525} HYPER N\u0130TRO!","T\xFCm parkurda 1.8x s\xFCper h\u0131z!","","fever","#fbbf24",2.4,3),this.audio&&this.audio.playFever();else if(t==="test_boss")this.enqueueEvent({type:"gift",event_id:`boss_${Date.now()}`,user_id:"studio_boss",username:"studyotest",nickname:"St\xFCdyo \u015Eampiyonu",gift_name:"Hand Hearts",coins:100,count:1,effect:"earthquake_boss",power:2});else if(t==="test_commentator")this.commentator.testSpeak(this.elapsed);else if(t==="sound_test"&&this.audio){let n=this.audio.unlock();n&&n.state==="suspended"&&typeof n.resume=="function"?n.resume().then(()=>this.audio.playCheckpoint()).catch(()=>{}):this.audio.playCheckpoint()}}resetRound(){let e=this.config.tower_height_meters||450,t=this.config.checkpoint_interval||90;this.checkpointMeters=0,this.lastFall=null,this.raceState="RACE",this.celebrateTimer=0,this.currentWinner=null,this._finalSprintAnnounced=!1,this.feverCharge=0,this.feverMode="NORMAL",this.hyperLockTimer=0,this.hyperCooldown=0,this.trauma=0,this.fovImpulse=0,this.comboCount=0,this.comboTimer=0,this.camFocusM=0,this.camFocusX=0,this._camVel.m=0,this._camVel.x=0,this._surgeCamTimer=0,this._surgeUserId="",this._plateSmooth.clear(),this.pendingScars=[],this.pendingHighlights=[],this._lastWonLevel=Math.min(this._lastWonLevel,Math.max(0,this.towerLevel-1)),this.particles.reset(),this.track.buildCourse(this.worldSeed,e,t),this.crowd.resetCourse(0,e),this.hud.reset(),this.crowd.syncInstances(0,1,0),this._syncSceneToMeters(0),this.hud.pushBanner(`YARI\u015E #${this.towerLevel} BA\u015ELADI!`,`${this.crowd.activeCount} Yar\u0131\u015F\xE7\u0131 \u2022 Hedef ${e}m \u{1F3C1}`,"","round","#22d3ee",2.4,2),this.commentator.onRaceStart(this.towerLevel,this.crowd.activeCount,this.elapsed)}resetSession(){this.towerLevel=1,this._lastWonLevel=0,this.highestMeters=0,this.saboteurs=[],this.saviors=[],this.winners=[],this.scars=[],this.teamScores={left:0,right:0},this.tugHistory=[],this.resetRound()}_updateLocalLeaderboard(e){let t=Math.max(1,e.coins||1)*Math.max(1,e.count||1),i=e.effect==="rescue_jetpack"||e.effect==="rescue_elevator"?this.saviors:this.saboteurs,r=i.find(o=>o.user_id===e.user_id);r||(r={user_id:e.user_id,username:e.username,nickname:e.nickname||e.username,avatar_url:e.avatar_url,total_coins:0,action_count:0},i.push(r)),r.total_coins+=t,r.action_count+=Math.max(1,e.count||1),e.avatar_url&&(r.avatar_url=e.avatar_url),i.sort((o,a)=>a.total_coins-o.total_coins||a.action_count-o.action_count),i.length>200&&(i.length=200)}_recordLocalWinner(e){if(!e)return 1;let t=(e.userId||e.username||e.nickname).toLowerCase(),n=this.winners.find(i=>(i.user_id||i.username||i.nickname||"").toLowerCase()===t);return n?(n.wins=(n.wins||1)+1,n.total_coins=Math.max(n.total_coins||0,Math.round(e.coinsSpent||0))):(n={user_id:e.userId||t,username:e.username||e.nickname||t,nickname:e.nickname||e.username||t,avatar_url:e.avatarUrl||"",wins:1,total_coins:Math.round(e.coinsSpent||0)},this.winners.push(n)),this.winners.sort((i,r)=>(r.wins||0)-(i.wins||0)||(r.total_coins||0)-(i.total_coins||0)),this.winners.length>12&&(this.winners.length=12),n.wins}enqueueEvent(e){if(!e)return;if(this.paused){this.pausedEventQueue.length<40&&this.pausedEventQueue.push(e);return}let t=e.user_id?this.crowd.joinOrBoostViewer(e,0,{entryMode:this.config.entry_mode||"comment_or_coin",minEntryCoins:this.config.min_entry_coins||1}):{accepted:!1};if(e.type==="gift"){this._updateLocalLeaderboard(e);let n=Math.max(1,e.coins||1)*Math.max(1,e.count||1),i=e.effect==="rescue_jetpack"||e.effect==="rescue_elevator";this.tugHistory.push({ts:this.elapsed,isSabotage:!i,coins:n}),this.tugHistory.length>200&&this.tugHistory.shift(),this.config.team_mode&&this.config.team_mode.enabled?(e.team_side==="left"||e.team_side==="right")&&(this.teamScores[e.team_side]=(this.teamScores[e.team_side]||0)+n*5):this.teamScores[i?"right":"left"]=(this.teamScores[i?"right":"left"]||0)+n*5,this.comboCount+=1,this.comboTimer=this.config.combo_window_sec||2.5,this.feverCharge=Math.min(100,this.feverCharge+Math.min(25,n*1.5));let r=t.racer?t.racer.rank:1,o=t.tier||1;o>=3?(this.fovImpulse=5.5,this._surgeCamTimer=3,this._surgeUserId=t.racer?t.racer.userId:"",this.addTrauma(.35),this.track.spawnGiftBarrelWave(this.meters,3,!0),this.crowd.scatterNear(this.meters,7.5,2.8),this.hud.pushBanner(`\u{1F680} ${e.nickname} (${n}\u{1FA99})`,`Kalkan + S\xFCper Roket! #${r}. s\u0131raya u\xE7tu!`,e.avatar_url,e.user_id,"#fbbf24",2.6,4),this.audio&&this.audio.playJetpack()):(this.track.spawnGiftBarrelWave(this.meters,1,!1),this.hud.pushBanner(`\u{1FA99} ${e.nickname} +TURBO!`,`+${n} Jeton deste\u011Fiyle #${r}. s\u0131rada!`,e.avatar_url,e.user_id,"#22d3ee",2.1,2),this.audio&&this.audio.playLike(8)),this.commentator.onCoinSurge(e.nickname,n,r,o,this.elapsed);return}if(e.type==="like"){let n=Math.min(16,(e.count||1)*(this.config.like_turbo_per_like||1.4));this.feverCharge=Math.min(100,this.feverCharge+n),this.audio&&this.audio.playLike(Math.floor(this.feverCharge/10));return}if(e.type==="follow"||e.type==="share"){this.feverCharge=Math.min(100,this.feverCharge+10);let n=e.type==="share"?"PAYLA\u015ETI! \u{1F4E2}":"TAK\u0130P ETT\u0130! \u2B50";this.hud.pushBanner(`@${e.nickname} ${n}`,"Yar\u0131\u015Fa Turbo Deste\u011Fi!",e.avatar_url,e.user_id,"#38bdf8",2.2,2),this.audio&&this.audio.playFollow();return}e.type==="comment"&&(this.hud.addComment(e,this.config,this.elapsed),this.audio&&this.audio.playComment(),t.accepted&&t.joinedNew&&this.commentator.onNewChallenger(e.nickname||e.username,this.elapsed),e.chat_action==="community_push"?this.track.spawnGiftBarrelWave(this.meters,2,!1):e.chat_action==="community_hop"&&(this.feverCharge=Math.min(100,this.feverCharge+5)))}_step(e){if(this.paused)return;this.elapsed+=e,this.hud.update(e),this.commentator.update(e,this.elapsed),this._surgeCamTimer>0&&(this._surgeCamTimer=Math.max(0,this._surgeCamTimer-e)),this.trauma>0&&(this.trauma=Math.max(0,this.trauma-2.2*e)),this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.comboCount=0)),this.hyperCooldown>0&&(this.hyperCooldown=Math.max(0,this.hyperCooldown-e)),this.feverMode==="HYPER"?(this.hyperLockTimer-=e,this.hyperLockTimer<=0&&(this.feverMode="TURBO",this.feverCharge=55,this.hyperCooldown=4)):(this.feverCharge=Math.max(0,this.feverCharge-3.6*e),this.feverCharge>=100&&this.hyperCooldown<=0?(this.feverMode="HYPER",this.hyperLockTimer=6,this.hud.pushBanner("\u{1F525} HYPER N\u0130TRO!","T\xFCm kalabal\u0131\u011Fa S\xFCper H\u0131z!","","fever","#fbbf24",2.3,3),this.audio&&this.audio.playFever()):this.feverCharge>=35?this.feverMode="TURBO":this.feverCharge<28&&(this.feverMode="NORMAL"));let t=this.config.tower_height_meters||450,n=this.config.checkpoint_interval||90;if(this.raceState==="CELEBRATE"){this.celebrateTimer-=e;let l=this.currentWinner||this.crowd.getLeader();l&&Math.random()<.35&&this.particles.confetti(l.laneX,4.5,-l.meters*Re-2,5),this.celebrateTimer<=0&&(this.towerLevel+=1,this.worldSeed=this.worldSeed*1664525+1013904223>>>0,this.resetRound()),this.particles.update(e,this.elapsed),this._syncSceneToMeters(e);return}let i=this.feverMode==="HYPER"?1.75:this.feverMode==="TURBO"?1.3:1,r=t/Math.max(30,this.config.uninterrupted_climb_seconds||90),o=this.crowd.update(e,this.elapsed,this.track,r,t,this.particles,i),a=o.leader;if(a){a.meters>this.highestMeters&&(this.highestMeters=a.meters);let l=Math.floor(a.meters/n)*n;l>this.checkpointMeters&&l<t&&(this.checkpointMeters=l,this.particles.burst(0,2.5,-l*Re,"#10b981",30),this.audio&&this.audio.playCheckpoint()),!this._finalSprintAnnounced&&a.meters>=t-75&&t>=120&&(this._finalSprintAnnounced=!0,this.commentator.onFinalSprint(a.nickname,t-a.meters,this.elapsed))}if(o.leadChange&&this.commentator.onLeadChange(o.leadChange.nickname,o.leadChange.meters,this.elapsed),o.wipeouts>=2&&this.commentator.onMassWipeout(o.wipeouts,o.wipeoutKind,this.elapsed),o.winner&&this.towerLevel>this._lastWonLevel){this._lastWonLevel=this.towerLevel,this.raceState="CELEBRATE",this.celebrateTimer=5.5,this.currentWinner=o.winner;let l=this._recordLocalWinner(o.winner);this.particles.confetti(0,5.5,-t*Re,75),this.recordHighlight("summit_win",`YARI\u015E #${this.towerLevel} \u015EAMP\u0130YONU: ${o.winner.nickname} \u{1F3C6}`,`${t}m parkuru ${l}. kez kazand\u0131!`,100,o.winner.nickname,o.winner.userId),this.commentator.onWinner(o.winner.nickname,l,this.elapsed),this.audio&&this.audio.playVictory(),typeof this.onWinCallback=="function"&&this.onWinCallback(o.winner)}this.particles.update(e,this.elapsed),this._syncSceneToMeters(e)}_syncSceneToMeters(e=0){let t=this.config.tower_height_meters||450,n=this.crowd.getLeader(),i=n?n.meters:0,r=this.crowd.getRankMeters(9),o=Math.min(i,r+10),a=n?n.laneX:0;if(this._surgeCamTimer>0&&this._surgeUserId){let y=this.crowd.racers.find(M=>M.userId===this._surgeUserId);y&&(o=y.meters+2.5,a=y.laneX)}e>0?(this.camFocusM=Jh(this.camFocusM,o,this._camVel,"m",.42,e),this.camFocusX=Jh(this.camFocusX,a*.25,this._camVel,"x",.45,e)):(this.camFocusM=o,this.camFocusX=a*.25,this._camVel.m=0,this._camVel.x=0);let l=Wl(this.camFocusM,this.config.theme_override,t),h=-this.camFocusM*Re;Ei.uCurveOrigin.value.set(0,0,h-6.4),Ei.uCurveBend.value=Math.sin(this.elapsed*.14)*12e-5,this.track.update(this.camFocusM,this.checkpointMeters,t,this.config.checkpoint_interval||90,l,this.config.team_mode,this.scars,this.elapsed,e);let{zone:c,nextZone:u,blend:d}=l;this.skyDome.uniforms.uTopColor.value.copy(c.skyTop).lerp(u.skyTop,d),this.skyDome.uniforms.uMidColor.value.copy(c.skyMid).lerp(u.skyMid,d),this.skyDome.uniforms.uBotColor.value.copy(c.skyBot).lerp(u.skyBot,d),this.fog.color.copy(c.fog).lerp(u.fog,d),this.fog.density=this.lerp(c.fogDensity||.0017,u.fogDensity||.0017,d),this.renderer.toneMappingExposure=this.lerp(c.exposure||1,u.exposure||1,d);let f=d>.5?l.nextIdx:l.idx;this.envTargets[f]&&(this.scene.environment=this.envTargets[f].texture,this.scene.environmentIntensity=.72*(1-.35*Math.sin(Math.PI*d))),this.sunLight.color.set(c.sunColor).lerp(this._scratchCol.set(u.sunColor),d),this.sunLight.intensity=this.lerp(c.sunIntensity,u.sunIntensity,d),this.hemiLight.color.set(c.hemiSky).lerp(this._scratchCol.set(u.hemiSky),d),this.hemiLight.groundColor.set(c.hemiGround).lerp(this._scratchCol.set(u.hemiGround),d),this.rimLight&&(this.rimLight.color.set(c.rimColor).lerp(this._scratchCol.set(u.rimColor),d),this.rimLight.intensity=this.lerp(c.rimIntensity,u.rimIntensity,d));let g=this.feverMode==="HYPER"?55:this.feverMode==="TURBO"?52:50;e>0?(this.fovImpulse*=Math.pow(.02,e),this.currentFov=this.lerp(this.currentFov,g+this.fovImpulse,Math.min(1,e*8))):(this.fovImpulse=0,this.currentFov=g),this.camera.fov=this.clamp(this.currentFov,44,62),this.camera.updateProjectionMatrix();let _=e>0?this.trauma*this.trauma*.45:0,p=_>0?(Math.random()-.5)*_:0,m=_>0?(Math.random()-.5)*_:0;this.camera.position.set(this.camFocusX+p,20+m,h+88),this.camera.lookAt(this.camFocusX*.35,.5,h+42.9),this.skyDome.mesh.position.copy(this.camera.position),this.sunLight.position.set(this.camFocusX+18,36,h+22),this.sunLight.target.position.set(0,0,h-14),this.sunLight.target.updateMatrixWorld(),this.rimLight&&(this.rimLight.position.set(this.camFocusX-10,12,h+48),this.rimLight.target.position.set(0,1,h),this.rimLight.target.updateMatrixWorld())}render(){let e=this.paused?1:this.clamp(this.acc/this.STEP,0,1);this.crowd.syncInstances(this.elapsed,e,this.camFocusM),this.renderer.info.reset(),this.useBloom&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera);let t=this.hudCtx;if(t.setTransform(this.hudDpr,0,0,this.hudDpr,0,0),t.clearRect(0,0,this.W,this.H),this.feverMode!=="NORMAL"){t.save(),t.strokeStyle=this.feverMode==="HYPER"?"rgba(251, 191, 36, 0.16)":"rgba(56, 189, 248, 0.14)",t.lineWidth=3;let u=462,d=760;t.beginPath();for(let f=0;f<12;f++){let g=f*Math.PI*2/12+this.elapsed*2%.5,_=440+(f*73+Math.floor(this.elapsed*500))%120;t.moveTo(u+Math.cos(g)*_,d+Math.sin(g)*_),t.lineTo(u+Math.cos(g)*(_+140),d+Math.sin(g)*(_+140))}t.stroke(),t.restore()}let n=this.config.tower_height_meters||450,i=this.crowd.getLeader(),r=this.crowd.getTopStandings(10),o=Wl(i?i.meters:0,this.config.theme_override,n),a=this.hud.getOccupiedRects(),l=this.crowd.getProjectedBadges(this.camera,this.W,this.H,8,a);for(let u=0;u<l.length;u++){let d=l[u],f=this._plateSmooth.get(d.userId);f?(f.sx+=(d.sx-f.sx)*.35,f.sy+=(d.sy-f.sy)*.35):(f={sx:d.sx,sy:d.sy},this._plateSmooth.set(d.userId,f));let g=`${d.isLeader?"\u{1F451} ":`#${d.rank} `}${this.graphemeTruncate(d.name,9)}`;t.save(),t.font=d.isLeader?"900 13px Segoe UI, sans-serif":"800 12px Segoe UI, sans-serif";let _=t.measureText(g).width+38,p=f.sx-_/2,m=f.sy-13;t.fillStyle=d.isLeader?"rgba(245, 158, 11, 0.94)":d.boost?"rgba(6, 182, 212, 0.90)":"rgba(8, 12, 26, 0.78)",t.beginPath(),t.roundRect(p,m,_,24,12),t.fill();let y=this.avatars?this.avatars.get(d.avatarUrl,d.name):null;y?t.drawImage(y,p+3,m+2,20,20):(t.fillStyle=d.isLeader?"#050814":"#38bdf8",t.beginPath(),t.arc(p+13,m+12,9,0,Math.PI*2),t.fill()),t.fillStyle=d.isLeader?"#050814":"#ffffff",t.textAlign="left",t.textBaseline="middle",t.fillText(g,p+28,m+12),t.restore()}let h=!1,c=null;if(i){this._projVec.set(i.laneX,i.y+1.4,-i.meters*Re).project(this.camera);let u=(this._projVec.x*.5+.5)*this.W,d=(-this._projVec.y*.5+.5)*this.H;if(c={x:Math.round(u),y:Math.round(d)},h=this._projVec.z<1&&u>=this.SAFE.left&&u<=this.SAFE.right&&d>=this.SAFE.top&&d<=this.SAFE.bottom,!h&&this._projVec.z<1){let f=this.clamp(u,120,620),g=this.hud.activeBanner?404:342;t.save(),t.fillStyle="rgba(245, 158, 11, 0.94)",t.beginPath(),t.roundRect(f-58,g,116,26,13),t.fill(),t.fillStyle="#050814",t.font="900 13px Segoe UI, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(`\u{1F451} \u2191 ${Math.floor(i.meters)}m`,f,g+13),t.restore()}}if(this.hud.render(t,{meters:i?i.meters:0,highestMeters:this.highestMeters,checkpointMeters:this.checkpointMeters,towerLevel:this.towerLevel,config:this.config,biomeState:{idx:o.idx,accent:o.zone.accent},feverCharge:this.feverCharge,feverMode:this.feverMode,comboCount:this.comboCount,crowdCount:this.crowd.activeCount,saboteurs:this.saboteurs,saviors:this.saviors,winners:this.winners,raceStandings:r,runnerUpMeters:r[1]?r[1].meters:0,leader:i,winner:this.currentWinner,commentator:this.commentator.getDisplayState(),lastFall:this.lastFall,pinnedRival:this.pinnedRival,climberState:this.raceState,celebrateTimer:this.celebrateTimer,paused:this.paused,isSimulation:this.isSimulation,elapsed:this.elapsed},this.avatars),typeof window<"u"){let u=0;for(let d=0;d<this.crowd.activeCount;d++){let f=this.crowd.racers[d];if(this._projVec.set(f.laneX,f.y+1,-f.meters*Re).project(this.camera),this._projVec.z>=1||this._projVec.z<-1)continue;let g=(this._projVec.x*.5+.5)*this.W,_=(-this._projVec.y*.5+.5)*this.H;g>=this.SAFE.left&&g<=this.SAFE.right&&_>=this.SAFE.top&&_<=this.SAFE.bottom&&(u+=1)}window.__SKYCLIMB_QA__={drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,fps:Number(this.fps.toFixed(1)),p95Ms:Number(this.p95Ms.toFixed(2)),visibleRacersInSafe:u,leaderMeters:Number((i?i.meters:0).toFixed(1)),leaderScreen:c,packSpreadTop10:Number(((i?i.meters:0)-this.crowd.getRankMeters(9)).toFixed(1)),hudCoverage:Number(this.hud.getHudCoverageRatio().toFixed(3))}}}};window.SkyClimbEngine=function(s,e,t,n={}){let i=document.getElementById("webgl-canvas")||s,r=document.getElementById("hud-canvas")||s;return new _o(i,r,e,t,n)};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
