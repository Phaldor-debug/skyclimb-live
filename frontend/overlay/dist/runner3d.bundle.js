(()=>{var wl="170";var ru=0,ic=1,ou=2;var uh=1,Al=2,Nn=3,ei=0,wt=1,ht=2,Sn=0,Yi=1,Lt=2,sc=3,rc=4,au=5,mi=100,lu=101,cu=102,hu=103,uu=104,du=200,fu=201,pu=202,mu=203,na=204,ia=205,gu=206,_u=207,vu=208,xu=209,yu=210,Mu=211,bu=212,Su=213,Eu=214,sa=0,ra=1,oa=2,Ki=3,aa=4,la=5,ca=6,ha=7,dh=0,Tu=1,wu=2,jn=0,Rl=1,Cl=2,Il=3,Pl=4,Au=5,Ll=6,ks=7;var fh=300,Ji=301,Qi=302,ua=303,da=304,Kr=306,Ht=1e3,vi=1001,fa=1002,Jt=1003,Ru=1004;var $s=1005;var rn=1006,bo=1007;var Bn=1008;var kn=1009,ph=1010,mh=1011,Is=1012,Dl=1013,xi=1014,bn=1015,jt=1016,Ul=1017,Nl=1018,ji=1020,gh=35902,_h=1021,vh=1022,Wt=1023,xh=1024,yh=1025,qi=1026,es=1027,Fl=1028,Bl=1029,Mh=1030,Ol=1031;var Hl=1033,Mr=33776,br=33777,Sr=33778,Er=33779,pa=35840,ma=35841,ga=35842,_a=35843,va=36196,xa=37492,ya=37496,Ma=37808,ba=37809,Sa=37810,Ea=37811,Ta=37812,wa=37813,Aa=37814,Ra=37815,Ca=37816,Ia=37817,Pa=37818,La=37819,Da=37820,Ua=37821,Tr=36492,Na=36494,Fa=36495,bh=36283,Ba=36284,Oa=36285,Ha=36286;var wr=2300,ka=2301,So=2302,oc=2400,ac=2401,lc=2402;var Cu=3200,kl=3201;var Sh=0,Iu=1,Mn="",xt="srgb",ls="srgb-linear",Jr="linear",rt="srgb";var Ci=7680;var cc=519,Pu=512,Lu=513,Du=514,Eh=515,Uu=516,Nu=517,Fu=518,Bu=519,hc=35044,qt=35048;var uc="300 es",On=2e3,Ar=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eo=Math.PI/180,za=180/Math.PI;function cs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[s&255]+Bt[s>>8&255]+Bt[s>>16&255]+Bt[s>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function Ou(s,e){return(s%e+e)%e}function To(s,e,t){return(1-t)*s+t*e}function _s(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var W=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],f=i[3],m=i[6],y=i[1],M=i[4],x=i[7],C=i[2],A=i[5],R=i[8];return r[0]=o*_+a*y+l*C,r[3]=o*f+a*M+l*A,r[6]=o*m+a*x+l*R,r[1]=c*_+h*y+u*C,r[4]=c*f+h*M+u*A,r[7]=c*m+h*x+u*R,r[2]=d*_+p*y+g*C,r[5]=d*f+p*M+g*A,r[8]=d*m+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wo.makeScale(e,t)),this}rotate(e){return this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wo=new Xe;function Th(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hu(){let s=Rr("canvas");return s.style.display="block",s}var dc={};function Es(s){s in dc||(dc[s]=!0,console.warn(s))}function ku(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function zu(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gu(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Je={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===rt&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?Jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fc=[.64,.33,.3,.6,.15,.06],pc=[.2126,.7152,.0722],mc=[.3127,.329],gc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[ls]:{primaries:fc,whitePoint:mc,transfer:Jr,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:pc,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:fc,whitePoint:mc,transfer:rt,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:pc,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}});var Ii,Ga=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ii===void 0&&(Ii=Rr("canvas")),Ii.width=e.width,Ii.height=e.height;let n=Ii.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ii}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vu=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ao(i[o].image)):r.push(Ao(i[o]))}else r=Ao(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ao(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ga.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wu=0,Xt=class s extends ti{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=vi,i=vi,r=rn,o=Bn,a=Wt,l=kn,c=s.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=cs(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ht:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ht:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=fh;Xt.DEFAULT_ANISOTROPY=1;var bt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(p+1)/2,C=(m+1)/2,A=(h+d)/4,R=(u+_)/4,v=(g+f)/4;return M>x&&M>C?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=R/n):x>C?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=v/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=R/r,i=v/r),this.set(n,i,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Cr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let f=1-a,m=l*d+c*p+h*g+u*_,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let C=Math.sqrt(M),A=Math.atan2(C,m*y);f=Math.sin(f*A)/C,a=Math.sin(a*A)/C}let x=a*y;if(l=l*f+d*x,c=c*f+p*x,h=h*f+g*x,u=u*f+_*x,f===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new L,vc=new ni,zn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(e.matrixWorld),this.union(Ks)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),Js.subVectors(this.max,vs),Pi.subVectors(e.a,vs),Li.subVectors(e.b,vs),Di.subVectors(e.c,vs),qn.subVectors(Li,Pi),Zn.subVectors(Di,Li),li.subVectors(Pi,Di);let t=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-li.z,li.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,li.z,0,-li.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-li.y,li.x,0];return!Co(t,Pi,Li,Di,Js)||(t=[1,0,0,0,1,0,0,0,1],!Co(t,Pi,Li,Di,Js))?!1:(Qs.crossVectors(qn,Zn),t=[Qs.x,Qs.y,Qs.z],Co(t,Pi,Li,Di,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},In=[new L,new L,new L,new L,new L,new L,new L,new L],un=new L,Ks=new zn,Pi=new L,Li=new L,Di=new L,qn=new L,Zn=new L,li=new L,vs=new L,Js=new L,Qs=new L,ci=new L;function Co(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ci.fromArray(s,r);let a=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=e.dot(ci),c=t.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xu=new zn,xs=new L,Io=new L,yi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Io)),this.expandByPoint(xs.copy(e.center).sub(Io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new L,Po=new L,js=new L,$n=new L,Lo=new L,er=new L,Do=new L,Xa=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Po.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(Po);let r=e.distanceTo(t)*.5,o=-this.direction.dot(js),a=$n.dot(this.direction),l=-$n.dot(js),c=$n.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Po).addScaledVector(js,d),p}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,r){Lo.subVectors(t,e),er.subVectors(n,e),Do.crossVectors(Lo,er);let o=this.direction.dot(Do),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,e);let l=a*this.direction.dot(er.crossVectors($n,er));if(l<0)return null;let c=a*this.direction.dot(Lo.cross($n));if(c<0||l+c>o)return null;let h=-a*$n.dot(Do);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,p,g,_,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,p,g,_,f)}set(e,t,n,i,r,o,a,l,c,h,u,d,p,g,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),o=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yu,e,qu)}lookAt(e,t,n){let i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Kn.crossVectors(n,$t),Kn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Kn.crossVectors(n,$t)),Kn.normalize(),tr.crossVectors($t,Kn),i[0]=Kn.x,i[4]=tr.x,i[8]=$t.x,i[1]=Kn.y,i[5]=tr.y,i[9]=$t.y,i[2]=Kn.z,i[6]=tr.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],f=n[10],m=n[14],y=n[3],M=n[7],x=n[11],C=n[15],A=i[0],R=i[4],v=i[8],E=i[12],b=i[1],P=i[5],B=i[9],F=i[13],O=i[2],$=i[6],G=i[10],j=i[14],V=i[3],he=i[7],ae=i[11],Me=i[15];return r[0]=o*A+a*b+l*O+c*V,r[4]=o*R+a*P+l*$+c*he,r[8]=o*v+a*B+l*G+c*ae,r[12]=o*E+a*F+l*j+c*Me,r[1]=h*A+u*b+d*O+p*V,r[5]=h*R+u*P+d*$+p*he,r[9]=h*v+u*B+d*G+p*ae,r[13]=h*E+u*F+d*j+p*Me,r[2]=g*A+_*b+f*O+m*V,r[6]=g*R+_*P+f*$+m*he,r[10]=g*v+_*B+f*G+m*ae,r[14]=g*E+_*F+f*j+m*Me,r[3]=y*A+M*b+x*O+C*V,r[7]=y*R+M*P+x*$+C*he,r[11]=y*v+M*B+x*G+C*ae,r[15]=y*E+M*F+x*j+C*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+_*(+t*l*p-t*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+f*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],y=u*f*c-_*d*c+_*l*p-a*f*p-u*l*m+a*d*m,M=g*d*c-h*f*c-g*l*p+o*f*p+h*l*m-o*d*m,x=h*_*c-g*u*c+g*a*p-o*_*p-h*a*m+o*u*m,C=g*u*l-h*_*l-g*a*d+o*_*d+h*a*f-o*u*f,A=t*y+n*M+i*x+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=y*R,e[1]=(_*d*r-u*f*r-_*i*p+n*f*p+u*i*m-n*d*m)*R,e[2]=(a*f*r-_*l*r+_*i*c-n*f*c-a*i*m+n*l*m)*R,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*R,e[4]=M*R,e[5]=(h*f*r-g*d*r+g*i*p-t*f*p-h*i*m+t*d*m)*R,e[6]=(g*l*r-o*f*r-g*i*c+t*f*c+o*i*m-t*l*m)*R,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*p+t*l*p)*R,e[8]=x*R,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*m-t*u*m)*R,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*m+t*a*m)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*R,e[12]=C*R,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*f+t*u*f)*R,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*f-t*a*f)*R,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,_=o*h,f=o*u,m=a*u,y=l*c,M=l*h,x=l*u,C=n.x,A=n.y,R=n.z;return i[0]=(1-(_+m))*C,i[1]=(p+x)*C,i[2]=(g-M)*C,i[3]=0,i[4]=(p-x)*A,i[5]=(1-(d+m))*A,i[6]=(f+y)*A,i[7]=0,i[8]=(g+M)*R,i[9]=(f-y)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ui.set(i[0],i[1],i[2]).length(),o=Ui.set(i[4],i[5],i[6]).length(),a=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],dn.copy(this);let c=1/r,h=1/o,u=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=On){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(a===On)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ar)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=On){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,p=(n+i)*h,g,_;if(a===On)g=(o+r)*u,_=-2*u;else if(a===Ar)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new L,dn=new mt,Yu=new L(0,0,0),qu=new L(1,1,1),Kn=new L,tr=new L,$t=new L,xc=new mt,yc=new ni,En=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zu=0,Mc=new L,Ni=new ni,Ln=new mt,nr=new L,ys=new L,$u=new L,Ku=new ni,bc=new L(1,0,0),Sc=new L(0,1,0),Ec=new L(0,0,1),Tc={type:"added"},Ju={type:"removed"},Fi={type:"childadded",child:null},Uo={type:"childremoved",child:null},at=class s extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new En,n=new ni,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new Xe}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ys,nr,this.up):Ln.lookAt(nr,ys,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Ni.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ju),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,$u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};at.DEFAULT_UP=new L(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new L,Dn=new L,No=new L,Un=new L,Bi=new L,Oi=new L,wc=new L,Fo=new L,Bo=new L,Oo=new L,Ho=new bt,ko=new bt,zo=new bt,gi=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){fn.subVectors(i,t),Dn.subVectors(n,t),No.subVectors(e,t);let o=fn.dot(fn),a=fn.dot(Dn),l=fn.dot(No),c=Dn.dot(Dn),h=Dn.dot(No),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ho.setScalar(0),ko.setScalar(0),zo.setScalar(0),Ho.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ho,r.x),o.addScaledVector(ko,r.y),o.addScaledVector(zo,r.z),o}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Dn.subVectors(e,t),fn.cross(Dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),fn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Bi.subVectors(i,n),Oi.subVectors(r,n),Fo.subVectors(e,n);let l=Bi.dot(Fo),c=Oi.dot(Fo);if(l<=0&&c<=0)return t.copy(n);Bo.subVectors(e,i);let h=Bi.dot(Bo),u=Oi.dot(Bo);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Bi,o);Oo.subVectors(e,r);let p=Bi.dot(Oo),g=Oi.dot(Oo);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Oi,a);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return wc.subVectors(r,i),a=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(wc,a);let m=1/(f+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Bi,o).addScaledVector(Oi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Go(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Ou(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Go(o,r,e+1/3),this.g=Go(o,r,e),this.b=Go(o,r,e-1/3)}return Je.toWorkingColorSpace(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return Je.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Pt(Ot.r*255,0,255))*65536+Math.round(Pt(Ot.g*255,0,255))*256+Math.round(Pt(Ot.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,i=Ot.g,r=Ot.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=xt){Je.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,i=Ot.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(ir);let n=To(Jn.h,ir.h,t),i=To(Jn.s,ir.s,t),r=To(Jn.l,ir.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new ee;ee.NAMES=wh;var Qu=0,Mi=class extends ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=cs(),this.name="",this.blending=Yi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gt=class extends Mi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new L,sr=new W,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_s(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_s(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_s(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_s(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_s(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hc&&(e.usage=this.usage),e}};var Lr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ju=0,sn=new mt,Vo=new at,Hi=new L,Kt=new zn,Ms=new zn,It=new L,At=class s extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Th(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(Kt.min,Ms.min),Kt.expandByPoint(It),It.addVectors(Kt.max,Ms.max),Kt.expandByPoint(It)):(Kt.expandByPoint(Ms.min),Kt.expandByPoint(Ms.max))}Kt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)It.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(e,c),It.add(Hi)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new L,l[v]=new L;let c=new L,h=new L,u=new L,d=new W,p=new W,g=new W,_=new L,f=new L;function m(v,E,b){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,v),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[v].add(_),a[E].add(_),a[b].add(_),l[v].add(f),l[E].add(f),l[b].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let v=0,E=y.length;v<E;++v){let b=y[v],P=b.start,B=b.count;for(let F=P,O=P+B;F<O;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new L,x=new L,C=new L,A=new L;function R(v){C.fromBufferAttribute(i,v),A.copy(C);let E=a[v];M.copy(E),M.sub(C.multiplyScalar(C.dot(E))).normalize(),x.crossVectors(A,E);let P=x.dot(l[v])<0?-1:1;o.setXYZW(v,M.x,M.y,M.z,P)}for(let v=0,E=y.length;v<E;++v){let b=y[v],P=b.start,B=b.count;for(let F=P,O=P+B;F<O;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,f=l.length;_<f;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new mt,hi=new Xa,rr=new yi,Rc=new L,or=new L,ar=new L,lr=new L,Wo=new L,cr=new L,Cc=new L,hr=new L,oe=class extends at{constructor(e=new At,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Wo.fromBufferAttribute(u,e),o?cr.addScaledVector(Wo,h):cr.addScaledVector(Wo.sub(t),h))}t.add(cr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(rr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(rr,Rc)===null||hi.origin.distanceToSquared(Rc)>(e.far-e.near)**2))&&(Ac.copy(r).invert(),hi.copy(e.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let f=d[g],m=o[f.materialIndex],y=Math.max(f.start,p.start),M=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let x=y,C=M;x<C;x+=3){let A=a.getX(x),R=a.getX(x+1),v=a.getX(x+2);i=ur(this,m,e,n,c,h,u,A,R,v),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){let y=a.getX(f),M=a.getX(f+1),x=a.getX(f+2);i=ur(this,o,e,n,c,h,u,y,M,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let f=d[g],m=o[f.materialIndex],y=Math.max(f.start,p.start),M=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let x=y,C=M;x<C;x+=3){let A=x,R=x+1,v=x+2;i=ur(this,m,e,n,c,h,u,A,R,v),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){let y=f,M=f+1,x=f+2;i=ur(this,o,e,n,c,h,u,y,M,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function ed(s,e,t,n,i,r,o,a){let l;if(e.side===wt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ei,a),l===null)return null;hr.copy(a),hr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(hr);return c<t.near||c>t.far?null:{distance:c,point:hr.clone(),object:s}}function ur(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,or),s.getVertexPosition(l,ar),s.getVertexPosition(c,lr);let h=ed(s,e,t,n,or,ar,lr,Cc);if(h){let u=new L;gi.getBarycoord(Cc,or,ar,lr,u),i&&(h.uv=gi.getInterpolatedAttribute(i,a,l,c,u,new W)),r&&(h.uv1=gi.getInterpolatedAttribute(r,a,l,c,u,new W)),o&&(h.normal=gi.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};gi.getNormal(or,ar,lr,d.normal),h.face=d,h.barycoord=u}return h}var De=class s extends At{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(_,f,m,y,M,x,C,A,R,v,E){let b=x/R,P=C/v,B=x/2,F=C/2,O=A/2,$=R+1,G=v+1,j=0,V=0,he=new L;for(let ae=0;ae<G;ae++){let Me=ae*P-F;for(let xe=0;xe<$;xe++){let Ge=xe*b-B;he[_]=Ge*y,he[f]=Me*M,he[m]=O,c.push(he.x,he.y,he.z),he[_]=0,he[f]=0,he[m]=A>0?1:-1,h.push(he.x,he.y,he.z),u.push(xe/R),u.push(1-ae/v),j+=1}}for(let ae=0;ae<v;ae++)for(let Me=0;Me<R;Me++){let xe=d+Me+$*ae,Ge=d+Me+$*(ae+1),Y=d+(Me+1)+$*(ae+1),ne=d+(Me+1)+$*ae;l.push(xe,Ge,ne),l.push(Ge,Y,ne),V+=6}a.addGroup(p,V,E),p+=V,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ts(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function kt(s){let e={};for(let t=0;t<s.length;t++){let n=ts(s[t]);for(let i in n)e[i]=n[i]}return e}function td(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ah(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var ri={clone:ts,merge:kt},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Mi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ur=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new L,Ic=new W,Pc=new W,zt=class extends Ur{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Pc),t.subVectors(Pc,Ic)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ki=-90,zi=1,Ya=class extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(ki,zi,e,t);i.layers=this.layers,this.add(i);let r=new zt(ki,zi,e,t);r.layers=this.layers,this.add(r);let o=new zt(ki,zi,e,t);o.layers=this.layers,this.add(o);let a=new zt(ki,zi,e,t);a.layers=this.layers,this.add(a);let l=new zt(ki,zi,e,t);l.layers=this.layers,this.add(l);let c=new zt(ki,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Nr=class extends Xt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ji,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Nr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new De(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wt,blending:Sn});r.uniforms.tEquirect.value=t;let o=new oe(i,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=rn),new Ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Xo=new L,sd=new L,rd=new Xe,Fn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xo.subVectors(n,t).cross(sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rd.getNormalMatrix(e),i=this.coplanarPoint(Xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new yi,dr=new L,Ps=class{constructor(e=new Fn,t=new Fn,n=new Fn,i=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],_=i[10],f=i[11],m=i[12],y=i[13],M=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,f-p,x-m).normalize(),n[1].setComponents(l+r,d+c,f+p,x+m).normalize(),n[2].setComponents(l+o,d+h,f+g,x+y).normalize(),n[3].setComponents(l-o,d-h,f-g,x-y).normalize(),n[4].setComponents(l-a,d-u,f-_,x-M).normalize(),t===On)n[5].setComponents(l+a,d+u,f+_,x+M).normalize();else if(t===Ar)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(dr.x=i.normal.x>0?e.max.x:e.min.x,dr.y=i.normal.y>0?e.max.y:e.min.y,dr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(dr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function od(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Yt=class s extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],_=[],f=[];for(let m=0;m<h;m++){let y=m*d-o;for(let M=0;M<c;M++){let x=M*u-r;g.push(x,-y,0),_.push(0,0,1),f.push(M/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let M=y+c*m,x=y+c*(m+1),C=y+1+c*(m+1),A=y+1+c*m;p.push(M,x,A),p.push(x,C,A)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,af=`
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_f=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Rp=`#define NORMAL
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
}`,Cp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Pp=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
}`,Dp=`#define TOON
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
}`,Up=`#define TOON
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
}`,Np=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,Op=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:ad,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:dd,aomap_fragment:fd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:_d,beginnormal_vertex:vd,bsdfs:xd,iridescence_fragment:yd,bumpmap_pars_fragment:Md,clipping_planes_fragment:bd,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Td,color_fragment:wd,color_pars_fragment:Ad,color_pars_vertex:Rd,color_vertex:Cd,common:Id,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Dd,displacementmap_vertex:Ud,emissivemap_fragment:Nd,emissivemap_pars_fragment:Fd,colorspace_fragment:Bd,colorspace_pars_fragment:Od,envmap_fragment:Hd,envmap_common_pars_fragment:kd,envmap_pars_fragment:zd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:jd,envmap_vertex:Vd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:Yd,fog_pars_fragment:qd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:$d,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Qd,lights_toon_fragment:ef,lights_toon_pars_fragment:tf,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:rf,lights_physical_pars_fragment:of,lights_fragment_begin:af,lights_fragment_maps:lf,lights_fragment_end:cf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:_f,metalnessmap_fragment:vf,metalnessmap_pars_fragment:xf,morphinstance_vertex:yf,morphcolor_vertex:Mf,morphnormal_vertex:bf,morphtarget_pars_vertex:Sf,morphtarget_vertex:Ef,normal_fragment_begin:Tf,normal_fragment_maps:wf,normal_pars_fragment:Af,normal_pars_vertex:Rf,normal_vertex:Cf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Df,iridescence_pars_fragment:Uf,opaque_fragment:Nf,packing:Ff,premultiplied_alpha_fragment:Bf,project_vertex:Of,dithering_fragment:Hf,dithering_pars_fragment:kf,roughnessmap_fragment:zf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Wf,shadowmap_vertex:Xf,shadowmask_pars_fragment:Yf,skinbase_vertex:qf,skinning_pars_vertex:Zf,skinning_vertex:$f,skinnormal_vertex:Kf,specularmap_fragment:Jf,specularmap_pars_fragment:Qf,tonemapping_fragment:jf,tonemapping_pars_fragment:ep,transmission_fragment:tp,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:rp,worldpos_vertex:op,background_vert:ap,background_frag:lp,backgroundCube_vert:cp,backgroundCube_frag:hp,cube_vert:up,cube_frag:dp,depth_vert:fp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:_p,equirect_frag:vp,linedashed_vert:xp,linedashed_frag:yp,meshbasic_vert:Mp,meshbasic_frag:bp,meshlambert_vert:Sp,meshlambert_frag:Ep,meshmatcap_vert:Tp,meshmatcap_frag:wp,meshnormal_vert:Ap,meshnormal_frag:Rp,meshphong_vert:Cp,meshphong_frag:Ip,meshphysical_vert:Pp,meshphysical_frag:Lp,meshtoon_vert:Dp,meshtoon_frag:Up,points_vert:Np,points_frag:Fp,shadow_vert:Bp,shadow_frag:Op,sprite_vert:Hp,sprite_frag:kp},ue={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},yn={basic:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ee(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:kt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:kt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ee(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:kt([ue.points,ue.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:kt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:kt([ue.common,ue.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:kt([ue.sprite,ue.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:kt([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:kt([ue.lights,ue.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};yn.physical={uniforms:kt([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var fr={r:0,b:0,g:0},di=new En,zp=new mt;function Gp(s,e,t,n,i,r,o){let a=new ee(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1,x=g(y);x===null?m(a,l):x&&x.isColor&&(m(x,1),M=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(y,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===Kr)?(h===void 0&&(h=new oe(new De(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:ts(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),di.copy(M.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(di)),h.material.toneMapped=Je.getTransfer(x.colorSpace)!==rt,(u!==x||d!==x.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new oe(new Yt(2,2),new lt({name:"BackgroundMaterial",uniforms:ts(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Je.getTransfer(x.colorSpace)!==rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,M){y.getRGB(fr,Ah(s)),n.buffers.color.setClear(fr.r,fr.g,fr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:f}}function Vp(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,P,B,F,O){let $=!1,G=u(F,B,P);r!==G&&(r=G,c(r.object)),$=p(b,F,B,O),$&&g(b,F,B,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(b,P,B,F),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,P,B){let F=B.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let $=O[P.id];$===void 0&&($={},O[P.id]=$);let G=$[F];return G===void 0&&(G=d(l()),$[F]=G),G}function d(b){let P=[],B=[],F=[];for(let O=0;O<t;O++)P[O]=0,B[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:F,object:b,attributes:{},index:null}}function p(b,P,B,F){let O=r.attributes,$=P.attributes,G=0,j=B.getAttributes();for(let V in j)if(j[V].location>=0){let ae=O[V],Me=$[V];if(Me===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),ae===void 0||ae.attribute!==Me||Me&&ae.data!==Me.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(b,P,B,F){let O={},$=P.attributes,G=0,j=B.getAttributes();for(let V in j)if(j[V].location>=0){let ae=$[V];ae===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));let Me={};Me.attribute=ae,ae&&ae.data&&(Me.data=ae.data),O[V]=Me,G++}r.attributes=O,r.attributesNum=G,r.index=F}function _(){let b=r.newAttributes;for(let P=0,B=b.length;P<B;P++)b[P]=0}function f(b){m(b,0)}function m(b,P){let B=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;B[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),O[b]!==P&&(s.vertexAttribDivisor(b,P),O[b]=P)}function y(){let b=r.newAttributes,P=r.enabledAttributes;for(let B=0,F=P.length;B<F;B++)P[B]!==b[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function M(b,P,B,F,O,$,G){G===!0?s.vertexAttribIPointer(b,P,B,O,$):s.vertexAttribPointer(b,P,B,F,O,$)}function x(b,P,B,F){_();let O=F.attributes,$=B.getAttributes(),G=P.defaultAttributeValues;for(let j in $){let V=$[j];if(V.location>=0){let he=O[j];if(he===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),he!==void 0){let ae=he.normalized,Me=he.itemSize,xe=e.get(he);if(xe===void 0)continue;let Ge=xe.buffer,Y=xe.type,ne=xe.bytesPerElement,Te=Y===s.INT||Y===s.UNSIGNED_INT||he.gpuType===Dl;if(he.isInterleavedBufferAttribute){let le=he.data,Ue=le.stride,He=he.offset;if(le.isInstancedInterleavedBuffer){for(let Be=0;Be<V.locationSize;Be++)m(V.location+Be,le.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Be=0;Be<V.locationSize;Be++)f(V.location+Be);s.bindBuffer(s.ARRAY_BUFFER,Ge);for(let Be=0;Be<V.locationSize;Be++)M(V.location+Be,Me/V.locationSize,Y,ae,Ue*ne,(He+Me/V.locationSize*Be)*ne,Te)}else{if(he.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)m(V.location+le,he.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let le=0;le<V.locationSize;le++)f(V.location+le);s.bindBuffer(s.ARRAY_BUFFER,Ge);for(let le=0;le<V.locationSize;le++)M(V.location+le,Me/V.locationSize,Y,ae,Me*ne,Me/V.locationSize*le*ne,Te)}}else if(G!==void 0){let ae=G[j];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(V.location,ae);break;case 3:s.vertexAttrib3fv(V.location,ae);break;case 4:s.vertexAttrib4fv(V.location,ae);break;default:s.vertexAttrib1fv(V.location,ae)}}}}y()}function C(){v();for(let b in n){let P=n[b];for(let B in P){let F=P[B];for(let O in F)h(F[O].object),delete F[O];delete P[B]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let B in P){let F=P[B];for(let O in F)h(F[O].object),delete F[O];delete P[B]}delete n[b.id]}function R(b){for(let P in n){let B=n[P];if(B[b.id]===void 0)continue;let F=B[b.id];for(let O in F)h(F[O].object),delete F[O];delete B[b.id]}}function v(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:v,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function Wp(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Wt&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let v=R===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==kn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==bn&&!v)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:A}}function Yp(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Fn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?h(null):c();else{let y=r?0:n,M=y*4,x=m.clippingState||null;l.value=x,x=h(g,d,M,p);for(let C=0;C!==M;++C)x[C]=t[C];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let m=p+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,x=p;M!==_;++M,x+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(f,x),f[x+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function qp(s){let e=new WeakMap;function t(o,a){return a===ua?o.mapping=Ji:a===da&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ua||a===da)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qa(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ns=class extends Ur{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wi=4,Lc=[.125,.215,.35,.446,.526,.582],_i=20,Yo=new ns,Dc=new ee,qo=null,Zo=0,$o=0,Ko=!1,pi=(1+Math.sqrt(5))/2,Gi=1/pi,Uc=[new L(-pi,Gi,0),new L(pi,Gi,0),new L(-Gi,0,pi),new L(Gi,0,pi),new L(0,pi,-Gi),new L(0,pi,Gi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){qo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qo,Zo,$o),this._renderer.xr.enabled=Ko,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:jt,format:Wt,colorSpace:ls,depthBuffer:!1},i=Nc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=$p(r,e,t)}return i}_compileMaterial(e){let t=new oe(this._lodPlanes[0],e);this._renderer.compile(t,Yo)}_sceneToCubeUV(e,t,n,i){let a=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Dc),h.toneMapping=jn,h.autoClear=!1;let p=new gt({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),g=new oe(new De,p),_=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,_=!0):(p.color.copy(Dc),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;pr(i,y*M,m>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ji||e.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;pr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Yo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uc[(i-r-1)%Uc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_i-1),_=r/g,f=isFinite(r)?1+Math.floor(h*_):_i;f>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${_i}`);let m=[],y=0;for(let R=0;R<_i;++R){let v=R/_,E=Math.exp(-v*v/2);m.push(E),R===0?y+=E:R<f&&(y+=2*E)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let x=this._sizeLods[i],C=3*x*(i>M-Wi?i-M+Wi:0),A=4*(this._cubeSize-x);pr(t,C,A,3*x,2*x),l.setRenderTarget(t),l.render(u,Yo)}};function Zp(s){let e=[],t=[],n=[],i=s,r=s-Wi+1+Lc.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Wi?l=Lc[o-s+Wi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,f=2,m=1,y=new Float32Array(_*g*p),M=new Float32Array(f*g*p),x=new Float32Array(m*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,v=A>2?0:-1,E=[R,v,0,R+2/3,v,0,R+2/3,v+1,0,R,v,0,R+2/3,v+1,0,R,v+1,0];y.set(E,_*g*A),M.set(d,f*g*A);let b=[A,A,A,A,A,A];x.set(b,m*g*A)}let C=new At;C.setAttribute("position",new Tt(y,_)),C.setAttribute("uv",new Tt(M,f)),C.setAttribute("faceIndex",new Tt(x,m)),e.push(C),i>Wi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nc(s,e,t){let n=new Ut(s,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function $p(s,e,t){let n=new Float32Array(_i),i=new L(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Fc(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Bc(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function Kp(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ua||l===da,h=l===Ji||l===Qi;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new is(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new is(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jp(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qp(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let f=0,m=_.length;f<m;f++)e.remove(_[f])}d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let f=0,m=_.length;f<m;f++)e.update(_[f],s.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let y=p.array;_=p.version;for(let M=0,x=y.length;M<x;M+=3){let C=y[M+0],A=y[M+1],R=y[M+2];d.push(C,A,A,R,R,C)}}else if(g!==void 0){let y=g.array;_=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){let C=M+0,A=M+1,R=M+2;d.push(C,A,A,R,R,C)}}else return;let f=new(Th(d)?Dr:Lr)(d,1);f.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function jp(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];t.update(f,n,1)}function u(d,p,g,_){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],_[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=p[y]*_[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function em(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function tm(s,e,t){let n=new WeakMap,i=new bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*C*4*u),R=new Ir(A,x,C,u);R.type=bn,R.needsUpdate=!0;let v=M*4;for(let b=0;b<u;b++){let P=f[b],B=m[b],F=y[b],O=x*C*4*b;for(let $=0;$<P.count;$++){let G=$*v;p===!0&&(i.fromBufferAttribute(P,$),A[O+G+0]=i.x,A[O+G+1]=i.y,A[O+G+2]=i.z,A[O+G+3]=0),g===!0&&(i.fromBufferAttribute(B,$),A[O+G+4]=i.x,A[O+G+5]=i.y,A[O+G+6]=i.z,A[O+G+7]=0),_===!0&&(i.fromBufferAttribute(F,$),A[O+G+8]=i.x,A[O+G+9]=i.y,A[O+G+10]=i.z,A[O+G+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new W(x,C)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function nm(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Fr=class extends Xt{constructor(e,t,n,i,r,o,a,l,c,h=qi){if(h!==qi&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qi&&(n=xi),n===void 0&&h===es&&(n=ji),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ch=new Xt,Oc=new Fr(1,1),Ih=new Ir,Ph=new Wa,Lh=new Nr,Hc=[],kc=[],zc=new Float32Array(16),Gc=new Float32Array(9),Vc=new Float32Array(4);function hs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hc[i];if(r===void 0&&(r=new Float32Array(i),Hc[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ct(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qr(s,e){let t=kc[e];t===void 0&&(t=new Int32Array(e),kc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function im(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function sm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Ct(t,e)}}function rm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Ct(t,e)}}function om(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Ct(t,e)}}function am(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Vc.set(n),s.uniformMatrix2fv(this.addr,!1,Vc),Ct(t,n)}}function lm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Gc.set(n),s.uniformMatrix3fv(this.addr,!1,Gc),Ct(t,n)}}function cm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;zc.set(n),s.uniformMatrix4fv(this.addr,!1,zc),Ct(t,n)}}function hm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function um(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Ct(t,e)}}function dm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Ct(t,e)}}function fm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Ct(t,e)}}function pm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function mm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Ct(t,e)}}function gm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Ct(t,e)}}function _m(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Ct(t,e)}}function vm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Oc.compareFunction=Eh,r=Oc):r=Ch,t.setTexture2D(e||r,i)}function xm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ph,i)}function ym(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Lh,i)}function Mm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ih,i)}function bm(s){switch(s){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return om;case 35674:return am;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Mm}}function Sm(s,e){s.uniform1fv(this.addr,e)}function Em(s,e){let t=hs(e,this.size,2);s.uniform2fv(this.addr,t)}function Tm(s,e){let t=hs(e,this.size,3);s.uniform3fv(this.addr,t)}function wm(s,e){let t=hs(e,this.size,4);s.uniform4fv(this.addr,t)}function Am(s,e){let t=hs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Rm(s,e){let t=hs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Cm(s,e){let t=hs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Im(s,e){s.uniform1iv(this.addr,e)}function Pm(s,e){s.uniform2iv(this.addr,e)}function Lm(s,e){s.uniform3iv(this.addr,e)}function Dm(s,e){s.uniform4iv(this.addr,e)}function Um(s,e){s.uniform1uiv(this.addr,e)}function Nm(s,e){s.uniform2uiv(this.addr,e)}function Fm(s,e){s.uniform3uiv(this.addr,e)}function Bm(s,e){s.uniform4uiv(this.addr,e)}function Om(s,e,t){let n=this.cache,i=e.length,r=Qr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ch,r[o])}function Hm(s,e,t){let n=this.cache,i=e.length,r=Qr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ph,r[o])}function km(s,e,t){let n=this.cache,i=e.length,r=Qr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Lh,r[o])}function zm(s,e,t){let n=this.cache,i=e.length,r=Qr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ih,r[o])}function Gm(s){switch(s){case 5126:return Sm;case 35664:return Em;case 35665:return Tm;case 35666:return wm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Im;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Nm;case 36295:return Fm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return zm}}var Za=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bm(t.type)}},$a=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gm(t.type)}},Ka=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Jo=/(\w+)(\])?(\[|\.)?/g;function Wc(s,e){s.seq.push(e),s.map[e.id]=e}function Vm(s,e,t){let n=s.name,i=n.length;for(Jo.lastIndex=0;;){let r=Jo.exec(n),o=Jo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Wc(t,c===void 0?new Za(a,s,e):new $a(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Ka(a),Wc(t,u)),t=u}}}var $i=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Vm(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Xc(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Wm=37297,Xm=0;function Ym(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yc=new Xe;function qm(s){Je._getMatrix(Yc,Je.workingColorSpace,s);let e=`mat3( ${Yc.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case Jr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qc(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Ym(s.getShaderSource(e),o)}else return i}function Zm(s,e){let t=qm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $m(s,e){let t;switch(e){case Rl:t="Linear";break;case Cl:t="Reinhard";break;case Il:t="Cineon";break;case Pl:t="ACESFilmic";break;case Ll:t="AgX";break;case ks:t="Neutral";break;case Au:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mr=new L;function Km(){Je.getLuminanceCoefficients(mr);let s=mr.x.toFixed(4),e=mr.y.toFixed(4),t=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function Qm(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jm(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ts(s){return s!==""}function Zc(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $c(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(s){return s.replace(e0,n0)}var t0=new Map;function n0(s,e){let t=qe[e];if(t===void 0){let n=t0.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ja(t)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(s){return s.replace(i0,s0)}function s0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Jc(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function r0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function o0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ji:case Qi:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qi:e="ENVMAP_MODE_REFRACTION";break}return e}function l0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Tu:e="ENVMAP_BLENDING_MIX";break;case wu:e="ENVMAP_BLENDING_ADD";break}return e}function c0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function h0(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=r0(t),c=o0(t),h=a0(t),u=l0(t),d=c0(t),p=Jm(t),g=Qm(r),_=i.createProgram(),f,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`)):(f=[Jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),m=[Jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?qe.tonemapping_pars_fragment:"",t.toneMapping!==jn?$m("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Zm("linearToOutputTexel",t.outputColorSpace),Km(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=Ja(o),o=Zc(o,t),o=$c(o,t),a=Ja(a),a=Zc(a,t),a=$c(a,t),o=Kc(o),a=Kc(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+f+o,x=y+m+a,C=Xc(i,i.VERTEX_SHADER,M),A=Xc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,C),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(P){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(C).trim(),O=i.getShaderInfoLog(A).trim(),$=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,C,A);else{let j=qc(i,C,"vertex"),V=qc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+j+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||O==="")&&(G=!1);G&&(P.diagnostics={runnable:$,programLog:B,vertexShader:{log:F,prefix:f},fragmentShader:{log:O,prefix:m}})}i.deleteShader(C),i.deleteShader(A),v=new $i(i,_),E=jm(i,_)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,Wm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}var u0=0,Qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ja(e),t.set(e,n)),n}},ja=class{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}};function d0(s,e,t,n,i,r,o){let a=new Pr,l=new Qa,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function f(E,b,P,B,F){let O=B.fog,$=F.geometry,G=E.isMeshStandardMaterial?B.environment:null,j=(E.isMeshStandardMaterial?t:e).get(E.envMap||G),V=j&&j.mapping===Kr?j.image.height:null,he=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let ae=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Me=ae!==void 0?ae.length:0,xe=0;$.morphAttributes.position!==void 0&&(xe=1),$.morphAttributes.normal!==void 0&&(xe=2),$.morphAttributes.color!==void 0&&(xe=3);let Ge,Y,ne,Te;if(he){let ot=yn[he];Ge=ot.vertexShader,Y=ot.fragmentShader}else Ge=E.vertexShader,Y=E.fragmentShader,l.update(E),ne=l.getVertexShaderID(E),Te=l.getFragmentShaderID(E);let le=s.getRenderTarget(),Ue=s.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,Be=F.isBatchedMesh===!0,et=!!E.map,J=!!E.matcap,se=!!j,I=!!E.aoMap,Ie=!!E.lightMap,te=!!E.bumpMap,ye=!!E.normalMap,ce=!!E.displacementMap,Ne=!!E.emissiveMap,_e=!!E.metalnessMap,w=!!E.roughnessMap,S=E.anisotropy>0,H=E.clearcoat>0,q=E.dispersion>0,Q=E.iridescence>0,Z=E.sheen>0,we=E.transmission>0,de=S&&!!E.anisotropyMap,ve=H&&!!E.clearcoatMap,$e=H&&!!E.clearcoatNormalMap,ie=H&&!!E.clearcoatRoughnessMap,be=Q&&!!E.iridescenceMap,Fe=Q&&!!E.iridescenceThicknessMap,Oe=Z&&!!E.sheenColorMap,Se=Z&&!!E.sheenRoughnessMap,Qe=!!E.specularMap,Ye=!!E.specularColorMap,ut=!!E.specularIntensityMap,D=we&&!!E.transmissionMap,fe=we&&!!E.thicknessMap,X=!!E.gradientMap,K=!!E.alphaMap,ge=E.alphaTest>0,pe=!!E.alphaHash,Ve=!!E.extensions,Mt=jn;E.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Mt=s.toneMapping);let Ft={shaderID:he,shaderType:E.type,shaderName:E.name,vertexShader:Ge,fragmentShader:Y,defines:E.defines,customVertexShaderID:ne,customFragmentShaderID:Te,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Be,batchingColor:Be&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ls,alphaToCoverage:!!E.alphaToCoverage,map:et,matcap:J,envMap:se,envMapMode:se&&j.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Ie,bumpMap:te,normalMap:ye,displacementMap:d&&ce,emissiveMap:Ne,normalMapObjectSpace:ye&&E.normalMapType===Iu,normalMapTangentSpace:ye&&E.normalMapType===Sh,metalnessMap:_e,roughnessMap:w,anisotropy:S,anisotropyMap:de,clearcoat:H,clearcoatMap:ve,clearcoatNormalMap:$e,clearcoatRoughnessMap:ie,dispersion:q,iridescence:Q,iridescenceMap:be,iridescenceThicknessMap:Fe,sheen:Z,sheenColorMap:Oe,sheenRoughnessMap:Se,specularMap:Qe,specularColorMap:Ye,specularIntensityMap:ut,transmission:we,transmissionMap:D,thicknessMap:fe,gradientMap:X,opaque:E.transparent===!1&&E.blending===Yi&&E.alphaToCoverage===!1,alphaMap:K,alphaTest:ge,alphaHash:pe,combine:E.combine,mapUv:et&&_(E.map.channel),aoMapUv:I&&_(E.aoMap.channel),lightMapUv:Ie&&_(E.lightMap.channel),bumpMapUv:te&&_(E.bumpMap.channel),normalMapUv:ye&&_(E.normalMap.channel),displacementMapUv:ce&&_(E.displacementMap.channel),emissiveMapUv:Ne&&_(E.emissiveMap.channel),metalnessMapUv:_e&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:de&&_(E.anisotropyMap.channel),clearcoatMapUv:ve&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&_(E.sheenRoughnessMap.channel),specularMapUv:Qe&&_(E.specularMap.channel),specularColorMapUv:Ye&&_(E.specularColorMap.channel),specularIntensityMapUv:ut&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:fe&&_(E.thicknessMap.channel),alphaMapUv:K&&_(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ye||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(et||K),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ue,skinning:F.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:xe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,decodeVideoTexture:et&&E.map.isVideoTexture===!0&&Je.getTransfer(E.map.colorSpace)===rt,decodeVideoTextureEmissive:Ne&&E.emissiveMap.isVideoTexture===!0&&Je.getTransfer(E.emissiveMap.colorSpace)===rt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ht,flipSided:E.side===wt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ve&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&E.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function m(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)b.push(P),b.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(y(b,E),M(b,E),b.push(s.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function M(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let b=g[E.type],P;if(b){let B=yn[b];P=ri.clone(B.uniforms)}else P=E.uniforms;return P}function C(E,b){let P;for(let B=0,F=h.length;B<F;B++){let O=h[B];if(O.cacheKey===b){P=O,++P.usedTimes;break}}return P===void 0&&(P=new h0(s,b,E,r),h.push(P)),P}function A(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function v(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:x,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:v}}function f0(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function p0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jc(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,p,g,_,f){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:f},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=f),e++,m}function a(u,d,p,g,_,f){let m=o(u,d,p,g,_,f);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):t.push(m)}function l(u,d,p,g,_,f){let m=o(u,d,p,g,_,f);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||p0),n.length>1&&n.sort(d||Qc),i.length>1&&i.sort(d||Qc)}function h(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function m0(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new jc,s.set(n,[o])):i>=r.length?(o=new jc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function g0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ee};break;case"SpotLight":t={position:new L,direction:new L,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function _0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var v0=0;function x0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function y0(s){let e=new g0,t=_0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new mt,o=new mt;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,y=0,M=0,x=0,C=0,A=0,R=0;c.sort(x0);for(let E=0,b=c.length;E<b;E++){let P=c[E],B=P.color,F=P.intensity,O=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*F,u+=B.g*F,d+=B.b*F;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],F);R++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,V=t.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=P.shadow.matrix,y++}n.directional[p]=G,p++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(B).multiplyScalar(F),G.distance=O,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[_]=G;let j=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,j.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=j.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=$,x++}_++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(B).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=G,f++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let j=P.shadow,V=t.get(P);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(F),G.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[m]=G,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let v=n.hash;(v.directionalLength!==p||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==f||v.hemiLength!==m||v.numDirectionalShadows!==y||v.numPointShadows!==M||v.numSpotShadows!==x||v.numSpotMaps!==C||v.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,v.directionalLength=p,v.pointLength=g,v.spotLength=_,v.rectAreaLength=f,v.hemiLength=m,v.numDirectionalShadows=y,v.numPointShadows=M,v.numSpotShadows=x,v.numSpotMaps=C,v.numLightProbes=R,n.version=v0++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0,f=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let M=c[m];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),u++}else if(M.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),p++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(f),d++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(f),_++}}}return{setup:a,setupView:l,state:n}}function eh(s){let e=new y0(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function M0(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new eh(s),e.set(i,[a])):r>=o.length?(a=new eh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ls=class extends Mi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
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
}`;function E0(s,e,t){let n=new Ps,i=new W,r=new W,o=new bt,a=new Ls({depthPacking:kl}),l=new el,c={},h=t.maxTextureSize,u={[ei]:wt,[wt]:ei,[ht]:ht},d=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:b0,fragmentShader:S0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oe(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let m=this.type;this.render=function(A,R,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let E=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Sn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=m!==Nn&&this.type===Nn,O=m===Nn&&this.type!==Nn;for(let $=0,G=A.length;$<G;$++){let j=A[$],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let he=V.getFrameExtents();if(i.multiply(he),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/he.x),i.x=r.x*he.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/he.y),i.y=r.y*he.y,V.mapSize.y=r.y)),V.map===null||F===!0||O===!0){let Me=this.type!==Nn?{minFilter:Jt,magFilter:Jt}:{};V.map!==null&&V.map.dispose(),V.map=new Ut(i.x,i.y,Me),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let ae=V.getViewportCount();for(let Me=0;Me<ae;Me++){let xe=V.getViewport(Me);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),B.viewport(o),V.updateMatrices(j,Me),n=V.getFrustum(),x(R,v,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===Nn&&y(V,v),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(E,b,P)};function y(A,R){let v=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ut(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,v,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,v,p,_,null)}function M(A,R,v,E){let b=null,P=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)b=P;else if(b=v.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=b.uuid,F=R.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let $=O[F];$===void 0&&($=b.clone(),O[F]=$,R.addEventListener("dispose",C)),b=$}if(b.visible=R.visible,b.wireframe=R.wireframe,E===Nn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=s.properties.get(b);B.light=v}return b}function x(A,R,v,E,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Nn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let F=e.update(A),O=A.material;if(Array.isArray(O)){let $=F.groups;for(let G=0,j=$.length;G<j;G++){let V=$[G],he=O[V.materialIndex];if(he&&he.visible){let ae=M(A,he,E,b);A.onBeforeShadow(s,A,R,v,F,ae,V),s.renderBufferDirect(v,null,F,ae,A,V),A.onAfterShadow(s,A,R,v,F,ae,V)}}}else if(O.visible){let $=M(A,O,E,b);A.onBeforeShadow(s,A,R,v,F,$,null),s.renderBufferDirect(v,null,F,$,A,null),A.onAfterShadow(s,A,R,v,F,$,null)}}let B=A.children;for(let F=0,O=B.length;F<O;F++)x(B[F],R,v,E,b)}function C(A){A.target.removeEventListener("dispose",C);for(let v in c){let E=c[v],b=A.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var T0={[sa]:ra,[oa]:ca,[aa]:ha,[Ki]:la,[ra]:sa,[ca]:oa,[ha]:aa,[la]:Ki};function w0(s,e){function t(){let D=!1,fe=new bt,X=null,K=new bt(0,0,0,0);return{setMask:function(ge){X!==ge&&!D&&(s.colorMask(ge,ge,ge,ge),X=ge)},setLocked:function(ge){D=ge},setClear:function(ge,pe,Ve,Mt,Ft){Ft===!0&&(ge*=Mt,pe*=Mt,Ve*=Mt),fe.set(ge,pe,Ve,Mt),K.equals(fe)===!1&&(s.clearColor(ge,pe,Ve,Mt),K.copy(fe))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function n(){let D=!1,fe=!1,X=null,K=null,ge=null;return{setReversed:function(pe){if(fe!==pe){let Ve=e.get("EXT_clip_control");fe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let Mt=ge;ge=null,this.setClear(Mt)}fe=pe},getReversed:function(){return fe},setTest:function(pe){pe?le(s.DEPTH_TEST):Ue(s.DEPTH_TEST)},setMask:function(pe){X!==pe&&!D&&(s.depthMask(pe),X=pe)},setFunc:function(pe){if(fe&&(pe=T0[pe]),K!==pe){switch(pe){case sa:s.depthFunc(s.NEVER);break;case ra:s.depthFunc(s.ALWAYS);break;case oa:s.depthFunc(s.LESS);break;case Ki:s.depthFunc(s.LEQUAL);break;case aa:s.depthFunc(s.EQUAL);break;case la:s.depthFunc(s.GEQUAL);break;case ca:s.depthFunc(s.GREATER);break;case ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=pe}},setLocked:function(pe){D=pe},setClear:function(pe){ge!==pe&&(fe&&(pe=1-pe),s.clearDepth(pe),ge=pe)},reset:function(){D=!1,X=null,K=null,ge=null,fe=!1}}}function i(){let D=!1,fe=null,X=null,K=null,ge=null,pe=null,Ve=null,Mt=null,Ft=null;return{setTest:function(ot){D||(ot?le(s.STENCIL_TEST):Ue(s.STENCIL_TEST))},setMask:function(ot){fe!==ot&&!D&&(s.stencilMask(ot),fe=ot)},setFunc:function(ot,cn,Rn){(X!==ot||K!==cn||ge!==Rn)&&(s.stencilFunc(ot,cn,Rn),X=ot,K=cn,ge=Rn)},setOp:function(ot,cn,Rn){(pe!==ot||Ve!==cn||Mt!==Rn)&&(s.stencilOp(ot,cn,Rn),pe=ot,Ve=cn,Mt=Rn)},setLocked:function(ot){D=ot},setClear:function(ot){Ft!==ot&&(s.clearStencil(ot),Ft=ot)},reset:function(){D=!1,fe=null,X=null,K=null,ge=null,pe=null,Ve=null,Mt=null,Ft=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,f=null,m=null,y=null,M=null,x=null,C=null,A=null,R=new ee(0,0,0),v=0,E=!1,b=null,P=null,B=null,F=null,O=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=j>=2);let he=null,ae={},Me=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),Ge=new bt().fromArray(Me),Y=new bt().fromArray(xe);function ne(D,fe,X,K){let ge=new Uint8Array(4),pe=s.createTexture();s.bindTexture(D,pe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ve=0;Ve<X;Ve++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(fe+Ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return pe}let Te={};Te[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(Ki),te(!1),ye(ic),le(s.CULL_FACE),I(Sn);function le(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ue(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function He(D,fe){return u[D]!==fe?(s.bindFramebuffer(D,fe),u[D]=fe,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=fe),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Be(D,fe){let X=p,K=!1;if(D){X=d.get(fe),X===void 0&&(X=[],d.set(fe,X));let ge=D.textures;if(X.length!==ge.length||X[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Ve=ge.length;pe<Ve;pe++)X[pe]=s.COLOR_ATTACHMENT0+pe;X.length=ge.length,K=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,K=!0);K&&s.drawBuffers(X)}function et(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let J={[mi]:s.FUNC_ADD,[lu]:s.FUNC_SUBTRACT,[cu]:s.FUNC_REVERSE_SUBTRACT};J[hu]=s.MIN,J[uu]=s.MAX;let se={[du]:s.ZERO,[fu]:s.ONE,[pu]:s.SRC_COLOR,[na]:s.SRC_ALPHA,[yu]:s.SRC_ALPHA_SATURATE,[vu]:s.DST_COLOR,[gu]:s.DST_ALPHA,[mu]:s.ONE_MINUS_SRC_COLOR,[ia]:s.ONE_MINUS_SRC_ALPHA,[xu]:s.ONE_MINUS_DST_COLOR,[_u]:s.ONE_MINUS_DST_ALPHA,[Mu]:s.CONSTANT_COLOR,[bu]:s.ONE_MINUS_CONSTANT_COLOR,[Su]:s.CONSTANT_ALPHA,[Eu]:s.ONE_MINUS_CONSTANT_ALPHA};function I(D,fe,X,K,ge,pe,Ve,Mt,Ft,ot){if(D===Sn){_===!0&&(Ue(s.BLEND),_=!1);return}if(_===!1&&(le(s.BLEND),_=!0),D!==au){if(D!==f||ot!==E){if((m!==mi||x!==mi)&&(s.blendEquation(s.FUNC_ADD),m=mi,x=mi),ot)switch(D){case Yi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lt:s.blendFunc(s.ONE,s.ONE);break;case sc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case sc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,M=null,C=null,A=null,R.set(0,0,0),v=0,f=D,E=ot}return}ge=ge||fe,pe=pe||X,Ve=Ve||K,(fe!==m||ge!==x)&&(s.blendEquationSeparate(J[fe],J[ge]),m=fe,x=ge),(X!==y||K!==M||pe!==C||Ve!==A)&&(s.blendFuncSeparate(se[X],se[K],se[pe],se[Ve]),y=X,M=K,C=pe,A=Ve),(Mt.equals(R)===!1||Ft!==v)&&(s.blendColor(Mt.r,Mt.g,Mt.b,Ft),R.copy(Mt),v=Ft),f=D,E=!1}function Ie(D,fe){D.side===ht?Ue(s.CULL_FACE):le(s.CULL_FACE);let X=D.side===wt;fe&&(X=!X),te(X),D.blending===Yi&&D.transparent===!1?I(Sn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function te(D){b!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),b=D)}function ye(D){D!==ru?(le(s.CULL_FACE),D!==P&&(D===ic?s.cullFace(s.BACK):D===ou?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ue(s.CULL_FACE),P=D}function ce(D){D!==B&&(G&&s.lineWidth(D),B=D)}function Ne(D,fe,X){D?(le(s.POLYGON_OFFSET_FILL),(F!==fe||O!==X)&&(s.polygonOffset(fe,X),F=fe,O=X)):Ue(s.POLYGON_OFFSET_FILL)}function _e(D){D?le(s.SCISSOR_TEST):Ue(s.SCISSOR_TEST)}function w(D){D===void 0&&(D=s.TEXTURE0+$-1),he!==D&&(s.activeTexture(D),he=D)}function S(D,fe,X){X===void 0&&(he===null?X=s.TEXTURE0+$-1:X=he);let K=ae[X];K===void 0&&(K={type:void 0,texture:void 0},ae[X]=K),(K.type!==D||K.texture!==fe)&&(he!==X&&(s.activeTexture(X),he=X),s.bindTexture(D,fe||Te[D]),K.type=D,K.texture=fe)}function H(){let D=ae[he];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $e(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(D){Ge.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ge.copy(D))}function Se(D){Y.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Qe(D,fe){let X=c.get(fe);X===void 0&&(X=new WeakMap,c.set(fe,X));let K=X.get(D);K===void 0&&(K=s.getUniformBlockIndex(fe,D.name),X.set(D,K))}function Ye(D,fe){let K=c.get(fe).get(D);l.get(fe)!==K&&(s.uniformBlockBinding(fe,K,D.__bindingPointIndex),l.set(fe,K))}function ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},he=null,ae={},u={},d=new WeakMap,p=[],g=null,_=!1,f=null,m=null,y=null,M=null,x=null,C=null,A=null,R=new ee(0,0,0),v=0,E=!1,b=null,P=null,B=null,F=null,O=null,Ge.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ue,bindFramebuffer:He,drawBuffers:Be,useProgram:et,setBlending:I,setMaterial:Ie,setFlipSided:te,setCullFace:ye,setLineWidth:ce,setPolygonOffset:Ne,setScissorTest:_e,activeTexture:w,bindTexture:S,unbindTexture:H,compressedTexImage2D:q,compressedTexImage3D:Q,texImage2D:be,texImage3D:Fe,updateUBOMapping:Qe,uniformBlockBinding:Ye,texStorage2D:$e,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:we,compressedTexSubImage2D:de,compressedTexSubImage3D:ve,scissor:Oe,viewport:Se,reset:ut}}function th(s,e,t,n){let i=A0(n);switch(t){case _h:return s*e;case xh:return s*e;case yh:return s*e*2;case Fl:return s*e/i.components*i.byteLength;case Bl:return s*e/i.components*i.byteLength;case Mh:return s*e*2/i.components*i.byteLength;case Ol:return s*e*2/i.components*i.byteLength;case vh:return s*e*3/i.components*i.byteLength;case Wt:return s*e*4/i.components*i.byteLength;case Hl:return s*e*4/i.components*i.byteLength;case Mr:case br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sr:case Er:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ma:case _a:return Math.max(s,16)*Math.max(e,8)/4;case pa:case ga:return Math.max(s,8)*Math.max(e,8)/2;case va:case xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Da:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tr:case Na:case Fa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bh:case Ba:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Oa:case Ha:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(s){switch(s){case kn:case ph:return{byteLength:1,components:1};case Is:case mh:case jt:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case xi:case Dl:case bn:return{byteLength:4,components:1};case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function R0(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new W,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return p?new OffscreenCanvas(w,S):Rr("canvas")}function _(w,S,H){let q=1,Q=_e(w);if((Q.width>H||Q.height>H)&&(q=H/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Z=Math.floor(q*Q.width),we=Math.floor(q*Q.height);u===void 0&&(u=g(Z,we));let de=S?g(Z,we):u;return de.width=Z,de.height=we,de.getContext("2d").drawImage(w,0,0,Z,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+we+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function f(w){return w.generateMipmaps}function m(w){s.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(w,S,H,q,Q=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=S;if(S===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8)),S===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),S===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8)),S===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),S===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),S===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),S===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),S===s.RGBA){let we=Q?Jr:Je.getTransfer(q);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=we===rt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(w,S){let H;return w?S===null||S===xi||S===ji?H=s.DEPTH24_STENCIL8:S===bn?H=s.DEPTH32F_STENCIL8:S===Is&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===ji?H=s.DEPTH_COMPONENT24:S===bn?H=s.DEPTH_COMPONENT32F:S===Is&&(H=s.DEPTH_COMPONENT16),H}function C(w,S){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Jt&&w.minFilter!==rn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function A(w){let S=w.target;S.removeEventListener("dispose",A),v(S),S.isVideoTexture&&h.delete(S)}function R(w){let S=w.target;S.removeEventListener("dispose",R),b(S)}function v(w){let S=n.get(w);if(S.__webglInit===void 0)return;let H=w.source,q=d.get(H);if(q){let Q=q[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(w),Object.keys(q).length===0&&d.delete(H)}n.remove(w)}function E(w){let S=n.get(w);s.deleteTexture(S.__webglTexture);let H=w.source,q=d.get(H);delete q[S.__cacheKey],o.memory.textures--}function b(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let Q=0;Q<S.__webglFramebuffer[q].length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[q][Q]);else s.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)s.deleteFramebuffer(S.__webglFramebuffer[q]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=w.textures;for(let q=0,Q=H.length;q<Q;q++){let Z=n.get(H[q]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(w)}let P=0;function B(){P=0}function F(){let w=P;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),P+=1,w}function O(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function $(w,S){let H=n.get(w);if(w.isVideoTexture&&ce(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){let q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,w,S);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+S)}function G(w,S){let H=n.get(w);if(w.version>0&&H.__version!==w.version){Y(H,w,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+S)}function j(w,S){let H=n.get(w);if(w.version>0&&H.__version!==w.version){Y(H,w,S);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+S)}function V(w,S){let H=n.get(w);if(w.version>0&&H.__version!==w.version){ne(H,w,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+S)}let he={[Ht]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[fa]:s.MIRRORED_REPEAT},ae={[Jt]:s.NEAREST,[Ru]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[bo]:s.LINEAR_MIPMAP_NEAREST,[Bn]:s.LINEAR_MIPMAP_LINEAR},Me={[Pu]:s.NEVER,[Bu]:s.ALWAYS,[Lu]:s.LESS,[Eh]:s.LEQUAL,[Du]:s.EQUAL,[Fu]:s.GEQUAL,[Uu]:s.GREATER,[Nu]:s.NOTEQUAL};function xe(w,S){if(S.type===bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===rn||S.magFilter===bo||S.magFilter===$s||S.magFilter===Bn||S.minFilter===rn||S.minFilter===bo||S.minFilter===$s||S.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,he[S.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,he[S.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,he[S.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,ae[S.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,ae[S.minFilter]),S.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jt||S.minFilter!==$s&&S.minFilter!==Bn||S.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ge(w,S){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",A));let q=S.source,Q=d.get(q);Q===void 0&&(Q={},d.set(q,Q));let Z=O(S);if(Z!==w.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[Z].usedTimes++;let we=Q[w.__cacheKey];we!==void 0&&(Q[w.__cacheKey].usedTimes--,we.usedTimes===0&&E(S)),w.__cacheKey=Z,w.__webglTexture=Q[Z].texture}return H}function Y(w,S,H){let q=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=s.TEXTURE_3D);let Q=Ge(w,S),Z=S.source;t.bindTexture(q,w.__webglTexture,s.TEXTURE0+H);let we=n.get(Z);if(Z.version!==we.__version||Q===!0){t.activeTexture(s.TEXTURE0+H);let de=Je.getPrimaries(Je.workingColorSpace),ve=S.colorSpace===Mn?null:Je.getPrimaries(S.colorSpace),$e=S.colorSpace===Mn||de===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ie=_(S.image,!1,i.maxTextureSize);ie=Ne(S,ie);let be=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),Oe=M(S.internalFormat,be,Fe,S.colorSpace,S.isVideoTexture);xe(q,S);let Se,Qe=S.mipmaps,Ye=S.isVideoTexture!==!0,ut=we.__version===void 0||Q===!0,D=Z.dataReady,fe=C(S,ie);if(S.isDepthTexture)Oe=x(S.format===es,S.type),ut&&(Ye?t.texStorage2D(s.TEXTURE_2D,1,Oe,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ie.width,ie.height,0,be,Fe,null));else if(S.isDataTexture)if(Qe.length>0){Ye&&ut&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,Qe[0].width,Qe[0].height);for(let X=0,K=Qe.length;X<K;X++)Se=Qe[X],Ye?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Se.width,Se.height,be,Fe,Se.data):t.texImage2D(s.TEXTURE_2D,X,Oe,Se.width,Se.height,0,be,Fe,Se.data);S.generateMipmaps=!1}else Ye?(ut&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,ie.width,ie.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,be,Fe,ie.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,ie.width,ie.height,0,be,Fe,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ye&&ut&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Oe,Qe[0].width,Qe[0].height,ie.depth);for(let X=0,K=Qe.length;X<K;X++)if(Se=Qe[X],S.format!==Wt)if(be!==null)if(Ye){if(D)if(S.layerUpdates.size>0){let ge=th(Se.width,Se.height,S.format,S.type);for(let pe of S.layerUpdates){let Ve=Se.data.subarray(pe*ge/Se.data.BYTES_PER_ELEMENT,(pe+1)*ge/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,pe,Se.width,Se.height,1,be,Ve)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,Se.width,Se.height,ie.depth,be,Se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Oe,Se.width,Se.height,ie.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,Se.width,Se.height,ie.depth,be,Fe,Se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Oe,Se.width,Se.height,ie.depth,0,be,Fe,Se.data)}else{Ye&&ut&&t.texStorage2D(s.TEXTURE_2D,fe,Oe,Qe[0].width,Qe[0].height);for(let X=0,K=Qe.length;X<K;X++)Se=Qe[X],S.format!==Wt?be!==null?Ye?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Oe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,Se.width,Se.height,be,Fe,Se.data):t.texImage2D(s.TEXTURE_2D,X,Oe,Se.width,Se.height,0,be,Fe,Se.data)}else if(S.isDataArrayTexture)if(Ye){if(ut&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Oe,ie.width,ie.height,ie.depth),D)if(S.layerUpdates.size>0){let X=th(ie.width,ie.height,S.format,S.type);for(let K of S.layerUpdates){let ge=ie.data.subarray(K*X/ie.data.BYTES_PER_ELEMENT,(K+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,be,Fe,ge)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,Fe,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ie.width,ie.height,ie.depth,0,be,Fe,ie.data);else if(S.isData3DTexture)Ye?(ut&&t.texStorage3D(s.TEXTURE_3D,fe,Oe,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,Fe,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ie.width,ie.height,ie.depth,0,be,Fe,ie.data);else if(S.isFramebufferTexture){if(ut)if(Ye)t.texStorage2D(s.TEXTURE_2D,fe,Oe,ie.width,ie.height);else{let X=ie.width,K=ie.height;for(let ge=0;ge<fe;ge++)t.texImage2D(s.TEXTURE_2D,ge,Oe,X,K,0,be,Fe,null),X>>=1,K>>=1}}else if(Qe.length>0){if(Ye&&ut){let X=_e(Qe[0]);t.texStorage2D(s.TEXTURE_2D,fe,Oe,X.width,X.height)}for(let X=0,K=Qe.length;X<K;X++)Se=Qe[X],Ye?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,be,Fe,Se):t.texImage2D(s.TEXTURE_2D,X,Oe,be,Fe,Se);S.generateMipmaps=!1}else if(Ye){if(ut){let X=_e(ie);t.texStorage2D(s.TEXTURE_2D,fe,Oe,X.width,X.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Fe,ie)}else t.texImage2D(s.TEXTURE_2D,0,Oe,be,Fe,ie);f(S)&&m(q),we.__version=Z.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ne(w,S,H){if(S.image.length!==6)return;let q=Ge(w,S),Q=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+H);let Z=n.get(Q);if(Q.version!==Z.__version||q===!0){t.activeTexture(s.TEXTURE0+H);let we=Je.getPrimaries(Je.workingColorSpace),de=S.colorSpace===Mn?null:Je.getPrimaries(S.colorSpace),ve=S.colorSpace===Mn||we===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let $e=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,be=[];for(let K=0;K<6;K++)!$e&&!ie?be[K]=_(S.image[K],!0,i.maxCubemapSize):be[K]=ie?S.image[K].image:S.image[K],be[K]=Ne(S,be[K]);let Fe=be[0],Oe=r.convert(S.format,S.colorSpace),Se=r.convert(S.type),Qe=M(S.internalFormat,Oe,Se,S.colorSpace),Ye=S.isVideoTexture!==!0,ut=Z.__version===void 0||q===!0,D=Q.dataReady,fe=C(S,Fe);xe(s.TEXTURE_CUBE_MAP,S);let X;if($e){Ye&&ut&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Qe,Fe.width,Fe.height);for(let K=0;K<6;K++){X=be[K].mipmaps;for(let ge=0;ge<X.length;ge++){let pe=X[ge];S.format!==Wt?Oe!==null?Ye?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,pe.width,pe.height,Oe,pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,Qe,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,pe.width,pe.height,Oe,Se,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,Qe,pe.width,pe.height,0,Oe,Se,pe.data)}}}else{if(X=S.mipmaps,Ye&&ut){X.length>0&&fe++;let K=_e(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Qe,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Ye?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,be[K].width,be[K].height,Oe,Se,be[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Qe,be[K].width,be[K].height,0,Oe,Se,be[K].data);for(let ge=0;ge<X.length;ge++){let Ve=X[ge].image[K].image;Ye?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Ve.width,Ve.height,Oe,Se,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,Qe,Ve.width,Ve.height,0,Oe,Se,Ve.data)}}else{Ye?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Oe,Se,be[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Qe,Oe,Se,be[K]);for(let ge=0;ge<X.length;ge++){let pe=X[ge];Ye?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Oe,Se,pe.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,Qe,Oe,Se,pe.image[K])}}}f(S)&&m(s.TEXTURE_CUBE_MAP),Z.__version=Q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Te(w,S,H,q,Q,Z){let we=r.convert(H.format,H.colorSpace),de=r.convert(H.type),ve=M(H.internalFormat,we,de,H.colorSpace),$e=n.get(S),ie=n.get(H);if(ie.__renderTarget=S,!$e.__hasExternalTextures){let be=Math.max(1,S.width>>Z),Fe=Math.max(1,S.height>>Z);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,ve,be,Fe,S.depth,0,we,de,null):t.texImage2D(Q,Z,ve,be,Fe,0,we,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,Q,ie.__webglTexture,0,te(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,Q,ie.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(w,S,H){if(s.bindRenderbuffer(s.RENDERBUFFER,w),S.depthBuffer){let q=S.depthTexture,Q=q&&q.isDepthTexture?q.type:null,Z=x(S.stencilBuffer,Q),we=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=te(S);ye(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,Z,S.width,S.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,Z,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Z,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,w)}else{let q=S.textures;for(let Q=0;Q<q.length;Q++){let Z=q[Q],we=r.convert(Z.format,Z.colorSpace),de=r.convert(Z.type),ve=M(Z.internalFormat,we,de,Z.colorSpace),$e=te(S);H&&ye(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,ve,S.width,S.height):ye(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e,ve,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ve,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let Q=q.__webglTexture,Z=te(S);if(S.depthTexture.format===qi)ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(S.depthTexture.format===es)ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function He(w){let S=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=q}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ue(S.__webglFramebuffer,w)}else if(H){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=s.createRenderbuffer(),le(S.__webglDepthbuffer[q],w,!1);else{let Q=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),le(S.__webglDepthbuffer,w,!1);else{let q=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(w,S,H){let q=n.get(w);S!==void 0&&Te(q.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&He(w)}function et(w){let S=w.texture,H=n.get(w),q=n.get(S);w.addEventListener("dispose",R);let Q=w.textures,Z=w.isWebGLCubeRenderTarget===!0,we=Q.length>1;if(we||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=S.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let ve=0;ve<S.mipmaps.length;ve++)H.__webglFramebuffer[de][ve]=s.createFramebuffer()}else H.__webglFramebuffer[de]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)H.__webglFramebuffer[de]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(we)for(let de=0,ve=Q.length;de<ve;de++){let $e=n.get(Q[de]);$e.__webglTexture===void 0&&($e.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&ye(w)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){let ve=Q[de];H.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[de]);let $e=r.convert(ve.format,ve.colorSpace),ie=r.convert(ve.type),be=M(ve.internalFormat,$e,ie,ve.colorSpace,w.isXRRenderTarget===!0),Fe=te(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,be,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,H.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),le(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),xe(s.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)Te(H.__webglFramebuffer[de][ve],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,ve);else Te(H.__webglFramebuffer[de],w,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);f(S)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let de=0,ve=Q.length;de<ve;de++){let $e=Q[de],ie=n.get($e);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),xe(s.TEXTURE_2D,$e),Te(H.__webglFramebuffer,w,$e,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),f($e)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,q.__webglTexture),xe(de,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)Te(H.__webglFramebuffer[ve],w,S,s.COLOR_ATTACHMENT0,de,ve);else Te(H.__webglFramebuffer,w,S,s.COLOR_ATTACHMENT0,de,0);f(S)&&m(de),t.unbindTexture()}w.depthBuffer&&He(w)}function J(w){let S=w.textures;for(let H=0,q=S.length;H<q;H++){let Q=S[H];if(f(Q)){let Z=y(w),we=n.get(Q).__webglTexture;t.bindTexture(Z,we),m(Z),t.unbindTexture()}}}let se=[],I=[];function Ie(w){if(w.samples>0){if(ye(w)===!1){let S=w.textures,H=w.width,q=w.height,Q=s.COLOR_BUFFER_BIT,Z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(w),de=S.length>1;if(de)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let $e=n.get(S[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$e,0)}s.blitFramebuffer(0,0,H,q,0,0,H,q,Q,s.NEAREST),l===!0&&(se.length=0,I.length=0,se.push(s.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.resolveDepthBuffer===!1&&(se.push(Z),I.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let $e=n.get(S[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,$e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function te(w){return Math.min(i.maxSamples,w.samples)}function ye(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ce(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function Ne(w,S){let H=w.colorSpace,q=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==ls&&H!==Mn&&(Je.getTransfer(H)===rt?(q!==Wt||Q!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function _e(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Be,this.setupRenderTarget=et,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ye}function C0(s,e){function t(n,i=Mn){let r,o=Je.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===Ul)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return s.BYTE;if(n===mh)return s.SHORT;if(n===Is)return s.UNSIGNED_SHORT;if(n===Dl)return s.INT;if(n===xi)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===jt)return s.HALF_FLOAT;if(n===_h)return s.ALPHA;if(n===vh)return s.RGB;if(n===Wt)return s.RGBA;if(n===xh)return s.LUMINANCE;if(n===yh)return s.LUMINANCE_ALPHA;if(n===qi)return s.DEPTH_COMPONENT;if(n===es)return s.DEPTH_STENCIL;if(n===Fl)return s.RED;if(n===Bl)return s.RED_INTEGER;if(n===Mh)return s.RG;if(n===Ol)return s.RG_INTEGER;if(n===Hl)return s.RGBA_INTEGER;if(n===Mr||n===br||n===Sr||n===Er)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===xa||n===ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===xa)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===ba||n===Sa||n===Ea||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ba)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===Na||n===Fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===Ba||n===Oa||n===Ha)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var tl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ct=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},I0={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},P0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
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

}`,nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Xt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:P0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends ti{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=new nl,f=t.getContextAttributes(),m=null,y=null,M=[],x=[],C=new W,A=null,R=new zt;R.viewport=new bt;let v=new zt;v.viewport=new bt;let E=[R,v],b=new tl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=M[Y];return ne===void 0&&(ne=new ws,M[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=M[Y];return ne===void 0&&(ne=new ws,M[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=M[Y];return ne===void 0&&(ne=new ws,M[Y]=ne),ne.getHandSpace()};function F(Y){let ne=x.indexOf(Y.inputSource);if(ne===-1)return;let Te=M[ne];Te!==void 0&&(Te.update(Y.inputSource,Y.frame,c||o),Te.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",$);for(let Y=0;Y<M.length;Y++){let ne=x[Y];ne!==null&&(x[Y]=null,M[Y].disconnect(ne))}P=null,B=null,_.reset(),e.setRenderTarget(m),p=null,d=null,u=null,i=null,y=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",O),i.addEventListener("inputsourceschange",$),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),i.renderState.layers===void 0){let ne={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ut(p.framebufferWidth,p.framebufferHeight,{format:Wt,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ne=null,Te=null,le=null;f.depth&&(le=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=f.stencil?es:qi,Te=f.stencil?ji:xi);let Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ue),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ut(d.textureWidth,d.textureHeight,{format:Wt,type:kn,depthTexture:new Fr(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Y){for(let ne=0;ne<Y.removed.length;ne++){let Te=Y.removed[ne],le=x.indexOf(Te);le>=0&&(x[le]=null,M[le].disconnect(Te))}for(let ne=0;ne<Y.added.length;ne++){let Te=Y.added[ne],le=x.indexOf(Te);if(le===-1){for(let He=0;He<M.length;He++)if(He>=x.length){x.push(Te),le=He;break}else if(x[He]===null){x[He]=Te,le=He;break}if(le===-1)break}let Ue=M[le];Ue&&Ue.connect(Te)}}let G=new L,j=new L;function V(Y,ne,Te){G.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(Te.matrixWorld);let le=G.distanceTo(j),Ue=ne.projectionMatrix.elements,He=Te.projectionMatrix.elements,Be=Ue[14]/(Ue[10]-1),et=Ue[14]/(Ue[10]+1),J=(Ue[9]+1)/Ue[5],se=(Ue[9]-1)/Ue[5],I=(Ue[8]-1)/Ue[0],Ie=(He[8]+1)/He[0],te=Be*I,ye=Be*Ie,ce=le/(-I+Ie),Ne=ce*-I;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ne),Y.translateZ(ce),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ue[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let _e=Be+ce,w=et+ce,S=te-Ne,H=ye+(le-Ne),q=J*et/w*_e,Q=se*et/w*_e;Y.projectionMatrix.makePerspective(S,H,q,Q,_e,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ne=Y.near,Te=Y.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(Te=_.depthFar)),b.near=v.near=R.near=ne,b.far=v.far=R.far=Te,(P!==b.near||B!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,B=b.far),R.layers.mask=Y.layers.mask|2,v.layers.mask=Y.layers.mask|4,b.layers.mask=R.layers.mask|v.layers.mask;let le=Y.parent,Ue=b.cameras;he(b,le);for(let He=0;He<Ue.length;He++)he(Ue[He],le);Ue.length===2?V(b,R,v):b.projectionMatrix.copy(R.projectionMatrix),ae(Y,b,le)};function ae(Y,ne,Te){Te===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(Te.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=za*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Me=null;function xe(Y,ne){if(h=ne.getViewerPose(c||o),g=ne,h!==null){let Te=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let le=!1;Te.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let He=0;He<Te.length;He++){let Be=Te[He],et=null;if(p!==null)et=p.getViewport(Be);else{let se=u.getViewSubImage(d,Be);et=se.viewport,He===0&&(e.setRenderTargetTextures(y,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(y))}let J=E[He];J===void 0&&(J=new zt,J.layers.enable(He),J.viewport=new bt,E[He]=J),J.matrix.fromArray(Be.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Be.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(et.x,et.y,et.width,et.height),He===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(J)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){let He=u.getDepthInformation(Te[0]);He&&He.isValid&&He.texture&&_.init(e,He,i.renderState)}}for(let Te=0;Te<M.length;Te++){let le=x[Te],Ue=M[Te];le!==null&&Ue!==void 0&&Ue.update(le,ne,c||o)}Me&&Me(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ge=new Rh;Ge.setAnimationLoop(xe),this.setAnimationLoop=function(Y){Me=Y},this.dispose=function(){}}},fi=new En,D0=new mt;function U0(s,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Ah(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,y,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,x)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,y,M):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===wt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===wt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,x=y.envMapRotation;M&&(f.envMap.value=M,fi.copy(x),fi.x*=-1,fi.y*=-1,fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),f.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(fi)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=M*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function N0(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let x=M.program;n.uniformBlockBinding(y,x)}function c(y,M){let x=i[y.id];x===void 0&&(g(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",f));let C=M.program;n.updateUBOMapping(y,C);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let M=u();y.__bindingPointIndex=M;let x=s.createBuffer(),C=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,C,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=i[y.id],x=y.uniforms,C=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,R=x.length;A<R;A++){let v=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,b=v.length;E<b;E++){let P=v[E];if(p(P,A,E,C)===!0){let B=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],O=0;for(let $=0;$<F.length;$++){let G=F[$],j=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,B+O,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,M,x,C){let A=y.value,R=M+"_"+x;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let v=C[R];if(typeof A=="number"||typeof A=="boolean"){if(v!==A)return C[R]=A,!0}else if(v.equals(A)===!1)return v.copy(A),!0}return!1}function g(y){let M=y.uniforms,x=0,C=16;for(let R=0,v=M.length;R<v;R++){let E=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,P=E.length;b<P;b++){let B=E[b],F=Array.isArray(B.value)?B.value:[B.value];for(let O=0,$=F.length;O<$;O++){let G=F[O],j=_(G),V=x%C,he=V%j.boundary,ae=V+he;x+=he,ae!==0&&C-ae<j.storage&&(x+=C-ae),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=j.storage}}}let A=x%C;return A>0&&(x+=C-A),y.__size=x,y.__cache={},this}function _(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function f(y){let M=y.target;M.removeEventListener("dispose",f);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Br=class{constructor(e={}){let{canvas:t=Hu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),f=null,m=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this.toneMapping=jn,this.toneMappingExposure=1;let x=this,C=!1,A=0,R=0,v=null,E=-1,b=null,P=new bt,B=new bt,F=null,O=new ee(0),$=0,G=t.width,j=t.height,V=1,he=null,ae=null,Me=new bt(0,0,G,j),xe=new bt(0,0,G,j),Ge=!1,Y=new Ps,ne=!1,Te=!1,le=new mt,Ue=new mt,He=new L,Be=new bt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function se(){return v===null?V:1}let I=n;function Ie(T,U){return t.getContext(T,U)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wl}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),I===null){let U="webgl2";if(I=Ie(U,T),I===null)throw Ie(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let te,ye,ce,Ne,_e,w,S,H,q,Q,Z,we,de,ve,$e,ie,be,Fe,Oe,Se,Qe,Ye,ut,D;function fe(){te=new Jp(I),te.init(),Ye=new C0(I,te),ye=new Xp(I,te,e,Ye),ce=new w0(I,te),ye.reverseDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),Ne=new em(I),_e=new f0,w=new R0(I,te,ce,_e,ye,Ye,Ne),S=new qp(x),H=new Kp(x),q=new od(I),ut=new Vp(I,q),Q=new Qp(I,q,Ne,ut),Z=new nm(I,Q,q,Ne),Oe=new tm(I,ye,w),ie=new Yp(_e),we=new d0(x,S,H,te,ye,ut,ie),de=new U0(x,_e),ve=new m0,$e=new M0(te),Fe=new Gp(x,S,H,ce,Z,p,l),be=new E0(x,Z,ye),D=new N0(I,Ne,ye,ce),Se=new Wp(I,te,Ne),Qe=new jp(I,te,Ne),Ne.programs=we.programs,x.capabilities=ye,x.extensions=te,x.properties=_e,x.renderLists=ve,x.shadowMap=be,x.state=ce,x.info=Ne}fe();let X=new il(x,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(G,j,!1))},this.getSize=function(T){return T.set(G,j)},this.setSize=function(T,U,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,j=U,t.width=Math.floor(T*V),t.height=Math.floor(U*V),k===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(G*V,j*V).floor()},this.setDrawingBufferSize=function(T,U,k){G=T,j=U,V=k,t.width=Math.floor(T*k),t.height=Math.floor(U*k),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,U,k,z){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,U,k,z),ce.viewport(P.copy(Me).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(xe)},this.setScissor=function(T,U,k,z){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,U,k,z),ce.scissor(B.copy(xe).multiplyScalar(V).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(T){ce.setScissorTest(Ge=T)},this.setOpaqueSort=function(T){he=T},this.setTransparentSort=function(T){ae=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(T=!0,U=!0,k=!0){let z=0;if(T){let N=!1;if(v!==null){let re=v.texture.format;N=re===Hl||re===Ol||re===Bl}if(N){let re=v.texture.type,me=re===kn||re===xi||re===Is||re===ji||re===Ul||re===Nl,Ae=Fe.getClearColor(),Re=Fe.getClearAlpha(),ke=Ae.r,We=Ae.g,Ce=Ae.b;me?(g[0]=ke,g[1]=We,g[2]=Ce,g[3]=Re,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=ke,_[1]=We,_[2]=Ce,_[3]=Re,I.clearBufferiv(I.COLOR,0,_))}else z|=I.COLOR_BUFFER_BIT}U&&(z|=I.DEPTH_BUFFER_BIT),k&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ve.dispose(),$e.dispose(),_e.dispose(),S.dispose(),H.dispose(),Z.dispose(),ut.dispose(),D.dispose(),we.dispose(),X.dispose(),X.removeEventListener("sessionstart",$l),X.removeEventListener("sessionend",Kl),ai.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=Ne.autoReset,U=be.enabled,k=be.autoUpdate,z=be.needsUpdate,N=be.type;fe(),Ne.autoReset=T,be.enabled=U,be.autoUpdate=k,be.needsUpdate=z,be.type=N}function pe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ve(T){let U=T.target;U.removeEventListener("dispose",Ve),Mt(U)}function Mt(T){Ft(T),_e.remove(T)}function Ft(T){let U=_e.get(T).programs;U!==void 0&&(U.forEach(function(k){we.releaseProgram(k)}),T.isShaderMaterial&&we.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,k,z,N,re){U===null&&(U=et);let me=N.isMesh&&N.matrixWorld.determinant()<0,Ae=nu(T,U,k,z,N);ce.setMaterial(z,me);let Re=k.index,ke=1;if(z.wireframe===!0){if(Re=Q.getWireframeAttribute(k),Re===void 0)return;ke=2}let We=k.drawRange,Ce=k.attributes.position,tt=We.start*ke,dt=(We.start+We.count)*ke;re!==null&&(tt=Math.max(tt,re.start*ke),dt=Math.min(dt,(re.start+re.count)*ke)),Re!==null?(tt=Math.max(tt,0),dt=Math.min(dt,Re.count)):Ce!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Ce.count));let ft=dt-tt;if(ft<0||ft===1/0)return;ut.setup(N,z,Ae,k,Re);let Gt,it=Se;if(Re!==null&&(Gt=q.get(Re),it=Qe,it.setIndex(Gt)),N.isMesh)z.wireframe===!0?(ce.setLineWidth(z.wireframeLinewidth*se()),it.setMode(I.LINES)):it.setMode(I.TRIANGLES);else if(N.isLine){let Le=z.linewidth;Le===void 0&&(Le=1),ce.setLineWidth(Le*se()),N.isLineSegments?it.setMode(I.LINES):N.isLineLoop?it.setMode(I.LINE_LOOP):it.setMode(I.LINE_STRIP)}else N.isPoints?it.setMode(I.POINTS):N.isSprite&&it.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)it.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))it.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Le=N._multiDrawStarts,Cn=N._multiDrawCounts,st=N._multiDrawCount,hn=Re?q.get(Re).bytesPerElement:1,Ri=_e.get(z).currentProgram.getUniforms();for(let Zt=0;Zt<st;Zt++)Ri.setValue(I,"_gl_DrawID",Zt),it.render(Le[Zt]/hn,Cn[Zt])}else if(N.isInstancedMesh)it.renderInstances(tt,ft,N.count);else if(k.isInstancedBufferGeometry){let Le=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Cn=Math.min(k.instanceCount,Le);it.renderInstances(tt,ft,Cn)}else it.render(tt,ft)};function ot(T,U,k){T.transparent===!0&&T.side===ht&&T.forceSinglePass===!1?(T.side=wt,T.needsUpdate=!0,Zs(T,U,k),T.side=ei,T.needsUpdate=!0,Zs(T,U,k),T.side=ht):Zs(T,U,k)}this.compile=function(T,U,k=null){k===null&&(k=T),m=$e.get(k),m.init(U),M.push(m),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),T!==k&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let z=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let re=N.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){let Ae=re[me];ot(Ae,k,N),z.add(Ae)}else ot(re,k,N),z.add(re)}),M.pop(),m=null,z},this.compileAsync=function(T,U,k=null){let z=this.compile(T,U,k);return new Promise(N=>{function re(){if(z.forEach(function(me){_e.get(me).currentProgram.isReady()&&z.delete(me)}),z.size===0){N(T);return}setTimeout(re,10)}te.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let cn=null;function Rn(T){cn&&cn(T)}function $l(){ai.stop()}function Kl(){ai.start()}let ai=new Rh;ai.setAnimationLoop(Rn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(T){cn=T,X.setAnimationLoop(T),T===null?ai.stop():ai.start()},X.addEventListener("sessionstart",$l),X.addEventListener("sessionend",Kl),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,v),m=$e.get(T,M.length),m.init(U),M.push(m),Ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Ue),Te=this.localClippingEnabled,ne=ie.init(this.clippingPlanes,Te),f=ve.get(T,y.length),f.init(),y.push(f),X.enabled===!0&&X.isPresenting===!0){let re=x.xr.getDepthSensingMesh();re!==null&&Mo(re,U,-1/0,x.sortObjects)}Mo(T,U,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(he,ae),J=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,J&&Fe.addToRenderList(f,T),this.info.render.frame++,ne===!0&&ie.beginShadows();let k=m.state.shadowsArray;be.render(k,T,U),ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=f.opaque,N=f.transmissive;if(m.setupLights(),U.isArrayCamera){let re=U.cameras;if(N.length>0)for(let me=0,Ae=re.length;me<Ae;me++){let Re=re[me];Ql(z,N,T,Re)}J&&Fe.render(T);for(let me=0,Ae=re.length;me<Ae;me++){let Re=re[me];Jl(f,T,Re,Re.viewport)}}else N.length>0&&Ql(z,N,T,U),J&&Fe.render(T),Jl(f,T,U);v!==null&&(w.updateMultisampleRenderTarget(v),w.updateRenderTargetMipmap(v)),T.isScene===!0&&T.onAfterRender(x,T,U),ut.resetDefaultState(),E=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],ne===!0&&ie.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function Mo(T,U,k,z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){z&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ue);let me=Z.update(T),Ae=T.material;Ae.visible&&f.push(T,me,Ae,k,Be.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let me=Z.update(T),Ae=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Be.copy(me.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(Ue)),Array.isArray(Ae)){let Re=me.groups;for(let ke=0,We=Re.length;ke<We;ke++){let Ce=Re[ke],tt=Ae[Ce.materialIndex];tt&&tt.visible&&f.push(T,me,tt,k,Be.z,Ce)}}else Ae.visible&&f.push(T,me,Ae,k,Be.z,null)}}let re=T.children;for(let me=0,Ae=re.length;me<Ae;me++)Mo(re[me],U,k,z)}function Jl(T,U,k,z){let N=T.opaque,re=T.transmissive,me=T.transparent;m.setupLightsView(k),ne===!0&&ie.setGlobalState(x.clippingPlanes,k),z&&ce.viewport(P.copy(z)),N.length>0&&qs(N,U,k),re.length>0&&qs(re,U,k),me.length>0&&qs(me,U,k),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ql(T,U,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new Ut(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?jt:kn,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let re=m.state.transmissionRenderTarget[z.id],me=z.viewport||P;re.setSize(me.z,me.w);let Ae=x.getRenderTarget();x.setRenderTarget(re),x.getClearColor(O),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),J&&Fe.render(k);let Re=x.toneMapping;x.toneMapping=jn;let ke=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),ne===!0&&ie.setGlobalState(x.clippingPlanes,z),qs(T,k,z),w.updateMultisampleRenderTarget(re),w.updateRenderTargetMipmap(re),te.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ce=0,tt=U.length;Ce<tt;Ce++){let dt=U[Ce],ft=dt.object,Gt=dt.geometry,it=dt.material,Le=dt.group;if(it.side===ht&&ft.layers.test(z.layers)){let Cn=it.side;it.side=wt,it.needsUpdate=!0,jl(ft,k,z,Gt,it,Le),it.side=Cn,it.needsUpdate=!0,We=!0}}We===!0&&(w.updateMultisampleRenderTarget(re),w.updateRenderTargetMipmap(re))}x.setRenderTarget(Ae),x.setClearColor(O,$),ke!==void 0&&(z.viewport=ke),x.toneMapping=Re}function qs(T,U,k){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,re=T.length;N<re;N++){let me=T[N],Ae=me.object,Re=me.geometry,ke=z===null?me.material:z,We=me.group;Ae.layers.test(k.layers)&&jl(Ae,U,k,Re,ke,We)}}function jl(T,U,k,z,N,re){T.onBeforeRender(x,U,k,z,N,re),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(x,U,k,z,T,re),N.transparent===!0&&N.side===ht&&N.forceSinglePass===!1?(N.side=wt,N.needsUpdate=!0,x.renderBufferDirect(k,U,z,N,T,re),N.side=ei,N.needsUpdate=!0,x.renderBufferDirect(k,U,z,N,T,re),N.side=ht):x.renderBufferDirect(k,U,z,N,T,re),T.onAfterRender(x,U,k,z,N,re)}function Zs(T,U,k){U.isScene!==!0&&(U=et);let z=_e.get(T),N=m.state.lights,re=m.state.shadowsArray,me=N.state.version,Ae=we.getParameters(T,N.state,re,U,k),Re=we.getProgramCacheKey(Ae),ke=z.programs;z.environment=T.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(T.isMeshStandardMaterial?H:S).get(T.envMap||z.environment),z.envMapRotation=z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",Ve),ke=new Map,z.programs=ke);let We=ke.get(Re);if(We!==void 0){if(z.currentProgram===We&&z.lightsStateVersion===me)return tc(T,Ae),We}else Ae.uniforms=we.getUniforms(T),T.onBeforeCompile(Ae,x),We=we.acquireProgram(Ae,Re),ke.set(Re,We),z.uniforms=Ae.uniforms;let Ce=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=ie.uniform),tc(T,Ae),z.needsLights=su(T),z.lightsStateVersion=me,z.needsLights&&(Ce.ambientLightColor.value=N.state.ambient,Ce.lightProbe.value=N.state.probe,Ce.directionalLights.value=N.state.directional,Ce.directionalLightShadows.value=N.state.directionalShadow,Ce.spotLights.value=N.state.spot,Ce.spotLightShadows.value=N.state.spotShadow,Ce.rectAreaLights.value=N.state.rectArea,Ce.ltc_1.value=N.state.rectAreaLTC1,Ce.ltc_2.value=N.state.rectAreaLTC2,Ce.pointLights.value=N.state.point,Ce.pointLightShadows.value=N.state.pointShadow,Ce.hemisphereLights.value=N.state.hemi,Ce.directionalShadowMap.value=N.state.directionalShadowMap,Ce.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ce.spotShadowMap.value=N.state.spotShadowMap,Ce.spotLightMatrix.value=N.state.spotLightMatrix,Ce.spotLightMap.value=N.state.spotLightMap,Ce.pointShadowMap.value=N.state.pointShadowMap,Ce.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=We,z.uniformsList=null,We}function ec(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=$i.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function tc(T,U){let k=_e.get(T);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function nu(T,U,k,z,N){U.isScene!==!0&&(U=et),w.resetTextureUnits();let re=U.fog,me=z.isMeshStandardMaterial?U.environment:null,Ae=v===null?x.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:ls,Re=(z.isMeshStandardMaterial?H:S).get(z.envMap||me),ke=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,We=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ce=!!k.morphAttributes.position,tt=!!k.morphAttributes.normal,dt=!!k.morphAttributes.color,ft=jn;z.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(ft=x.toneMapping);let Gt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,it=Gt!==void 0?Gt.length:0,Le=_e.get(z),Cn=m.state.lights;if(ne===!0&&(Te===!0||T!==b)){let nn=T===b&&z.id===E;ie.setState(z,T,nn)}let st=!1;z.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Cn.state.version||Le.outputColorSpace!==Ae||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==Re||z.fog===!0&&Le.fog!==re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ie.numPlanes||Le.numIntersection!==ie.numIntersection)||Le.vertexAlphas!==ke||Le.vertexTangents!==We||Le.morphTargets!==Ce||Le.morphNormals!==tt||Le.morphColors!==dt||Le.toneMapping!==ft||Le.morphTargetsCount!==it)&&(st=!0):(st=!0,Le.__version=z.version);let hn=Le.currentProgram;st===!0&&(hn=Zs(z,U,N));let Ri=!1,Zt=!1,ms=!1,pt=hn.getUniforms(),xn=Le.uniforms;if(ce.useProgram(hn.program)&&(Ri=!0,Zt=!0,ms=!0),z.id!==E&&(E=z.id,Zt=!0),Ri||b!==T){ce.buffers.depth.getReversed()?(le.copy(T.projectionMatrix),zu(le),Gu(le),pt.setValue(I,"projectionMatrix",le)):pt.setValue(I,"projectionMatrix",T.projectionMatrix),pt.setValue(I,"viewMatrix",T.matrixWorldInverse);let Xn=pt.map.cameraPosition;Xn!==void 0&&Xn.setValue(I,He.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&pt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&pt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Zt=!0,ms=!0)}if(N.isSkinnedMesh){pt.setOptional(I,N,"bindMatrix"),pt.setOptional(I,N,"bindMatrixInverse");let nn=N.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),pt.setValue(I,"boneTexture",nn.boneTexture,w))}N.isBatchedMesh&&(pt.setOptional(I,N,"batchingTexture"),pt.setValue(I,"batchingTexture",N._matricesTexture,w),pt.setOptional(I,N,"batchingIdTexture"),pt.setValue(I,"batchingIdTexture",N._indirectTexture,w),pt.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(I,"batchingColorTexture",N._colorsTexture,w));let gs=k.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&Oe.update(N,k,hn),(Zt||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,pt.setValue(I,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(xn.envMap.value=Re,xn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(xn.envMapIntensity.value=U.environmentIntensity),Zt&&(pt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&iu(xn,ms),re&&z.fog===!0&&de.refreshFogUniforms(xn,re),de.refreshMaterialUniforms(xn,z,V,j,m.state.transmissionRenderTarget[T.id]),$i.upload(I,ec(Le),xn,w)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&($i.upload(I,ec(Le),xn,w),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&pt.setValue(I,"center",N.center),pt.setValue(I,"modelViewMatrix",N.modelViewMatrix),pt.setValue(I,"normalMatrix",N.normalMatrix),pt.setValue(I,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let nn=z.uniformsGroups;for(let Xn=0,Yn=nn.length;Xn<Yn;Xn++){let nc=nn[Xn];D.update(nc,hn),D.bind(nc,hn)}}return hn}function iu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function su(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(T,U,k){_e.get(T.texture).__webglTexture=U,_e.get(T.depthTexture).__webglTexture=k;let z=_e.get(T);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let k=_e.get(T);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,k=0){v=T,A=U,R=k;let z=!0,N=null,re=!1,me=!1;if(T){let Re=_e.get(T);if(Re.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(I.FRAMEBUFFER,null),z=!1;else if(Re.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(Re.__hasExternalTextures)w.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ce=T.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&_e.has(Ce)&&(T.width!==Ce.image.width||T.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}let ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(me=!0);let We=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[U])?N=We[U][k]:N=We[U],re=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?N=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?N=We[k]:N=We,P.copy(T.viewport),B.copy(T.scissor),F=T.scissorTest}else P.copy(Me).multiplyScalar(V).floor(),B.copy(xe).multiplyScalar(V).floor(),F=Ge;if(ce.bindFramebuffer(I.FRAMEBUFFER,N)&&z&&ce.drawBuffers(T,N),ce.viewport(P),ce.scissor(B),ce.setScissorTest(F),re){let Re=_e.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Re.__webglTexture,k)}else if(me){let Re=_e.get(T.texture),ke=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.__webglTexture,k||0,ke)}E=-1},this.readRenderTargetPixels=function(T,U,k,z,N,re,me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Ae=Ae[me]),Ae){ce.bindFramebuffer(I.FRAMEBUFFER,Ae);try{let Re=T.texture,ke=Re.format,We=Re.type;if(!ye.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-z&&k>=0&&k<=T.height-N&&I.readPixels(U,k,z,N,Ye.convert(ke),Ye.convert(We),re)}finally{let Re=v!==null?_e.get(v).__webglFramebuffer:null;ce.bindFramebuffer(I.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,U,k,z,N,re,me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Ae=Ae[me]),Ae){let Re=T.texture,ke=Re.format,We=Re.type;if(!ye.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-z&&k>=0&&k<=T.height-N){ce.bindFramebuffer(I.FRAMEBUFFER,Ae);let Ce=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ce),I.bufferData(I.PIXEL_PACK_BUFFER,re.byteLength,I.STREAM_READ),I.readPixels(U,k,z,N,Ye.convert(ke),Ye.convert(We),0);let tt=v!==null?_e.get(v).__webglFramebuffer:null;ce.bindFramebuffer(I.FRAMEBUFFER,tt);let dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ku(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ce),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,re),I.deleteBuffer(Ce),I.deleteSync(dt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,k=0){T.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let z=Math.pow(2,-k),N=Math.floor(T.image.width*z),re=Math.floor(T.image.height*z),me=U!==null?U.x:0,Ae=U!==null?U.y:0;w.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,me,Ae,N,re),ce.unbindTexture()},this.copyTextureToTexture=function(T,U,k=null,z=null,N=0){T.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,k=null);let re,me,Ae,Re,ke,We,Ce,tt,dt,ft=T.isCompressedTexture?T.mipmaps[N]:T.image;k!==null?(re=k.max.x-k.min.x,me=k.max.y-k.min.y,Ae=k.isBox3?k.max.z-k.min.z:1,Re=k.min.x,ke=k.min.y,We=k.isBox3?k.min.z:0):(re=ft.width,me=ft.height,Ae=ft.depth||1,Re=0,ke=0,We=0),z!==null?(Ce=z.x,tt=z.y,dt=z.z):(Ce=0,tt=0,dt=0);let Gt=Ye.convert(U.format),it=Ye.convert(U.type),Le;U.isData3DTexture?(w.setTexture3D(U,0),Le=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Le=I.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Le=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let Cn=I.getParameter(I.UNPACK_ROW_LENGTH),st=I.getParameter(I.UNPACK_IMAGE_HEIGHT),hn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ri=I.getParameter(I.UNPACK_SKIP_ROWS),Zt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Re),I.pixelStorei(I.UNPACK_SKIP_ROWS,ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,We);let ms=T.isDataArrayTexture||T.isData3DTexture,pt=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let xn=_e.get(T),gs=_e.get(U),nn=_e.get(xn.__renderTarget),Xn=_e.get(gs.__renderTarget);ce.bindFramebuffer(I.READ_FRAMEBUFFER,nn.__webglFramebuffer),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Yn=0;Yn<Ae;Yn++)ms&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,N,We+Yn),T.isDepthTexture?(pt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,N,dt+Yn),I.blitFramebuffer(Re,ke,re,me,Ce,tt,re,me,I.DEPTH_BUFFER_BIT,I.NEAREST)):pt?I.copyTexSubImage3D(Le,N,Ce,tt,dt+Yn,Re,ke,re,me):I.copyTexSubImage2D(Le,N,Ce,tt,dt+Yn,Re,ke,re,me);ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else pt?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Le,N,Ce,tt,dt,re,me,Ae,Gt,it,ft.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Le,N,Ce,tt,dt,re,me,Ae,Gt,ft.data):I.texSubImage3D(Le,N,Ce,tt,dt,re,me,Ae,Gt,it,ft):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,N,Ce,tt,re,me,Gt,it,ft.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,N,Ce,tt,ft.width,ft.height,Gt,ft.data):I.texSubImage2D(I.TEXTURE_2D,N,Ce,tt,re,me,Gt,it,ft);I.pixelStorei(I.UNPACK_ROW_LENGTH,Cn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,st),I.pixelStorei(I.UNPACK_SKIP_PIXELS,hn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ri),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt),N===0&&U.generateMipmaps&&I.generateMipmap(Le),ce.unbindTexture()},this.copyTextureToTexture3D=function(T,U,k=null,z=null,N=0){return T.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,k,z,N)},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){A=0,R=0,v=null,ce.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}},Or=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ss=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var rs=class extends Xt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Jt,h=Jt,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vi=new mt,nh=new mt,gr=[],ih=new zn,F0=new mt,bs=new oe,Ss=new yi,_t=class extends oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,F0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),ih.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Ss.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vi),nh.multiplyMatrices(n,Vi),bs.matrixWorld=nh,bs.raycast(e,gr);for(let o=0,a=gr.length;o<a;o++){let l=gr[o];l.instanceId=r,l.object=this,t.push(l)}gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(i*this.count),i,this.count,Fl,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pn=class extends Xt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new W:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,i=[],r=[],o=[],a=new L,l=new mt;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Pt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Pt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ds=class extends on{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new W){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends Ds{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gl(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var _r=new L,Qo=new Gl,jo=new Gl,ea=new Gl,rl=class extends on{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(_r.subVectors(i[0],i[1]).add(i[0]),c=_r);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(_r.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=_r),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),Qo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,f),jo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,f),ea.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,f)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),jo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ea.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Qo.calc(l),jo.calc(l),ea.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function B0(s,e){let t=1-s;return t*t*e}function O0(s,e){return 2*(1-s)*s*e}function H0(s,e){return s*s*e}function As(s,e,t,n){return B0(s,e)+O0(s,t)+H0(s,n)}function k0(s,e){let t=1-s;return t*t*t*e}function z0(s,e){let t=1-s;return 3*t*t*s*e}function G0(s,e){return 3*(1-s)*s*s*e}function V0(s,e){return s*s*s*e}function Rs(s,e,t,n,i){return k0(s,e)+z0(s,t)+G0(s,n)+V0(s,i)}var Hr=class extends on{constructor(e=new W,t=new W,n=new W,i=new W){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new W){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,i.x,r.x,o.x,a.x),Rs(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends on{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,i.x,r.x,o.x,a.x),Rs(e,i.y,r.y,o.y,a.y),Rs(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kr=class extends on{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends on{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends on{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(As(e,i.x,r.x,o.x),As(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends on{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(As(e,i.x,r.x,o.x),As(e,i.y,r.y,o.y),As(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new W){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(sh(a,l.x,c.x,h.x,u.x),sh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new W().fromArray(i))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:rl,CubicBezierCurve:Hr,CubicBezierCurve3:ol,EllipseCurve:Ds,LineCurve:kr,LineCurve3:al,QuadraticBezierCurve:zr,QuadraticBezierCurve3:ll,SplineCurve:Gr}),hl=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new cl[i.type]().fromJSON(i))}return this}},Us=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new kr(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new zr(this.currentPoint.clone(),new W(e,t),new W(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Hr(this.currentPoint.clone(),new W(e,t),new W(n,i),new W(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Ds(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},an=class s extends At{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Pt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,d=new W,p=new L,g=new L,_=new L,f=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-f,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=t;y++){let M=n+y*h*i,x=Math.sin(M),C=Math.cos(M);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*x,u.y=e[A].y,u.z=e[A].x*C,o.push(u.x,u.y,u.z),d.x=y/t,d.y=A/(e.length-1),a.push(d.x,d.y);let R=l[3*A+0]*x,v=l[3*A+1],E=l[3*A+0]*C;c.push(R,v,E)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let x=M+y*e.length,C=x,A=x+e.length,R=x+e.length+1,v=x+1;r.push(C,A,v),r.push(R,v,A)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ns=class s extends an{constructor(e=1,t=1,n=4,i=8){let r=new Us;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Vr=class s extends At{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new W;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nt=class s extends At{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],f=n/2,m=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(p,2));function y(){let x=new L,C=new L,A=0,R=(t-e)/n;for(let v=0;v<=r;v++){let E=[],b=v/r,P=b*(t-e)+e;for(let B=0;B<=i;B++){let F=B/i,O=F*l+a,$=Math.sin(O),G=Math.cos(O);C.x=P*$,C.y=-b*n+f,C.z=P*G,u.push(C.x,C.y,C.z),x.set($,R,G).normalize(),d.push(x.x,x.y,x.z),p.push(F,1-b),E.push(g++)}_.push(E)}for(let v=0;v<i;v++)for(let E=0;E<r;E++){let b=_[E][v],P=_[E+1][v],B=_[E+1][v+1],F=_[E][v+1];(e>0||E!==0)&&(h.push(b,P,F),A+=3),(t>0||E!==r-1)&&(h.push(P,B,F),A+=3)}c.addGroup(m,A,0),m+=A}function M(x){let C=g,A=new W,R=new L,v=0,E=x===!0?e:t,b=x===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,f*b,0),d.push(0,b,0),p.push(.5,.5),g++;let P=g;for(let B=0;B<=i;B++){let O=B/i*l+a,$=Math.cos(O),G=Math.sin(O);R.x=E*G,R.y=f*b,R.z=E*$,u.push(R.x,R.y,R.z),d.push(0,b,0),A.x=$*.5+.5,A.y=G*.5*b+.5,p.push(A.x,A.y),g++}for(let B=0;B<i;B++){let F=C+B,O=P+B;x===!0?h.push(O,O+1,F):h.push(O+1,O,F),v+=3}c.addGroup(m,v,x===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class s extends nt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ul=class s extends At{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new L,x=new L,C=new L;for(let A=0;A<t.length;A+=3)p(t[A+0],M),p(t[A+1],x),p(t[A+2],C),l(M,x,C,y)}function l(y,M,x,C){let A=C+1,R=[];for(let v=0;v<=A;v++){R[v]=[];let E=y.clone().lerp(x,v/A),b=M.clone().lerp(x,v/A),P=A-v;for(let B=0;B<=P;B++)B===0&&v===A?R[v][B]=E:R[v][B]=E.clone().lerp(b,B/P)}for(let v=0;v<A;v++)for(let E=0;E<2*(A-v)-1;E++){let b=Math.floor(E/2);E%2===0?(d(R[v][b+1]),d(R[v+1][b]),d(R[v][b])):(d(R[v][b+1]),d(R[v+1][b+1]),d(R[v+1][b]))}}function c(y){let M=new L;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(y),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let x=f(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;o.push(x,1-C)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],x=o[y+2],C=o[y+4],A=Math.max(M,x,C),R=Math.min(M,x,C);A>.9&&R<.1&&(M<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,M){let x=y*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){let y=new L,M=new L,x=new L,C=new L,A=new W,R=new W,v=new W;for(let E=0,b=0;E<r.length;E+=9,b+=6){y.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),A.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),v.set(o[b+4],o[b+5]),C.copy(y).add(M).add(x).divideScalar(3);let P=f(C);_(A,b+0,y,P),_(R,b+2,M,P),_(v,b+4,x,P)}}function _(y,M,x,C){C<0&&y.x===1&&(o[M]=y.x-1),x.x===0&&x.z===0&&(o[M]=C/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Tn=class extends Us{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Us().fromJSON(i))}return this}},W0={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Dh(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=$0(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Fs(r,o,t,a,l,p,0),o}};function Dh(s,e,t,n,i){let r,o;if(i===og(s,e,t,n)>0)for(r=e;r<t;r+=n)o=rh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=rh(r,s[r],s[r+1],o);return o&&jr(o,o.next)&&(Os(o),o=o.next),o}function bi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(jr(t,t.next)||yt(t.prev,t,t.next)===0)){if(Os(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fs(s,e,t,n,i,r,o){if(!s)return;!o&&r&&eg(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Y0(s,n,i,r):X0(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Os(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=q0(bi(s),e,t),Fs(s,e,t,n,i,r,2)):o===2&&Z0(s,e,t,n,i,r):Fs(bi(s),e,t,n,i,r,1);break}}}function X0(s){let e=s.prev,t=s,n=s.next;if(yt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Xi(i,a,r,l,o,c,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Y0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(yt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,m=dl(p,g,e,t,n),y=dl(_,f,e,t,n),M=s.prevZ,x=s.nextZ;for(;M&&M.z>=m&&x&&x.z<=y;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=f&&M!==i&&M!==o&&Xi(a,h,l,u,c,d,M.x,M.y)&&yt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==i&&x!==o&&Xi(a,h,l,u,c,d,x.x,x.y)&&yt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=f&&M!==i&&M!==o&&Xi(a,h,l,u,c,d,M.x,M.y)&&yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==i&&x!==o&&Xi(a,h,l,u,c,d,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function q0(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!jr(i,r)&&Uh(i,n,n.next,r)&&Bs(i,r)&&Bs(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Os(n),Os(n.next),n=s=r),n=n.next}while(n!==s);return bi(n)}function Z0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ig(o,a)){let l=Nh(o,a);o=bi(o,o.next),l=bi(l,l.next),Fs(o,e,t,n,i,r,0),Fs(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function $0(s,e,t,n){let i=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Dh(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(ng(c));for(i.sort(K0),r=0;r<i.length;r++)t=J0(i[r],t);return t}function K0(s,e){return s.x-e.x}function J0(s,e){let t=Q0(s,e);if(!t)return e;let n=Nh(t,s);return bi(n,n.next),bi(t,t.next)}function Q0(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Xi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Bs(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&j0(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function j0(s,e){return yt(s.prev,s,e.prev)<0&&yt(e.next,s,s.next)<0}function eg(s,e,t,n){let i=s;do i.z===0&&(i.z=dl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,tg(i)}function tg(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function dl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ng(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Xi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ig(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!sg(s,e)&&(Bs(s,e)&&Bs(e,s)&&rg(s,e)&&(yt(s.prev,s,e.prev)||yt(s,e.prev,e))||jr(s,e)&&yt(s.prev,s,s.next)>0&&yt(e.prev,e,e.next)>0)}function yt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function jr(s,e){return s.x===e.x&&s.y===e.y}function Uh(s,e,t,n){let i=xr(yt(s,e,t)),r=xr(yt(s,e,n)),o=xr(yt(t,n,s)),a=xr(yt(t,n,e));return!!(i!==r&&o!==a||i===0&&vr(s,t,e)||r===0&&vr(s,n,e)||o===0&&vr(t,s,n)||a===0&&vr(t,e,n))}function vr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function xr(s){return s>0?1:s<0?-1:0}function sg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Uh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Bs(s,e){return yt(s.prev,s,s.next)<0?yt(s,e,s.next)>=0&&yt(s,s.prev,e)>=0:yt(s,e,s.prev)<0||yt(s,s.next,e)<0}function rg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Nh(s,e){let t=new fl(s.i,s.x,s.y),n=new fl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rh(s,e,t,n){let i=new fl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Os(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function fl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function og(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Cs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];oh(e),ah(n,e);let o=e.length;t.forEach(oh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,ah(n,t[l]);let a=W0.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function oh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ah(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Vn=class s extends At{constructor(e=new Tn([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ag,M,x=!1,C,A,R,v;m&&(M=m.getSpacedPoints(h),x=!0,d=!1,C=m.computeFrenetFrames(h,!1),A=new L,R=new L,v=new L),d||(f=0,p=0,g=0,_=0);let E=a.extractPoints(c),b=E.shape,P=E.holes;if(!Cs.isClockWise(b)){b=b.reverse();for(let J=0,se=P.length;J<se;J++){let I=P[J];Cs.isClockWise(I)&&(P[J]=I.reverse())}}let F=Cs.triangulateShape(b,P),O=b;for(let J=0,se=P.length;J<se;J++){let I=P[J];b=b.concat(I)}function $(J,se,I){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(se,I)}let G=b.length,j=F.length;function V(J,se,I){let Ie,te,ye,ce=J.x-se.x,Ne=J.y-se.y,_e=I.x-J.x,w=I.y-J.y,S=ce*ce+Ne*Ne,H=ce*w-Ne*_e;if(Math.abs(H)>Number.EPSILON){let q=Math.sqrt(S),Q=Math.sqrt(_e*_e+w*w),Z=se.x-Ne/q,we=se.y+ce/q,de=I.x-w/Q,ve=I.y+_e/Q,$e=((de-Z)*w-(ve-we)*_e)/(ce*w-Ne*_e);Ie=Z+ce*$e-J.x,te=we+Ne*$e-J.y;let ie=Ie*Ie+te*te;if(ie<=2)return new W(Ie,te);ye=Math.sqrt(ie/2)}else{let q=!1;ce>Number.EPSILON?_e>Number.EPSILON&&(q=!0):ce<-Number.EPSILON?_e<-Number.EPSILON&&(q=!0):Math.sign(Ne)===Math.sign(w)&&(q=!0),q?(Ie=-Ne,te=ce,ye=Math.sqrt(S)):(Ie=ce,te=Ne,ye=Math.sqrt(S/2))}return new W(Ie/ye,te/ye)}let he=[];for(let J=0,se=O.length,I=se-1,Ie=J+1;J<se;J++,I++,Ie++)I===se&&(I=0),Ie===se&&(Ie=0),he[J]=V(O[J],O[I],O[Ie]);let ae=[],Me,xe=he.concat();for(let J=0,se=P.length;J<se;J++){let I=P[J];Me=[];for(let Ie=0,te=I.length,ye=te-1,ce=Ie+1;Ie<te;Ie++,ye++,ce++)ye===te&&(ye=0),ce===te&&(ce=0),Me[Ie]=V(I[Ie],I[ye],I[ce]);ae.push(Me),xe=xe.concat(Me)}for(let J=0;J<f;J++){let se=J/f,I=p*Math.cos(se*Math.PI/2),Ie=g*Math.sin(se*Math.PI/2)+_;for(let te=0,ye=O.length;te<ye;te++){let ce=$(O[te],he[te],Ie);le(ce.x,ce.y,-I)}for(let te=0,ye=P.length;te<ye;te++){let ce=P[te];Me=ae[te];for(let Ne=0,_e=ce.length;Ne<_e;Ne++){let w=$(ce[Ne],Me[Ne],Ie);le(w.x,w.y,-I)}}}let Ge=g+_;for(let J=0;J<G;J++){let se=d?$(b[J],xe[J],Ge):b[J];x?(R.copy(C.normals[0]).multiplyScalar(se.x),A.copy(C.binormals[0]).multiplyScalar(se.y),v.copy(M[0]).add(R).add(A),le(v.x,v.y,v.z)):le(se.x,se.y,0)}for(let J=1;J<=h;J++)for(let se=0;se<G;se++){let I=d?$(b[se],xe[se],Ge):b[se];x?(R.copy(C.normals[J]).multiplyScalar(I.x),A.copy(C.binormals[J]).multiplyScalar(I.y),v.copy(M[J]).add(R).add(A),le(v.x,v.y,v.z)):le(I.x,I.y,u/h*J)}for(let J=f-1;J>=0;J--){let se=J/f,I=p*Math.cos(se*Math.PI/2),Ie=g*Math.sin(se*Math.PI/2)+_;for(let te=0,ye=O.length;te<ye;te++){let ce=$(O[te],he[te],Ie);le(ce.x,ce.y,u+I)}for(let te=0,ye=P.length;te<ye;te++){let ce=P[te];Me=ae[te];for(let Ne=0,_e=ce.length;Ne<_e;Ne++){let w=$(ce[Ne],Me[Ne],Ie);x?le(w.x,w.y+M[h-1].y,M[h-1].x+I):le(w.x,w.y,u+I)}}}Y(),ne();function Y(){let J=i.length/3;if(d){let se=0,I=G*se;for(let Ie=0;Ie<j;Ie++){let te=F[Ie];Ue(te[2]+I,te[1]+I,te[0]+I)}se=h+f*2,I=G*se;for(let Ie=0;Ie<j;Ie++){let te=F[Ie];Ue(te[0]+I,te[1]+I,te[2]+I)}}else{for(let se=0;se<j;se++){let I=F[se];Ue(I[2],I[1],I[0])}for(let se=0;se<j;se++){let I=F[se];Ue(I[0]+G*h,I[1]+G*h,I[2]+G*h)}}n.addGroup(J,i.length/3-J,0)}function ne(){let J=i.length/3,se=0;Te(O,se),se+=O.length;for(let I=0,Ie=P.length;I<Ie;I++){let te=P[I];Te(te,se),se+=te.length}n.addGroup(J,i.length/3-J,1)}function Te(J,se){let I=J.length;for(;--I>=0;){let Ie=I,te=I-1;te<0&&(te=J.length-1);for(let ye=0,ce=h+f*2;ye<ce;ye++){let Ne=G*ye,_e=G*(ye+1),w=se+Ie+Ne,S=se+te+Ne,H=se+te+_e,q=se+Ie+_e;He(w,S,H,q)}}}function le(J,se,I){l.push(J),l.push(se),l.push(I)}function Ue(J,se,I){Be(J),Be(se),Be(I);let Ie=i.length/3,te=y.generateTopUV(n,i,Ie-3,Ie-2,Ie-1);et(te[0]),et(te[1]),et(te[2])}function He(J,se,I,Ie){Be(J),Be(se),Be(Ie),Be(se),Be(I),Be(Ie);let te=i.length/3,ye=y.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);et(ye[0]),et(ye[1]),et(ye[3]),et(ye[1]),et(ye[2]),et(ye[3])}function Be(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function et(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new cl[i.type]().fromJSON(i)),new s(n,e.options)}},ag={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new W(r,o),new W(a,l),new W(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],p=e[i*3+1],g=e[i*3+2],_=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new W(o,1-l),new W(c,1-u),new W(d,1-g),new W(_,1-m)]:[new W(a,1-l),new W(h,1-u),new W(p,1-g),new W(f,1-m)]}};function lg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var os=class s extends ul{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Si=class s extends At{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,p=new L,g=new W;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){let m=r+f/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let f=_*(n+1);for(let m=0;m<n;m++){let y=m+f,M=y,x=y+n+1,C=y+n+2,A=y+1;a.push(M,x,A),a.push(x,C,A)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var mn=class s extends At{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,p=[],g=[],_=[],f=[];for(let m=0;m<=n;m++){let y=[],M=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let A=C/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(A+x,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let M=h[m][y+1],x=h[m][y],C=h[m+1][y],A=h[m+1][y+1];(m!==0||o>0)&&p.push(M,x,A),(m!==n-1||l<Math.PI)&&p.push(x,C,A)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ii=class s extends At{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let _=g/i*r,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let _=(i+1)*p+g-1,f=(i+1)*(p-1)+g-1,m=(i+1)*(p-1)+g,y=(i+1)*p+g;o.push(_,f,y),o.push(f,m,y)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wr=class extends lt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ze=class extends Mi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},si=class extends ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function yr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function cg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var as=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends as{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:r=e,a=2*t-n;break;case lc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:o=e,l=2*n-t;break;case lc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,y=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-p)*f+(1.5+p)*_+.5*g,x=p*f-p*_;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+y*o[c+C]+M*o[l+C]+x*o[u+C];return r}},ml=class extends as{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},gl=class extends as{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&cg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===So,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ka;var Ei=class extends gn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=wr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends gn{};_l.prototype.ValueTypeName="color";var vl=class extends gn{};vl.prototype.ValueTypeName="number";var xl=class extends as{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xr=class extends gn{InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends gn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=wr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends gn{};yl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},hg=new Ml,bl=class{constructor(e){this.manager=e!==void 0?e:hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends at{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qr=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ta=new mt,lh=new L,ch=new L,Sl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(lh),ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ch),t.updateMatrixWorld(),ta.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var El=class extends Sl{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new El}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=hh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function hh(){return performance.now()}var Vl="\\[\\]\\.:\\/",ug=new RegExp("["+Vl+"]","g"),Wl="[^"+Vl+"]",dg="[^"+Vl.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",Wl),pg=/(WCOD+)?/.source.replace("WCOD",dg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),_g=new RegExp("^"+fg+pg+mg+gg+"$"),vg=["material","materials","bones","map"],Tl=class{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Tl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ag=new Float32Array(1);var $r=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);var eo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var en=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},xg=new ns(-1,1,1,-1,0,1),Xl=class extends At{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},yg=new Xl,oi=class{constructor(e){this._mesh=new oe(yg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var to=class extends en{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ri.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new oi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var zs=class extends en{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},no=class extends en{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var io=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new to(eo),this.copyPass.material.blending=Sn,this.clock=new Zr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zs!==void 0&&(o instanceof zs?n=!0:o instanceof no&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var so=class extends en{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ee}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Fh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var us=class s extends en{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new W(e.x,e.y):new W(256,256),this.clearColor=new ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(r,o,{type:jt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ut(r,o,{type:jt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Ut(r,o,{type:jt});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Fh;this.highPassUniforms=ri.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new W(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=eo;this.copyUniforms=ri.clone(h.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Lt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ee,this.oldClearAlpha=1,this.basic=new gt,this.fsQuad=new oi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new W(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};us.BlurDirectionX=new W(1,0);us.BlurDirectionY=new W(0,1);var Bh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ro=class extends en{constructor(){super();let e=Bh;this.uniforms=ri.clone(e.uniforms),this.material=new Wr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new oi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Il?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ks&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wn=[{id:"stadium",skyTop:new ee("#0c4a6e"),skyMid:new ee("#0284c7"),skyBot:new ee("#fde68a"),fog:new ee("#7dd3fc"),tileA:new ee("#cbd5e1"),tileB:new ee("#94a3b8"),railA:new ee("#fbbf24"),railB:new ee("#06b6d4"),arch:new ee("#f59e0b"),accent:"#fbbf24",sunColor:"#fff4e0",sunIntensity:2.5,sunElevDeg:48,hemiSky:"#e0f2fe",hemiGround:"#64748b",hemiIntensity:.65,rimColor:"#9fd8ff",rimIntensity:1.25,fogDensity:.0017,exposure:1},{id:"temple",skyTop:new ee("#431407"),skyMid:new ee("#c2410c"),skyBot:new ee("#fed7aa"),fog:new ee("#fdba74"),tileA:new ee("#fde68a"),tileB:new ee("#d97706"),railA:new ee("#f59e0b"),railB:new ee("#14b8a6"),arch:new ee("#fbbf24"),accent:"#f97316",sunColor:"#ffd2a1",sunIntensity:2.2,sunElevDeg:28,hemiSky:"#ffc58a",hemiGround:"#5b3a1e",hemiIntensity:.62,rimColor:"#ffb36b",rimIntensity:1.05,fogDensity:.0021,exposure:1.02},{id:"metro",skyTop:new ee("#0f172a"),skyMid:new ee("#312e81"),skyBot:new ee("#38bdf8"),fog:new ee("#1e293b"),tileA:new ee("#94a3b8"),tileB:new ee("#64748b"),railA:new ee("#22d3ee"),railB:new ee("#ec4899"),arch:new ee("#22d3ee"),accent:"#22d3ee",sunColor:"#b9c8ff",sunIntensity:1.15,sunElevDeg:34,hemiSky:"#3b3f8f",hemiGround:"#0b1020",hemiIntensity:.7,rimColor:"#ff4fd8",rimIntensity:1.4,fogDensity:.0015,exposure:1.1},{id:"crown",skyTop:new ee("#1e1b4b"),skyMid:new ee("#b91c1c"),skyBot:new ee("#fde047"),fog:new ee("#fca5a5"),tileA:new ee("#fef3c7"),tileB:new ee("#eab308"),railA:new ee("#fbbf24"),railB:new ee("#ef4444"),arch:new ee("#fbbf24"),accent:"#fbbf24",sunColor:"#ffe08a",sunIntensity:2.55,sunElevDeg:38,hemiSky:"#fde68a",hemiGround:"#1e1b4b",hemiIntensity:.68,rimColor:"#fbbf24",rimIntensity:1.45,fogDensity:.0018,exposure:1.04}],Oh={foundry:0,skyline:1,storm:2,orbital:3};function Yl(s,e,t){let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}function ql(s,e="auto",t=450){if(e&&e!=="auto"&&Oh[e]!==void 0){let a=Oh[e];return{idx:a,nextIdx:a,blend:0,zone:wn[a],nextZone:wn[a]}}let n=Math.max(0,Math.min(100,s/Math.max(50,t)*100)),i=0,r=0,o=0;return n<25?(i=0,r=1,o=Yl(20,25,n)):n<50?(i=1,r=2,o=Yl(45,50,n)):n<75?(i=2,r=3,o=Yl(70,75,n)):(i=3,r=3,o=0),{idx:i,nextIdx:r,blend:o,zone:wn[i],nextZone:wn[r]}}function Hh(s){let e=new ss,t=new mn(24,16,12),n=new lt({side:wt,uniforms:{uTop:{value:s.skyTop.clone()},uMid:{value:s.skyMid.clone()},uBot:{value:s.skyBot.clone()}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBot; varying vec3 vD;
      void main(){
        float h = clamp(vD.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBot, uMid, smoothstep(0.32, 0.58, h));
        col = mix(col, uTop, smoothstep(0.58, 0.94, h));
        gl_FragColor = vec4(col * 1.15, 1.0);
      }
    `});e.add(new oe(t,n));let i=new oe(new mn(2.2,8,8),new gt({color:new ee(s.sunColor).multiplyScalar(6.5)}));i.position.set(8,12,-12),e.add(i);let r=new Yt(8,2.5),o=new gt({color:new ee(s.rimColor||"#ffffff").multiplyScalar(2.4),side:ht}),a=new oe(r,o);a.position.set(-14,7,2),a.lookAt(0,0,0);let l=new oe(r,o);return l.position.set(14,7,2),l.lookAt(0,0,0),e.add(a,l),e}function kh(){let s=new mn(460,32,24),e={uTopColor:{value:wn[0].skyTop.clone()},uMidColor:{value:wn[0].skyMid.clone()},uBotColor:{value:wn[0].skyBot.clone()},uSunDir:{value:new L(.32,.44,-.84).normalize()}},t=new lt({side:wt,depthWrite:!1,fog:!1,uniforms:e,vertexShader:`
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
    `}),n=new oe(s,t);return n.frustumCulled=!1,{mesh:n,uniforms:e}}var wi={uCurveOrigin:{value:new L(0,0,0)},uCurveAmount:{value:32e-5},uCurveBend:{value:12e-5},uFarCurveScale:{value:.3}},Gs=`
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
`;function Ws(s){s.uniforms.uCurveOrigin=wi.uCurveOrigin,s.uniforms.uCurveAmount=wi.uCurveAmount,s.uniforms.uCurveBend=wi.uCurveBend,s.uniforms.uFarCurveScale=wi.uFarCurveScale}function Pe(s,e="curved_v7",t=null){return s.customProgramCacheKey=()=>e,s.onBeforeCompile=(n,i)=>{Ws(n),typeof t=="function"&&t(n,i);let r=Gs+n.vertexShader.replace("#include <project_vertex>",Vs);r=r.replace("#include <worldpos_vertex>",`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
        vec4 worldPosition = curveWorld;
      #endif`),n.vertexShader=r},s}function ds(s=null,e="curved_depth_v7"){let t=new Ls({depthPacking:kl});return Pe(t,e,s)}function zh(){let s=document.createElement("canvas");s.width=512,s.height=512;let e=s.getContext("2d"),t=e.createLinearGradient(0,0,512,0);t.addColorStop(0,"#1e293b"),t.addColorStop(.5,"#334155"),t.addColorStop(1,"#1e293b"),e.fillStyle=t,e.fillRect(0,0,512,512);let n=4219;for(let o=0;o<3600;o++){n=n*1664525+1013904223>>>0;let a=n&511,l=n>>>9&511,c=n>>>18&1;e.fillStyle=c?"rgba(255,255,255,0.065)":"rgba(2,6,23,0.14)",e.fillRect(a,l,2,2)}e.fillStyle="rgba(15, 23, 42, 0.35)";for(let o=0;o<512;o+=128)e.fillRect(0,o,512,4),e.fillStyle="rgba(255, 255, 255, 0.08)",e.fillRect(0,o+4,512,2),e.fillStyle="rgba(15, 23, 42, 0.35)";e.fillStyle="rgba(248, 250, 252, 0.52)";let i=[102,205,307,410];for(let o=0;o<i.length;o++){let a=i[o];for(let l=18;l<512;l+=128)e.fillRect(a-3,l,6,72)}e.fillStyle="rgba(251, 191, 36, 0.82)",e.fillRect(10,0,10,512),e.fillRect(492,0,10,512);let r=new pn(s);return r.wrapS=Ht,r.wrapT=Ht,r.colorSpace=xt,r.anisotropy=4,r}function Gh(){let s=document.createElement("canvas");s.width=256,s.height=256;let e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#94a3b8"),t.addColorStop(.5,"#cbd5e1"),t.addColorStop(1,"#64748b"),e.fillStyle=t,e.fillRect(0,0,256,256);for(let i=0;i<256;i+=4)e.fillStyle=i%8===0?"rgba(255,255,255,0.10)":"rgba(15,23,42,0.08)",e.fillRect(0,i,256,2);e.strokeStyle="rgba(15, 23, 42, 0.35)",e.lineWidth=4,e.strokeRect(6,6,244,244),e.fillStyle="#334155",[20,236].forEach(i=>{[20,128,236].forEach(r=>{e.beginPath(),e.arc(i,r,5,0,Math.PI*2),e.fill()})});let n=new pn(s);return n.wrapS=Ht,n.wrapT=Ht,n.colorSpace=xt,n}function Vh(){let s=document.createElement("canvas");s.width=256,s.height=256;let e=s.getContext("2d");e.fillStyle="#78716c",e.fillRect(0,0,256,256);let t=9187;for(let i=0;i<1600;i++){t=t*1664525+1013904223>>>0;let r=t&255,o=t>>>8&255,a=2+(t>>>16&5);e.fillStyle=t>>>20&1?"rgba(214, 211, 209, 0.18)":"rgba(41, 37, 36, 0.25)",e.fillRect(r,o,a,a)}e.strokeStyle="rgba(28, 25, 23, 0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(20,40),e.lineTo(110,95),e.lineTo(190,60),e.moveTo(40,180),e.lineTo(140,145),e.lineTo(230,210),e.stroke();let n=new pn(s);return n.wrapS=Ht,n.wrapT=Ht,n.colorSpace=xt,n}function Wh(){return lo("#fbbf24","#18181b")}function Zl(){let s=document.createElement("canvas");s.width=256,s.height=256;let e=s.getContext("2d");e.fillStyle="#082f49",e.fillRect(0,0,256,256);for(let n=30;n<256;n+=76)e.fillStyle="#22d3ee",e.beginPath(),e.moveTo(28,n+48),e.lineTo(128,n),e.lineTo(228,n+48),e.lineTo(200,n+66),e.lineTo(128,n+30),e.lineTo(56,n+66),e.closePath(),e.fill();let t=new pn(s);return t.wrapS=Ht,t.wrapT=Ht,t.colorSpace=xt,t}function Xh(){let s=document.createElement("canvas");s.width=256,s.height=64;let e=s.getContext("2d"),t=32;for(let i=0;i<2;i++)for(let r=0;r<8;r++)e.fillStyle=(r+i)%2===0?"#0f172a":"#ffffff",e.fillRect(r*t,i*t,t,t);let n=new pn(s);return n.colorSpace=xt,n}function lo(s="#ffffff",e="#ff3b7f"){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle=s,n.fillRect(0,0,256,256),n.fillStyle=e;for(let r=-256;r<512;r+=64)n.beginPath(),n.moveTo(r,0),n.lineTo(r+32,0),n.lineTo(r+288,256),n.lineTo(r+256,256),n.closePath(),n.fill();let i=new pn(t);return i.wrapS=Ht,i.wrapT=Ht,i.colorSpace=xt,i}function oo(s,e,t){let n=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=n^n>>>13|0,n=Math.imul(n,1274126177)>>>0,(n&65535)/65535}function fs(s,e,t,n){let i=s*t,r=e*t,o=Math.floor(i),a=Math.floor(r),l=i-o,c=r-a,h=l*l*(3-2*l),u=c*c*(3-2*c),d=(o%t+t)%t,p=(a%t+t)%t,g=(d+1)%t,_=(p+1)%t,f=oo(d,p,n),m=oo(g,p,n),y=oo(d,_,n),M=oo(g,_,n);return(f*(1-h)+m*h)*(1-u)+(y*(1-h)+M*h)*u}function Ai({size:s=128,seed:e=101,kind:t="asphalt",strength:n=2}={}){let i=s*s,r=new Float32Array(i),o=new Uint8Array(i*4),a=new Uint8Array(i*4);for(let h=0;h<s;h++){let u=h/s;for(let d=0;d<s;d++){let p=d/s,g=.5,_=.72,f=.05;if(t==="asphalt"){let x=fs(p,u,16,e),C=fs(p,u,48,e+19),A=Math.abs(u-.5)<.015?-.35:0;g=Math.max(0,Math.min(1,.55*x+.45*C+A)),_=Math.abs(p*5%1-.5)<.08?.52:.76-g*.14,f=.04}else if(t==="steel"){let x=fs(p*.25,u,32,e),C=p<.04||p>.96||u<.04||u>.96?-.25:0;g=Math.max(0,Math.min(1,.6+(x-.5)*.35+C)),_=.28+(1-x)*.14,f=.92}else if(t==="painted"){let x=fs(p,u,10,e),C=x>.78?1:0;g=.5+(x-.5)*.25,_=C?.25:.42,f=C?.9:.25}else if(t==="rubber")g=.35+(.5+.5*Math.sin(p*Math.PI*16))*.45,_=.84,f=.02;else if(t==="sandstone"){let x=fs(p,u,8,e),C=fs(p,u,24,e+37),A=Math.abs(x-.5)<.04?-.35:0;g=Math.max(0,Math.min(1,.6*x+.4*C+A)),_=.9,f=0}let m=h*s+d;r[m]=g;let y=Math.round(Math.max(110,Math.min(255,(.65+.35*g)*255))),M=m*4;o[M]=y,o[M+1]=Math.round(Math.max(0,Math.min(1,_))*255),o[M+2]=Math.round(Math.max(0,Math.min(1,f))*255),o[M+3]=255}}for(let h=0;h<s;h++){let u=(h-1+s)%s,d=(h+1)%s;for(let p=0;p<s;p++){let g=(p-1+s)%s,_=(p+1)%s,f=(r[h*s+_]-r[h*s+g])*n,m=(r[d*s+p]-r[u*s+p])*n,y=1/Math.sqrt(f*f+m*m+1),M=(h*s+p)*4;a[M]=Math.round((-f*y*.5+.5)*255),a[M+1]=Math.round((-m*y*.5+.5)*255),a[M+2]=Math.round((y*.5+.5)*255),a[M+3]=255}}let l=new rs(a,s,s,Wt),c=new rs(o,s,s,Wt);for(let h=0;h<2;h++){let u=h===0?l:c;u.wrapS=Ht,u.wrapT=Ht,u.generateMipmaps=!0,u.minFilter=Bn,u.magFilter=rn,u.colorSpace=Mn,u.needsUpdate=!0}return{normal:l,orm:c}}var ao=class{constructor(e=64){this.maxSlots=e,this.safeMode=!1,this.epoch=0,this.version=0,this.redactedKeys=new Set,this.textures=new Map,this.initialCache=new Map,this.inFlight=new Set,this.uploadQueue=[],this.failedAt=new Map,this.defaultTexture=this._makePlaceholderTexture("?","#334155")}setSafeMode(e){let t=!!e;this.safeMode!==t&&(this.safeMode=t,t&&this.clearAllNonDefault())}clearAllNonDefault(){this.epoch+=1,this.version+=1;for(let e of this.textures.values())e.dispose();this.textures.clear(),this.uploadQueue.length=0}_matchesKeys(e,t){let n=e.toLowerCase();return t.some(i=>{let r=String(i||"").trim().toLowerCase();return r?n.includes(encodeURIComponent(r).toLowerCase())||n.includes(r):!1})}redactKeys(e){if(!(!e||!e.length)){this.version+=1;for(let t of e){let n=String(t||"").trim().toLowerCase();n&&this.redactedKeys.add(n)}for(let[t,n]of this.textures.entries())this._matchesKeys(t,e)&&(n.dispose(),this.textures.delete(t));this.uploadQueue=this.uploadQueue.filter(t=>!this._matchesKeys(t.targetUrl,e))}}_getInitialTexture(e="u"){let t=String(e||"u").trim(),n="\u0130";for(let h=0;h<t.length;h++){let u=t[h];if(/[a-zA-Z0-9\u00C0-\u024F\u0400-\u04FF]/.test(u)){n=u.toUpperCase();break}}let i=["#ff3b7f","#0ea5e9","#8b5cf6","#10b981","#f59e0b","#ec4899"],r=0;for(let h=0;h<t.length;h++)r=r*31+t.charCodeAt(h)>>>0;let o=i[r%i.length],a=`${n}_${o}`,l=this.initialCache.get(a);if(l)return l;let c=this._makePlaceholderTexture(n,o);for(this.initialCache.set(a,c);this.initialCache.size>64;){let h=this.initialCache.keys().next().value,u=this.initialCache.get(h);u&&u.dispose(),this.initialCache.delete(h)}return c}_makePlaceholderTexture(e="?",t="#1e293b"){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle=t,i.beginPath(),i.arc(64,64,56,0,Math.PI*2),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=7,i.stroke(),i.fillStyle="#ffffff",i.font="900 54px Segoe UI, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,64,67);let r=new pn(n);return r.colorSpace=xt,r}getTexture(e,t="user"){let n=String(t||"user").trim().replace(/\//g,"_")||"user",i=this.safeMode||!e?`/api/avatar/fallback/${encodeURIComponent(n)}.svg`:e;if(this.redactedKeys.size>0){let a=Array.from(this.redactedKeys);if(this._matchesKeys(i,a)||this._matchesKeys(n,a))return this.defaultTexture}let r=this.textures.get(i);if(r)return this.textures.delete(i),this.textures.set(i,r),r;let o=this.failedAt.get(i);return o&&performance.now()-o<1e4?this._getInitialTexture(n):(this.inFlight.has(i)||this._fetchAndQueue(i,n),this._getInitialTexture(n))}async _fetchAndQueue(e,t){this.inFlight.add(e);let n=this.epoch;try{let i=await fetch(e,{mode:"cors"});if(!i.ok){let a=`/api/avatar/fallback/${encodeURIComponent(t)}.svg`;e!==a&&(i=await fetch(a))}if(!i.ok){this._markFailed(e);return}let r=await i.blob(),o=URL.createObjectURL(r);try{let a=new Image;if(a.decoding="async",await new Promise((l,c)=>{a.onload=l,a.onerror=c,a.src=o}),n!==this.epoch||this.redactedKeys.size>0&&this._matchesKeys(e,Array.from(this.redactedKeys)))return;this.uploadQueue.push({targetUrl:e,img:a,reqEpoch:n})}finally{URL.revokeObjectURL(o)}}catch{this._markFailed(e)}finally{this.inFlight.delete(e)}}_markFailed(e){for(this.failedAt.set(e,performance.now());this.failedAt.size>this.maxSlots;)this.failedAt.delete(this.failedAt.keys().next().value)}processUploads(e=1){let t=0;for(;this.uploadQueue.length>0&&t<e;){let n=this.uploadQueue.shift();if(n.reqEpoch!==this.epoch||this.redactedKeys.size>0&&this._matchesKeys(n.targetUrl,Array.from(this.redactedKeys)))continue;t+=1;let i=document.createElement("canvas");i.width=128,i.height=128;let r=i.getContext("2d");r.clearRect(0,0,128,128),r.save(),r.beginPath(),r.arc(64,64,56,0,Math.PI*2),r.clip(),r.drawImage(n.img,8,8,112,112),r.restore(),r.strokeStyle="#ffffff",r.lineWidth=7,r.beginPath(),r.arc(64,64,57,0,Math.PI*2),r.stroke();let o=new pn(i);o.colorSpace=xt,this._put(n.targetUrl,o)}}_put(e,t){for(this.textures.has(e)&&(this.textures.get(e).dispose(),this.textures.delete(e)),this.textures.set(e,t);this.textures.size>this.maxSlots;){let n=this.textures.keys().next().value,i=this.textures.get(n);i&&i.dispose(),this.textures.delete(n)}}dispose(){this.clearAllNonDefault();for(let e of this.initialCache.values())e.dispose();this.initialCache.clear(),this.defaultTexture.dispose()}};function ps(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new At,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let p=s[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Yh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);let g=Yh(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Yh(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Tt(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Ze(s,{pos:e=[0,0,0],rot:t=[0,0,0],scale:n=[1,1,1],dropUv:i=!1}={}){let r=s.index?s.toNonIndexed():s.clone();return(n[0]!==1||n[1]!==1||n[2]!==1)&&r.scale(n[0],n[1],n[2]),t[0]&&r.rotateX(t[0]),t[1]&&r.rotateY(t[1]),t[2]&&r.rotateZ(t[2]),(e[0]||e[1]||e[2])&&r.translate(e[0],e[1],e[2]),i&&r.getAttribute("uv")&&r.deleteAttribute("uv"),r.getAttribute("uv1")&&r.deleteAttribute("uv1"),r.getAttribute("uv2")&&r.deleteAttribute("uv2"),r.computeVertexNormals(),r}function Dt(s){let e=[],t=!1;for(let i=0;i<s.length;i++){let r=s[i];if(!r)continue;let o=r.index?r.toNonIndexed():r;o.getAttribute("uv")&&(t=!0),e.push(o)}if(t)for(let i=0;i<e.length;i++){let r=e[i];if(!r.getAttribute("uv")){let o=r.getAttribute("position").count;r.setAttribute("uv",new Tt(new Float32Array(o*2),2))}}let n=ps(e,!1);for(let i=0;i<s.length;i++)s[i]&&s[i].dispose();return n}var co=class{constructor(e,t={}){this.scene=e,this.sharedDepthMat=ds(),this.steelPbr=Ai({size:128,seed:211,kind:"steel",strength:2.2}),this.paintedPbr=Ai({size:128,seed:317,kind:"painted",strength:1.8}),this.rubberPbr=Ai({size:128,seed:419,kind:"rubber",strength:2.4}),this.stonePbr=Ai({size:128,seed:523,kind:"sandstone",strength:2.6}),this.chromeMat=Pe(new ze({color:"#e2e8f0",normalMap:this.steelPbr.normal,roughnessMap:this.steelPbr.orm,metalnessMap:this.steelPbr.orm,aoMap:this.steelPbr.orm,roughness:.25,metalness:.92}),"v7_chrome"),this.trussMat=Pe(new ze({color:"#64748b",normalMap:this.steelPbr.normal,roughnessMap:this.steelPbr.orm,metalnessMap:this.steelPbr.orm,roughness:.42,metalness:.85}),"v7_truss"),this.paintedRedMat=Pe(new ze({map:t.stripeTex||null,color:"#ffffff",normalMap:this.paintedPbr.normal,roughnessMap:this.paintedPbr.orm,metalnessMap:this.paintedPbr.orm,roughness:.35,metalness:.35}),"v7_painted_red"),this.hazardMat=Pe(new ze({map:t.hazardTex||null,color:"#ffffff",normalMap:this.paintedPbr.normal,roughnessMap:this.paintedPbr.orm,roughness:.38,metalness:.3}),"v7_hazard"),this.rubberDarkMat=Pe(new ze({color:"#1e293b",normalMap:this.rubberPbr.normal,roughnessMap:this.rubberPbr.orm,roughness:.85,metalness:.05}),"v7_rubber_dark"),this.darkGlassMat=Pe(new si({color:"#091124",roughness:.08,metalness:.85,clearcoat:1}),"v7_dark_glass"),this.headlightMat=Pe(new ze({color:"#fef08a",emissive:"#fbbf24",emissiveIntensity:2,roughness:.15}),"v7_headlight"),this.beaconMat=Pe(new ze({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:1.8,roughness:.15}),"v7_beacon"),this.axeBladeMat=Pe(new ze({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:.4,normalMap:this.steelPbr.normal,roughness:.22,metalness:.78}),"v7_axe_blade"),this.bumperFoamMat=Pe(new si({color:"#ec4899",emissive:"#db2777",emissiveIntensity:.35,normalMap:this.rubberPbr.normal,roughness:.25,clearcoat:.85}),"v7_bumper_foam"),this.thrusterFlameMat=Pe(new gt({color:"#fb923c",transparent:!0,opacity:.85,blending:Lt,side:ht,depthWrite:!1}),"v7_pad_flame"),this.shardPool=[],this._shardDummy=new at,this._initGlassShards()}_initGlassShards(){let e=new Qt(.28,.55,3),t=Pe(new si({color:"#7dd3fc",emissive:"#38bdf8",emissiveIntensity:.35,transparent:!0,opacity:.78,roughness:.08,clearcoat:1}),"v7_glass_shard");this.shardInst=new _t(e,t,120),this.shardInst.instanceMatrix.setUsage(qt),this.shardInst.frustumCulled=!1,this.shardInst.count=0,this.scene.add(this.shardInst);for(let n=0;n<120;n++)this.shardPool.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,life:0})}spawnGlassShards(e,t,n=16){let i=0;for(let r=0;r<this.shardPool.length&&i<n;r++){let o=this.shardPool[r];o.active||(o.active=!0,o.x=e+(Math.random()-.5)*2.8,o.y=.05+Math.random()*.3,o.z=t+(Math.random()-.5)*14,o.vx=(Math.random()-.5)*6.5,o.vy=2+Math.random()*5,o.vz=(Math.random()-.5)*6.5,o.rx=Math.random()*6,o.ry=Math.random()*6,o.life=1.4,i+=1)}}updateShards(e){if(e<=0)return;let t=0,n=this._shardDummy;for(let i=0;i<this.shardPool.length;i++){let r=this.shardPool[i];if(r.active){if(r.life-=e,r.life<=0){r.active=!1;continue}r.vy-=26*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.rx+=7*e,r.ry+=5.5*e,n.position.set(r.x,r.y,r.z),n.rotation.set(r.rx,r.ry,0),n.scale.setScalar(Math.min(1,r.life*1.4)),n.updateMatrix(),this.shardInst.setMatrixAt(t++,n.matrix)}}this.shardInst.count=t,t>0&&(this.shardInst.instanceMatrix.needsUpdate=!0)}buildTramBarrierGroup(e=2.75,t=3.3,n=4.4){let i=new ct,r=[],o=new Tn,a=n*.5;o.moveTo(-a,.25),o.lineTo(a,.25),o.lineTo(a-.35,t-.45),o.quadraticCurveTo(a-.45,t,a-1,t),o.lineTo(-a+1,t),o.quadraticCurveTo(-a+.45,t,-a+.35,t-.45),o.closePath();let l=new Vn(o,{depth:e-.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});r.push(Ze(l,{pos:[-(e-.16)*.5,0,0],rot:[0,Math.PI*.5,0]})),r.push(Ze(new De(1.5,.35,1.8),{pos:[0,t+.17,0]}));let c=new oe(Dt(r),this.paintedRedMat);c.castShadow=!0,c.customDepthMaterial=this.sharedDepthMat,i.add(c);let h=new De(e-.45,1.05,.14),u=new oe(h,this.darkGlassMat);u.position.set(0,t*.62,a-.16);let d=new oe(h,this.darkGlassMat);d.position.set(0,t*.62,-(a-.16)),i.add(u,d);let p=new De(e+.06,.55,.35),g=new oe(p,this.hazardMat);g.position.set(0,.28,a+.02),i.add(g);let _=new nt(.22,.22,.14,10);return _.rotateX(Math.PI*.5),[-.85,.85].forEach(f=>{let m=new oe(_,this.headlightMat);m.position.set(f,.85,a+.06),i.add(m)}),i}buildTwinHurdleGroup(e=2.75,t=1.05,n=4.4){let i=new ct,r=n*.5,o=[],a=new nt(.14,.16,t,8);[-e*.45,e*.45].forEach(_=>{[-r+.3,r-.3].forEach(f=>{o.push(Ze(a,{pos:[_,t*.5,f]}))})});let l=new oe(Dt(o),this.trussMat);i.add(l);let c=[],h=new De(e,.44,.46);c.push(Ze(h,{pos:[0,t-.22,r-.3]})),c.push(Ze(h,{pos:[0,t-.22,-(r-.3)]}));let u=new oe(Dt(c),this.hazardMat);u.castShadow=!0,u.customDepthMaterial=this.sharedDepthMat,i.add(u);let d=new De(.18,.22,n),p=new oe(d,this.beaconMat);p.position.set(-e*.46,t-.22,0);let g=new oe(d,this.beaconMat);return g.position.set(e*.46,t-.22,0),i.add(p,g),i}buildSweeperAssembly(e,t,n){let i=[new W(.05,0),new W(.95,0),new W(.86,.45),new W(.76,1.05),new W(.45,1.15),new W(.05,1.15)],r=new oe(new an(i,16),this.trussMat);r.position.set(t,0,n),e.add(r);let o=new oe(new ii(.92,.08,8,20),this.beaconMat);o.rotation.x=Math.PI/2,o.position.set(t,.16,n),e.add(o);let a=new oe(new Si(3.35,3.65,28),Pe(new gt({color:"#ef4444",transparent:!0,opacity:.24,side:ht,depthWrite:!1}),"v7_sweep_ring"));a.rotation.x=-Math.PI/2,a.position.set(t,.025,n),e.add(a);let l=new ct;l.position.set(t,.66,n);let c=[],h=3.55;for(let g=0;g<=28;g++){let _=-h+g/28*(h*2),f=.22+.075*Math.abs(Math.sin(g/28*Math.PI*7));c.push(new W(g===0||g===28?.04:f,_))}let u=new an(c,12);u.rotateZ(Math.PI/2);let d=new oe(u,this.paintedRedMat);d.castShadow=!0,d.customDepthMaterial=this.sharedDepthMat;let p=new oe(new nt(.18,.24,.34,10),this.beaconMat);return p.position.y=.68,l.add(d,p),e.add(l),l}buildHammerGantry(e,t,n){let i=[],r=new De(.7,8.6,.9);i.push(Ze(r,{pos:[-t*.5-.35,4.3,n]})),i.push(Ze(r,{pos:[t*.5+.35,4.3,n]})),i.push(Ze(new De(t+1.8,.85,1.1),{pos:[0,8.4,n]})),i.push(Ze(new nt(.75,.75,1.4,12),{pos:[-3.5,8.2,n],rot:[Math.PI*.5,0,0]})),i.push(Ze(new nt(.75,.75,1.4,12),{pos:[3.5,8.2,n],rot:[Math.PI*.5,0,0]}));let o=new oe(Dt(i),this.trussMat);e.add(o)}buildHammerPendulum(e,t,n){let i=new ct;i.position.set(t,8.1,n);let r=[];r.push(Ze(new nt(.13,.13,6.4,8),{pos:[0,-3.2,0]}));let o=new ii(.18,.055,5,10);for(let p=0;p<12;p++)r.push(Ze(o,{pos:[0,-.5-p*.48,0],rot:[0,p%2===0?0:Math.PI*.5,0]}));let a=new oe(Dt(r),this.chromeMat),l=[];l.push(Ze(new nt(.62,.62,4.6,12),{pos:[0,-6.55,0],rot:[Math.PI*.5,0,0]}));let c=new Tn;c.moveTo(.4,.65),c.quadraticCurveTo(1.22,0,.4,-.65),c.lineTo(.25,-.35),c.lineTo(.25,.35),c.closePath();let h=new Vn(c,{depth:4.1,bevelEnabled:!1});l.push(Ze(h,{pos:[0,-6.55,-2.05]})),l.push(Ze(h,{pos:[0,-6.55,2.05],rot:[0,Math.PI,0]}));let u=new oe(Dt(l),this.axeBladeMat);u.castShadow=!0,u.customDepthMaterial=this.sharedDepthMat,i.add(a,u),e.add(i);let d=new oe(new Si(.55,1.28,20),Pe(new gt({color:"#ef4444",transparent:!0,opacity:.62,side:ht,depthWrite:!1}),"v7_hammer_shadow"));return d.rotation.x=-Math.PI/2,d.position.set(t,.025,n),e.add(d),{pivot:i,shadow:d}}buildPistonAssembly(e,t,n,i){let r=new oe(new De(2.8,2.6,4.6),this.trussMat);r.position.set(t*(i*.5+1.4),1.3,n),e.add(r);let o=new ct;o.position.set(t*(i*.5+2.2),1.15,n);let a=[];a.push(Ze(new De(1.6,2.2,4.4),{pos:[0,0,0]})),a.push(Ze(new nt(.32,.32,4.8,10),{pos:[t*2.4,0,0],rot:[0,0,Math.PI*.5]}));let l=new oe(Dt(a),this.hazardMat);l.castShadow=!0,l.customDepthMaterial=this.sharedDepthMat;let c=new oe(new De(.28,2.05,4.25),this.rubberDarkMat);return c.position.set(-t*.85,0,0),o.add(l,c),e.add(o),o}buildPopBumper(e,t){let n=new ct;n.position.set(e,0,t);let i=[new W(.05,0),new W(1.12,0),new W(.95,.45),new W(1.16,.72),new W(1.16,1.32),new W(.88,1.56),new W(.05,1.65)],r=new oe(new an(i,18),this.bumperFoamMat);r.castShadow=!0,r.customDepthMaterial=this.sharedDepthMat;let o=new oe(new nt(.78,.92,.16,14),this.beaconMat);o.position.y=1.68;let a=new oe(new ii(1.15,.11,8,18),this.chromeMat);return a.rotation.x=Math.PI/2,a.position.y=1,n.add(r,o,a),n}buildDisplacedBoulderGeo(e=1.15,t=77){let n=new os(e,2),i=n.getAttribute("position");for(let r=0;r<i.count;r++){let o=i.getX(r),a=i.getY(r),l=i.getZ(r),h=1+Math.sin(o*3.1+t)*Math.cos(a*3.7-t*.5)*Math.sin(l*2.9+t*.3)*.16;i.setXYZ(r,o*h,a*h,l*h)}return n.computeVertexNormals(),n}};var ho=class{constructor(e,t){this.scene=e,this.obsKit=t,this.uTime={value:0},this.underGroup=new ct,this.zoneGroups=[new ct,new ct,new ct,new ct],this.scene.add(this.underGroup);for(let n=0;n<4;n++)this.scene.add(this.zoneGroups[n]);this._initMaterials(),this._initGlobalHorizonAndClouds(),this._initFloatingProps()}_initMaterials(){this.girderMat=this.obsKit.trussMat,this.pillarMat=Pe(new ze({color:"#475569",normalMap:this.obsKit.stonePbr.normal,roughnessMap:this.obsKit.stonePbr.orm,roughness:.78,metalness:.25}),"v7_pier_mat"),this.stoneWorldMat=Pe(new ze({color:"#b45309",normalMap:this.obsKit.stonePbr.normal,roughnessMap:this.obsKit.stonePbr.orm,roughness:.9,metalness:.05}),"v7_canyon_mat"),this.standMat=Pe(new ze({color:"#1e293b",roughness:.7,metalness:.35}),"v7_grandstand"),this.goldTrimMat=Pe(new ze({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.45,metalness:.75,roughness:.22}),"v7_gold_trim"),this.floodBeamMat=Pe(new gt({color:"#e0f2fe",transparent:!0,opacity:.08,blending:Lt,side:ht,depthWrite:!1}),"v7_flood_beam")}_initGlobalHorizonAndClouds(){let e=new nt(360,360,75,48,1,!0),t=new lt({side:wt,transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTopCol:{value:new ee("#1e293b")},uBotCol:{value:new ee("#7dd3fc")}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      `});this.horizonMesh=new oe(e,t),this.horizonMesh.position.y=-12,this.horizonMesh.frustumCulled=!1,this.scene.add(this.horizonMesh);let n=new Yt(520,520,1,1);n.rotateX(-Math.PI/2);let i=new lt({transparent:!0,depthWrite:!1,uniforms:{uTime:this.uTime,uColA:{value:new ee("#f8fafc")},uColB:{value:new ee("#93c5fd")}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      `});this.cloudFloorMesh=new oe(n,i),this.cloudFloorMesh.position.y=-34,this.cloudFloorMesh.frustumCulled=!1,this.scene.add(this.cloudFloorMesh)}_initFloatingProps(){this.monorailMesh=new oe(new De(2.6,2.2,26),this.obsKit.paintedRedMat),this.monorailMesh.frustumCulled=!1,this.monorailMesh.visible=!1,this.scene.add(this.monorailMesh)}_clearGroup(e){let t=new Set;for(e.traverse(n=>{(n.isMesh||n.isInstancedMesh)&&n.geometry&&!t.has(n.geometry)&&(t.add(n.geometry),n.geometry.dispose())});e.children.length>0;)e.remove(e.children[0])}buildWorld(e,t,n){this._clearGroup(this.underGroup);for(let i=0;i<4;i++)this._clearGroup(this.zoneGroups[i]);this._buildBridgeUnderStructure(e,n),this._buildStadiumZone(0,n*.27),this._buildTempleZone(n*.24,n*.52),this._buildMetroZone(n*.49,n*.77),this._buildCrownZone(n*.74,n+14)}_buildBridgeUnderStructure(e,t){let n=[],i=Ze(new De(je-2.6,.25,.25),{rot:[0,.55,0]}),r=Ze(new De(je-2.6,.25,.25),{rot:[0,-.55,0]}),o=Dt([i,r]),a=[],l=[];for(let h=0;h<e.length;h++){let u=e[h],d=(u.endM-u.startM)*Ee,p=-((u.startM+u.endM)*.5)*Ee,g=Math.max(2,Math.round(d/4)),_=new De(.95,1.3,d,1,1,g);n.push(Ze(_,{pos:[-6.4,-1.7,p]})),n.push(Ze(_,{pos:[6.4,-1.7,p]}));for(let f=u.startM+1.5;f<u.endM-1;f+=3.2)a.push(-f*Ee);for(let f=Math.ceil(u.startM/25)*25;f<u.endM;f+=25)l.push(-f*Ee)}if(n.length>0){let h=new oe(Dt(n),this.girderMat);h.frustumCulled=!1,this.underGroup.add(h)}if(a.length>0){let h=new _t(o,this.girderMat,a.length),u=new at;for(let d=0;d<a.length;d++)u.position.set(0,-1.65,a[d]),u.updateMatrix(),h.setMatrixAt(d,u.matrix);h.instanceMatrix.needsUpdate=!0,h.frustumCulled=!1,this.underGroup.add(h)}if(l.length>0){let h=[];h.push(Ze(new nt(1.1,1.8,56,8),{pos:[0,-30,0]})),h.push(Ze(new De(je+1.2,1.6,3.2),{pos:[0,-2.5,0]}));let u=Dt(h),d=new _t(u,this.pillarMat,l.length),p=new at;for(let g=0;g<l.length;g++)p.position.set(0,0,l[g]),p.updateMatrix(),d.setMatrixAt(g,p.matrix);d.instanceMatrix.needsUpdate=!0,d.frustumCulled=!1,this.underGroup.add(d)}let c=[];for(let h=35;h<t-20;h+=90)c.push(-h*Ee);if(c.length>0){let h=[];h.push(Ze(new De(1.8,42,2.2),{pos:[-10.8,12,0]})),h.push(Ze(new De(1.8,42,2.2),{pos:[10.8,12,0]})),h.push(Ze(new De(23.4,2.2,2.2),{pos:[0,29,0]})),h.push(Ze(new De(23.4,1.6,1.8),{pos:[0,17,0]}));let u=Dt(h),d=new _t(u,this.obsKit.paintedRedMat,c.length),p=new at;for(let g=0;g<c.length;g++)p.position.set(0,0,c[g]),p.updateMatrix(),d.setMatrixAt(g,p.matrix);d.instanceMatrix.needsUpdate=!0,d.frustumCulled=!1,this.underGroup.add(d)}}_buildStadiumZone(e,t){let n=this.zoneGroups[0],i=new at,r=[];for(let x=0;x<6;x++)r.push(Ze(new De(2.6,1.6,26),{pos:[x*2.4,x*1.6,0]}));let o=Dt(r),a=12,l=new _t(o,this.standMat,a),c=t-e;for(let x=0;x<a;x++){let C=x%2===0?1:-1,A=e+8+Math.floor(x/2)*(c/6);i.position.set(C*14.5,-1.5,-A*Ee),i.rotation.set(0,C>0?0:Math.PI,0),i.updateMatrix(),l.setMatrixAt(x,i.matrix)}l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,n.add(l);let h=new De(.42,.9,.42),u=Pe(new ze({color:"#ffffff",roughness:.65}),"v7_spectators",x=>{x.uniforms.uSpecTime=this.uTime,x.vertexShader=`uniform float uSpecTime;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
             transformed.y += abs(sin(uSpecTime * 6.5 + float(gl_InstanceID) * 1.37)) * 0.42;`)}),d=960,p=new _t(h,u,d),g=["#fbbf24","#38bdf8","#f43f5e","#10b981","#a855f7","#ffffff"],_=new ee;for(let x=0;x<d;x++){let C=x%a,A=C%2===0?1:-1,R=Math.floor(x/a)%6,v=e+8+Math.floor(C/2)*(c/6)+(x*7%15-7)*.5;i.position.set(A*(14.5+R*2.4),-.3+R*1.6,-v*Ee),i.rotation.set(0,0,0),i.updateMatrix(),p.setMatrixAt(x,i.matrix),_.set(g[x%g.length]),p.setColorAt(x,_)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.frustumCulled=!1,n.add(p);let f=new Qt(7.5,28,12,1,!0),m=new _t(f,this.floodBeamMat,8),y=Dt([Ze(new De(.9,22,.9),{pos:[0,11,0]}),Ze(new De(5.2,1.8,.8),{pos:[0,22,0]})]),M=new _t(y,this.obsKit.trussMat,8);for(let x=0;x<8;x++){let C=x%2===0?1:-1,A=e+12+Math.floor(x/2)*(c/4);i.position.set(C*12.2,0,-A*Ee),i.rotation.set(0,C*.25,C*.2),i.updateMatrix(),M.setMatrixAt(x,i.matrix),i.position.set(C*5.8,10,-A*Ee),i.rotation.set(0,0,-C*.45),i.updateMatrix(),m.setMatrixAt(x,i.matrix)}M.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,M.frustumCulled=!1,m.frustumCulled=!1,n.add(M,m)}_buildTempleZone(e,t){let n=this.zoneGroups[1],i=new at,r=t-e,o=new Qt(16,48,7,4),a=o.getAttribute("position");for(let d=0;d<a.count;d++){let p=a.getY(d),g=Math.sin(a.getX(d)*.6+p*.3)*1.8;a.setX(d,a.getX(d)+g)}o.computeVertexNormals();let l=new _t(o,this.stoneWorldMat,14);for(let d=0;d<14;d++){let p=d%2===0?1:-1,g=e+6+Math.floor(d/2)*(r/7);i.position.set(p*(26+d%3*4),4,-g*Ee),i.rotation.set(0,d*1.1,0),i.scale.set(1,.8+d%3*.25,1.3),i.updateMatrix(),l.setMatrixAt(d,i.matrix)}l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,n.add(l);let c=[Ze(new De(2.6,14,2.6),{pos:[0,7,0]}),Ze(new De(3.1,1.6,3.1),{pos:[0,14.5,0]})],h=Dt(c),u=new _t(h,this.goldTrimMat,12);for(let d=0;d<12;d++){let p=d%2===0?1:-1,g=e+10+Math.floor(d/2)*(r/6);i.position.set(p*12.5,0,-g*Ee),i.rotation.set(0,0,0),i.scale.setScalar(1),i.updateMatrix(),u.setMatrixAt(d,i.matrix)}u.instanceMatrix.needsUpdate=!0,u.frustumCulled=!1,n.add(u)}_buildMetroZone(e,t){let n=this.zoneGroups[2],i=new at,r=t-e,o=new De(1,1,1);o.translate(0,.5,0);let a=new lt({uniforms:{uFogCol:{value:new ee("#1e293b")},uCurveOrigin:{value:new L},uCurveAmount:{value:55e-5},uCurveBend:{value:12e-5},uFarCurveScale:{value:.3}},vertexShader:`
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
        `});Ws({uniforms:a.uniforms});let l=90,c=new _t(o,a,l);for(let h=0;h<l;h++){let u=h%2===0?1:-1,d=Math.floor(h/2),p=e+d/45*r,g=18+h%5*9.5,_=38+h*29%78,f=7+h%4*2.5;i.position.set(u*g,-22,-p*Ee),i.rotation.set(0,0,0),i.scale.set(f,_,f),i.updateMatrix(),c.setMatrixAt(h,i.matrix)}c.instanceMatrix.needsUpdate=!0,c.frustumCulled=!1,n.add(c)}_buildCrownZone(e,t){let n=this.zoneGroups[3],i=new at,r=t-e,o=new nt(1.1,1.8,52,10,1,!0),a=new _t(o,this.goldTrimMat,12);for(let l=0;l<12;l++){let c=l%2===0?1:-1,h=e+8+Math.floor(l/2)*(r/6);i.position.set(c*(15+l%3*4),16,-h*Ee),i.rotation.set(0,0,0),i.scale.setScalar(1),i.updateMatrix(),a.setMatrixAt(l,i.matrix)}a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,n.add(a)}update(e,t,n,i){this.uTime.value=t;let r=-e*Ee;this.horizonMesh.position.z=r,this.cloudFloorMesh.position.z=r-40;let{zone:o,nextZone:a,blend:l}=n;this.horizonMesh.material.uniforms.uBotCol.value.copy(o.fog).lerp(a.fog,l),this.horizonMesh.material.uniforms.uTopCol.value.copy(o.skyTop).lerp(a.skyTop,l);let c=Math.max(0,Math.min(1,e/Math.max(100,i)));if(this.zoneGroups[0].visible=c<.3,this.zoneGroups[1].visible=c>=.21&&c<.54,this.zoneGroups[2].visible=c>=.46&&c<.79,this.zoneGroups[3].visible=c>=.71,this.zoneGroups[2].visible){this.monorailMesh.visible=!0;let h=i*.49+t*18%(i*.28);this.monorailMesh.position.set(-14.5,9.5,-h*Ee)}else this.monorailMesh.visible=!1}};var Ee=3.2,je=16,tn=[-6,-3,0,3,6],An=[-5.4,-1.8,1.8,5.4];function Mg(s){let e=s>>>0||1337;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var uo=class{constructor(e,t,n=null){this.scene=e,this.pfpCache=t,this.particles=n,this.asphaltTex=zh(),this.asphaltTex.repeat.set(1,2),this.asphaltPbr=Ai({size:128,seed:101,kind:"asphalt",strength:2.2}),this.metalTex=Gh(),this.stoneTex=Vh(),this.hazardTex=Wh(),this.boostTex=Zl(),this.boostTex.repeat.set(1,2),this.neonRailTex=Zl(),this.neonRailTex.repeat.set(1,6),this.finishTex=Xh(),this.stripeTex=lo("#ffffff","#ef4444"),this.cpStripeTex=lo("#ffffff","#10b981"),this.sharedDepthMat=ds(),this.slabMat=Pe(new ze({map:this.asphaltTex,normalMap:this.asphaltPbr.normal,roughnessMap:this.asphaltPbr.orm,aoMap:this.asphaltPbr.orm,color:"#e2e8f0",roughness:.78,metalness:.05}),"v7_slab"),this.leftRailMat=Pe(new ze({color:"#475569",roughness:.3,metalness:.75}),"v7_rail_l"),this.rightRailMat=Pe(new ze({color:"#475569",roughness:.3,metalness:.75}),"v7_rail_r"),this.neonRailMat=Pe(new ze({map:this.neonRailTex,color:"#22d3ee",emissive:"#06b6d4",emissiveIntensity:1.85,roughness:.2}),"v7_neon_rail"),this.padMat=Pe(new ze({map:this.boostTex,color:"#fef08a",emissive:"#f59e0b",emissiveIntensity:1.5,roughness:.2,polygonOffset:!0,polygonOffsetFactor:-1}),"v7_pad"),this.boostMat=Pe(new ze({map:this.boostTex,color:"#cffafe",emissive:"#06b6d4",emissiveIntensity:1.65,roughness:.18,polygonOffset:!0,polygonOffsetFactor:-1}),"v7_boost"),this.goldPlatMat=Pe(new ze({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.75,roughness:.22,metalness:.65,polygonOffset:!0,polygonOffsetFactor:-1}),"v7_gold_plat"),this.glassPaneMat=Pe(new si({color:"#7dd3fc",emissive:"#0284c7",emissiveIntensity:.24,transparent:!0,opacity:.66,roughness:.08,metalness:.1,clearcoat:1}),"v7_glass_pane"),this.glassBezelMat=Pe(new ze({color:"#cbd5e1",roughness:.25,metalness:.85}),"v7_glass_bezel"),this.templeMat=Pe(new ze({map:this.stoneTex,color:"#d6d3d1",roughness:.88}),"v7_temple_p"),this.obsKit=new co(e,{stripeTex:this.stripeTex,hazardTex:this.hazardTex}),this.scenery=new ho(e,this.obsKit),this.courseGroup=new ct,this.scene.add(this.courseGroup),this.segments=[],this._deckChunks=[],this.boulderZones=[],this.boulders=[],this._boulderSpawnAcc=0,this._currentElapsed=0,this._totalMeters=450,this._buildBoulderPool(),this.cpGates=[],this._buildCheckpointGates(),this.finishGate=this._buildFinishGate(),this.scarTotems=[],this._buildScarTotems(),this.buildCourse(20261126,450,90)}_disableFrustumCulling(e){e.traverse(t=>{(t.isMesh||t.isSprite)&&(t.frustumCulled=!1)})}resetScarTextures(){for(let e=0;e<this.scarTotems.length;e++)this.scarTotems[e].faceMat.map=this.pfpCache.defaultTexture}_buildBoulderPool(){let e=this.obsKit.buildDisplacedBoulderGeo(1.15,33),t=new nt(.95,.95,2.3,16);t.rotateZ(Math.PI/2);let n=Pe(new ze({map:this.stoneTex,normalMap:this.obsKit.stonePbr.normal,roughnessMap:this.obsKit.stonePbr.orm,color:"#d6d3d1",roughness:.85,metalness:.05}),"v7_boulder_stone"),i=Pe(new ze({map:this.stoneTex,color:"#581c87",emissive:"#f97316",emissiveIntensity:.9,roughness:.35}),"v7_boulder_boss"),r=Pe(new ze({map:this.stripeTex,normalMap:this.obsKit.paintedPbr.normal,color:"#ffffff",roughness:.32,metalness:.4}),"v7_boulder_drum");for(let o=0;o<24;o++){let a=new ct,l=o%3===1,c=o%5===0?i:l?r:n,h=new oe(l?t:e,c);h.castShadow=!0,h.customDepthMaterial=this.sharedDepthMat,a.add(h),a.visible=!1,this._disableFrustumCulling(a),this.scene.add(a),this.boulders.push({active:!1,grp:a,meters:0,x:0,speedM:7.5,isBoss:!1,rotX:0})}}_buildCheckpointGates(){let e=new nt(.45,.55,7.6,12),t=new De(je+2,1.15,.8),n=Pe(new ze({map:this.cpStripeTex,color:"#ffffff",roughness:.25,metalness:.25}),"v7_cp_shared");for(let i=0;i<12;i++){let r=new ct,o=new oe(e,n);o.position.set(-je/2-.4,3.8,0);let a=new oe(e,n);a.position.set(je/2+.4,3.8,0);let l=new oe(t,Pe(new ze({color:"#10b981",emissive:"#10b981",emissiveIntensity:.65,roughness:.25}),"v7_cp_bar"));l.position.set(0,7.4,0),r.add(o,a,l),r.visible=!1,this._disableFrustumCulling(r),this.scene.add(r),this.cpGates.push({grp:r,barMat:l.material})}}_buildFinishGate(){let e=new ct,t=Pe(new ze({color:"#fbbf24",roughness:.2,metalness:.72}),"v7_fin_p"),n=new nt(.65,.9,11.2,14),i=new oe(n,t);i.position.set(-je/2-.5,5.6,0);let r=new oe(n,t);r.position.set(je/2+.5,5.6,0);let o=new oe(new De(je+2.4,2.3,.9),Pe(new ze({map:this.finishTex,roughness:.22}),"v7_fin_banner"));o.position.set(0,10.2,0);let a=new oe(new De(je,.02,1.8),Pe(new ze({map:this.finishTex,roughness:.4}),"v7_fin_floor"));a.position.set(0,.015,0);let l=new oe(new Yt(je,3.6),Pe(new gt({color:"#fbbf24",transparent:!0,opacity:.22,blending:Lt,side:ht,depthWrite:!1}),"v7_fin_laser"));l.position.set(0,1.8,0);let c=[Ze(new nt(1.75,1.45,1.15,18),{pos:[0,0,0]})],h=new Qt(.45,1.35,8);for(let d=0;d<5;d++){let p=d*Math.PI*2/5;c.push(Ze(h,{pos:[Math.cos(p)*1.25,1.1,Math.sin(p)*1.25]}))}let u=new oe(Dt(c),t);return u.position.set(0,13.6,0),e.add(i,r,o,a,l,u),this._disableFrustumCulling(e),this.scene.add(e),{grp:e,crown:u}}_buildScarTotems(){let e=new nt(.14,.14,2.2,8),t=new nt(.95,.95,.2,20);t.rotateX(Math.PI/2);let n=new Vr(.82,24);for(let i=0;i<12;i++){let r=new ct,o=new oe(e,Pe(new ze({color:"#ff3b7f",roughness:.3}),"v7_scar_p"));o.position.y=1.1;let a=new oe(t,o.material);a.position.y=2.5;let l=Pe(new gt({map:this.pfpCache.defaultTexture}),"v7_scar_face"),c=new oe(n,l);c.position.set(0,2.5,.12),r.add(o,a,c),r.visible=!1,this._disableFrustumCulling(r),this.scene.add(r),this.scarTotems.push({grp:r,faceMat:l})}}_makeDeckWithRails(e,t,n=0,i=0){let r=t*Ee,o=-n*Ee,a=Math.max(2,Math.round(r/2.5));this._deckChunks.push({startM:i+n,endM:i+n+t});let l=new oe(new De(je,1.1,r,1,1,a),this.slabMat);l.position.set(0,-.55,o-r*.5),l.receiveShadow=!0,e.add(l);let c=new De(.62,.65,r,1,1,a),h=new oe(c,this.leftRailMat);h.position.set(-je/2-.31,.25,o-r*.5),h.customDepthMaterial=this.sharedDepthMat;let u=new oe(c,this.rightRailMat);u.position.set(je/2+.31,.25,o-r*.5),u.customDepthMaterial=this.sharedDepthMat;let d=new De(.24,.12,r,1,1,a),p=new oe(d,this.neonRailMat);p.position.set(-je/2-.31,.62,o-r*.5);let g=new oe(d,this.neonRailMat);g.position.set(je/2+.31,.62,o-r*.5),e.add(h,u,p,g)}buildCourse(e=20261126,t=450,n=90){this._totalMeters=t;let i=new Set;for(this.courseGroup.traverse(h=>{h.isMesh&&h.geometry&&!i.has(h.geometry)&&(i.add(h.geometry),h.geometry.dispose())});this.courseGroup.children.length>0;)this.courseGroup.remove(this.courseGroup.children[0]);this.segments.length=0,this._deckChunks.length=0,this.boulderZones.length=0;for(let h=0;h<this.boulders.length;h++)this.boulders[h].active=!1,this.boulders[h].grp.visible=!1;let r=Mg(e),o=["HURDLE_GATES","SWEEPER","BOOST_CHICANE","SKY_GAP","HAMMER","GLASS_BRIDGE","PISTON_WALL","BOULDER_RUN"],a=0,l=0,c=Math.min(10,Math.max(6,Math.round(t*.08)));for(this._addSegment({startM:0,endM:c,type:"START"},r),a=c;a<t-10;){let h=t-10-a,u=Math.ceil((a+.1)/n)*n;if(u<t&&u-a<=5){let _=Math.min(t-10,u+2.5);this._addSegment({startM:a,endM:_,type:"SAFE_PAD"},r),a=_;continue}let d=o[l%o.length];l+=1;let p=d==="BOULDER_RUN"?15:d==="BOOST_CHICANE"||d==="GLASS_BRIDGE"||d==="PISTON_WALL"?13:12;if(h<p+2){this._addSegment({startM:a,endM:t-10,type:"SAFE_PAD"},r),a=t-10;break}let g=a+p;this._addSegment({startM:a,endM:g,type:d},r),a=g}this._addSegment({startM:a,endM:t+14,type:"FINISH"},r),this.finishGate.grp.position.set(0,0,-t*Ee),this.finishGate.grp.scale.setScalar(1),this.scenery.buildWorld(this._deckChunks,this.segments,t),this.spawnGiftBarrelWave(Math.min(28,t*.35),2,!1)}_addSegment(e,t=Math.random){let{startM:n,endM:i,type:r}=e,o=new ct;o.position.set(0,0,-n*Ee);let a={startM:n,endM:i,type:r,floorY:0,grp:o,padStartM:0,padEndM:0,gapStartM:0,gapEndM:0,sweeperMidM:0,sweeperSpeed:0,sweeperPhase:0,sweeperPivots:[],hammerMidM:0,hammerSpeed:0,hammerPhase:0,hammerPivots:[],hammerShadows:[],gateMidM:0,gateKinds:[],boostZones:[],bumpers:[],pistons:[],bridgeStartM:0,safeCols:[!0,!1,!0,!1],safeSide:1,glassPanes:[null,null,null,null],shatteredAt:[-999,-999,-999,-999]},l=i-n;if(r==="START"||r==="FINISH"||r==="SAFE_PAD"){if(this._makeDeckWithRails(o,l,0,n),r==="START"){let c=new oe(new De(je,.02,1.4),this.goldPlatMat);c.position.set(0,.015,-(l-1)*Ee),o.add(c)}}else if(r==="HURDLE_GATES"){this._makeDeckWithRails(o,l,0,n),a.gateMidM=n+l*.55;let c=-(l*.55)*Ee,h=["wall","wall","hurdle","hurdle","open"];for(let u=h.length-1;u>0;u--){let d=Math.floor(t()*(u+1)),p=h[u];h[u]=h[d],h[d]=p}a.gateKinds=h;for(let u=0;u<tn.length;u++){let d=h[u],p=tn[u];if(d==="wall"){let g=this.obsKit.buildTramBarrierGroup(2.75,3.3,4.4);g.position.set(p,0,c),o.add(g)}else if(d==="hurdle"){let g=this.obsKit.buildTwinHurdleGroup(2.75,1.05,4.4);g.position.set(p,0,c),o.add(g)}}}else if(r==="BOOST_CHICANE"){this._makeDeckWithRails(o,l,0,n),a.boostZones=[{x:-3,halfW:1.5,mStart:n+2.8,mEnd:n+6.8},{x:3,halfW:1.5,mStart:n+6.2,mEnd:n+10.2}];for(let c=0;c<a.boostZones.length;c++){let h=a.boostZones[c],u=new oe(new De(2.8,.02,(h.mEnd-h.mStart)*Ee),this.boostMat);u.position.set(h.x,.015,-((h.mStart+h.mEnd)*.5-n)*Ee),o.add(u)}a.bumpers=[{x:0,m:n+4.8,radius:1.05,hitAt:-99,mesh:null},{x:-4.6,m:n+8.6,radius:1.05,hitAt:-99,mesh:null},{x:4.6,m:n+8.6,radius:1.05,hitAt:-99,mesh:null}];for(let c=0;c<a.bumpers.length;c++){let h=a.bumpers[c],u=this.obsKit.buildPopBumper(h.x,-(h.m-n)*Ee);o.add(u),h.mesh=u}}else if(r==="SWEEPER"){this._makeDeckWithRails(o,l,0,n),a.sweeperMidM=n+l*.52,a.sweeperSpeed=(t()>.5?1:-1)*(2.25+t()*.65),a.sweeperPhase=t()*Math.PI*2;let c=-(a.sweeperMidM-n)*Ee;[-3.8,3.8].forEach(h=>{let u=this.obsKit.buildSweeperAssembly(o,h,c);a.sweeperPivots.push(u)})}else if(r==="HAMMER"){this._makeDeckWithRails(o,l,0,n),a.hammerMidM=n+l*.52,a.hammerSpeed=2+t()*.5,a.hammerPhase=t()*Math.PI*2;let c=-(a.hammerMidM-n)*Ee;this.obsKit.buildHammerGantry(o,je,c),[-3.5,3.5].forEach((h,u)=>{let{pivot:d,shadow:p}=this.obsKit.buildHammerPendulum(o,h,c);a.hammerPivots.push({pivot:d,centerX:h,dir:u===0?1:-1}),a.hammerShadows.push(p)})}else if(r==="PISTON_WALL"){this._makeDeckWithRails(o,l,0,n),a.pistons=[{m:n+4.4,side:-1,phase:t()*Math.PI*2,speed:2.35,mesh:null},{m:n+8.6,side:1,phase:t()*Math.PI*2+1.8,speed:2.35,mesh:null}];for(let c=0;c<a.pistons.length;c++){let h=a.pistons[c];h.mesh=this.obsKit.buildPistonAssembly(o,h.side,-(h.m-n)*Ee,je)}}else if(r==="GLASS_BRIDGE"){a.bridgeStartM=n+2.6,a.bridgeEndM=i-2;let u=[!0,!0,!1,!1];for(let m=u.length-1;m>0;m--){let y=Math.floor(t()*(m+1)),M=u[m];u[m]=u[y],u[y]=M}a.safeCols=u,a.safeSide=u[2]||u[3]?1:-1,this._makeDeckWithRails(o,2.6,0,n),this._makeDeckWithRails(o,2,l-2,n);let d=a.bridgeEndM-a.bridgeStartM,p=d*Ee,g=-(2.6+d*.5)*Ee,_=[-7.2,-3.6,0,3.6,7.2],f=new De(.28,.36,p);for(let m=0;m<_.length;m++){let y=new oe(f,this.glassBezelMat);y.position.set(_[m],-.22,g),o.add(y)}for(let m=0;m<An.length;m++){let y=new oe(new De(3.25,.18,p-.35,1,1,4),this.glassPaneMat);y.position.set(An[m],-.09,g),o.add(y),a.glassPanes[m]=y}}else if(r==="SKY_GAP"){let d=Math.max(1.5,l-10);a.padStartM=n+4.4,a.padEndM=n+6.4,a.gapStartM=n+6.4,a.gapEndM=n+10,this._makeDeckWithRails(o,6.4,0,n),this._makeDeckWithRails(o,d,10,n);let p=new oe(new De(je-1,.02,2*Ee),this.padMat);p.position.set(0,.015,-(5.4*Ee)),o.add(p);let g=new nt(.32,.45,.9,10),_=new Qt(.38,1.4,8,1,!0);[-je*.5-.55,je*.5+.55].forEach(m=>{let y=new oe(g,this.obsKit.chromeMat);y.rotation.x=.7,y.position.set(m,.5,-(6.1*Ee));let M=new oe(_,this.obsKit.thrusterFlameMat);M.rotation.x=.7+Math.PI,M.position.set(m,-.35,-(6.1*Ee)+.65),o.add(y,M)});let f=new oe(new De(je,.03,.8),this.goldPlatMat);f.position.set(0,.015,-(10*Ee+.4)),o.add(f)}else if(r==="BOULDER_RUN"){this._makeDeckWithRails(o,l,0,n);let c=-(l*.88)*Ee,h=[Ze(new De(1.7,8.2,1.7),{pos:[-je/2-.1,4.1,c]}),Ze(new De(1.7,8.2,1.7),{pos:[je/2+.1,4.1,c]}),Ze(new De(je+2.6,2,2),{pos:[0,8.6,c]})],u=new oe(Dt(h),this.templeMat);o.add(u),this.boulderZones.push(a)}this._disableFrustumCulling(o),this.courseGroup.add(o),this.segments.push(a)}getHammerX(e,t,n){let i=e.hammerPivots[t],r=i?i.centerX:t===0?-3.5:3.5,o=i?i.dir:t===0?1:-1;return r+Math.sin(n*e.hammerSpeed+e.hammerPhase)*2.85*o}getSweeperAngle(e,t,n){let i=t===0?1:-1;return(n*e.sweeperSpeed+e.sweeperPhase)*i}getPistonReachX(e,t){return Math.max(0,Math.sin(t*e.speed+e.phase))*5.2}spawnGiftBarrelWave(e,t=1,n=!1){let i=0,r=[...tn].sort(()=>Math.random()-.5);for(let o=0;o<this.boulders.length&&i<t;o++){let a=this.boulders[o];a.active||(a.active=!0,a.meters=e+14+i*3.8,a.x=r[i%r.length],a.speedM=n?8.8:6.8,a.isBoss=!!n,a.rotX=0,a.grp.scale.setScalar(n?1.55:1),a.grp.visible=!0,a.grp.position.set(a.x,n?1.65:1.08,-a.meters*Ee),i+=1)}}_findSegment(e){for(let t=0;t<this.segments.length;t++){let n=this.segments[t];if(e>=n.startM&&e<n.endM)return n}return this.segments[this.segments.length-1]||null}findSafeRespawn(e){let t=Math.max(1,e-1.5);for(let n=t;n>=.5;n-=.75){let i=this._findSegment(n);if(i){if(i.type==="SKY_GAP"){if(n<i.padStartM-.4)return{meters:n,laneX:0};continue}if(i.type==="GLASS_BRIDGE"){if(n<i.bridgeStartM-.3)return{meters:n,laneX:0};continue}return{meters:n,laneX:0}}}return{meters:1.5,laneX:0}}sampleGround(e,t,n=this._currentElapsed){let i=this._findSegment(e);if(!i)return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1};if(Math.abs(t)>je*.5+.35)return{hasFloor:!1,floorY:-10,isJumpPad:!1,isBoostPad:!1};if(i.type==="SKY_GAP")return e<=i.gapStartM?{hasFloor:!0,floorY:0,isJumpPad:e>=i.padStartM,isBoostPad:!1}:e>=i.gapEndM?{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1}:{hasFloor:!1,floorY:-10,isJumpPad:!1,isBoostPad:!1};if(i.type==="GLASS_BRIDGE"){if(e<i.bridgeStartM||e>=i.bridgeEndM)return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1};let r=-1,o=99;for(let l=0;l<An.length;l++){let c=Math.abs(t-An[l]);c<o&&(o=c,r=l)}if(r<0||o>1.72)return{hasFloor:!1,floorY:-10,isJumpPad:!1,isBoostPad:!1};if(i.safeCols[r])return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1};let a=n-i.shatteredAt[r];return a>=0&&a<3.5?{hasFloor:!1,floorY:-10,isJumpPad:!1,isBoostPad:!1}:{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1,fragileSeg:i,fragileCol:r}}if(i.type==="BOOST_CHICANE")for(let r=0;r<i.boostZones.length;r++){let o=i.boostZones[r];if(e>=o.mStart&&e<=o.mEnd&&Math.abs(t-o.x)<=o.halfW)return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!0}}return{hasFloor:!0,floorY:0,isJumpPad:!1,isBoostPad:!1}}shatterGlass(e,t=0,n=null,i=this._currentElapsed){if(!e)return;let r=i-e.shatteredAt[t];if(r>=0&&r<3.5)return;e.shatteredAt[t]=i;let o=e.glassPanes[t];o&&(o.visible=!1);let a=An[t]||0,l=-((e.bridgeStartM+e.bridgeEndM)*.5)*Ee;this.obsKit&&this.obsKit.spawnGlassShards(a,l,14),n&&n.burst(a,.2,l,"#7dd3fc",16,7,16)}checkObstacleCollisions(e,t,n,i=this._currentElapsed){for(let o=0;o<this.boulders.length;o++){let a=this.boulders[o];if(a.active&&Math.abs(a.meters-e)<(a.isBoss?.5:.38)&&Math.abs(a.x-t)<(a.isBoss?1.55:1.15)&&n<(a.isBoss?2.4:1.75))return{hit:!0,kind:"boulder",pushMeters:a.isBoss?4.2:2.8,vx:(t>=a.x?1:-1)*5.2}}let r=this._findSegment(e);if(!r)return{hit:!1};if(r.type==="HURDLE_GATES"&&Math.abs(e-r.gateMidM)<.72)for(let o=0;o<tn.length;o++){let a=r.gateKinds[o];if(a!=="open"&&Math.abs(t-tn[o])<1.38){if(a==="wall"&&n<3.2)return{hit:!0,kind:"wall",pushMeters:3,vx:(t>=0?-1:1)*4.5};if(a==="hurdle"&&n<1)return{hit:!0,kind:"hurdle",pushMeters:2.2,vx:0}}}if(r.type==="BOOST_CHICANE")for(let o=0;o<r.bumpers.length;o++){let a=r.bumpers[o],l=(e-a.m)*Ee,c=t-a.x;if(c*c+l*l<(a.radius+.45)*(a.radius+.45)&&n<1.7)return a.hitAt=i,{hit:!0,kind:"bumper",pushMeters:.9,vx:(c>=0?1:-1)*8.2}}if(r.type==="SWEEPER"){let o=e-r.sweeperMidM;if(Math.abs(o)<1.35&&n<.98){let a=o*Ee,l=[-3.8,3.8];for(let c=0;c<2;c++){let h=t-l[c],u=this.getSweeperAngle(r,c,i),d=Math.cos(u),p=Math.sin(u),g=Math.abs(h*d+a*p),_=Math.abs(-h*p+a*d);if(g<3.55&&_<.55)return{hit:!0,kind:"sweeper",pushMeters:2.6,vx:Math.sin(u)*5.2}}}}if(r.type==="HAMMER"&&Math.abs(e-r.hammerMidM)<.82&&n<2.2)for(let o=0;o<2;o++){let a=this.getHammerX(r,o,i);if(Math.abs(t-a)<1.1)return{hit:!0,kind:"hammer",pushMeters:3.1,vx:(t>=a?1:-1)*6.5}}if(r.type==="PISTON_WALL"&&n<2.2)for(let o=0;o<r.pistons.length;o++){let a=r.pistons[o];if(Math.abs(e-a.m)<.72){let l=this.getPistonReachX(a,i),c=je*.5-l;if(a.side<0&&t<-c||a.side>0&&t>c)return{hit:!0,kind:"piston",pushMeters:2.2,vx:-a.side*7.5}}}return{hit:!1}}getAIAdvice(e,t,n=this._currentElapsed,i=.85,r=0){let o=!1,a=r,l=this._findSegment(e+2.4),c=this._findSegment(e),h=c||l,u=d=>{if(d){if(d.type==="SKY_GAP")a=Math.max(-5.8,Math.min(5.8,r)),e>=d.padStartM-.2&&e<=d.gapStartM+.2&&(o=!0);else if(d.type==="SWEEPER")Math.abs(d.sweeperMidM-(e+1))<1.15&&i>.22&&(o=!0);else if(d.type==="HURDLE_GATES"&&d.gateMidM>e-.5){let p=a,g=-999;for(let f=0;f<tn.length;f++){let m=d.gateKinds[f],y=(m==="open"?12:m==="hurdle"?6:-40)-Math.abs(tn[f]-r)*.6;y>g&&(g=y,p=tn[f])}a=p;let _=tn.reduce((f,m,y)=>Math.abs(m-t)<Math.abs(tn[f]-t)?y:f,0);d.gateKinds[_]==="hurdle"&&Math.abs(d.gateMidM-(e+1.1))<1.15&&i>.25&&(o=!0)}else if(d.type==="GLASS_BRIDGE")if(i>.28){let p=0,g=-999;for(let _=0;_<An.length;_++){let m=(d.safeCols[_]?20:-20)-Math.abs(An[_]-r)*.5;m>g&&(g=m,p=_)}a=An[p]}else a=An[Math.abs(Math.round(r))%An.length];else if(d.type==="HAMMER"&&Math.abs(d.hammerMidM-e)<4.5){let p=this.getHammerX(d,0,n+.3),g=this.getHammerX(d,1,n+.3);a=Math.abs(t-p)<Math.abs(t-g)?p<-3.5?-.4:-5.8:g>3.5?.4:5.8}else if(d.type==="PISTON_WALL")a=Math.max(-1.8,Math.min(1.8,r*.25));else if(d.type==="BOOST_CHICANE")for(let p=0;p<d.boostZones.length;p++){let g=d.boostZones[p];if(e<=g.mEnd&&g.mStart-e<4.5&&Math.abs(g.x-r)<3.6){a=g.x;break}}}};c&&c!==l?(u(c),l&&(l.type==="SKY_GAP"||l.type==="HURDLE_GATES"||l.type==="GLASS_BRIDGE")&&c.type!=="SKY_GAP"&&c.type!=="GLASS_BRIDGE"&&u(l)):u(h);for(let d=0;d<this.boulders.length;d++){let p=this.boulders[d];if(!p.active)continue;let g=p.meters-e;if(g>.4&&g<6.5&&Math.abs(p.x-a)<1.65){if(i>.2){let _=a,f=0;for(let m=0;m<tn.length;m++){let y=Math.abs(tn[m]-p.x);y>f&&(f=y,_=tn[m])}a=_}break}}return{targetLaneX:a,shouldJump:o}}update(e,t,n,i,r,o,a,l,c){this._currentElapsed=l,c>0&&(this.neonRailTex.offset.y=(this.neonRailTex.offset.y-c*1.6)%1,this.boostTex.offset.y=(this.boostTex.offset.y-c*2.2)%1);let{zone:h,nextZone:u,blend:d}=r;this.slabMat.color.copy(h.tileB).lerp(u.tileB,d),o&&o.enabled?this.neonRailMat.emissive.set(o.left_color||"#fbbf24"):this.neonRailMat.emissive.copy(h.railA).lerp(u.railA,d);for(let _=0;_<this.segments.length;_++){let f=this.segments[_],m=f.endM>=e-22&&f.startM<=e+46;if(f.grp.visible=m,!!m){if(f.type==="SWEEPER")for(let y=0;y<f.sweeperPivots.length;y++)f.sweeperPivots[y].rotation.y=this.getSweeperAngle(f,y,l);else if(f.type==="HAMMER")for(let y=0;y<f.hammerPivots.length;y++){let M=f.hammerPivots[y],x=this.getHammerX(f,y,l),C=x-M.centerX;M.pivot.rotation.z=Math.asin(Math.max(-.9,Math.min(.9,C/6.55))),f.hammerShadows[y]&&(f.hammerShadows[y].position.x=x)}else if(f.type==="PISTON_WALL")for(let y=0;y<f.pistons.length;y++){let M=f.pistons[y];if(!M.mesh)continue;let x=this.getPistonReachX(M,l);M.mesh.position.x=M.side*(je*.5+.85-x)}else if(f.type==="BOOST_CHICANE")for(let y=0;y<f.bumpers.length;y++){let M=f.bumpers[y];if(!M.mesh)continue;let x=l-M.hitAt,C=x>=0&&x<.4?1+.18*Math.exp(-9*x):1;M.mesh.scale.set(C,1/C,C)}else if(f.type==="GLASS_BRIDGE")for(let y=0;y<f.glassPanes.length;y++){let M=f.glassPanes[y];if(!M||f.safeCols[y])continue;let x=l-f.shatteredAt[y];M.visible=!(x>=0&&x<3.5)}}}if(c>0){if(this._boulderSpawnAcc+=c,this._boulderSpawnAcc>=1.25){this._boulderSpawnAcc=0;for(let _=0;_<this.boulderZones.length;_++){let f=this.boulderZones[_];if(f.endM>e-2&&f.startM<e+40){this.spawnGiftBarrelWave(f.endM-6,1,!1);break}}}for(let _=0;_<this.boulders.length;_++){let f=this.boulders[_];if(!f.active)continue;f.meters-=f.speedM*c,f.rotX+=f.speedM*c*3.5,this.sampleGround(f.meters,f.x,l).hasFloor?f.dropY=0:f.dropY=(f.dropY||0)-18*c;let y=(f.isBoss?1.65:1.08)+(f.dropY||0);f.grp.position.set(f.x,y,-f.meters*Ee),f.grp.rotation.x=f.rotX,(f.meters<e-24||y<-4)&&(f.active=!1,f.dropY=0,f.grp.visible=!1)}this.obsKit&&this.obsKit.updateShards(c)}this.scenery&&this.scenery.update(e,l,r,n);let p=0;for(let _=i;_<n&&p<this.cpGates.length;_+=i){let f=_-e;if(f>-24&&f<64){let m=this.cpGates[p++];m.grp.visible=!0,m.grp.position.z=-_*Ee;let y=t>=_;m.barMat.color.set(y?"#10b981":"#fbbf24"),m.barMat.emissive.set(y?"#10b981":"#f59e0b")}}for(let _=p;_<this.cpGates.length;_++)this.cpGates[_].grp.visible=!1;this.finishGate.crown.rotation.y=l*2.1,this.finishGate.crown.position.y=13.6+Math.sin(l*3)*.45;let g=0;if(Array.isArray(a))for(let _=0;_<a.length&&g<this.scarTotems.length;_++){let f=a[_],m=f.meters-e;if(m<-24||m>55)continue;let y=this.scarTotems[g++];y.grp.visible=!0;let M=f.side<0?-1:1;y.grp.position.set(M*(je/2+1.2),0,-f.meters*Ee);let x=this.pfpCache.getTexture(f.avatar_url,f.nickname||f.user_id);y.faceMat.map!==x&&(y.faceMat.map=x)}for(let _=g;_<this.scarTotems.length;_++)this.scarTotems[_].grp.visible=!1,this.scarTotems[_].faceMat.map=this.pfpCache.defaultTexture}};var Nt=320,fo=class{constructor(e){let t=new De(.28,.28,.28),n=new ze({color:"#ffffff",roughness:.25,metalness:.1});this.mesh=new _t(t,n,Nt),this.mesh.instanceMatrix.setUsage(qt),this.mesh.frustumCulled=!1,this.active=new Uint8Array(Nt),this.px=new Float32Array(Nt),this.py=new Float32Array(Nt),this.pz=new Float32Array(Nt),this.vx=new Float32Array(Nt),this.vy=new Float32Array(Nt),this.vz=new Float32Array(Nt),this.life=new Float32Array(Nt),this.maxLife=new Float32Array(Nt),this.size=new Float32Array(Nt),this.grav=new Float32Array(Nt),this.cursor=0,this.activeCount=0,this.dummy=new at,this.tmpCol=new ee;for(let i=0;i<Nt;i++)this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix),this.mesh.setColorAt(i,this.tmpCol.set("#ffffff"));e.add(this.mesh)}reset(){this.active.fill(0),this.activeCount=0;for(let e=0;e<Nt;e++)this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(e,this.dummy.matrix);this.mesh.instanceMatrix.needsUpdate=!0}burst(e,t,n,i,r=18,o=8,a=18){this.tmpCol.set(i);for(let l=0;l<r;l++){let c=this.cursor;this.cursor=(this.cursor+1)%Nt,this.active[c]=1,this.px[c]=e+(Math.random()-.5)*.6,this.py[c]=t+(Math.random()-.5)*.6,this.pz[c]=n+(Math.random()-.5)*.6;let h=Math.random()*Math.PI*2,u=o*(.45+Math.random()*.85);this.vx[c]=Math.cos(h)*u,this.vy[c]=2.5+Math.random()*o*.9,this.vz[c]=Math.sin(h)*u,this.life[c]=.45+Math.random()*.45,this.maxLife[c]=this.life[c],this.size[c]=.7+Math.random()*.9,this.grav[c]=a,this.mesh.setColorAt(c,this.tmpCol)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}confetti(e,t,n,i=40){let r=["#ff3b7f","#fbbf24","#00e5ff","#10b981","#a855f7"];for(let o=0;o<i;o++){let a=this.cursor;this.cursor=(this.cursor+1)%Nt,this.active[a]=1,this.px[a]=e+(Math.random()-.5)*4.5,this.py[a]=t+Math.random()*2.5,this.pz[a]=n+(Math.random()-.5)*3,this.vx[a]=(Math.random()-.5)*7,this.vy[a]=4+Math.random()*7,this.vz[a]=(Math.random()-.5)*7,this.life[a]=1.2+Math.random()*.9,this.maxLife[a]=this.life[a],this.size[a]=.9+Math.random()*.6,this.grav[a]=7.5,this.tmpCol.set(r[o%r.length]),this.mesh.setColorAt(a,this.tmpCol)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e,t){let n=0,i=!1;for(let r=0;r<Nt;r++){if(!this.active[r])continue;if(i=!0,this.life[r]-=e,this.life[r]<=0){this.active[r]=0,this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix);continue}n+=1,this.vy[r]-=this.grav[r]*e,this.px[r]+=this.vx[r]*e,this.py[r]+=this.vy[r]*e,this.pz[r]+=this.vz[r]*e;let o=Math.max(.01,this.life[r]/this.maxLife[r]*this.size[r]);this.dummy.position.set(this.px[r],this.py[r],this.pz[r]),this.dummy.rotation.set(t*5+r,t*4+r,0),this.dummy.scale.set(o,o,o),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix)}this.activeCount=n,i&&(this.mesh.instanceMatrix.needsUpdate=!0)}};var Xs={uTime:{value:0}};function St(s,e,t,{pos:n=[0,0,0],rot:i=[0,0,0],scale:r=[1,1,1]}={}){let o=s.index?s.toNonIndexed():s.clone();(r[0]!==1||r[1]!==1||r[2]!==1)&&o.scale(r[0],r[1],r[2]),i[0]&&o.rotateX(i[0]),i[1]&&o.rotateY(i[1]),i[2]&&o.rotateZ(i[2]),(n[0]||n[1]||n[2])&&o.translate(n[0],n[1],n[2]),o.getAttribute("uv")&&o.deleteAttribute("uv"),o.getAttribute("uv1")&&o.deleteAttribute("uv1"),o.getAttribute("uv2")&&o.deleteAttribute("uv2"),o.computeVertexNormals();let a=o.getAttribute("position").count,l=new Float32Array(a),c=new Float32Array(a);return l.fill(e),c.fill(t),o.setAttribute("aPart",new Tt(l,1)),o.setAttribute("aMat",new Tt(c,1)),o}function qh(s){let e=new Tn;e.moveTo(-.08,-.07),e.lineTo(.1,-.07),e.lineTo(.11,.01),e.lineTo(.03,.08),e.lineTo(-.18,.09),e.lineTo(-.22,.01),e.lineTo(-.19,-.07),e.closePath();let t=new Vn(e,{depth:.14,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1,steps:1});return t.translate(0,0,-.07),St(t,s>0?8:10,3,{pos:[.15*s,.09,-.04],rot:[0,-Math.PI*.5,0]})}function bg(){let s=new Tn;s.moveTo(0,1.07),s.lineTo(.24,1.36),s.lineTo(.15,1.48),s.lineTo(0,1.38),s.lineTo(-.15,1.48),s.lineTo(-.24,1.36),s.closePath();let e=new Vn(s,{depth:.05,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:1});return St(e,1,1,{pos:[0,0,-.22]})}function Sg(){let s=new Tn;s.moveTo(.04,1.98),s.lineTo(-.18,2.09),s.lineTo(.14,2.13),s.lineTo(.22,1.96),s.closePath();let e=new Vn(s,{depth:.032,bevelEnabled:!1});return St(e,2,1,{pos:[-.016,0,0],rot:[0,Math.PI*.5,0]})}function Zh(){let s=[],e=[new W(.06,.85),new W(.17,.88),new W(.19,.94),new W(.18,1.02),new W(.08,1.03)];s.push(St(new an(e,10),0,4,{scale:[1,1,.78]}));let t=[new W(.15,1),new W(.19,1.1),new W(.26,1.28),new W(.29,1.42),new W(.22,1.52),new W(.09,1.57)];s.push(St(new an(t,12),1,0,{scale:[1,1,.72]})),s.push(bg());let n=new mn(.125,8,5,0,Math.PI*2,0,Math.PI*.65);s.push(St(n,1,1,{pos:[-.31,1.46,0]})),s.push(St(n,1,1,{pos:[.31,1.46,0]})),s.push(St(new De(.28,.34,.14),1,4,{pos:[0,1.28,.21]}));let i=new nt(.052,.075,.14,8,1,!1);s.push(St(i,1,1,{pos:[-.085,1.09,.22],rot:[.16,0,0]})),s.push(St(i,1,1,{pos:[.085,1.09,.22],rot:[.16,0,0]})),s.push(St(new mn(.23,12,8),2,1,{pos:[0,1.79,0]}));let r=new mn(.238,10,6,Math.PI*1.15,Math.PI*.7,Math.PI*.34,Math.PI*.28);s.push(St(r,2,2,{pos:[0,1.79,0]})),s.push(Sg());let o=new Ns(.068,.19,2,6);s.push(St(o,3,0,{pos:[.33,1.32,0]})),s.push(St(o,5,0,{pos:[-.33,1.32,0]}));let a=new Ns(.06,.18,2,6),l=new mn(.08,6,4);s.push(St(a,4,4,{pos:[.35,1.06,0]})),s.push(St(l,4,1,{pos:[.35,.91,0]})),s.push(St(a,6,4,{pos:[-.35,1.06,0]})),s.push(St(l,6,1,{pos:[-.35,.91,0]}));let c=[new W(.074,.5),new W(.095,.68),new W(.105,.88)],h=new an(c,8);s.push(St(h,7,4,{pos:[.15,0,0]})),s.push(St(h,9,4,{pos:[-.15,0,0]}));let u=[new W(.062,.15),new W(.078,.34),new W(.075,.5)],d=new an(u,8);s.push(St(d,8,0,{pos:[.15,0,0]})),s.push(St(d,10,0,{pos:[-.15,0,0]})),s.push(qh(1)),s.push(qh(-1));let p=ps(s,!1);for(let g=0;g<s.length;g++)s[g].dispose();return p}var Eg=`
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
`;function $h(s){s.uniforms.uRigTime=Xs.uTime;let e=s.vertexShader.replace("#include <common>",`#include <common>
${Eg}`);e.includes("#include <beginnormal_vertex>")&&(e=e.replace("#include <beginnormal_vertex>",`mat3 rRN; vec3 rTN; evalRacerRig(rRN, rTN);
       vec3 objectNormal = rRN * vec3( normal );`)),e=e.replace("#include <begin_vertex>",`vMat = aMat; vAccent = iAccent; vBoost = iAnim.z;
     mat3 rR; vec3 rT; evalRacerRig(rR, rT);
     vec3 transformed = rR * vec3( position ) + rT;`),s.vertexShader=e}function Tg(s){$h(s);let e=s.fragmentShader;e.includes("#include <color_fragment>")&&(e=e.replace("#include <common>",`#include <common>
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
     totalEmissiveRadiance += rimCol * fres * clamp(vBoost, 0.0, 1.6);`),s.fragmentShader=e)}function Kh(){let s=Pe(new ze({color:"#ffffff",roughness:.42,metalness:.15}),"v7_racer_rig_body",Tg),e=ds($h,"v7_racer_rig_depth");return{bodyMat:s,shadowMat:e}}var ln=200,po=["Ay\u015Fe","Mert","Zeynep","Efekan","Kaan","Selin","Emre","Buse","Yusuf","Defne","Arda","Melis","Burak","Eda","Tar\u0131k","\u0130rem","Furkan","Ece","Can","Berna","Sinan","Dila","Kerem","Nazl\u0131","\xD6mer","Su","Alp","Ceren","Bar\u0131\u015F","Sude","Tuna","Ela","Onur","Hazal","Emir","Maya","Deniz","Eren","Asl\u0131","Yi\u011Fit","Cem","Nisa","Umut","Azra","Berk","Ya\u011Fmur","Doruk","Lina","Poyraz","Ada"],Jh=["TR","VIP","PRO","GG","LIVE","X","99","TV","FAST","KING"],Qh=["#38bdf8","#fbbf24","#f43f5e","#10b981","#a855f7","#fb7185","#22d3ee","#f97316","#84cc16","#ec4899"],jh=["#ffffff","#fde047","#38bdf8","#f472b6","#34d399","#fb923c","#c084fc","#f8fafc","#22d3ee","#facc15"],wg=new ee("#64748b"),vn={anchorPct:.3,catchStart:3,catchFull:26,catchMax:.38,dragStart:9,dragFull:22,dragMax:.24,graceSec:4,capMult:2.9};function Wn(s,e,t){return s<e?e:s>t?t:s}function Ys(s,e,t){let n=Wn((t-s)/(e-s),0,1);return n*n*(3-2*n)}var mo=class{constructor(e,t=null,n=100){this.scene=e,this.pfpCache=t,this.MAX_RACERS=ln,this.activeCount=Wn(n||100,20,ln),this.deferSync=!1,this.racers=[],this.sortedIndices=new Int32Array(ln),this.leaderSlot=0,this.prevLeaderId="",this._projVec=new L,this._dummy=new at,this._colorTmp=new ee,this._bucketHead=new Int32Array(600),this._bucketNext=new Int32Array(ln),this._bucketItems=new Int32Array(ln),this._initInstancedMeshes(),this._initLeaderCrown(),this._initSlots(),this.resetCourse(0)}_initInstancedMeshes(){let e=Zh();this._animArray=new Float32Array(ln*4),this._accentArray=new Float32Array(ln*3),this._animAttr=new Gn(this._animArray,4),this._accentAttr=new Gn(this._accentArray,3),this._animAttr.setUsage(qt),this._accentAttr.setUsage(qt),e.setAttribute("iAnim",this._animAttr),e.setAttribute("iAccent",this._accentAttr);let{bodyMat:t,shadowMat:n}=Kh();this.bodyInst=new _t(e,t,ln),this.bodyInst.instanceMatrix.setUsage(qt),this.bodyInst.frustumCulled=!1,this.bodyInst.castShadow=!0,this.bodyInst.customDepthMaterial=n,this.bodyInst.count=this.activeCount,this.scene.add(this.bodyInst);let i=new Yt(1.5,1.5);i.rotateX(-Math.PI/2),this._decalArray=new Float32Array(ln*2),this._decalAttr=new Gn(this._decalArray,2),this._decalAttr.setUsage(qt),i.setAttribute("iDecal",this._decalAttr);let r=new lt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{uCurveOrigin:new $r(new L)},vertexShader:`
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
      `});Ws({uniforms:r.uniforms}),this.contactDecalInst=new _t(i,r,ln),this.contactDecalInst.instanceMatrix.setUsage(qt),this.contactDecalInst.frustumCulled=!1,this.scene.add(this.contactDecalInst);let o=new os(1.18,1),a=Pe(new lt({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{uTime:Xs.uTime},vertexShader:`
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
        `}),"v7_shield_aura");this.auraInst=new _t(o,a,40),this.auraInst.instanceMatrix.setUsage(qt),this.auraInst.frustumCulled=!1,this.auraInst.count=0,this.scene.add(this.auraInst);let l=new Qt(.11,.65,8,1,!0);l.translate(0,-.32,0);let c=Pe(new gt({color:"#fbbf24",transparent:!0,opacity:.88,blending:Lt,side:ht,depthWrite:!1}),"v7_jet_flame");this.jetFlameInst=new _t(l,c,80),this.jetFlameInst.instanceMatrix.setUsage(qt),this.jetFlameInst.frustumCulled=!1,this.jetFlameInst.count=0,this.scene.add(this.jetFlameInst);let h=new Yt(.45,.9);h.rotateX(-Math.PI/2);let u=Pe(new gt({color:"#38bdf8",transparent:!0,opacity:.42,blending:Lt,side:ht,depthWrite:!1}),"v7_coin_trail");this.trailInst=new _t(h,u,288),this.trailInst.instanceMatrix.setUsage(qt),this.trailInst.frustumCulled=!1,this.trailInst.count=0,this.scene.add(this.trailInst);let d=new Yt(.62,.92,4,6);d.translate(0,-.46,0);let p=Pe(new ze({color:"#fbbf24",roughness:.45,side:ht}),"v7_hero_cape",g=>{g.uniforms.uCapeTime=Xs.uTime,g.vertexShader=`uniform float uCapeTime;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
             float vRatio = clamp(-position.y / 0.92, 0.0, 1.0);
             transformed.z += 0.25 + pow(vRatio, 1.35) * (0.42 + 0.16 * sin(uCapeTime * 11.0 + vRatio * 4.0));`)});this.capeInst=new _t(d,p,24),this.capeInst.instanceMatrix.setUsage(qt),this.capeInst.frustumCulled=!1,this.capeInst.count=0,this.scene.add(this.capeInst)}_initLeaderCrown(){let e=[],t=new nt(.5,.38,.32,12);t.translate(0,.16,0),e.push(t.toNonIndexed());let n=new Qt(.13,.38,6);for(let d=0;d<5;d++){let p=d*Math.PI*2/5,g=n.toNonIndexed();g.translate(Math.cos(p)*.35,.42,Math.sin(p)*.35),e.push(g)}let i=new ii(.92,.08,8,24);i.rotateX(Math.PI*.5),i.translate(0,.05,0),e.push(i.toNonIndexed());let r=ps(e,!1);for(let d=0;d<e.length;d++)e[d].dispose();t.dispose(),n.dispose(),i.dispose();let o=Pe(new ze({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.95,metalness:.85,roughness:.16}),"v8_leader_crown"),a=new ct,l=new oe(r,o);l.frustumCulled=!1,a.add(l);let c=new nt(.65,1.25,11,14,1,!0);c.translate(0,3.2,0);let h=Pe(new gt({color:"#fbbf24",transparent:!0,opacity:.2,blending:Lt,side:ht,depthWrite:!1}),"v8_leader_pillar"),u=new oe(c,h);u.frustumCulled=!1,a.add(u),this.scene.add(a),this.leaderCrownGroup=a,this.leaderCrownMesh=l}_initSlots(){for(let e=0;e<ln;e++){let t=po[e%po.length],n=e<po.length?"":`_${Jh[Math.floor(e/po.length)%Jh.length]}${e}`,i=`${t}${n}`,r=Qh[e%Qh.length],o=jh[e*3%jh.length],a=.48+e*37%50/100,l=.94+e*19%17/100,c=-6.2+e*7%13*1.03;this.racers.push({slot:e,userId:`bot_${e}`,username:`bot_${e}`,nickname:i,avatarUrl:"",isReal:!1,color:r,accent:o,skill:a,speedBias:l,laneBias:c,meters:0,prevMeters:0,laneX:c,prevLaneX:c,vx:0,y:0,prevY:0,vy:0,hasFloor:!0,isGrounded:!0,gaitPhase:e*1.17%(Math.PI*2),airPose:0,draftT:0,surgeGrace:0,airMinSpeedM:0,tumbleTimer:0,invulnTimer:0,boostTimer:0,shieldTimer:0,hoverTimer:0,coinBoostTimer:0,coinBoostMult:1,coinsSpent:0,coinsRecent:0,giftShieldTimer:0,launchTimer:0,launchDuration:.56,launchStartM:0,launchTargetM:0,launchArcHeight:3.8,spotlightTimer:0,spotlightEmoji:"",spotlightLabel:"",spotlightColor:"#fbbf24",stuckTimer:0,progressAnchorM:0,maxStuckObserved:0,obstacleHits:0,prevRank:e+1,rank:e+1,finishedAt:0,phase:e*.77,trail:new Float32Array(24),trailHead:0,trailCount:0}),this.sortedIndices[e]=e}}setCrowdSize(e){let t=Wn(Math.round(e||100),20,ln);t!==this.activeCount&&(this.activeCount=t)}resetCourse(e=0,t=1e3){for(let n=0;n<this.racers.length;n++){let i=this.racers[n],r=Math.floor(n/10),o=n%10;i.meters=Math.min(t,Math.max(.4,e+.6+(9-r)*.68)),i.prevMeters=i.meters,i.laneX=Wn(-6.4+o*1.42+(r%2*.5-.25),-6.8,6.8),i.prevLaneX=i.laneX,i.laneBias=i.laneX,i.vx=0,i.y=0,i.prevY=0,i.vy=0,i.hasFloor=!0,i.isGrounded=!0,i.airPose=0,i.draftT=0,i.surgeGrace=0,i.airMinSpeedM=0,i.tumbleTimer=0,i.invulnTimer=.8,i.boostTimer=0,i.shieldTimer=0,i.hoverTimer=0,i.coinBoostTimer=0,i.coinBoostMult=1,i.coinsRecent=0,i.giftShieldTimer=0,i.launchTimer=0,i.launchDuration=.56,i.launchStartM=0,i.launchTargetM=0,i.launchArcHeight=3.8,i.spotlightTimer=0,i.spotlightEmoji="",i.spotlightLabel="",i.spotlightColor="#fbbf24",i.stuckTimer=0,i.progressAnchorM=i.meters,i.maxStuckObserved=0,i.obstacleHits=0,i.finishedAt=0,i.prevRank=n+1,i.rank=n+1,i.trailCount=0,i.trailHead=0}this.prevLeaderId="",this.leaderSlot=0,this._resort(),this.syncInstances(0,1)}joinOrBoostViewer(e,t=0,n={}){let i=n.entryMode||"comment_or_coin",r=Math.max(1,n.minEntryCoins||1),o=e.type==="gift",a=o?Math.max(1,(e.coins||1)*(e.count||1)):0;if(i==="coins_only"&&(!o||a<r))return{accepted:!1,reason:"coins_only"};let l=e.user_id||e.username||`v_${Date.now()}`,c=(e.nickname||e.username||"\u0130zleyici").trim(),h=null;for(let M=0;M<this.activeCount;M++)if(this.racers[M].userId===l){h=this.racers[M];break}let u=!1;if(h)h.nickname=c,e.avatar_url&&(h.avatarUrl=e.avatar_url);else{let M=null;for(let A=this.activeCount-1;A>=0;A--){let R=this.racers[this.sortedIndices[A]];if(!R.isReal){M=R;break}}M||(M=this.racers[this.sortedIndices[this.activeCount-1]]),h=M,h.userId=l,h.username=e.username||l,h.nickname=c,h.avatarUrl=e.avatar_url||"",h.isReal=!0,h.skill=Math.max(.86,h.skill),h.speedBias=Math.max(1.04,h.speedBias);let x=this.getRankMeters(Math.floor(this.activeCount*vn.anchorPct)),C=Math.max(1.5,x-2+Math.random()*4);h.meters<C&&(h.meters=C,h.prevMeters=C,h.progressAnchorM=C,h.stuckTimer=0),h.color=o?"#fbbf24":"#22d3ee",h.accent="#ffffff",u=!0}let d=h.rank,p=n.maxM||450,g=0,_=0,f="\u{1FA99}",m="#22d3ee";if(o){h.coinsSpent+=a,h.coinsRecent=(h.coinsRecent||0)+a,h.giftShieldTimer=Math.max(h.giftShieldTimer||0,8),h.surgeGrace=vn.graceSec;let M=String(e.gift_name||""),x=/rose|gül|gul/i.test(M)||a<5;_=Math.min(18,a*5),a>=100?(g=4,f="\u{1F30C}",m="#c084fc",h.coinBoostMult=2.4,h.coinBoostTimer=Math.max(h.coinBoostTimer,10),h.shieldTimer=Math.max(h.shieldTimer,10),h.hoverTimer=Math.max(h.hoverTimer,4.5)):a>=20?(g=3,f="\u{1F4A5}",m="#f97316",h.coinBoostMult=Math.max(h.coinBoostMult,2.05),h.coinBoostTimer=Math.max(h.coinBoostTimer,8),h.shieldTimer=Math.max(h.shieldTimer,8),h.hoverTimer=Math.max(h.hoverTimer,3)):a>=5?(g=2,f="\u26A1",m="#fbbf24",h.coinBoostMult=Math.max(h.coinBoostMult,1.7),h.coinBoostTimer=Math.max(h.coinBoostTimer,6),h.shieldTimer=Math.max(h.shieldTimer,5)):(g=1,f=x?"\u{1F339}":"\u{1FA99}",m=x?"#fb7185":"#22d3ee",h.coinBoostMult=Math.max(h.coinBoostMult,1.45),h.coinBoostTimer=Math.max(h.coinBoostTimer,4),h.shieldTimer=Math.max(h.shieldTimer,2.5)),h.launchStartM=h.meters,h.launchTargetM=Math.min(p-.5,h.meters+_),h.launchDuration=a>=20?.72:.56,h.launchTimer=h.launchDuration,h.launchArcHeight=a>=100?6:a>=20?5:a>=5?4.4:3.8,h.invulnTimer=Math.max(h.invulnTimer,h.launchDuration+.5),h.tumbleTimer=0,h.spotlightTimer=3.2,h.spotlightEmoji=f,h.spotlightLabel=`+${Math.round(_)}m FIRLADI!`,h.spotlightColor=m,h.color=m,h.accent="#fef08a"}else{let M=e.type==="like"?Math.min(3.5,1.2+(e.count||1)*.12):2.2;h.boostTimer=Math.max(h.boostTimer,M),t>0&&(h.coinsSpent=Math.max(h.coinsSpent,t))}this._resort();let y=1;for(let M=0;M<this.activeCount;M++)this.racers[M].meters>h.meters&&(y+=1);return h.rank=y,{accepted:!0,joinedNew:u,racer:h,prevRank:d,newRank:y,tier:g,giftCoins:a,launchMeters:_,giftEmoji:f,giftColor:m}}blastRivals(e,t,n=10,i=6,r=12){let o=0,a=[];for(let l=0;l<this.activeCount&&o<r;l++){let c=this.racers[this.sortedIndices[l]];c.userId!==e&&(c.launchTimer>0||c.shieldTimer>0||c.invulnTimer>0||Math.abs(c.meters-t)<=n&&(c.meters=Math.max(.5,c.meters-i),c.vy=13.5+Math.min(3.5,i*.35),c.y=Math.max(c.y,.3),c.isGrounded=!1,c.tumbleTimer=.85,c.invulnTimer=1.1,c.vx+=(c.laneX>=0?1:-1)*5.2,o+=1,a.push({x:c.laneX,meters:c.meters,name:c.nickname})))}return{hitCount:o,blastCenterM:t,pushM:i,victims:a}}scatterNear(e,t=7,n=2.6){let i=0;for(let r=0;r<this.activeCount;r++){let o=this.racers[r];Math.abs(o.meters-e)<=t&&o.shieldTimer<=0&&o.invulnTimer<=0&&(o.meters=Math.max(.5,o.meters-n),o.vy=11.5,o.isGrounded=!1,o.tumbleTimer=.5,o.invulnTimer=1,o.vx+=(o.laneX>=0?1:-1)*4.5,i+=1)}return i}getRankMeters(e){let t=Math.min(this.activeCount-1,Math.max(0,e)),n=this.sortedIndices[t]??0;return this.racers[n]?this.racers[n].meters:0}_resort(){let e=this.activeCount;for(let t=0;t<e;t++)this.sortedIndices[t]=t;for(let t=e>>1;t>0;t>>=1)for(let n=t;n<e;n++){let i=this.sortedIndices[n],r=this.racers[i],o=n;for(;o>=t;){let a=this.racers[this.sortedIndices[o-t]];if(!(r.finishedAt>0&&a.finishedAt>0&&r.finishedAt!==a.finishedAt?r.finishedAt<a.finishedAt:r.meters>a.meters))break;this.sortedIndices[o]=this.sortedIndices[o-t],o-=t}this.sortedIndices[o]=i}for(let t=0;t<e;t++)this.racers[this.sortedIndices[t]].rank=t+1;this.leaderSlot=this.sortedIndices[0]??0}update(e,t,n,i,r=450,o=null,a=1){let l=null,c=0,h="",u=36,d=this.activeCount,p=Math.min(this._bucketHead.length,Math.ceil((r+20)*.5)+2);this._bucketHead.fill(-1,0,p);for(let R=0;R<d;R++){let v=this.racers[R];if(v.prevMeters=v.meters,v.prevLaneX=v.laneX,v.prevY=v.y,v.meters>=r)continue;let E=Wn(Math.floor(v.meters*.5),0,p-1);this._bucketNext[R]=this._bucketHead[E],this._bucketHead[E]=R}for(let R=0;R<p;R++){let v=this._bucketHead[R];if(v===-1)continue;let E=0;for(;v!==-1;)this._bucketItems[E++]=v,v=this._bucketNext[v];if(!(E<2)){for(let b=1;b<E;b++){let P=this._bucketItems[b],B=this.racers[P].laneX,F=b-1;for(;F>=0&&this.racers[this._bucketItems[F]].laneX>B;)this._bucketItems[F+1]=this._bucketItems[F],F--;this._bucketItems[F+1]=P}for(let b=0;b<E;b++){let P=this._bucketItems[b],B=this.racers[P],F=Math.min(E,b+6);for(let O=b+1;O<F;O++){let $=this.racers[this._bucketItems[O]],G=$.laneX-B.laneX;if(G>=.95)break;if(Math.abs(B.y-$.y)<1.2){let V=(.95-G)*3.6*e;B.laneX-=V,$.laneX+=V}let j=B.meters-$.meters;j>.4&&j<2.2?$.draftT=.25:-j>.4&&-j<2.2&&(B.draftT=.25)}}}}let g=Math.min(d-1,Math.floor(d*vn.anchorPct)),_=this.racers[this.sortedIndices[g]].meters,f=this.racers[this.leaderSlot],m=f?f.meters:0,y=Ys(r*.845,r*.89,m),M=1-y,x=1-.5*y;for(let R=0;R<d;R++){let v=this.racers[R];if(v.tumbleTimer>0&&(v.tumbleTimer=Math.max(0,v.tumbleTimer-e)),v.invulnTimer>0&&(v.invulnTimer=Math.max(0,v.invulnTimer-e)),v.boostTimer>0&&(v.boostTimer=Math.max(0,v.boostTimer-e)),v.shieldTimer>0&&(v.shieldTimer=Math.max(0,v.shieldTimer-e)),v.hoverTimer>0&&(v.hoverTimer=Math.max(0,v.hoverTimer-e)),v.draftT>0&&(v.draftT=Math.max(0,v.draftT-e)),v.spotlightTimer>0&&(v.spotlightTimer=Math.max(0,v.spotlightTimer-e)),v.giftShieldTimer>0&&(v.giftShieldTimer=Math.max(0,v.giftShieldTimer-e)),v.coinsRecent>0&&(v.coinsRecent*=Math.pow(.5,e/22)),v.coinBoostTimer>0?(v.coinBoostTimer=Math.max(0,v.coinBoostTimer-e),v.coinBoostTimer<=0&&(v.coinBoostMult=1)):v.surgeGrace>0&&(v.surgeGrace=Math.max(0,v.surgeGrace-e)),v.launchTimer>0){v.launchTimer=Math.max(0,v.launchTimer-e);let xe=1-v.launchTimer/Math.max(.1,v.launchDuration),Ge=1-Math.pow(1-xe,3);v.meters=Math.min(r,v.launchStartM+(v.launchTargetM-v.launchStartM)*Ge),v.y=Math.sin(xe*Math.PI)*v.launchArcHeight,v.vy=0,v.isGrounded=!1,v.airPose=1,v.hasFloor=!0,v.progressAnchorM=Math.max(v.progressAnchorM,v.meters),v.stuckTimer=0,v.gaitPhase+=Math.PI*2*4.5*e;let Y=(v.trailHead-1+12)%12*2;if(v.trailCount===0||Math.abs(v.meters-v.trail[Y+1])>=.4){let ne=v.trailHead*2;v.trail[ne]=v.laneX,v.trail[ne+1]=v.meters,v.trailHead=(v.trailHead+1)%12,v.trailCount<12&&(v.trailCount+=1)}o&&Math.random()<.45&&o.burst(v.laneX,v.y+.8,-v.meters*Ee,v.spotlightColor||"#fb7185",2,3,5),v.meters>=r&&!v.finishedAt&&(v.finishedAt=t,l||(l=v));continue}if(v.meters>=r){v.meters=r,v.finishedAt||(v.finishedAt=t,l||(l=v));continue}let E=.94+Math.sin(t*1.15+v.phase)*.08,b=v.coinBoostTimer>0?v.coinBoostMult:1,P=v.boostTimer>0?1.55:1,B=v.hoverTimer>0?1.25:1,F=_-v.meters,O=1;F>0&&(O+=vn.catchMax*Ys(vn.catchStart,vn.catchFull,F)*x);let $=v.coinBoostTimer>0||v.boostTimer>0||v.hoverTimer>0||!v.isGrounded&&v.airMinSpeedM>0;if(F<0){let xe=-F,Ge=v.coinsSpent>0?Wn(2.5+1.2*Math.log10(1+(v.coinsRecent||0)),2.5,5.2):0,Y=Ys(5.5+Ge,11.5+Ge,xe)*(1-y),ne=v.coinsSpent>0?.68:.92;if(Y>.001&&(b=1+(b-1)*(1-Y*ne),P=1+(P-1)*(1-Y*.82),B=1+(B-1)*(1-Y*.82)),$)xe>9.5+Ge&&(O-=.16*Ys(9.5+Ge,14.5+Ge,xe)*M);else{let Te=v.surgeGrace>0?1-v.surgeGrace/vn.graceSec:1;O-=vn.dragMax*Ys(vn.dragStart,vn.dragFull,xe)*M*Te}}!v.isReal&&f&&f.giftShieldTimer>0&&v.meters>f.meters-1.4&&v.meters<f.meters+.5&&(O*=.86),v.draftT>0&&(O*=1.05);let G=Math.min(vn.capMult,O*b*P*B),j=i*v.speedBias*E*G*a;if(v.tumbleTimer>0&&(j*=.25),!v.isGrounded&&v.airMinSpeedM>0&&(j=Math.max(j,v.airMinSpeedM)),v.meters=Math.min(r,v.meters+j*e),v.gaitPhase+=Math.PI*2*(1.6+.28*j)*e,v.meters>=r&&!v.finishedAt&&(v.finishedAt=t,l||(l=v)),v.meters>=v.progressAnchorM+1.5)v.progressAnchorM=v.meters,v.stuckTimer=0;else if(v.stuckTimer+=e,v.stuckTimer>v.maxStuckObserved&&(v.maxStuckObserved=v.stuckTimer),v.stuckTimer>=3.5){let xe=n.findSafeRespawn(v.meters+1);v.meters=Math.max(v.meters+.5,xe.meters),v.laneX=0,v.y=1.5,v.vy=12,v.isGrounded=!1,v.airMinSpeedM=Math.max(i,6),v.invulnTimer=1.4,v.tumbleTimer=0,v.progressAnchorM=v.meters,v.stuckTimer=0}let V=n.getAIAdvice(v.meters,v.laneX,t,v.skill,v.laneBias),he=v.tumbleTimer>0?2.5:8.5;v.laneX+=(V.targetLaneX-v.laneX)*Math.min(1,e*he),!v.isReal&&f&&f.meters-v.meters>.2&&f.meters-v.meters<2.8&&Math.abs(v.laneX-f.laneX)<1.8&&(v.laneX+=(v.laneX>=f.laneX?1:-1)*2.4*e),v.vx!==0&&(v.laneX+=v.vx*e,v.vx*=Math.pow(.05,e),Math.abs(v.vx)<.05&&(v.vx=0)),v.laneX=Wn(v.laneX,-je*.5+.7,je*.5-.7);let ae=n.sampleGround(v.meters,v.laneX,t);v.hasFloor=!!ae.hasFloor,ae.isBoostPad&&(v.boostTimer=Math.max(v.boostTimer,1.5)),v.hoverTimer>0?(v.y+=(1.7-v.y)*Math.min(1,e*8),v.vy=0,v.isGrounded=!1):ae.hasFloor&&ae.isJumpPad&&v.y<=.65?(v.vy=18.5,v.y=Math.max(v.y,.25),v.isGrounded=!1,v.airMinSpeedM=Math.max(6.4,i*1.35)):(V.shouldJump&&v.isGrounded&&(v.vy=14.5,v.isGrounded=!1,v.airMinSpeedM=Math.max(i,5.2)),v.vy-=u*e,v.y+=v.vy*e,ae.hasFloor&&v.y<=ae.floorY+.06&&v.vy<=0&&v.y>=ae.floorY-1.6?(v.y=ae.floorY,v.vy=0,v.isGrounded=!0,v.airMinSpeedM=0,ae.fragileSeg&&(n.shatterGlass(ae.fragileSeg,ae.fragileCol,o,t),v.isGrounded=!1)):(!ae.hasFloor||v.y>ae.floorY+.15)&&(v.isGrounded=!1));let Me=v.isGrounded?0:1;if(v.airPose+=(Me-v.airPose)*(1-Math.exp(-10*e)),v.coinBoostTimer>0||v.hoverTimer>0){let xe=(v.trailHead-1+12)%12*2;if(v.trailCount===0||Math.abs(v.meters-v.trail[xe+1])>=.45){let Ge=v.trailHead*2;v.trail[Ge]=v.laneX,v.trail[Ge+1]=v.meters,v.trailHead=(v.trailHead+1)%12,v.trailCount<12&&(v.trailCount+=1)}}else v.trailCount>0&&(v.trailCount=0);if(v.y<-3.5){let xe=n.findSafeRespawn(v.meters);v.meters=xe.meters,v.laneX=xe.laneX,v.vx=0,v.y=1.4,v.vy=2,v.isGrounded=!1,v.tumbleTimer=.35,v.invulnTimer=1.6,v.stuckTimer=0,v.progressAnchorM=xe.meters}else if(v.invulnTimer<=0&&v.tumbleTimer<=0&&v.hoverTimer<=0){let xe=n.checkObstacleCollisions(v.meters,v.laneX,v.y,t);if(xe.hit)if(v.obstacleHits+=1,c+=1,h=xe.kind,v.shieldTimer>0)v.invulnTimer=.7,o&&R<18&&o.burst(v.laneX,v.y+1.1,-v.meters*Ee,"#38bdf8",6);else{let Ge=n.findSafeRespawn(Math.max(1,v.meters-xe.pushMeters*.65));v.meters=Math.max(.8,Ge.meters),v.vx+=xe.vx||0,v.vy=xe.kind==="bumper"?7.5:10.5,v.isGrounded=!1,v.tumbleTimer=xe.kind==="bumper"?.22:.48,v.invulnTimer=1.15,o&&c<=4&&o.burst(v.laneX,v.y+1,-v.meters*Ee,"#ff3b7f",8)}}}for(let R=0;R<d;R++)this.racers[R].prevRank=this.racers[R].rank;this._resort();let C=this.racers[this.leaderSlot],A=null;return C&&this.prevLeaderId&&C.userId!==this.prevLeaderId&&C.meters>12&&(A=C),C&&(this.prevLeaderId=C.userId),this.deferSync||this.syncInstances(t,1),{leader:C,winner:l,leadChange:A,wipeouts:c,wipeoutKind:h}}syncInstances(e=0,t=1,n=null){Xs.uTime.value=e;let i=this._dummy,r=this.racers[this.leaderSlot],o=n!==null?n:r?r.meters:0,a=o-22,l=o+52,c=0,h=0,u=0,d=0,p=0,g=0;for(let _=0;_<this.activeCount;_++){let f=this.racers[_],m=f.prevMeters+(f.meters-f.prevMeters)*t;if(m<a||m>l)continue;let y=f.prevLaneX+(f.laneX-f.prevLaneX)*t,M=f.prevY+(f.y-f.prevY)*t,x=-m*Ee,C=f.tumbleTimer>0?Wn(f.tumbleTimer*2,0,1):0,A=f.coinBoostTimer>0?1.5:f.boostTimer>0?.85:0,R=f.rank===1,v=f.isReal?f.coinsSpent>=100?1.32:f.coinsSpent>=20?1.24:f.coinsSpent>=1?1.16:1.1:1,E=Math.min(1.42,v*(R?1.08:1));f.visualScale=E,i.position.set(y,M,x),i.rotation.set(f.tumbleTimer>0?f.tumbleTimer*10:0,0,Wn(f.vx*.05,-.3,.3)),i.scale.setScalar(E),i.updateMatrix(),this.bodyInst.setMatrixAt(c,i.matrix),this._colorTmp.set(f.color),f.isReal||this._colorTmp.lerp(wg,.14),this.bodyInst.setColorAt(c,this._colorTmp);let b=c*3;this._colorTmp.set(f.accent),this._accentArray[b]=this._colorTmp.r,this._accentArray[b+1]=this._colorTmp.g,this._accentArray[b+2]=this._colorTmp.b;let P=c*4;if(this._animArray[P]=f.gaitPhase,this._animArray[P+1]=f.airPose,this._animArray[P+2]=A,this._animArray[P+3]=C,c+=1,f.hasFloor&&M>-1){let F=1.25*(R?1.65:f.isReal?1.18:1)/(1+Math.max(0,M)*.45);i.position.set(y,.02,x),i.rotation.set(0,0,0),i.scale.set(F,1,F),i.updateMatrix(),this.contactDecalInst.setMatrixAt(h,i.matrix);let O=h*2;this._decalArray[O]=Math.exp(-Math.max(0,M)*.6),this._decalArray[O+1]=R?2+.4*Math.sin(e*6):f.isReal?f.coinsSpent>=20?2:1:0,h+=1}if((f.shieldTimer>0||f.coinBoostTimer>0||f.launchTimer>0||R&&f.coinsSpent>0)&&u<40&&(i.position.set(y,M+1.05*E,x),i.rotation.set(0,e*2.5,0),i.scale.setScalar((f.launchTimer>0?1.35:1.1)*(E/1.15)),i.updateMatrix(),this.auraInst.setMatrixAt(u++,i.matrix)),(f.coinBoostTimer>0||f.hoverTimer>0||f.boostTimer>0||f.launchTimer>0)&&d+1<80){let B=R||f.coinsSpent>=20?1.45:1,F=(.7+.35*Math.sin(e*38+_))*(f.launchTimer>0?1.75:f.coinBoostTimer>0?1.25:.75)*B;for(let O=-1;O<=1;O+=2)i.position.set(y+O*.1*E,M+1.02*E,x+.28*E),i.rotation.set(.55,0,0),i.scale.set(E*.85,F,E*.85),i.updateMatrix(),this.jetFlameInst.setMatrixAt(d++,i.matrix)}if(f.trailCount>1&&p<280)for(let B=0;B<f.trailCount&&p<288;B++){let F=(f.trailHead-1-B+12)%12*2,O=1-B/f.trailCount;i.position.set(f.trail[F],.04,-f.trail[F+1]*Ee),i.rotation.set(0,0,0),i.scale.set(O*(R?1.35:1),1,O),i.updateMatrix(),this.trailInst.setMatrixAt(p++,i.matrix)}(f.rank<=3||f.coinsSpent>=20)&&g<24&&(i.position.set(y,M+1.48*E,x+.24),i.rotation.set(.18,0,0),i.scale.setScalar(R?1.65:1.22),i.updateMatrix(),this.capeInst.setMatrixAt(g++,i.matrix))}if(this.bodyInst.count=c,this.bodyInst.instanceMatrix.needsUpdate=!0,this.bodyInst.instanceColor&&(this.bodyInst.instanceColor.needsUpdate=!0),this._animAttr.needsUpdate=!0,this._accentAttr.needsUpdate=!0,this.contactDecalInst.count=h,this.contactDecalInst.instanceMatrix.needsUpdate=!0,this._decalAttr.needsUpdate=!0,this.auraInst.count=u,this.auraInst.instanceMatrix.needsUpdate=!0,this.jetFlameInst.count=d,this.jetFlameInst.instanceMatrix.needsUpdate=!0,this.trailInst.count=p,this.trailInst.instanceMatrix.needsUpdate=!0,this.capeInst.count=g,this.capeInst.instanceMatrix.needsUpdate=!0,r&&this.leaderCrownGroup){let _=r.prevMeters+(r.meters-r.prevMeters)*t,f=r.prevLaneX+(r.laneX-r.prevLaneX)*t,m=r.prevY+(r.y-r.prevY)*t,y=r.visualScale||1.2;this.leaderCrownGroup.position.set(f,m+2.35*y+Math.sin(e*5)*.12,-_*Ee),this.leaderCrownGroup.rotation.y=e*2.6}}getLeader(){return this.racers[this.leaderSlot]||this.racers[0]}getTopStandings(e=10){let t=[],n=Math.min(e,this.activeCount);for(let i=0;i<n;i++){let r=this.racers[this.sortedIndices[i]];t.push({rank:i+1,rankDelta:r.prevRank>0?r.prevRank-(i+1):0,userId:r.userId,username:r.username,nickname:r.nickname,avatarUrl:r.avatarUrl,meters:r.meters,coinsSpent:r.coinsSpent,isReal:r.isReal,isBoosted:r.coinBoostTimer>0||r.boostTimer>0,color:r.color})}return t}getProjectedBadges(e,t,n,i=8,r=null){let o=[],a=new Set,l=[],c=this.racers[this.leaderSlot];c&&(a.add(c.userId),l.push(c));for(let h=0;h<this.activeCount&&l.length<i+6;h++){let u=this.racers[this.sortedIndices[h]];(u.coinBoostTimer>0||u.isReal||h<5)&&!a.has(u.userId)&&(a.add(u.userId),l.push(u))}for(let h=0;h<l.length&&o.length<i;h++){let u=l[h];if(this._projVec.set(u.laneX,u.y+2.85,-u.meters*Ee),this._projVec.project(e),this._projVec.z>=1||this._projVec.z<-1)continue;let d=(this._projVec.x*.5+.5)*t,p=(-this._projVec.y*.5+.5)*n;if(d<105||d>820||p<290||p>1250)continue;let g=!1;if(Array.isArray(r))for(let f=0;f<r.length;f++){let m=r[f];if(d+58>m.x&&d-58<m.x+m.w&&p+18>m.y&&p-18<m.y+m.h){g=!0;break}}g||o.some(f=>Math.abs(f.sx-d)<112&&Math.abs(f.sy-p)<34)||o.push({userId:u.userId,username:u.username,avatarUrl:u.avatarUrl,name:u.nickname,rank:u.rank,sx:d,sy:p,isLeader:u.rank===1,isReal:u.isReal,boost:u.coinBoostTimer>0||u.boostTimer>0||u.launchTimer>0})}return o}getActiveSpotlights(e,t,n,i=3){let r=[];for(let a=0;a<this.activeCount;a++){let l=this.racers[a];l.spotlightTimer<=0||r.push(l)}r.sort((a,l)=>l.spotlightTimer-a.spotlightTimer);let o=[];for(let a=0;a<r.length&&o.length<i;a++){let l=r[a];if(this._projVec.set(l.laneX,l.y+1.4,-l.meters*Ee),this._projVec.project(e),this._projVec.z>=1||this._projVec.z<-1)continue;let c=(this._projVec.x*.5+.5)*t,h=(-this._projVec.y*.5+.5)*n;c<40||c>880||h<230||h>1280||o.push({userId:l.userId,name:l.nickname,avatarUrl:l.avatarUrl,emoji:l.spotlightEmoji||"\u{1FA99}",label:l.spotlightLabel||"+5m FIRLADI!",color:l.spotlightColor||"#fb7185",timer:l.spotlightTimer,sx:c,sy:h})}return o}};var go=class{constructor(e={}){this.enabled=!0,this.ttsEnabled=!0,this.volume=.95,this.muted=!1,this.forceMuted=!!e.forceMuted,this._speakTimer=null,this.activeText="\u{1F399}\uFE0F B\xDCY\xDCK PARKUR BA\u015ELADI! Y\xFCzlerce yar\u0131\u015F\xE7\u0131 zirveye ko\u015Fuyor!",this.activeTag="CANLI SP\u0130KER",this.activeMood="hype",this.activeTimer=4.5,this.maxTimer=4.5,this.currentPriority=0,this.queue=[],this.lastSpokenAt=-10,this.lastEventTimes=new Map,this._trVoice=null,this._voiceSearched=!1}setConfig(e={}){if(typeof e.commentator_enabled=="boolean"&&(this.enabled=e.commentator_enabled),typeof e.commentator_tts_enabled=="boolean"&&(this.ttsEnabled=e.commentator_tts_enabled),typeof e.commentator_volume=="number"&&(this.volume=Math.max(0,Math.min(1,e.commentator_volume))),this.muted=!!e.muted,(!this.enabled||!this.ttsEnabled||this.muted)&&typeof window<"u"&&window.speechSynthesis)try{window.speechSynthesis.cancel()}catch{}}_pick(e){return e[Math.floor(Math.random()*e.length)]}_canEnqueue(e,t,n){let i=this.lastEventTimes.get(e)??-999;return n-i<t?!1:(this.lastEventTimes.set(e,n),!0)}say(e,{priority:t=1,mood:n="hype",tag:i="SP\u0130KER",duration:r=4.2,elapsed:o=0}={}){if(!this.enabled||!e)return!1;let a={text:e,priority:t,mood:n,tag:i,duration:r,createdAt:o};return t>=4||this.activeTimer<=0||t>this.currentPriority?(this._activate(a,o),!0):(this.queue.length<3&&(this.queue.push(a),this.queue.sort((l,c)=>c.priority-l.priority)),!0)}_activate(e,t){this.activeText=e.text,this.activeMood=e.mood||"hype",this.activeTag=e.tag||"SP\u0130KER",this.activeTimer=e.duration||4.2,this.maxTimer=this.activeTimer,this.currentPriority=e.priority,this.lastSpokenAt=t,this._speak(e.text,e.priority)}_resolveVoice(){if(typeof window>"u"||!window.speechSynthesis)return null;if(this._voiceSearched&&this._trVoice)return this._trVoice;try{let e=window.speechSynthesis.getVoices();e&&e.length>0&&(this._voiceSearched=!0,this._trVoice=e.find(t=>/^tr/i.test(t.lang))||e.find(t=>/turkish|türkçe/i.test(t.name))||e[0])}catch{}return this._trVoice}_speak(e,t=1){if(this.forceMuted||!this.enabled||!this.ttsEnabled||this.muted||typeof window>"u"||!window.speechSynthesis||typeof window.SpeechSynthesisUtterance!="function")return;let n=String(e).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,"").replace(/\s+/g," ").trim();if(n)try{let i=window.speechSynthesis;if(this._speakTimer&&(clearTimeout(this._speakTimer),this._speakTimer=null),t>=4&&(i.speaking||i.pending)){i.cancel(),this._speakTimer=setTimeout(()=>{this._speakTimer=null,this._dispatchUtterance(i,n,t)},40);return}else if(i.speaking||i.pending)return;this._dispatchUtterance(i,n,t)}catch{}}_dispatchUtterance(e,t,n){try{let i=new window.SpeechSynthesisUtterance(t),r=this._resolveVoice();r&&(i.voice=r),i.lang="tr-TR",i.rate=n>=4?1.18:1.1,i.pitch=n>=4?1.12:1.05,i.volume=this.volume,e.speak(i)}catch{}}onRaceStart(e,t,n=0){let i=[`Yar\u0131\u015F #${e} start ald\u0131! ${t} yar\u0131\u015F\xE7\u0131 birden engellere h\xFCcum ediyor!`,`Ve start verildi! ${t} isim parkurda birbirini eziyor, heyecan tavan yapt\u0131!`,`Yar\u0131\u015F #${e} ba\u015Flad\u0131! Yorum at ya da jeton g\xF6nder, an\u0131nda yar\u0131\u015Fa dal!`];this.say(this._pick(i),{priority:2,mood:"start",tag:`YARI\u015E #${e}`,duration:4.5,elapsed:n})}onLeadChange(e,t,n=0){if(!this._canEnqueue("lead",4.5,n))return;let i=[`Liderlik el de\u011Fi\u015Ftirdi! ${e}, ${Math.floor(t)} metrede taht\u0131 devrald\u0131!`,`\u0130nan\u0131lmaz atak! ${e} \xF6n grubu yard\u0131 ge\xE7ti ve 1. s\u0131raya oturdu!`,`\u015Eimdi ekran ba\u015F\u0131nda herkes nefesini tuttu, ${e} liderli\u011Fe y\xFCkseldi!`];this.say(this._pick(i),{priority:3,mood:"lead",tag:"L\u0130DER DE\u011E\u0130\u015ET\u0130",duration:4,elapsed:n})}onCoinSurge(e,t,n,i,r=0,o=5,a=0){if(!this._canEnqueue(`coin_${e}`,2,r))return;let l=Math.round(o||Math.min(18,t*5)),c=a>0?[`BOMBA ETK\u0130S\u0130! ${e} +${l}m f\u0131rlad\u0131 ve tam ${a} rakibi birden geriye savurdu!`,`DESTEK YA\u011EDI! ${e} ${t} jetonla +${l}m s\u0131\xE7rad\u0131, ${a} ki\u015Fiyi da\u011F\u0131tarak #${n}. s\u0131raya u\xE7tu!`]:[`G\xDCL FIRLATMASI! ${e} ${t} jetonla roketi yakt\u0131, +${l}m f\u0131rlay\u0131p #${n}. s\u0131raya \xE7\u0131kt\u0131!`,`${e} +${l} metre ileri f\u0131rlad\u0131! \u0130nan\u0131lmaz jeton ata\u011F\u0131yla #${n}. s\u0131rada!`];this.say(this._pick(c),{priority:i>=3?4:3,mood:"coin",tag:a>0?`\u{1F4A5} +${l}m & ${a} RAK\u0130P \u015EOK`:`\u{1F339} +${l}m FIRLATMA`,duration:4.2,elapsed:r})}onMassWipeout(e,t,n=0){if(e<2||!this._canEnqueue("wipeout",5.5,n))return;let r={sweeper:"d\xF6nen s\xFCp\xFCr\xFCc\xFC",hammer:"dev balyoz",boulder:"dev kaya",piston:"piston duvar",wall:"\xE7elik barikat",hurdle:"engel"}[t]||"engel",o=[`ORTALIK KARI\u015ETI! ${e} yar\u0131\u015F\xE7\u0131 birden ${r} darbesiyle havaya u\xE7tu!`,`B\xFCy\xFCk \xE7arp\u0131\u015Fma! ${r} tam ${e} ki\u015Fiyi parkurda savurdu!`,`\u0130\u015Fte kaos budur! ${r} \xF6n\xFCnde adeta yaprak d\xF6k\xFCm\xFC ya\u015Fan\u0131yor!`];this.say(this._pick(o),{priority:2,mood:"chaos",tag:"B\xDCY\xDCK \xC7ARPI\u015EMA",duration:3.8,elapsed:n})}onFinalSprint(e,t,n=0){if(!this._canEnqueue("final",12,n))return;let i=[`SON ${Math.ceil(t)} METRE! ${e} \xF6nde ama her an devrilebilir, roketler konu\u015Fuyor!`,`F\u0130N\u0130\u015EE SON ADIMLAR! ${e} lider, arkadan dev takip var!`];this.say(this._pick(i),{priority:4,mood:"sprint",tag:"F\u0130NAL SPR\u0130NT\u0130",duration:4.4,elapsed:n})}onWinner(e,t,n=0){let i=t>1?`${t}. \u015Fampiyonlu\u011Fu`:"ilk \u015Fampiyonlu\u011Fu",r=[`VE \u015EAMP\u0130YON ${e}! \u0130nan\u0131lmaz fini\u015Fle ${i} ilan etti!`,`KUPAYI KALDIRDI! ${e} rakiplerini geride b\u0131rak\u0131p zafere ula\u015Ft\u0131!`];this.say(this._pick(r),{priority:5,mood:"win",tag:"\u{1F3C6} \u015EAMP\u0130YON",duration:5.5,elapsed:n})}onNewChallenger(e,t=0){if(!this._canEnqueue("challenger",6.5,t))return;let n=[`Ho\u015F geldin ${e}! Yorumunla yar\u0131\u015Fa kat\u0131ld\u0131n, bakal\u0131m \u0130lk 10'a girebilecek misin!`,`${e} parkura ini\u015F yapt\u0131! Be\u011Feni ve jetonlarla s\u0131ra atlama zaman\u0131!`];this.say(this._pick(n),{priority:1,mood:"join",tag:"YEN\u0130 YARI\u015E\xC7I",duration:3.5,elapsed:t})}testSpeak(e=0){let t="Yay\u0131n spikeri haz\u0131r! 100 yar\u0131\u015F\xE7\u0131 parkura f\u0131rl\u0131yor, jeton ve yorumlarla ilk 10 sava\u015F\u0131 ba\u015Fl\u0131yor!";return this._activate({text:t,priority:5,mood:"hype",tag:"SP\u0130KER TEST",duration:4.5,createdAt:e},e),t}update(e,t=0){if(this.enabled&&(this.activeTimer>0&&(this.activeTimer-=e,this.activeTimer<=0&&(this.currentPriority=0)),this.activeTimer<=0&&this.queue.length>0)){for(;this.queue.length>0&&t-this.queue[0].createdAt>5;)this.queue.shift();if(this.queue.length>0&&t-this.lastSpokenAt>=1.2){let n=this.queue.shift();this._activate(n,t)}}}getDisplayState(){return{enabled:this.enabled,activeText:this.activeText,tag:this.activeTag,mood:this.activeMood,isSpeaking:this.enabled&&this.activeTimer>0,speakProgress:this.maxTimer>0?Math.max(0,Math.min(1,this.activeTimer/this.maxTimer)):0}}};var eu=3.2,_o=8,vo=8,xo=class{constructor(e){this.scene=e,this.beams=[],this.rings=[],this._beamCursor=0,this._ringCursor=0;let t=new nt(.95,1.45,26,14,1,!0);t.translate(0,13,0);for(let i=0;i<_o;i++){let r=Pe(new gt({color:"#fb7185",transparent:!0,opacity:0,blending:Lt,side:ht,depthWrite:!1}),"v71_gift_beam"),o=new oe(t,r);o.visible=!1,o.frustumCulled=!1,e.add(o),this.beams.push({mesh:o,mat:r,life:0,maxLife:.95,x:0,meters:0})}let n=new Si(.65,1,28);n.rotateX(-Math.PI*.5);for(let i=0;i<vo;i++){let r=Pe(new gt({color:"#ef4444",transparent:!0,opacity:0,blending:Lt,side:ht,depthWrite:!1}),"v71_gift_ring"),o=new oe(n,r);o.visible=!1,o.frustumCulled=!1,e.add(o),this.rings.push({mesh:o,mat:r,life:0,maxLife:.72,maxRadius:11})}}spawnLaunchBeam(e,t,n="#fb7185"){let i=this.beams[this._beamCursor];this._beamCursor=(this._beamCursor+1)%_o,i.life=.95,i.maxLife=.95,i.x=e,i.meters=t,i.mat.color.set(n),i.mat.opacity=.78,i.mesh.position.set(e,.1,-t*eu),i.mesh.scale.set(1.1,1,1.1),i.mesh.visible=!0,this.spawnShockwave(e,t,n,4.8)}spawnShockwave(e,t,n="#ef4444",i=11){let r=this.rings[this._ringCursor];this._ringCursor=(this._ringCursor+1)%vo,r.life=.72,r.maxLife=.72,r.maxRadius=i,r.mat.color.set(n),r.mat.opacity=.92,r.mesh.position.set(e,.18,-t*eu),r.mesh.scale.set(.9,1,.9),r.mesh.visible=!0}update(e){if(!(e<=0)){for(let t=0;t<_o;t++){let n=this.beams[t];if(n.life<=0)continue;if(n.life-=e,n.life<=0){n.mesh.visible=!1;continue}let i=1-n.life/n.maxLife,r=1.05-i*.45;n.mesh.scale.set(r,1+i*.45,r),n.mat.opacity=Math.max(0,(1-i)*(1-i)*.78)}for(let t=0;t<vo;t++){let n=this.rings[t];if(n.life<=0)continue;if(n.life-=e,n.life<=0){n.mesh.visible=!1;continue}let i=1-n.life/n.maxLife,o=.9+(1-Math.pow(1-i,2))*n.maxRadius;n.mesh.scale.set(o,1,o),n.mat.opacity=Math.max(0,(1-i)*.92)}}}reset(){for(let e=0;e<_o;e++)this.beams[e].life=0,this.beams[e].mesh.visible=!1;for(let e=0;e<vo;e++)this.rings[e].life=0,this.rings[e].mesh.visible=!1}};function tu(s,e,t,n,i,r){let a=2/Math.max(1e-4,i),l=a*r,c=1/(1+l+.48*l*l+.235*l*l*l),h=s-e,u=(t[n]+a*h)*r;return t[n]=(t[n]-a*u)*c,e+(h+u)*c}var yo=class{constructor(e,t,n,i,r={}){this.webglCanvas=e,this.hudCanvas=t,this.hudCtx=t.getContext("2d"),this.avatars=n,this.audio=i,this.isPreview=!!r.isPreview,this.is3D=!0,this.W=1080,this.H=1920,this.SAFE={left:36,right:888,top:215,bottom:1320};let{clamp:o,lerp:a,graphemeTruncate:l}=window.SkyClimbUtils;this.clamp=o,this.lerp=a,this.graphemeTruncate=l,this.hudDpr=this.isPreview?.5:1,this.hudCanvas.width=Math.round(this.W*this.hudDpr),this.hudCanvas.height=Math.round(this.H*this.hudDpr),this.config={tower_height_meters:450,checkpoint_interval:90,uninterrupted_climb_seconds:90,crowd_size:100,entry_mode:"comment_or_coin",min_entry_coins:1,commentator_enabled:!0,commentator_tts_enabled:!0,commentator_volume:.95,base_rose_drop_min:2,base_rose_drop_max:15,max_boulders_on_screen:25,max_comment_blocks:2,comment_cooldown_sec:8,sound_volume:.85,sfx_volume:.85,music_volume:.35,ambient_music:!1,muted:!1,show_safe_zone:!1,fx_quality:"high",photosensitive_safe:!0,auto_fps_guard:!0,like_turbo_per_like:1.4,combo_window_sec:2.5,boss_pierces_shield:!0,cta_text:"\u{1F4AC} YAZ=KATIL \u2022 \u{1FA99} JETON=ROKET & ZAFER \u2022 \u{1F3C6} \u0130LK 10 CANLI",stream_title:"B\xDCY\xDCK PARKUR YARI\u015EI",streamer_name:"Yay\u0131nc\u0131",language:"tr",pfp_safe_mode:!1,idle_hazards_enabled:!0,team_mode:{enabled:!1},theme_override:"auto"};let c=typeof window<"u"&&window.location?new URLSearchParams(window.location.search):null;this._qaSeed=c&&c.get("seed")?Number(c.get("seed")):null,this._qaCrowd=c&&c.get("crowd")?Number(c.get("crowd")):null,this._qaWarpTo=c&&c.get("qa")==="1"&&c.get("warpTo")?Number(c.get("warpTo")):null,this._qaFreeze=c&&c.get("qa")==="1"&&c.get("freeze")==="1",this.towerLevel=1,this.worldSeed=this._qaSeed||20261126,this._qaCrowd&&(this.config.crowd_size=this._qaCrowd),this.resetEpoch=0,this.checkpointMeters=0,this.highestMeters=0,this.paused=!1,this.isSimulation=!0,this.pinnedRival="",this.lastFall=null,this.scars=[],this.pendingScars=[],this.pendingHighlights=[],this.highlightSeq=0,this.teamScores={left:0,right:0},this.saboteurs=[],this.saviors=[],this.winners=[],this.tugHistory=[],this.raceState="RACE",this.celebrateTimer=0,this.currentWinner=null,this._finalSprintAnnounced=!1,this.feverCharge=0,this.feverMode="NORMAL",this.hyperLockTimer=0,this.hyperCooldown=0,this.comboCount=0,this.comboTimer=0,this.trauma=0,this.fovImpulse=0,this.currentFov=50,this.camFocusM=0,this.camFocusX=0,this._camVel={m:0,x:0},this._camZoom=0,this._crownBeatTimer=0,this._lastCrownBeatAt=-99,this._leaderY=0,this._surgeCamTimer=0,this._surgeUserId="",this._plateSmooth=new Map,this.worldPopups=[],this._scratchCol=new ee,this.elapsed=0,this.acc=0,this.STEP=1/60,this.hud=new window.SkyClimbHUD(this.W,this.H,this.SAFE,100,860),this.commentator=new go({forceMuted:this.isPreview||!!(this.audio&&this.audio.forceMuted)}),this.frameTimes=[],this.fps=60,this.frameMs=16.6,this.p95Ms=16.6,this.slowDuration=0,this.bloomDegraded=!1,this.rafId=null,this.lastTs=0,this.onWinCallback=null,this._lastWonLevel=0,this._projVec=new L,this._initThree(),this._qaWarpTo&&this._qaWarpTo>0?(this._warpHeadlessly(this._qaWarpTo),this._qaFreeze&&(this.paused=!0)):this.commentator.onRaceStart(this.towerLevel,this.crowd.activeCount,0)}_warpHeadlessly(e){let t=this.STEP,n=this.clamp(e,1,(this.config.tower_height_meters||450)-2);for(let i=0;i<7500&&(this._step(t),!(this.meters>=n));i++);this.acc=0,this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0)}_initThree(){this.renderer=new Br({canvas:this.webglCanvas,antialias:!0,alpha:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});let e=!1;try{let r=this.renderer.getContext(),o=r.getExtension("WEBGL_debug_renderer_info");if(o){let a=String(r.getParameter(o.UNMASKED_RENDERER_WEBGL)||"");/swiftshader|llvmpipe|software/i.test(a)&&(e=!0)}}catch{}this.qualityTier=this.isPreview||e?2:0,this.useBloom=this.qualityTier===0;let t=this.isPreview?.5:this.qualityTier===0?1:.9;this.renderer.setPixelRatio(t),this.renderer.setSize(this.W,this.H,!1),this.renderer.toneMapping=ks,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=xt,this.renderer.shadowMap.enabled=!this.isPreview,this.renderer.shadowMap.type=Al,this.renderer.info.autoReset=!1,this._reloadTimer=null,this.webglCanvas.addEventListener("webglcontextlost",r=>{r.preventDefault(),this._reloadTimer||(this._reloadTimer=setTimeout(()=>window.location.reload(),1500))}),this.webglCanvas.addEventListener("webglcontextrestored",()=>{this._reloadTimer&&(clearTimeout(this._reloadTimer),this._reloadTimer=null),this._rebuildEnvironment()}),this.scene=new ss,this.fog=new Or("#7dd3fc",.0017),this.scene.fog=this.fog,this.envTargets=[],this._rebuildEnvironment(),this.camera=new zt(50,this.W/this.H,.5,720),this.camera.setViewOffset(this.W,this.H,78,0,this.W,this.H),this.camera.position.set(0,20,88),this.camera.lookAt(0,.5,42.9),this.skyDome=kh(),this.scene.add(this.skyDome.mesh),this.hemiLight=new qr("#e0f2fe","#64748b",.65),this.scene.add(this.hemiLight),this.sunLight=new Hs("#fff4e0",2.4),this.sunLight.position.set(16,36,22),this.sunLight.castShadow=!this.isPreview;let n=this.qualityTier===0?2048:1024;this.sunLight.shadow.mapSize.set(n,n),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=120;let i=28;if(this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new Hs("#9fd8ff",1.2),this.rimLight.position.set(-10,12,48),this.scene.add(this.rimLight),this.scene.add(this.rimLight.target),this.pfpCache=new ao(64),this.particles=new fo(this.scene),this.track=new uo(this.scene,this.pfpCache,this.particles),this.track.buildCourse(this.worldSeed,this.config.tower_height_meters||450,this.config.checkpoint_interval||90),this.crowd=new mo(this.scene,this.pfpCache,this.config.crowd_size||100),this.crowd.deferSync=!0,this.composer=null,this.bloomPass=null,!this.isPreview&&this.qualityTier===0){let r=new Ut(this.W,this.H,{samples:4,type:jt});this.composer=new io(this.renderer,r),this.composer.setSize(this.W,this.H),this.composer.addPass(new so(this.scene,this.camera)),this.bloomPass=new us(new W(540,960),.45,.4,.92),this.composer.addPass(this.bloomPass),this.composer.addPass(new ro)}this.pausedEventQueue=[],this.giftFx=new xo(this.scene),this.renderer.compile(this.scene,this.camera),this.crowd.syncInstances(0,1,0),this._syncSceneToMeters(0)}get meters(){let e=this.crowd?this.crowd.getLeader():null;return e?e.meters:0}set meters(e){let t=Number(e||0),n=this.crowd?this.crowd.getLeader():null;n&&(n.meters=t,n.prevMeters=t,n.progressAnchorM=t)}start(){this.lastTs=performance.now();let e=t=>{let n=performance.now();try{let i=(t-this.lastTs)/1e3;if(this.lastTs=t,i>.5)this.acc=0;else{let a=this.clamp(i,0,.05);for(this.acc+=a;this.acc>=this.STEP;)this._step(this.STEP),this.acc-=this.STEP}this.pfpCache.processUploads(1),this.render(),this.audio&&!this.isPreview&&this.audio.updateMusic(this.meters,this.feverMode!=="NORMAL",this.paused);let r=performance.now()-n;this.frameTimes.push(r),this.frameTimes.length>60&&this.frameTimes.shift();let o=Math.max(.001,Math.min(.1,i));if(this.fps=this.lerp(this.fps,Math.min(120,1/o),.1),this.frameMs=r,this.frameTimes.length>=10){let a=[...this.frameTimes].sort((l,c)=>l-c);this.p95Ms=a[Math.floor(a.length*.95)]}this.config.auto_fps_guard&&this.useBloom&&!this.isPreview&&(this.p95Ms>20.8||this.fps<42?(this.slowDuration+=o,this.slowDuration>3&&(this.useBloom=!1,this.bloomDegraded=!0,this.slowDuration=0)):this.slowDuration=0)}catch(i){console.error("SkyClimb 3D frame error:",i)}this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stop(){this.rafId&&cancelAnimationFrame(this.rafId)}addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}recordHighlight(e,t,n,i,r,o=""){this.highlightSeq+=1,this.pendingHighlights.push({id:`${e}_${Date.now().toString(36)}_${this.highlightSeq}`,kind:e,title:t,subtitle:n,score:i,meters:Number(this.meters.toFixed(1)),actor:r||"",user_id:o||"",timestamp:Date.now()/1e3}),this.pendingHighlights.length>12&&this.pendingHighlights.shift()}getTelemetry(){return{fps:Number(this.fps.toFixed(1)),frame_ms:Number(this.frameMs.toFixed(2)),p95_ms:Number(this.p95Ms.toFixed(2)),active_boulders:this.track.boulders.filter(e=>e.active).length,active_particles:this.particles.activeCount,audio_state:this.audio?this.audio.getStateLabel():"none",climber_state:this.raceState,meters:Number(this.meters.toFixed(1)),fever_charge:Number(this.feverCharge.toFixed(1)),combo:this.comboCount}}consumeSyncExtras(){return{new_scars:this.pendingScars.splice(0,this.pendingScars.length),new_highlights:this.pendingHighlights.splice(0,this.pendingHighlights.length)}}_rebuildEnvironment(){if(!this.renderer||!this.scene)return;for(let t=0;t<this.envTargets.length;t++)this.envTargets[t]&&this.envTargets[t].dispose();this.envTargets.length=0;let e=new is(this.renderer);for(let t=0;t<wn.length;t++){let n=Hh(wn[t]),i=e.fromScene(n,.02);this.envTargets.push(i),n.traverse(r=>{r.isMesh&&(r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose())})}e.dispose(),this.envTargets[0]&&(this.scene.environment=this.envTargets[0].texture,this.scene.environmentIntensity=.72)}applyConfig(e){if(!e)return;let t=this.config.fx_quality,n=!!this.config.pfp_safe_mode,i=this.config.tower_height_meters,r=this.config.checkpoint_interval;Object.assign(this.config,e),e.fx_quality!==void 0&&e.fx_quality!==t&&(this.bloomDegraded=!1),e.crowd_size!==void 0&&this.crowd&&this.crowd.setCrowdSize(e.crowd_size),this.track&&(this.config.tower_height_meters!==i||this.config.checkpoint_interval!==r)&&this.track.buildCourse(this.worldSeed,this.config.tower_height_meters||450,this.config.checkpoint_interval||90);let o=!!this.config.pfp_safe_mode;this.pfpCache.setSafeMode(o),o&&!n&&this.track.resetScarTextures(),this.avatars&&typeof this.avatars.setSafeMode=="function"&&this.avatars.setSafeMode(o),this.useBloom=!!this.composer&&!this.isPreview&&!this.bloomDegraded&&this.qualityTier===0&&this.config.fx_quality==="high",this.audio&&this.audio.setConfig(this.config),this.commentator&&this.commentator.setConfig(this.config)}applySnapshot(e){if(!e||this._qaWarpTo)return;let t=this.worldSeed;if(typeof e.reset_epoch=="number"&&(this.resetEpoch=e.reset_epoch),typeof e.world_seed=="number"&&(this.worldSeed=e.world_seed),typeof e.tower_level=="number"&&(this.towerLevel=Math.max(1,e.tower_level)),this._lastWonLevel=Math.min(this._lastWonLevel,Math.max(0,this.towerLevel-1)),typeof e.paused=="boolean"&&(this.paused=e.paused),typeof e.pinned_rival=="string"&&(this.pinnedRival=e.pinned_rival),e.last_fall!==void 0&&(this.lastFall=e.last_fall),Array.isArray(e.scars)&&(this.scars=e.scars),e.team_scores&&(this.teamScores=e.team_scores),typeof e.checkpoint_meters=="number"&&(this.checkpointMeters=e.checkpoint_meters),typeof e.highest_meters=="number"&&(this.highestMeters=e.highest_meters),Array.isArray(e.saboteurs)&&(this.saboteurs=e.saboteurs),Array.isArray(e.saviors)&&(this.saviors=e.saviors),Array.isArray(e.winners)&&(this.winners=e.winners),e.adapter_status&&(this.isSimulation=e.adapter_status.mode==="mock"),this.worldSeed!==t&&this.track.buildCourse(this.worldSeed,this.config.tower_height_meters||450,this.config.checkpoint_interval||90),typeof e.current_meters=="number"&&Math.abs(e.current_meters-this.meters)>14){let n=this.config.tower_height_meters||450;e.current_meters>=n-.2&&(this._lastWonLevel=Math.max(this._lastWonLevel,this.towerLevel));let i=this.clamp(e.current_meters,0,Math.max(0,n-7));this.crowd.resetCourse(i,n),this.camFocusM=Math.max(0,i-2),this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0)}}applyModerationRedact(e){if(!e||(Array.isArray(e.saboteurs)&&(this.saboteurs=e.saboteurs),Array.isArray(e.saviors)&&(this.saviors=e.saviors),Array.isArray(e.scars)&&(this.scars=e.scars),Array.isArray(e.winners)&&(this.winners=e.winners),e.last_fall!==void 0&&(this.lastFall=e.last_fall),typeof e.pinned_rival=="string"&&(this.pinnedRival=e.pinned_rival),e.action==="unban"||e.action==="unmute"))return;let t=e.keys||[];if(e.action==="scrub_avatars"){this.pfpCache.clearAllNonDefault(),this.track.resetScarTextures();return}if(this.pfpCache.redactKeys(t),this.track.resetScarTextures(),!t.length)return;let n=new Set(t.map(r=>String(r).toLowerCase())),i=(r,o)=>r&&n.has(String(r).toLowerCase())||o&&n.has(String(o).toLowerCase());this.hud.commentBlocks=this.hud.commentBlocks.filter(r=>!i(r.seed,r.nickname)),this.hud.activeBanner&&i(this.hud.activeBanner.seed,"")&&(this.hud.activeBanner=null),this.hud.bannerQueue=this.hud.bannerQueue.filter(r=>!i(r.seed,""));for(let r=0;r<this.crowd.racers.length;r++){let o=this.crowd.racers[r];(i(o.userId,o.nickname)||i(o.username,""))&&(o.nickname=`Yar\u0131\u015F\xE7\u0131_${o.slot+1}`,o.avatarUrl="")}}handleControlAction(e){if(!e)return;let t=e.action;if(t==="reset_round")typeof e.reset_epoch=="number"&&(this.resetEpoch=e.reset_epoch),typeof e.world_seed=="number"&&(this.worldSeed=e.world_seed),this.resetRound();else if(t==="reset_session")typeof e.reset_epoch=="number"&&(this.resetEpoch=e.reset_epoch),typeof e.world_seed=="number"&&(this.worldSeed=e.world_seed),this.resetSession();else if(t==="pause"||t==="panic_freeze")this.paused=!0,t==="panic_freeze"&&(this.pausedEventQueue.length=0);else if(t==="resume"){if(this.paused=!1,this.pausedEventQueue.length>0){let n=this.pausedEventQueue.splice(0,this.pausedEventQueue.length);for(let i=0;i<n.length;i++)this.enqueueEvent(n[i])}}else if(t==="set_rival")this.pinnedRival=e.text||"";else if(t==="clear_rival")this.pinnedRival="";else if(t==="jump_to"){let n=this.config.tower_height_meters||450,i=this.clamp(Number(e.value||n*.78),0,n-2);this._lastWonLevel=Math.min(this._lastWonLevel,Math.max(0,this.towerLevel-1)),this.raceState="RACE",this.crowd.resetCourse(i,n),this.camFocusM=Math.max(0,i-2),this.checkpointMeters=Math.floor(i/(this.config.checkpoint_interval||90))*(this.config.checkpoint_interval||90),this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0)}else if(t==="test_checkpoint"){let n=this.config.checkpoint_interval||90,i=this.config.tower_height_meters||450;this.raceState="RACE",this.crowd.resetCourse(n,i),this.camFocusM=Math.max(0,n-2),this.checkpointMeters=n,this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0),this.particles.burst(0,2,-n*Ee,"#10b981",30),this.audio&&this.audio.playCheckpoint()}else if(t==="test_victory"){let n=this.config.tower_height_meters||450,i=Math.max(10,n-8.5);this._lastWonLevel=Math.min(this._lastWonLevel,Math.max(0,this.towerLevel-1)),this.raceState="RACE",this.crowd.resetCourse(i,n),this.camFocusM=Math.max(0,i-2),this.crowd.syncInstances(this.elapsed,1,this.camFocusM),this._syncSceneToMeters(0)}else if(t==="test_fever")this.feverCharge=100,this.feverMode="HYPER",this.hyperLockTimer=6,this.hud.pushBanner("\u{1F525} HYPER N\u0130TRO!","T\xFCm parkurda 1.8x s\xFCper h\u0131z!","","fever","#fbbf24",2.4,3),this.audio&&this.audio.playFever();else if(t==="test_boss")this.enqueueEvent({type:"gift",event_id:`boss_${Date.now()}`,user_id:"studio_boss",username:"studyotest",nickname:"St\xFCdyo \u015Eampiyonu",gift_name:"Hand Hearts",coins:100,count:1,effect:"earthquake_boss",power:2});else if(t==="test_commentator")this.commentator.testSpeak(this.elapsed);else if(t==="sound_test"&&this.audio){let n=this.audio.unlock();n&&n.state==="suspended"&&typeof n.resume=="function"?n.resume().then(()=>this.audio.playCheckpoint()).catch(()=>{}):this.audio.playCheckpoint()}}resetRound(){let e=this.config.tower_height_meters||450,t=this.config.checkpoint_interval||90;this.checkpointMeters=0,this.lastFall=null,this.raceState="RACE",this.celebrateTimer=0,this.currentWinner=null,this._finalSprintAnnounced=!1,this.feverCharge=0,this.feverMode="NORMAL",this.hyperLockTimer=0,this.hyperCooldown=0,this.trauma=0,this.fovImpulse=0,this.comboCount=0,this.comboTimer=0,this.camFocusM=0,this.camFocusX=0,this._camVel.m=0,this._camVel.x=0,this._camZoom=0,this._crownBeatTimer=0,this._leaderY=0,this._surgeCamTimer=0,this._surgeUserId="",this._plateSmooth.clear(),this.worldPopups.length=0,this.giftFx&&this.giftFx.reset(),this.pendingScars=[],this.pendingHighlights=[],this._lastWonLevel=Math.min(this._lastWonLevel,Math.max(0,this.towerLevel-1)),this.particles.reset(),this.track.buildCourse(this.worldSeed,e,t),this.crowd.resetCourse(0,e),this.hud.reset(),this.crowd.syncInstances(0,1,0),this._syncSceneToMeters(0),this.hud.pushBanner(`YARI\u015E #${this.towerLevel} BA\u015ELADI!`,`${this.crowd.activeCount} Yar\u0131\u015F\xE7\u0131 \u2022 Hedef ${e}m \u{1F3C1}`,"","round","#22d3ee",2.4,2),this.commentator.onRaceStart(this.towerLevel,this.crowd.activeCount,this.elapsed)}resetSession(){this.towerLevel=1,this._lastWonLevel=0,this.highestMeters=0,this.saboteurs=[],this.saviors=[],this.winners=[],this.scars=[],this.teamScores={left:0,right:0},this.tugHistory=[],this.resetRound()}_updateLocalLeaderboard(e){let t=Math.max(1,e.coins||1)*Math.max(1,e.count||1),i=e.effect==="rescue_jetpack"||e.effect==="rescue_elevator"?this.saviors:this.saboteurs,r=i.find(o=>o.user_id===e.user_id);r||(r={user_id:e.user_id,username:e.username,nickname:e.nickname||e.username,avatar_url:e.avatar_url,total_coins:0,action_count:0},i.push(r)),r.total_coins+=t,r.action_count+=Math.max(1,e.count||1),e.avatar_url&&(r.avatar_url=e.avatar_url),i.sort((o,a)=>a.total_coins-o.total_coins||a.action_count-o.action_count),i.length>200&&(i.length=200)}_recordLocalWinner(e){if(!e)return 1;let t=(e.userId||e.username||e.nickname).toLowerCase(),n=this.winners.find(i=>(i.user_id||i.username||i.nickname||"").toLowerCase()===t);return n?(n.wins=(n.wins||1)+1,n.total_coins=Math.max(n.total_coins||0,Math.round(e.coinsSpent||0))):(n={user_id:e.userId||t,username:e.username||e.nickname||t,nickname:e.nickname||e.username||t,avatar_url:e.avatarUrl||"",wins:1,total_coins:Math.round(e.coinsSpent||0)},this.winners.push(n)),this.winners.sort((i,r)=>(r.wins||0)-(i.wins||0)||(r.total_coins||0)-(i.total_coins||0)),this.winners.length>12&&(this.winners.length=12),n.wins}enqueueEvent(e){if(!e)return;if(this.paused){this.pausedEventQueue.length<40&&this.pausedEventQueue.push(e);return}let t=this.config.tower_height_meters||450,n=e.user_id?this.crowd.joinOrBoostViewer(e,0,{entryMode:this.config.entry_mode||"comment_or_coin",minEntryCoins:this.config.min_entry_coins||1,maxM:t}):{accepted:!1};if(e.type==="gift"){this._updateLocalLeaderboard(e);let i=Math.max(1,e.coins||1)*Math.max(1,e.count||1),r=e.effect==="rescue_jetpack"||e.effect==="rescue_elevator";this.tugHistory.push({ts:this.elapsed,isSabotage:!r,coins:i}),this.tugHistory.length>200&&this.tugHistory.shift(),this.config.team_mode&&this.config.team_mode.enabled?(e.team_side==="left"||e.team_side==="right")&&(this.teamScores[e.team_side]=(this.teamScores[e.team_side]||0)+i*5):this.teamScores[r?"right":"left"]=(this.teamScores[r?"right":"left"]||0)+i*5,this.comboCount+=1,this.comboTimer=this.config.combo_window_sec||2.5,this.feverCharge=Math.min(100,this.feverCharge+Math.min(25,i*1.5));let o=n.racer,a=o?o.rank:1,l=n.tier||1,c=Math.round(n.launchMeters||Math.min(18,i*5)),h=n.giftEmoji||(i<5?"\u{1F339}":"\u{1FA99}"),u=n.giftColor||"#fb7185";o&&(this.giftFx&&this.giftFx.spawnLaunchBeam(o.laneX,o.meters,u),this.particles.burst(o.laneX,o.y+1.2,-o.meters*Ee,u,26,8,16),this._pushWorldPopup(o.laneX,o.meters,3,`${h} +${c}m!`,u));let d=0,p=0,g=e.effect==="push_medium"||e.effect==="boss_wave";if(i>=100){p=10;let _=o?Math.max(this.meters,o.meters):this.meters;d=this.crowd.blastRivals(o?o.userId:"",_,16,10,24).hitCount,this.giftFx&&this.giftFx.spawnShockwave(o?o.laneX:0,_,"#ef4444",16),this.track.spawnGiftBarrelWave(this.meters,3,!0),this._pushWorldPopup(0,_+1,3.8,`\u{1F30C} -10m \u015EOK! (${d} RAK\u0130P)`,"#f43f5e")}else if(i>=20||e.effect==="boss_wave"){p=7;let _=o?Math.max(this.meters-2,o.meters+2):this.meters;d=this.crowd.blastRivals(o?o.userId:"",_,12,7,12).hitCount,this.giftFx&&this.giftFx.spawnShockwave(o?o.laneX:0,_,"#f97316",12),this.track.spawnGiftBarrelWave(this.meters,2,!1),this._pushWorldPopup(o?o.laneX:0,_+1,3.4,`\u{1F4A5} -7m GER\u0130! (${d} RAK\u0130P)`,"#fb923c")}else if(i>=5||g){p=4;let _=o?o.meters+2:this.meters;d=this.crowd.blastRivals(o?o.userId:"",_,8.5,4,6).hitCount,this.giftFx&&this.giftFx.spawnShockwave(o?o.laneX:0,_,"#fbbf24",8.5),this.track.spawnGiftBarrelWave(this.meters,1,!1),d>0&&this._pushWorldPopup(o?o.laneX:0,_+.8,3.2,`\u26A1 -4m \u0130T\u0130LD\u0130! (${d})`,"#fde047")}l>=3?(this.fovImpulse=5.5,this._surgeCamTimer=3,this._surgeUserId=o?o.userId:"",this.addTrauma(.35),this.hud.pushBanner(`${h} ${e.nickname} (${i}\u{1FA99})`,d>0?`+${c}m FIRLADI \u2022 ${d} rakip -${p}m at\u0131ld\u0131!`:`+${c}m S\xFCper F\u0131rlatma \u2022 #${a}. s\u0131ra!`,e.avatar_url,e.user_id,"#fbbf24",2.8,4),this.audio&&this.audio.playJetpack()):(this.hud.pushBanner(`${h} ${e.nickname} +${c}m!`,d>0?`${i}\u{1FA99} \u2022 ${d} rakip -${p}m geri \u2022 #${a}. s\u0131ra`:`${i}\u{1FA99} G\xFCl/Jeton F\u0131rlatmas\u0131 \u2022 #${a}. s\u0131ra`,e.avatar_url,e.user_id,u,2.3,2),this.audio&&this.audio.playLike(8)),this.commentator.onCoinSurge(e.nickname,i,a,l,this.elapsed,c,d);return}if(e.type==="like"){let i=Math.min(16,(e.count||1)*(this.config.like_turbo_per_like||1.4));this.feverCharge=Math.min(100,this.feverCharge+i),this.audio&&this.audio.playLike(Math.floor(this.feverCharge/10));return}if(e.type==="follow"||e.type==="share"){this.feverCharge=Math.min(100,this.feverCharge+10);let i=e.type==="share"?"PAYLA\u015ETI! \u{1F4E2}":"TAK\u0130P ETT\u0130! \u2B50";this.hud.pushBanner(`@${e.nickname} ${i}`,"Yar\u0131\u015Fa Turbo Deste\u011Fi!",e.avatar_url,e.user_id,"#38bdf8",2.2,2),this.audio&&this.audio.playFollow();return}e.type==="comment"&&(this.hud.addComment(e,this.config,this.elapsed),this.audio&&this.audio.playComment(),n.accepted&&n.joinedNew&&this.commentator.onNewChallenger(e.nickname||e.username,this.elapsed),e.chat_action==="community_push"?this.track.spawnGiftBarrelWave(this.meters,2,!1):e.chat_action==="community_hop"&&(this.feverCharge=Math.min(100,this.feverCharge+5)))}_pushWorldPopup(e,t,n,i,r="#fbbf24"){this.worldPopups.length>=16&&this.worldPopups.shift(),this.worldPopups.push({x:e,meters:t,y:n,text:i,color:r,life:1.45,maxLife:1.45})}_step(e){if(this.paused)return;this.elapsed+=e,this.hud.update(e),this.commentator.update(e,this.elapsed),this.giftFx&&this.giftFx.update(e);for(let l=this.worldPopups.length-1;l>=0;l--){let c=this.worldPopups[l];c.life-=e,c.y+=e*2.2,c.life<=0&&this.worldPopups.splice(l,1)}this._surgeCamTimer>0&&(this._surgeCamTimer=Math.max(0,this._surgeCamTimer-e)),this._crownBeatTimer>0&&(this._crownBeatTimer=Math.max(0,this._crownBeatTimer-e)),this.trauma>0&&(this.trauma=Math.max(0,this.trauma-2.2*e)),this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.comboCount=0)),this.hyperCooldown>0&&(this.hyperCooldown=Math.max(0,this.hyperCooldown-e)),this.feverMode==="HYPER"?(this.hyperLockTimer-=e,this.hyperLockTimer<=0&&(this.feverMode="TURBO",this.feverCharge=55,this.hyperCooldown=4)):(this.feverCharge=Math.max(0,this.feverCharge-3.6*e),this.feverCharge>=100&&this.hyperCooldown<=0?(this.feverMode="HYPER",this.hyperLockTimer=6,this.hud.pushBanner("\u{1F525} HYPER N\u0130TRO!","T\xFCm kalabal\u0131\u011Fa S\xFCper H\u0131z!","","fever","#fbbf24",2.3,3),this.audio&&this.audio.playFever()):this.feverCharge>=35?this.feverMode="TURBO":this.feverCharge<28&&(this.feverMode="NORMAL"));let t=this.config.tower_height_meters||450,n=this.config.checkpoint_interval||90;if(this.raceState==="CELEBRATE"){this.celebrateTimer-=e;let l=this.currentWinner||this.crowd.getLeader();l&&Math.random()<.35&&this.particles.confetti(l.laneX,4.5,-l.meters*Ee-2,5),this.celebrateTimer<=0&&(this.towerLevel+=1,this.worldSeed=this.worldSeed*1664525+1013904223>>>0,this.resetRound()),this.particles.update(e,this.elapsed),this._syncSceneToMeters(e);return}let i=this.feverMode==="HYPER"?1.75:this.feverMode==="TURBO"?1.3:1,r=t/Math.max(30,this.config.uninterrupted_climb_seconds||90),o=this.crowd.update(e,this.elapsed,this.track,r,t,this.particles,i),a=o.leader;if(a){a.meters>this.highestMeters&&(this.highestMeters=a.meters);let l=Math.floor(a.meters/n)*n;l>this.checkpointMeters&&l<t&&(this.checkpointMeters=l,this.particles.burst(0,2.5,-l*Ee,"#10b981",30),this.audio&&this.audio.playCheckpoint()),!this._finalSprintAnnounced&&a.meters>=t-75&&t>=120&&(this._finalSprintAnnounced=!0,this.commentator.onFinalSprint(a.nickname,t-a.meters,this.elapsed))}if(o.leadChange&&(this.commentator.onLeadChange(o.leadChange.nickname,o.leadChange.meters,this.elapsed),(o.leadChange.coinsSpent>0||o.leadChange.isReal)&&this.elapsed-this._lastCrownBeatAt>=5.5&&(this._crownBeatTimer=1.2,this._lastCrownBeatAt=this.elapsed,this.fovImpulse=-4.5,this.giftFx&&this.giftFx.spawnLaunchBeam(o.leadChange.laneX,o.leadChange.meters,"#fbbf24"),this.particles.confetti(o.leadChange.laneX,3.8,-o.leadChange.meters*Ee,28),this.hud.pushBanner(`\u{1F451} TAHTTA: ${o.leadChange.nickname}!`,o.leadChange.coinsSpent>0?`1. s\u0131ray\u0131 devrald\u0131! (${o.leadChange.coinsSpent}\u{1FA99})`:"1. s\u0131ray\u0131 devrald\u0131!",o.leadChange.avatarUrl,o.leadChange.userId,"#fbbf24",2.2,5))),o.wipeouts>=2&&this.commentator.onMassWipeout(o.wipeouts,o.wipeoutKind,this.elapsed),o.winner&&this.towerLevel>this._lastWonLevel){this._lastWonLevel=this.towerLevel,this.raceState="CELEBRATE",this.celebrateTimer=5.5,this.currentWinner=o.winner;let l=this._recordLocalWinner(o.winner);this.particles.confetti(0,5.5,-t*Ee,75),this.recordHighlight("summit_win",`YARI\u015E #${this.towerLevel} \u015EAMP\u0130YONU: ${o.winner.nickname} \u{1F3C6}`,`${t}m parkuru ${l}. kez kazand\u0131!`,100,o.winner.nickname,o.winner.userId),this.commentator.onWinner(o.winner.nickname,l,this.elapsed),this.audio&&this.audio.playVictory(),typeof this.onWinCallback=="function"&&this.onWinCallback(o.winner)}this.particles.update(e,this.elapsed),this._syncSceneToMeters(e)}_syncSceneToMeters(e=0){let t=this.config.tower_height_meters||450,n=this.crowd.getLeader(),i=n?n.meters:0,r=i,o=n?n.laneX:0;if(this._surgeCamTimer>0&&this._surgeUserId){let v=this.crowd.racers.find(E=>E.userId===this._surgeUserId);v&&v.meters>=i-10&&(r=Math.max(v.meters,i-2),o=v.laneX)}let a=Math.max(0,i-this.crowd.getRankMeters(3)),l=this.clamp((a-3)/8,0,1),c=this.fovImpulse>.5?this.clamp(this.fovImpulse/5.5,0,1):0,h=Math.max(l,c);e>0?(this.camFocusM=tu(this.camFocusM,r,this._camVel,"m",.34,e),this.camFocusX=tu(this.camFocusX,o*.24,this._camVel,"x",.32,e),this._camZoom=this.lerp(this._camZoom,h,Math.min(1,e*4.5)),this._leaderY=this.lerp(this._leaderY,n?Math.min(3.5,n.y*.45):0,Math.min(1,e*7))):(this.camFocusM=r,this.camFocusX=o*.24,this._camZoom=h,this._leaderY=n?Math.min(3.5,n.y*.45):0,this._camVel.m=0,this._camVel.x=0);let u=ql(this.camFocusM,this.config.theme_override,t),d=-this.camFocusM*Ee;wi.uCurveOrigin.value.set(0,0,d),wi.uCurveBend.value=Math.sin(this.elapsed*.14)*12e-5,this.track.update(this.camFocusM,this.checkpointMeters,t,this.config.checkpoint_interval||90,u,this.config.team_mode,this.scars,this.elapsed,e);let{zone:p,nextZone:g,blend:_}=u;this.skyDome.uniforms.uTopColor.value.copy(p.skyTop).lerp(g.skyTop,_),this.skyDome.uniforms.uMidColor.value.copy(p.skyMid).lerp(g.skyMid,_),this.skyDome.uniforms.uBotColor.value.copy(p.skyBot).lerp(g.skyBot,_),this.fog.color.copy(p.fog).lerp(g.fog,_),this.fog.density=this.lerp(p.fogDensity||.0017,g.fogDensity||.0017,_),this.renderer.toneMappingExposure=this.lerp(p.exposure||1,g.exposure||1,_);let f=_>.5?u.nextIdx:u.idx;this.envTargets[f]&&(this.scene.environment=this.envTargets[f].texture,this.scene.environmentIntensity=.72*(1-.35*Math.sin(Math.PI*_))),this.sunLight.color.set(p.sunColor).lerp(this._scratchCol.set(g.sunColor),_),this.sunLight.intensity=this.lerp(p.sunIntensity,g.sunIntensity,_),this.hemiLight.color.set(p.hemiSky).lerp(this._scratchCol.set(g.hemiSky),_),this.hemiLight.groundColor.set(p.hemiGround).lerp(this._scratchCol.set(g.hemiGround),_),this.rimLight&&(this.rimLight.color.set(p.rimColor).lerp(this._scratchCol.set(g.rimColor),_),this.rimLight.intensity=this.lerp(p.rimIntensity,g.rimIntensity,_));let m=this.lerp(12.6,14.6,this._camZoom)+this._leaderY*.5,y=this.lerp(47,60,this._camZoom),M=this.lerp(-2,8,this._camZoom),x=this.lerp(41,49,this._camZoom)+(this.feverMode==="HYPER"?3.5:this.feverMode==="TURBO"?1.8:0);e>0?(this.fovImpulse*=Math.pow(.02,e),this.currentFov=this.lerp(this.currentFov,x+this.fovImpulse,Math.min(1,e*8))):(this.fovImpulse=0,this.currentFov=x),this.camera.fov=this.clamp(this.currentFov,36,56),this.camera.updateProjectionMatrix();let C=e>0?this.trauma*this.trauma*.45:0,A=C>0?(Math.random()-.5)*C:0,R=C>0?(Math.random()-.5)*C:0;this.camera.position.set(this.camFocusX+A,m+R,d+y),this.camera.lookAt(this.camFocusX*.45,1+this._leaderY*.35,d+M),this.skyDome.mesh.position.copy(this.camera.position),this.sunLight.position.set(this.camFocusX+18,36,d+22),this.sunLight.target.position.set(0,0,d-14),this.sunLight.target.updateMatrixWorld(),this.rimLight&&(this.rimLight.position.set(this.camFocusX-10,12,d+48),this.rimLight.target.position.set(0,1,d),this.rimLight.target.updateMatrixWorld())}render(){let e=this.paused?1:this.clamp(this.acc/this.STEP,0,1);this.crowd.syncInstances(this.elapsed,e,this.camFocusM),this.renderer.info.reset(),this.useBloom&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera);let t=this.hudCtx;if(t.setTransform(this.hudDpr,0,0,this.hudDpr,0,0),t.clearRect(0,0,this.W,this.H),this.feverMode!=="NORMAL"){t.save(),t.strokeStyle=this.feverMode==="HYPER"?"rgba(251, 191, 36, 0.16)":"rgba(56, 189, 248, 0.14)",t.lineWidth=3;let g=462,_=760;t.beginPath();for(let f=0;f<12;f++){let m=f*Math.PI*2/12+this.elapsed*2%.5,y=440+(f*73+Math.floor(this.elapsed*500))%120;t.moveTo(g+Math.cos(m)*y,_+Math.sin(m)*y),t.lineTo(g+Math.cos(m)*(y+140),_+Math.sin(m)*(y+140))}t.stroke(),t.restore()}let n=this.config.tower_height_meters||450,i=this.crowd.getLeader(),r=this.crowd.getTopStandings(10),o=ql(i?i.meters:0,this.config.theme_override,n),a=this.hud.getOccupiedRects(),l=typeof this.crowd.getActiveSpotlights=="function"?this.crowd.getActiveSpotlights(this.camera,this.W,this.H,3):[],c=new Set;for(let g=0;g<l.length;g++)c.add(l[g].userId);let h=this.crowd.getProjectedBadges(this.camera,this.W,this.H,10,a),u=[];for(let g=0;g<h.length&&u.length<4;g++)c.has(h[g].userId)||u.push(h[g]);for(let g=0;g<u.length;g++){let _=u[g],f=this._plateSmooth.get(_.userId);f?(f.sx+=(_.sx-f.sx)*.35,f.sy+=(_.sy-f.sy)*.35):(f={sx:_.sx,sy:_.sy},this._plateSmooth.set(_.userId,f));let m=_.isLeader&&i&&i.coinsSpent>0?` \xB7 ${i.coinsSpent}\u{1FA99}`:"",y=`${_.isLeader?"\u{1F451} ":`#${_.rank} `}${this.graphemeTruncate(_.name,_.isLeader?11:9)}${m}`;t.save(),t.font=_.isLeader?"900 16px Segoe UI, sans-serif":"800 12px Segoe UI, sans-serif";let M=_.isLeader?48:38,x=_.isLeader?32:24,C=t.measureText(y).width+M,A=f.sx-C/2,R=f.sy-(_.isLeader?24:13);t.fillStyle=_.isLeader?"rgba(245, 158, 11, 0.96)":_.boost?"rgba(6, 182, 212, 0.90)":"rgba(8, 12, 26, 0.78)",t.beginPath(),t.roundRect(A,R,C,x,x*.5),t.fill(),_.isLeader&&(t.strokeStyle="#fef08a",t.lineWidth=2,t.stroke());let v=this.avatars?this.avatars.get(_.avatarUrl,_.name):null,E=_.isLeader?26:20,b=R+(x-E)*.5;v?t.drawImage(v,A+3,b,E,E):(t.fillStyle=_.isLeader?"#050814":"#38bdf8",t.beginPath(),t.arc(A+3+E*.5,R+x*.5,E*.45,0,Math.PI*2),t.fill()),t.fillStyle=_.isLeader?"#050814":"#ffffff",t.textAlign="left",t.textBaseline="middle",t.fillText(y,A+E+10,R+x*.5),t.restore()}let d=!1,p=null;if(i){this._projVec.set(i.laneX,i.y+1.4,-i.meters*Ee).project(this.camera);let g=(this._projVec.x*.5+.5)*this.W,_=(-this._projVec.y*.5+.5)*this.H;if(p={x:Math.round(g),y:Math.round(_)},d=this._projVec.z<1&&g>=this.SAFE.left&&g<=this.SAFE.right&&_>=this.SAFE.top&&_<=this.SAFE.bottom,!d&&this._projVec.z<1){let f=this.clamp(g,120,620),m=this.hud.activeBanner?404:342;t.save(),t.fillStyle="rgba(245, 158, 11, 0.94)",t.beginPath(),t.roundRect(f-58,m,116,26,13),t.fill(),t.fillStyle="#050814",t.font="900 13px Segoe UI, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(`\u{1F451} \u2191 ${Math.floor(i.meters)}m`,f,m+13),t.restore()}}if(l.length>0){let g=[];for(let _=0;_<l.length;_++){let f=l[_],m=1+Math.sin(this.elapsed*14+_)*.14,y=this.clamp(f.timer/.8,.35,1);t.save(),t.globalAlpha=y,t.strokeStyle=f.color||"#fb7185",t.lineWidth=4,t.beginPath(),t.arc(f.sx,f.sy+14,34*m,0,Math.PI*2),t.stroke(),t.fillStyle="rgba(15, 23, 42, 0.94)";let M=`${f.emoji} ${this.graphemeTruncate(f.name,9)} ${f.label}`;t.font="900 14px Segoe UI, sans-serif";let x=t.measureText(M).width+44,C=this.clamp(f.sx-x*.5,44,this.SAFE.right-x-8),A=Math.max(338,f.sy-54);for(let v=0;v<g.length;v++){let E=g[v];Math.abs(A-E.by)<32&&C<E.bx+E.bw&&C+x>E.bx&&(A=E.by-34)}g.push({bx:C,by:A,bw:x}),t.beginPath(),t.roundRect(C,A,x,28,14),t.fill(),t.strokeStyle=f.color||"#fb7185",t.lineWidth=2,t.stroke();let R=this.avatars?this.avatars.get(f.avatarUrl,f.name):null;R&&t.drawImage(R,C+4,A+3,22,22),t.fillStyle="#ffffff",t.textAlign="left",t.textBaseline="middle",t.fillText(M,C+32,A+14),t.restore()}}for(let g=0;g<this.worldPopups.length;g++){let _=this.worldPopups[g];if(this._projVec.set(_.x,_.y,-_.meters*Ee).project(this.camera),this._projVec.z>=1||this._projVec.z<-1)continue;let f=(this._projVec.x*.5+.5)*this.W,m=(-this._projVec.y*.5+.5)*this.H;f<40||f>880||m<220||m>1300||(t.save(),t.globalAlpha=this.clamp(_.life/.55,0,1),t.font="900 22px Segoe UI, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=5,t.strokeStyle="rgba(2, 6, 23, 0.92)",t.strokeText(_.text,f,m),t.fillStyle=_.color||"#fbbf24",t.fillText(_.text,f,m),t.restore())}if(this.hud.render(t,{meters:i?i.meters:0,highestMeters:this.highestMeters,checkpointMeters:this.checkpointMeters,towerLevel:this.towerLevel,config:this.config,biomeState:{idx:o.idx,accent:o.zone.accent},feverCharge:this.feverCharge,feverMode:this.feverMode,comboCount:this.comboCount,crowdCount:this.crowd.activeCount,saboteurs:this.saboteurs,saviors:this.saviors,winners:this.winners,raceStandings:r,runnerUpMeters:r[1]?r[1].meters:0,leader:i,winner:this.currentWinner,commentator:this.commentator.getDisplayState(),lastFall:this.lastFall,pinnedRival:this.pinnedRival,climberState:this.raceState,celebrateTimer:this.celebrateTimer,paused:this.paused,isSimulation:this.isSimulation,elapsed:this.elapsed},this.avatars),typeof window<"u"){let g=0,_=0;for(let f=0;f<this.crowd.activeCount;f++){let m=this.crowd.racers[f];if(this._projVec.set(m.laneX,m.y+1,-m.meters*Ee).project(this.camera),this._projVec.z>=1||this._projVec.z<-1)continue;let y=(this._projVec.x*.5+.5)*this.W,M=(-this._projVec.y*.5+.5)*this.H;y>=this.SAFE.left&&y<=this.SAFE.right&&M>=this.SAFE.top&&M<=this.SAFE.bottom&&(g+=1,m.rank<=8&&(_+=1))}window.__SKYCLIMB_QA__={drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,fps:Number(this.fps.toFixed(1)),p95Ms:Number(this.p95Ms.toFixed(2)),visibleRacersInSafe:g,top8VisibleInSafe:_,leaderMeters:Number((i?i.meters:0).toFixed(1)),leaderScreen:p,packSpreadTop10:Number(((i?i.meters:0)-this.crowd.getRankMeters(9)).toFixed(1)),hudCoverage:Number(this.hud.getHudCoverageRatio().toFixed(3))}}}};window.SkyClimbEngine=function(s,e,t,n={}){let i=document.getElementById("webgl-canvas")||s,r=document.getElementById("hud-canvas")||s;return new yo(i,r,e,t,n)};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
