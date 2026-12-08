"use strict";(()=>{var rc=Object.defineProperty;var oc=(t,e)=>{for(var n in e)rc(t,n,{get:e[n],enumerable:!0})};var ke=[],Ne=[],Jn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(let t=0,e=Jn.length;t<e;++t)ke[t]=Jn[t],Ne[Jn.charCodeAt(t)]=t;Ne[45]=62;Ne[95]=63;function ic(t){let e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");let n=t.indexOf("=");n===-1&&(n=e);let r=n===e?0:4-n%4;return[n,r]}function sc(t,e,n){return(e+n)*3/4-n}function ui(t){let e=ic(t),n=e[0],r=e[1],o=new Uint8Array(sc(t,n,r)),i=0,s=r>0?n-4:n,c;for(c=0;c<s;c+=4){let a=Ne[t.charCodeAt(c)]<<18|Ne[t.charCodeAt(c+1)]<<12|Ne[t.charCodeAt(c+2)]<<6|Ne[t.charCodeAt(c+3)];o[i++]=a>>16&255,o[i++]=a>>8&255,o[i++]=a&255}if(r===2){let a=Ne[t.charCodeAt(c)]<<2|Ne[t.charCodeAt(c+1)]>>4;o[i++]=a&255}if(r===1){let a=Ne[t.charCodeAt(c)]<<10|Ne[t.charCodeAt(c+1)]<<4|Ne[t.charCodeAt(c+2)]>>2;o[i++]=a>>8&255,o[i++]=a&255}return o}function ac(t){return ke[t>>18&63]+ke[t>>12&63]+ke[t>>6&63]+ke[t&63]}function cc(t,e,n){let r=[];for(let o=e;o<n;o+=3){let i=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255);r.push(ac(i))}return r.join("")}function Hn(t){let e=t.length,n=e%3,r=[],o=16383;for(let i=0,s=e-n;i<s;i+=o)r.push(cc(t,i,i+o>s?s:i+o));if(n===1){let i=t[e-1];r.push(ke[i>>2]+ke[i<<4&63]+"==")}else if(n===2){let i=(t[e-2]<<8)+t[e-1];r.push(ke[i>>10]+ke[i>>4&63]+ke[i<<2&63]+"=")}return r.join("")}function At(t,e,n,r,o){let i,s,c=o*8-r-1,a=(1<<c)-1,l=a>>1,d=-7,u=n?o-1:0,f=n?-1:1,p=t[e+u];for(u+=f,i=p&(1<<-d)-1,p>>=-d,d+=c;d>0;)i=i*256+t[e+u],u+=f,d-=8;for(s=i&(1<<-d)-1,i>>=-d,d+=r;d>0;)s=s*256+t[e+u],u+=f,d-=8;if(i===0)i=1-l;else{if(i===a)return s?NaN:(p?-1:1)*(1/0);s=s+Math.pow(2,r),i=i-l}return(p?-1:1)*s*Math.pow(2,i-r)}function Wn(t,e,n,r,o,i){let s,c,a,l=i*8-o-1,d=(1<<l)-1,u=d>>1,f=o===23?Math.pow(2,-24)-Math.pow(2,-77):0,p=r?0:i-1,_=r?1:-1,h=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(c=isNaN(e)?1:0,s=d):(s=Math.floor(Math.log(e)/Math.LN2),e*(a=Math.pow(2,-s))<1&&(s--,a*=2),s+u>=1?e+=f/a:e+=f*Math.pow(2,1-u),e*a>=2&&(s++,a/=2),s+u>=d?(c=0,s=d):s+u>=1?(c=(e*a-1)*Math.pow(2,o),s=s+u):(c=e*Math.pow(2,u-1)*Math.pow(2,o),s=0));o>=8;)t[n+p]=c&255,p+=_,c/=256,o-=8;for(s=s<<o|c,l+=o;l>0;)t[n+p]=s&255,p+=_,s/=256,l-=8;t[n+p-_]|=h*128}var uc={INSPECT_MAX_BYTES:50},Zn=2147483647;g.TYPED_ARRAY_SUPPORT=!0;Object.defineProperty(g.prototype,"parent",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.buffer}});Object.defineProperty(g.prototype,"offset",{enumerable:!0,get:function(){if(g.isBuffer(this))return this.byteOffset}});function Ue(t){if(t>Zn)throw new RangeError('The value "'+t+'" is invalid for option "size"');let e=new Uint8Array(t);return Object.setPrototypeOf(e,g.prototype),e}function g(t,e,n){if(typeof t=="number"){if(typeof e=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return Xn(t)}return _i(t,e,n)}g.poolSize=8192;function _i(t,e,n){if(typeof t=="string")return fc(t,e);if(ArrayBuffer.isView(t))return hc(t);if(t==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t);if(t instanceof ArrayBuffer||t&&t.buffer instanceof ArrayBuffer||t instanceof SharedArrayBuffer||t&&t.buffer instanceof SharedArrayBuffer)return qn(t,e,n);if(typeof t=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let r=t.valueOf&&t.valueOf();if(r!=null&&r!==t)return g.from(r,e,n);let o=_c(t);if(o)return o;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof t[Symbol.toPrimitive]=="function")return g.from(t[Symbol.toPrimitive]("string"),e,n);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}g.from=function(t,e,n){return _i(t,e,n)};Object.setPrototypeOf(g.prototype,Uint8Array.prototype);Object.setPrototypeOf(g,Uint8Array);function mi(t){if(typeof t!="number")throw new TypeError('"size" argument must be of type number');if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function pc(t,e,n){return mi(t),t<=0?Ue(t):e!==void 0?typeof n=="string"?Ue(t).fill(e,n):Ue(t).fill(e):Ue(t)}g.alloc=function(t,e,n){return pc(t,e,n)};function Xn(t){return mi(t),Ue(t<0?0:Qn(t)|0)}g.allocUnsafe=function(t){return Xn(t)};g.allocUnsafeSlow=function(t){return Xn(t)};function fc(t,e){if((typeof e!="string"||e==="")&&(e="utf8"),!g.isEncoding(e))throw new TypeError("Unknown encoding: "+e);let n=gi(t,e)|0,r=Ue(n),o=r.write(t,e);return o!==n&&(r=r.slice(0,o)),r}function Kn(t){let e=t.length<0?0:Qn(t.length)|0,n=Ue(e);for(let r=0;r<e;r+=1)n[r]=t[r]&255;return n}function hc(t){if(t instanceof Uint8Array){let e=new Uint8Array(t);return qn(e.buffer,e.byteOffset,e.byteLength)}return Kn(t)}function qn(t,e,n){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds');if(t.byteLength<e+(n||0))throw new RangeError('"length" is outside of buffer bounds');let r;return e===void 0&&n===void 0?r=new Uint8Array(t):n===void 0?r=new Uint8Array(t,e):r=new Uint8Array(t,e,n),Object.setPrototypeOf(r,g.prototype),r}function _c(t){if(g.isBuffer(t)){let e=Qn(t.length)|0,n=Ue(e);return n.length===0||t.copy(n,0,0,e),n}if(t.length!==void 0)return typeof t.length!="number"||Number.isNaN(t.length)?Ue(0):Kn(t);if(t.type==="Buffer"&&Array.isArray(t.data))return Kn(t.data)}function Qn(t){if(t>=Zn)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Zn.toString(16)+" bytes");return t|0}g.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==g.prototype};g.compare=function(e,n){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),n instanceof Uint8Array&&(n=g.from(n,n.offset,n.byteLength)),!g.isBuffer(e)||!g.isBuffer(n))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===n)return 0;let r=e.length,o=n.length;for(let i=0,s=Math.min(r,o);i<s;++i)if(e[i]!==n[i]){r=e[i],o=n[i];break}return r<o?-1:o<r?1:0};g.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};g.concat=function(e,n){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return g.alloc(0);let r;if(n===void 0)for(n=0,r=0;r<e.length;++r)n+=e[r].length;let o=g.allocUnsafe(n),i=0;for(r=0;r<e.length;++r){let s=e[r];if(s instanceof Uint8Array)i+s.length>o.length?(g.isBuffer(s)||(s=g.from(s.buffer,s.byteOffset,s.byteLength)),s.copy(o,i)):Uint8Array.prototype.set.call(o,s,i);else if(g.isBuffer(s))s.copy(o,i);else throw new TypeError('"list" argument must be an Array of Buffers');i+=s.length}return o};function gi(t,e){if(g.isBuffer(t))return t.length;if(ArrayBuffer.isView(t)||t instanceof ArrayBuffer)return t.byteLength;if(typeof t!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t);let n=t.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let o=!1;for(;;)switch(e){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return Yn(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return Ii(t).length;default:if(o)return r?-1:Yn(t).length;e=(""+e).toLowerCase(),o=!0}}g.byteLength=gi;function mc(t,e,n){let r=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,e>>>=0,n<=e))return"";for(t||(t="utf8");;)switch(t){case"hex":return Ic(this,e,n);case"utf8":case"utf-8":return bi(this,e,n);case"ascii":return Tc(this,e,n);case"latin1":case"binary":return Nc(this,e,n);case"base64":return Sc(this,e,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Cc(this,e,n);default:if(r)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),r=!0}}g.prototype._isBuffer=!0;function Xe(t,e,n){let r=t[e];t[e]=t[n],t[n]=r}g.prototype.swap16=function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<e;n+=2)Xe(this,n,n+1);return this};g.prototype.swap32=function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<e;n+=4)Xe(this,n,n+3),Xe(this,n+1,n+2);return this};g.prototype.swap64=function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<e;n+=8)Xe(this,n,n+7),Xe(this,n+1,n+6),Xe(this,n+2,n+5),Xe(this,n+3,n+4);return this};g.prototype.toString=function(){let e=this.length;return e===0?"":arguments.length===0?bi(this,0,e):mc.apply(this,arguments)};g.prototype.toLocaleString=g.prototype.toString;g.prototype.equals=function(e){if(!g.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:g.compare(this,e)===0};g.prototype.inspect=function(){let e="",n=uc.INSPECT_MAX_BYTES;return e=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n&&(e+=" ... "),"<Buffer "+e+">"};g.prototype[Symbol.for("nodejs.util.inspect.custom")]=g.prototype.inspect;g.prototype.compare=function(e,n,r,o,i){if(e instanceof Uint8Array&&(e=g.from(e,e.offset,e.byteLength)),!g.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(n===void 0&&(n=0),r===void 0&&(r=e?e.length:0),o===void 0&&(o=0),i===void 0&&(i=this.length),n<0||r>e.length||o<0||i>this.length)throw new RangeError("out of range index");if(o>=i&&n>=r)return 0;if(o>=i)return-1;if(n>=r)return 1;if(n>>>=0,r>>>=0,o>>>=0,i>>>=0,this===e)return 0;let s=i-o,c=r-n,a=Math.min(s,c),l=this.slice(o,i),d=e.slice(n,r);for(let u=0;u<a;++u)if(l[u]!==d[u]){s=l[u],c=d[u];break}return s<c?-1:c<s?1:0};function yi(t,e,n,r,o){if(t.length===0)return-1;if(typeof n=="string"?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Number.isNaN(n)&&(n=o?0:t.length-1),n<0&&(n=t.length+n),n>=t.length){if(o)return-1;n=t.length-1}else if(n<0)if(o)n=0;else return-1;if(typeof e=="string"&&(e=g.from(e,r)),g.isBuffer(e))return e.length===0?-1:pi(t,e,n,r,o);if(typeof e=="number")return e=e&255,typeof Uint8Array.prototype.indexOf=="function"?o?Uint8Array.prototype.indexOf.call(t,e,n):Uint8Array.prototype.lastIndexOf.call(t,e,n):pi(t,[e],n,r,o);throw new TypeError("val must be string, number or Buffer")}function pi(t,e,n,r,o){let i=1,s=t.length,c=e.length;if(r!==void 0&&(r=String(r).toLowerCase(),r==="ucs2"||r==="ucs-2"||r==="utf16le"||r==="utf-16le")){if(t.length<2||e.length<2)return-1;i=2,s/=2,c/=2,n/=2}function a(d,u){return i===1?d[u]:d.readUInt16BE(u*i)}let l;if(o){let d=-1;for(l=n;l<s;l++)if(a(t,l)===a(e,d===-1?0:l-d)){if(d===-1&&(d=l),l-d+1===c)return d*i}else d!==-1&&(l-=l-d),d=-1}else for(n+c>s&&(n=s-c),l=n;l>=0;l--){let d=!0;for(let u=0;u<c;u++)if(a(t,l+u)!==a(e,u)){d=!1;break}if(d)return l}return-1}g.prototype.includes=function(e,n,r){return this.indexOf(e,n,r)!==-1};g.prototype.indexOf=function(e,n,r){return yi(this,e,n,r,!0)};g.prototype.lastIndexOf=function(e,n,r){return yi(this,e,n,r,!1)};function gc(t,e,n,r){n=Number(n)||0;let o=t.length-n;r?(r=Number(r),r>o&&(r=o)):r=o;let i=e.length;r>i/2&&(r=i/2);let s;for(s=0;s<r;++s){let c=parseInt(e.substr(s*2,2),16);if(Number.isNaN(c))return s;t[n+s]=c}return s}function yc(t,e,n,r){return an(Yn(e,t.length-n),t,n,r)}function bc(t,e,n,r){return an(Mc(e),t,n,r)}function Ec(t,e,n,r){return an(Ii(e),t,n,r)}function vc(t,e,n,r){return an(kc(e,t.length-n),t,n,r)}g.prototype.write=function(e,n,r,o){if(n===void 0)o="utf8",r=this.length,n=0;else if(r===void 0&&typeof n=="string")o=n,r=this.length,n=0;else if(isFinite(n))n=n>>>0,isFinite(r)?(r=r>>>0,o===void 0&&(o="utf8")):(o=r,r=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let i=this.length-n;if((r===void 0||r>i)&&(r=i),e.length>0&&(r<0||n<0)||n>this.length)throw new RangeError("Attempt to write outside buffer bounds");o||(o="utf8");let s=!1;for(;;)switch(o){case"hex":return gc(this,e,n,r);case"utf8":case"utf-8":return yc(this,e,n,r);case"ascii":case"latin1":case"binary":return bc(this,e,n,r);case"base64":return Ec(this,e,n,r);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return vc(this,e,n,r);default:if(s)throw new TypeError("Unknown encoding: "+o);o=(""+o).toLowerCase(),s=!0}};g.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function Sc(t,e,n){return e===0&&n===t.length?Hn(t):Hn(t.slice(e,n))}function bi(t,e,n){n=Math.min(t.length,n);let r=[],o=e;for(;o<n;){let i=t[o],s=null,c=i>239?4:i>223?3:i>191?2:1;if(o+c<=n){let a,l,d,u;switch(c){case 1:i<128&&(s=i);break;case 2:a=t[o+1],(a&192)===128&&(u=(i&31)<<6|a&63,u>127&&(s=u));break;case 3:a=t[o+1],l=t[o+2],(a&192)===128&&(l&192)===128&&(u=(i&15)<<12|(a&63)<<6|l&63,u>2047&&(u<55296||u>57343)&&(s=u));break;case 4:a=t[o+1],l=t[o+2],d=t[o+3],(a&192)===128&&(l&192)===128&&(d&192)===128&&(u=(i&15)<<18|(a&63)<<12|(l&63)<<6|d&63,u>65535&&u<1114112&&(s=u))}}s===null?(s=65533,c=1):s>65535&&(s-=65536,r.push(s>>>10&1023|55296),s=56320|s&1023),r.push(s),o+=c}return wc(r)}var fi=4096;function wc(t){let e=t.length;if(e<=fi)return String.fromCharCode.apply(String,t);let n="",r=0;for(;r<e;)n+=String.fromCharCode.apply(String,t.slice(r,r+=fi));return n}function Tc(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]&127);return r}function Nc(t,e,n){let r="";n=Math.min(t.length,n);for(let o=e;o<n;++o)r+=String.fromCharCode(t[o]);return r}function Ic(t,e,n){let r=t.length;(!e||e<0)&&(e=0),(!n||n<0||n>r)&&(n=r);let o="";for(let i=e;i<n;++i)o+=Rc[t[i]];return o}function Cc(t,e,n){let r=t.slice(e,n),o="";for(let i=0;i<r.length-1;i+=2)o+=String.fromCharCode(r[i]+r[i+1]*256);return o}g.prototype.slice=function(e,n){let r=this.length;e=~~e,n=n===void 0?r:~~n,e<0?(e+=r,e<0&&(e=0)):e>r&&(e=r),n<0?(n+=r,n<0&&(n=0)):n>r&&(n=r),n<e&&(n=e);let o=this.subarray(e,n);return Object.setPrototypeOf(o,g.prototype),o};function ue(t,e,n){if(t%1!==0||t<0)throw new RangeError("offset is not uint");if(t+e>n)throw new RangeError("Trying to access beyond buffer length")}g.prototype.readUintLE=g.prototype.readUIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return o};g.prototype.readUintBE=g.prototype.readUIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e+--n],i=1;for(;n>0&&(i*=256);)o+=this[e+--n]*i;return o};g.prototype.readUint8=g.prototype.readUInt8=function(e,n){return e=e>>>0,n||ue(e,1,this.length),this[e]};g.prototype.readUint16LE=g.prototype.readUInt16LE=function(e,n){return e=e>>>0,n||ue(e,2,this.length),this[e]|this[e+1]<<8};g.prototype.readUint16BE=g.prototype.readUInt16BE=function(e,n){return e=e>>>0,n||ue(e,2,this.length),this[e]<<8|this[e+1]};g.prototype.readUint32LE=g.prototype.readUInt32LE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216};g.prototype.readUint32BE=g.prototype.readUInt32BE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])};g.prototype.readBigUInt64LE=function(e){e=e>>>0,ht(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&xt(e,this.length-8);let o=n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+r*2**24;return BigInt(o)+(BigInt(i)<<BigInt(32))};g.prototype.readBigUInt64BE=function(e){e=e>>>0,ht(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&xt(e,this.length-8);let o=n*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r;return(BigInt(o)<<BigInt(32))+BigInt(i)};g.prototype.readIntLE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=this[e],i=1,s=0;for(;++s<n&&(i*=256);)o+=this[e+s]*i;return i*=128,o>=i&&(o-=Math.pow(2,8*n)),o};g.prototype.readIntBE=function(e,n,r){e=e>>>0,n=n>>>0,r||ue(e,n,this.length);let o=n,i=1,s=this[e+--o];for(;o>0&&(i*=256);)s+=this[e+--o]*i;return i*=128,s>=i&&(s-=Math.pow(2,8*n)),s};g.prototype.readInt8=function(e,n){return e=e>>>0,n||ue(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]};g.prototype.readInt16LE=function(e,n){e=e>>>0,n||ue(e,2,this.length);let r=this[e]|this[e+1]<<8;return r&32768?r|4294901760:r};g.prototype.readInt16BE=function(e,n){e=e>>>0,n||ue(e,2,this.length);let r=this[e+1]|this[e]<<8;return r&32768?r|4294901760:r};g.prototype.readInt32LE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24};g.prototype.readInt32BE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]};g.prototype.readBigInt64LE=function(e){e=e>>>0,ht(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&xt(e,this.length-8);let o=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(r<<24);return(BigInt(o)<<BigInt(32))+BigInt(n+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)};g.prototype.readBigInt64BE=function(e){e=e>>>0,ht(e,"offset");let n=this[e],r=this[e+7];(n===void 0||r===void 0)&&xt(e,this.length-8);let o=(n<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(o)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+r)};g.prototype.readFloatLE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),At(this,e,!0,23,4)};g.prototype.readFloatBE=function(e,n){return e=e>>>0,n||ue(e,4,this.length),At(this,e,!1,23,4)};g.prototype.readDoubleLE=function(e,n){return e=e>>>0,n||ue(e,8,this.length),At(this,e,!0,52,8)};g.prototype.readDoubleBE=function(e,n){return e=e>>>0,n||ue(e,8,this.length),At(this,e,!1,52,8)};function ye(t,e,n,r,o,i){if(!g.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>o||e<i)throw new RangeError('"value" argument is out of bounds');if(n+r>t.length)throw new RangeError("Index out of range")}g.prototype.writeUintLE=g.prototype.writeUIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;ye(this,e,n,r,c,0)}let i=1,s=0;for(this[n]=e&255;++s<r&&(i*=256);)this[n+s]=e/i&255;return n+r};g.prototype.writeUintBE=g.prototype.writeUIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,r=r>>>0,!o){let c=Math.pow(2,8*r)-1;ye(this,e,n,r,c,0)}let i=r-1,s=1;for(this[n+i]=e&255;--i>=0&&(s*=256);)this[n+i]=e/s&255;return n+r};g.prototype.writeUint8=g.prototype.writeUInt8=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,1,255,0),this[n]=e&255,n+1};g.prototype.writeUint16LE=g.prototype.writeUInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,65535,0),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeUint16BE=g.prototype.writeUInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,65535,0),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeUint32LE=g.prototype.writeUInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,4294967295,0),this[n+3]=e>>>24,this[n+2]=e>>>16,this[n+1]=e>>>8,this[n]=e&255,n+4};g.prototype.writeUint32BE=g.prototype.writeUInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,4294967295,0),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};function Ei(t,e,n,r,o){Ni(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i,i=i>>8,t[n++]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,s=s>>8,t[n++]=s,n}function vi(t,e,n,r,o){Ni(e,r,o,t,n,7);let i=Number(e&BigInt(4294967295));t[n+7]=i,i=i>>8,t[n+6]=i,i=i>>8,t[n+5]=i,i=i>>8,t[n+4]=i;let s=Number(e>>BigInt(32)&BigInt(4294967295));return t[n+3]=s,s=s>>8,t[n+2]=s,s=s>>8,t[n+1]=s,s=s>>8,t[n]=s,n+8}g.prototype.writeBigUInt64LE=function(e,n=0){return Ei(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeBigUInt64BE=function(e,n=0){return vi(this,e,n,BigInt(0),BigInt("0xffffffffffffffff"))};g.prototype.writeIntLE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ye(this,e,n,r,a-1,-a)}let i=0,s=1,c=0;for(this[n]=e&255;++i<r&&(s*=256);)e<0&&c===0&&this[n+i-1]!==0&&(c=1),this[n+i]=(e/s>>0)-c&255;return n+r};g.prototype.writeIntBE=function(e,n,r,o){if(e=+e,n=n>>>0,!o){let a=Math.pow(2,8*r-1);ye(this,e,n,r,a-1,-a)}let i=r-1,s=1,c=0;for(this[n+i]=e&255;--i>=0&&(s*=256);)e<0&&c===0&&this[n+i+1]!==0&&(c=1),this[n+i]=(e/s>>0)-c&255;return n+r};g.prototype.writeInt8=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,1,127,-128),e<0&&(e=255+e+1),this[n]=e&255,n+1};g.prototype.writeInt16LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,32767,-32768),this[n]=e&255,this[n+1]=e>>>8,n+2};g.prototype.writeInt16BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,2,32767,-32768),this[n]=e>>>8,this[n+1]=e&255,n+2};g.prototype.writeInt32LE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,2147483647,-2147483648),this[n]=e&255,this[n+1]=e>>>8,this[n+2]=e>>>16,this[n+3]=e>>>24,n+4};g.prototype.writeInt32BE=function(e,n,r){return e=+e,n=n>>>0,r||ye(this,e,n,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[n]=e>>>24,this[n+1]=e>>>16,this[n+2]=e>>>8,this[n+3]=e&255,n+4};g.prototype.writeBigInt64LE=function(e,n=0){return Ei(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};g.prototype.writeBigInt64BE=function(e,n=0){return vi(this,e,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))};function Si(t,e,n,r,o,i){if(n+r>t.length)throw new RangeError("Index out of range");if(n<0)throw new RangeError("Index out of range")}function wi(t,e,n,r,o){return e=+e,n=n>>>0,o||Si(t,e,n,4,34028234663852886e22,-34028234663852886e22),Wn(t,e,n,r,23,4),n+4}g.prototype.writeFloatLE=function(e,n,r){return wi(this,e,n,!0,r)};g.prototype.writeFloatBE=function(e,n,r){return wi(this,e,n,!1,r)};function Ti(t,e,n,r,o){return e=+e,n=n>>>0,o||Si(t,e,n,8,17976931348623157e292,-17976931348623157e292),Wn(t,e,n,r,52,8),n+8}g.prototype.writeDoubleLE=function(e,n,r){return Ti(this,e,n,!0,r)};g.prototype.writeDoubleBE=function(e,n,r){return Ti(this,e,n,!1,r)};g.prototype.copy=function(e,n,r,o){if(!g.isBuffer(e))throw new TypeError("argument should be a Buffer");if(r||(r=0),!o&&o!==0&&(o=this.length),n>=e.length&&(n=e.length),n||(n=0),o>0&&o<r&&(o=r),o===r||e.length===0||this.length===0)return 0;if(n<0)throw new RangeError("targetStart out of bounds");if(r<0||r>=this.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("sourceEnd out of bounds");o>this.length&&(o=this.length),e.length-n<o-r&&(o=e.length-n+r);let i=o-r;return this===e?this.copyWithin(n,r,o):Uint8Array.prototype.set.call(e,this.subarray(r,o),n),i};g.prototype.fill=function(e,n,r,o){if(typeof e=="string"){if(typeof n=="string"?(o=n,n=0,r=this.length):typeof r=="string"&&(o=r,r=this.length),o!==void 0&&typeof o!="string")throw new TypeError("encoding must be a string");if(typeof o=="string"&&!g.isEncoding(o))throw new TypeError("Unknown encoding: "+o);if(e.length===1){let s=e.charCodeAt(0);(o==="utf8"&&s<128||o==="latin1")&&(e=s)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(n<0||this.length<n||this.length<r)throw new RangeError("Out of range index");if(r<=n)return this;n=n>>>0,r=r===void 0?this.length:r>>>0,e||(e=0);let i;if(typeof e=="number")for(i=n;i<r;++i)this[i]=e;else{let s=g.isBuffer(e)?e:g.from(e,o),c=s.length;if(c===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(i=0;i<r-n;++i)this[i+n]=s[i%c]}return this};var ft={};function er(t,e,n){ft[t]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:e.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${t}]`,this.stack,delete this.name}get code(){return t}set code(o){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:o,writable:!0})}toString(){return`${this.name} [${t}]: ${this.message}`}}}er("ERR_BUFFER_OUT_OF_BOUNDS",function(t){return t?`${t} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError);er("ERR_INVALID_ARG_TYPE",function(t,e){return`The "${t}" argument must be of type number. Received type ${typeof e}`},TypeError);er("ERR_OUT_OF_RANGE",function(t,e,n){let r=`The value of "${t}" is out of range.`,o=n;return Number.isInteger(n)&&Math.abs(n)>2**32?o=hi(String(n)):typeof n=="bigint"&&(o=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(o=hi(o)),o+="n"),r+=` It must be ${e}. Received ${o}`,r},RangeError);function hi(t){let e="",n=t.length,r=t[0]==="-"?1:0;for(;n>=r+4;n-=3)e=`_${t.slice(n-3,n)}${e}`;return`${t.slice(0,n)}${e}`}function Ac(t,e,n){ht(e,"offset"),(t[e]===void 0||t[e+n]===void 0)&&xt(e,t.length-(n+1))}function Ni(t,e,n,r,o,i){if(t>n||t<e){let s=typeof e=="bigint"?"n":"",c;throw i>3?e===0||e===BigInt(0)?c=`>= 0${s} and < 2${s} ** ${(i+1)*8}${s}`:c=`>= -(2${s} ** ${(i+1)*8-1}${s}) and < 2 ** ${(i+1)*8-1}${s}`:c=`>= ${e}${s} and <= ${n}${s}`,new ft.ERR_OUT_OF_RANGE("value",c,t)}Ac(r,o,i)}function ht(t,e){if(typeof t!="number")throw new ft.ERR_INVALID_ARG_TYPE(e,"number",t)}function xt(t,e,n){throw Math.floor(t)!==t?(ht(t,n),new ft.ERR_OUT_OF_RANGE(n||"offset","an integer",t)):e<0?new ft.ERR_BUFFER_OUT_OF_BOUNDS:new ft.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${e}`,t)}var xc=/[^+/0-9A-Za-z-_]/g;function Lc(t){if(t=t.split("=")[0],t=t.trim().replace(xc,""),t.length<2)return"";for(;t.length%4!==0;)t=t+"=";return t}function Yn(t,e){e=e||1/0;let n,r=t.length,o=null,i=[];for(let s=0;s<r;++s){if(n=t.charCodeAt(s),n>55295&&n<57344){if(!o){if(n>56319){(e-=3)>-1&&i.push(239,191,189);continue}else if(s+1===r){(e-=3)>-1&&i.push(239,191,189);continue}o=n;continue}if(n<56320){(e-=3)>-1&&i.push(239,191,189),o=n;continue}n=(o-55296<<10|n-56320)+65536}else o&&(e-=3)>-1&&i.push(239,191,189);if(o=null,n<128){if((e-=1)<0)break;i.push(n)}else if(n<2048){if((e-=2)<0)break;i.push(n>>6|192,n&63|128)}else if(n<65536){if((e-=3)<0)break;i.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((e-=4)<0)break;i.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw new Error("Invalid code point")}return i}function Mc(t){let e=[];for(let n=0;n<t.length;++n)e.push(t.charCodeAt(n)&255);return e}function kc(t,e){let n,r,o,i=[];for(let s=0;s<t.length&&!((e-=2)<0);++s)n=t.charCodeAt(s),r=n>>8,o=n%256,i.push(o),i.push(r);return i}function Ii(t){return ui(Lc(t))}function an(t,e,n,r){let o;for(o=0;o<r&&!(o+n>=e.length||o>=t.length);++o)e[o+n]=t[o];return o}var Rc=function(){let t="0123456789abcdef",e=new Array(256);for(let n=0;n<16;++n){let r=n*16;for(let o=0;o<16;++o)e[r+o]=t[n]+t[o]}return e}();var In={};oc(In,{ArtMethod:()=>yn,ArtStackVisitor:()=>Rr,DVM_JNI_ENV_OFFSET_SELF:()=>Zi,HandleVector:()=>jt,VariableSizedHandleScope:()=>Ft,backtrace:()=>Zr,deoptimizeBootImage:()=>Qr,deoptimizeEverything:()=>Xr,deoptimizeMethod:()=>Yr,ensureClassInitialized:()=>nu,getAndroidApiLevel:()=>oe,getAndroidVersion:()=>Dt,getApi:()=>J,getArtApexVersion:()=>$r,getArtClassSpec:()=>zr,getArtFieldSpec:()=>Tn,getArtMethodSpec:()=>ve,getArtThreadFromEnv:()=>Nn,getArtThreadSpec:()=>gt,makeArtClassLoaderVisitor:()=>Wr,makeArtClassVisitor:()=>Hr,makeMethodMangler:()=>Ku,makeObjectVisitorPredicate:()=>to,revertGlobalPatches:()=>Kr,translateMethod:()=>qu,withAllArtThreadsSuspended:()=>Jr,withRunnableArtThread:()=>Ie});var{pageSize:tr,pointerSize:Oc}=Process,nr=class{constructor(e){this.sliceSize=e,this.slicesPerPage=tr/e,this.pages=[],this.free=[]}allocateSlice(e,n){let r=e.near===void 0,o=n===1;if(r&&o){let i=this.free.pop();if(i!==void 0)return i}else if(n<tr){let{free:i}=this,s=i.length,c=o?null:ptr(n-1);for(let a=0;a!==s;a++){let l=i[a],d=r||this._isSliceNear(l,e),u=o||l.and(c).isNull();if(d&&u)return i.splice(a,1)[0]}}return this._allocatePage(e)}_allocatePage(e){let n=Memory.alloc(tr,e),{sliceSize:r,slicesPerPage:o}=this;for(let i=1;i!==o;i++){let s=n.add(i*r);this.free.push(s)}return this.pages.push(n),n}_isSliceNear(e,n){let r=e.add(this.sliceSize),{near:o,maxDistance:i}=n,s=Ci(o.sub(e)),c=Ci(o.sub(r));return s.compare(i)<=0&&c.compare(i)<=0}freeSlice(e){this.free.push(e)}};function Ci(t){let e=Oc===4?31:63,n=ptr(1).shl(e).not();return t.and(n)}function rr(t){return new nr(t)}function me(t,e){if(e!==0)throw new Error(t+" failed: "+e)}var cn={v1_0:805371904,v1_2:805372416},ln={canTagObjects:1},{pointerSize:Pc}=Process,jc={exceptions:"propagate"};function Ve(t,e){this.handle=t,this.vm=e,this.vtable=t.readPointer()}Ve.prototype.deallocate=Lt(47,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});Ve.prototype.getLoadedClasses=Lt(78,"int32",["pointer","pointer","pointer"],function(t,e,n){let r=t(this.handle,e,n);me("EnvJvmti::getLoadedClasses",r)});Ve.prototype.iterateOverInstancesOfClass=Lt(112,"int32",["pointer","pointer","int","pointer","pointer"],function(t,e,n,r,o){let i=t(this.handle,e,n,r,o);me("EnvJvmti::iterateOverInstancesOfClass",i)});Ve.prototype.getObjectsWithTags=Lt(114,"int32",["pointer","int","pointer","pointer","pointer","pointer"],function(t,e,n,r,o,i){let s=t(this.handle,e,n,r,o,i);me("EnvJvmti::getObjectsWithTags",s)});Ve.prototype.addCapabilities=Lt(142,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});function Lt(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(this.vtable.add((t-1)*Pc).readPointer(),e,n,jc));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}function $e(t,e,{limit:n}){let r=t,o=null;for(let i=0;i!==n;i++){let s=Instruction.parse(r),c=e(s,o);if(c!==null)return c;r=s.next,o=s}return null}function he(t){let e=null,n=!1;return function(...r){return n||(e=t(...r),n=!0),e}}function b(t,e){this.handle=t,this.vm=e}var dn=Process.pointerSize,Ge=2,Fc=28,Dc=34,Uc=37,Vc=40,$c=43,Bc=46,zc=49,Gc=52,Jc=55,Hc=58,Wc=61,Zc=64,Kc=67,qc=70,Yc=73,Xc=76,Qc=79,el=82,tl=85,nl=88,rl=91,ol=114,il=117,sl=120,al=123,cl=126,ll=129,dl=132,ul=135,pl=138,fl=141,hl=95,_l=96,ml=97,gl=98,yl=99,bl=100,El=101,vl=102,Sl=103,wl=104,Tl=105,Nl=106,Il=107,Cl=108,Al=109,xl=110,Ll=111,Ml=112,kl=145,Rl=146,Ol=147,Pl=148,jl=149,Fl=150,Dl=151,Ul=152,Vl=153,$l=154,Bl=155,zl=156,Gl=157,Jl=158,Hl=159,Wl=160,Zl=161,Kl=162,ql={pointer:Dc,uint8:Uc,int8:Vc,uint16:$c,int16:Bc,int32:zc,int64:Gc,float:Jc,double:Hc,void:Wc},Yl={pointer:Zc,uint8:Kc,int8:qc,uint16:Yc,int16:Xc,int32:Qc,int64:el,float:tl,double:nl,void:rl},Xl={pointer:ol,uint8:il,int8:sl,uint16:al,int16:cl,int32:ll,int64:dl,float:ul,double:pl,void:fl},Ql={pointer:hl,uint8:_l,int8:ml,uint16:gl,int16:yl,int32:bl,int64:El,float:vl,double:Sl},ed={pointer:wl,uint8:Tl,int8:Nl,uint16:Il,int16:Cl,int32:Al,int64:xl,float:Ll,double:Ml},td={pointer:kl,uint8:Rl,int8:Ol,uint16:Pl,int16:jl,int32:Fl,int64:Dl,float:Ul,double:Vl},nd={pointer:$l,uint8:Bl,int8:zl,uint16:Gl,int16:Jl,int32:Hl,int64:Wl,float:Zl,double:Kl},xi={exceptions:"propagate"},or=null,_r=[];b.dispose=function(t){_r.forEach(t.deleteGlobalRef,t),_r=[]};function Qe(t){return _r.push(t),t}function un(t){return or===null&&(or=t.handle.readPointer()),or}function R(t,e,n,r){let o=null;return function(){o===null&&(o=new NativeFunction(un(this).add(t*dn).readPointer(),e,n,xi));let i=[o];return i=i.concat.apply(i,arguments),r.apply(this,i)}}b.prototype.getVersion=R(4,"int32",["pointer"],function(t){return t(this.handle)});b.prototype.findClass=R(6,"pointer",["pointer","pointer"],function(t,e){let n=t(this.handle,Memory.allocUtf8String(e));return this.throwIfExceptionPending(),n});b.prototype.throwIfExceptionPending=function(){let t=this.exceptionOccurred();if(t.isNull())return;this.exceptionClear();let e=this.newGlobalRef(t);this.deleteLocalRef(t);let n=this.vaMethod("pointer",[])(this.handle,e,this.javaLangObject().toString),r=this.stringFromJni(n);this.deleteLocalRef(n);let o=new Error(r);throw o.$h=e,Script.bindWeak(o,rd(this.vm,e)),o};function rd(t,e){return function(){t.perform(n=>{n.deleteGlobalRef(e)})}}b.prototype.fromReflectedMethod=R(7,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.fromReflectedField=R(8,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.toReflectedMethod=R(9,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.getSuperclass=R(10,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.isAssignableFrom=R(11,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.toReflectedField=R(12,"pointer",["pointer","pointer","pointer","uint8"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.throw=R(13,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.exceptionOccurred=R(15,"pointer",["pointer"],function(t){return t(this.handle)});b.prototype.exceptionDescribe=R(16,"void",["pointer"],function(t){t(this.handle)});b.prototype.exceptionClear=R(17,"void",["pointer"],function(t){t(this.handle)});b.prototype.pushLocalFrame=R(19,"int32",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.popLocalFrame=R(20,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.newGlobalRef=R(21,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.deleteGlobalRef=R(22,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});b.prototype.deleteLocalRef=R(23,"void",["pointer","pointer"],function(t,e){t(this.handle,e)});b.prototype.isSameObject=R(24,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.newLocalRef=R(25,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.allocObject=R(27,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getObjectClass=R(31,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.isInstanceOf=R(32,"uint8",["pointer","pointer","pointer"],function(t,e,n){return!!t(this.handle,e,n)});b.prototype.getMethodId=R(33,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getFieldId=R(94,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getIntField=R(100,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});b.prototype.getStaticMethodId=R(113,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getStaticFieldId=R(144,"pointer",["pointer","pointer","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,Memory.allocUtf8String(n),Memory.allocUtf8String(r))});b.prototype.getStaticIntField=R(150,"int32",["pointer","pointer","pointer"],function(t,e,n){return t(this.handle,e,n)});b.prototype.getStringLength=R(164,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getStringChars=R(165,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseStringChars=R(166,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});b.prototype.newStringUtf=R(167,"pointer",["pointer","pointer"],function(t,e){let n=Memory.allocUtf8String(e);return t(this.handle,n)});b.prototype.getStringUtfChars=R(169,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseStringUtfChars=R(170,"void",["pointer","pointer","pointer"],function(t,e,n){t(this.handle,e,n)});b.prototype.getArrayLength=R(171,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.newObjectArray=R(172,"pointer",["pointer","int32","pointer","pointer"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.getObjectArrayElement=R(173,"pointer",["pointer","pointer","int32"],function(t,e,n){return t(this.handle,e,n)});b.prototype.setObjectArrayElement=R(174,"void",["pointer","pointer","int32","pointer"],function(t,e,n,r){t(this.handle,e,n,r)});b.prototype.newBooleanArray=R(175,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newByteArray=R(176,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newCharArray=R(177,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newShortArray=R(178,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newIntArray=R(179,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newLongArray=R(180,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newFloatArray=R(181,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.newDoubleArray=R(182,"pointer",["pointer","int32"],function(t,e){return t(this.handle,e)});b.prototype.getBooleanArrayElements=R(183,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getByteArrayElements=R(184,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getCharArrayElements=R(185,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getShortArrayElements=R(186,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getIntArrayElements=R(187,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getLongArrayElements=R(188,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getFloatArrayElements=R(189,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.getDoubleArrayElements=R(190,"pointer",["pointer","pointer","pointer"],function(t,e){return t(this.handle,e,NULL)});b.prototype.releaseBooleanArrayElements=R(191,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});b.prototype.releaseByteArrayElements=R(192,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});b.prototype.releaseCharArrayElements=R(193,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});b.prototype.releaseShortArrayElements=R(194,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});b.prototype.releaseIntArrayElements=R(195,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});b.prototype.releaseLongArrayElements=R(196,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});b.prototype.releaseFloatArrayElements=R(197,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});b.prototype.releaseDoubleArrayElements=R(198,"pointer",["pointer","pointer","pointer","int32"],function(t,e,n){t(this.handle,e,n,Ge)});b.prototype.getByteArrayRegion=R(200,"void",["pointer","pointer","int","int","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setBooleanArrayRegion=R(207,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setByteArrayRegion=R(208,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setCharArrayRegion=R(209,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setShortArrayRegion=R(210,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setIntArrayRegion=R(211,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setLongArrayRegion=R(212,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setFloatArrayRegion=R(213,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.setDoubleArrayRegion=R(214,"void",["pointer","pointer","int32","int32","pointer"],function(t,e,n,r,o){t(this.handle,e,n,r,o)});b.prototype.registerNatives=R(215,"int32",["pointer","pointer","pointer","int32"],function(t,e,n,r){return t(this.handle,e,n,r)});b.prototype.monitorEnter=R(217,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.monitorExit=R(218,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getDirectBufferAddress=R(230,"pointer",["pointer","pointer"],function(t,e){return t(this.handle,e)});b.prototype.getObjectRefType=R(232,"int32",["pointer","pointer"],function(t,e){return t(this.handle,e)});var Ai=new Map;function pn(t,e,n,r){return gr(this,"p",id,t,e,n,r)}function mr(t,e,n,r){return gr(this,"v",sd,t,e,n,r)}function od(t,e,n,r){return gr(this,"n",ad,t,e,n,r)}function gr(t,e,n,r,o,i,s){if(s!==void 0)return n(t,r,o,i,s);let c=[r,e,o].concat(i).join("|"),a=Ai.get(c);return a===void 0&&(a=n(t,r,o,i,xi),Ai.set(c,a)),a}function id(t,e,n,r,o){return new NativeFunction(un(t).add(e*dn).readPointer(),n,["pointer","pointer","pointer"].concat(r),o)}function sd(t,e,n,r,o){return new NativeFunction(un(t).add(e*dn).readPointer(),n,["pointer","pointer","pointer","..."].concat(r),o)}function ad(t,e,n,r,o){return new NativeFunction(un(t).add(e*dn).readPointer(),n,["pointer","pointer","pointer","pointer","..."].concat(r),o)}b.prototype.constructor=function(t,e){return mr.call(this,Fc,"pointer",t,e)};b.prototype.vaMethod=function(t,e,n){let r=ql[t];if(r===void 0)throw new Error("Unsupported type: "+t);return mr.call(this,r,t,e,n)};b.prototype.nonvirtualVaMethod=function(t,e,n){let r=Yl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return od.call(this,r,t,e,n)};b.prototype.staticVaMethod=function(t,e,n){let r=Xl[t];if(r===void 0)throw new Error("Unsupported type: "+t);return mr.call(this,r,t,e,n)};b.prototype.getField=function(t){let e=Ql[t];if(e===void 0)throw new Error("Unsupported type: "+t);return pn.call(this,e,t,[])};b.prototype.getStaticField=function(t){let e=td[t];if(e===void 0)throw new Error("Unsupported type: "+t);return pn.call(this,e,t,[])};b.prototype.setField=function(t){let e=ed[t];if(e===void 0)throw new Error("Unsupported type: "+t);return pn.call(this,e,"void",[t])};b.prototype.setStaticField=function(t){let e=nd[t];if(e===void 0)throw new Error("Unsupported type: "+t);return pn.call(this,e,"void",[t])};var ir=null;b.prototype.javaLangClass=function(){if(ir===null){let t=this.findClass("java/lang/Class");try{let e=this.getMethodId.bind(this,t);ir={handle:Qe(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getSimpleName:e("getSimpleName","()Ljava/lang/String;"),getGenericSuperclass:e("getGenericSuperclass","()Ljava/lang/reflect/Type;"),getDeclaredConstructors:e("getDeclaredConstructors","()[Ljava/lang/reflect/Constructor;"),getDeclaredMethods:e("getDeclaredMethods","()[Ljava/lang/reflect/Method;"),getDeclaredFields:e("getDeclaredFields","()[Ljava/lang/reflect/Field;"),isArray:e("isArray","()Z"),isPrimitive:e("isPrimitive","()Z"),isInterface:e("isInterface","()Z"),getComponentType:e("getComponentType","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return ir};var sr=null;b.prototype.javaLangObject=function(){if(sr===null){let t=this.findClass("java/lang/Object");try{let e=this.getMethodId.bind(this,t);sr={handle:Qe(this.newGlobalRef(t)),toString:e("toString","()Ljava/lang/String;"),getClass:e("getClass","()Ljava/lang/Class;")}}finally{this.deleteLocalRef(t)}}return sr};var ar=null;b.prototype.javaLangReflectConstructor=function(){if(ar===null){let t=this.findClass("java/lang/reflect/Constructor");try{ar={getGenericParameterTypes:this.getMethodId(t,"getGenericParameterTypes","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return ar};var cr=null;b.prototype.javaLangReflectMethod=function(){if(cr===null){let t=this.findClass("java/lang/reflect/Method");try{let e=this.getMethodId.bind(this,t);cr={getName:e("getName","()Ljava/lang/String;"),getGenericParameterTypes:e("getGenericParameterTypes","()[Ljava/lang/reflect/Type;"),getParameterTypes:e("getParameterTypes","()[Ljava/lang/Class;"),getGenericReturnType:e("getGenericReturnType","()Ljava/lang/reflect/Type;"),getGenericExceptionTypes:e("getGenericExceptionTypes","()[Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),isVarArgs:e("isVarArgs","()Z")}}finally{this.deleteLocalRef(t)}}return cr};var lr=null;b.prototype.javaLangReflectField=function(){if(lr===null){let t=this.findClass("java/lang/reflect/Field");try{let e=this.getMethodId.bind(this,t);lr={getName:e("getName","()Ljava/lang/String;"),getType:e("getType","()Ljava/lang/Class;"),getGenericType:e("getGenericType","()Ljava/lang/reflect/Type;"),getModifiers:e("getModifiers","()I"),toString:e("toString","()Ljava/lang/String;")}}finally{this.deleteLocalRef(t)}}return lr};var dr=null;b.prototype.javaLangReflectTypeVariable=function(){if(dr===null){let t=this.findClass("java/lang/reflect/TypeVariable");try{let e=this.getMethodId.bind(this,t);dr={handle:Qe(this.newGlobalRef(t)),getName:e("getName","()Ljava/lang/String;"),getBounds:e("getBounds","()[Ljava/lang/reflect/Type;"),getGenericDeclaration:e("getGenericDeclaration","()Ljava/lang/reflect/GenericDeclaration;")}}finally{this.deleteLocalRef(t)}}return dr};var ur=null;b.prototype.javaLangReflectWildcardType=function(){if(ur===null){let t=this.findClass("java/lang/reflect/WildcardType");try{let e=this.getMethodId.bind(this,t);ur={handle:Qe(this.newGlobalRef(t)),getLowerBounds:e("getLowerBounds","()[Ljava/lang/reflect/Type;"),getUpperBounds:e("getUpperBounds","()[Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return ur};var pr=null;b.prototype.javaLangReflectGenericArrayType=function(){if(pr===null){let t=this.findClass("java/lang/reflect/GenericArrayType");try{pr={handle:Qe(this.newGlobalRef(t)),getGenericComponentType:this.getMethodId(t,"getGenericComponentType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return pr};var fr=null;b.prototype.javaLangReflectParameterizedType=function(){if(fr===null){let t=this.findClass("java/lang/reflect/ParameterizedType");try{let e=this.getMethodId.bind(this,t);fr={handle:Qe(this.newGlobalRef(t)),getActualTypeArguments:e("getActualTypeArguments","()[Ljava/lang/reflect/Type;"),getRawType:e("getRawType","()Ljava/lang/reflect/Type;"),getOwnerType:e("getOwnerType","()Ljava/lang/reflect/Type;")}}finally{this.deleteLocalRef(t)}}return fr};var hr=null;b.prototype.javaLangString=function(){if(hr===null){let t=this.findClass("java/lang/String");try{hr={handle:Qe(this.newGlobalRef(t))}}finally{this.deleteLocalRef(t)}}return hr};b.prototype.getClassName=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangClass().getName);try{return this.stringFromJni(e)}finally{this.deleteLocalRef(e)}};b.prototype.getObjectClassName=function(t){let e=this.getObjectClass(t);try{return this.getClassName(e)}finally{this.deleteLocalRef(e)}};b.prototype.getActualTypeArgument=function(t){let e=this.vaMethod("pointer",[])(this.handle,t,this.javaLangReflectParameterizedType().getActualTypeArguments);if(this.throwIfExceptionPending(),!e.isNull())try{return this.getTypeNameFromFirstTypeElement(e)}finally{this.deleteLocalRef(e)}};b.prototype.getTypeNameFromFirstTypeElement=function(t){if(this.getArrayLength(t)>0){let n=this.getObjectArrayElement(t,0);try{return this.getTypeName(n)}finally{this.deleteLocalRef(n)}}else return"java.lang.Object"};b.prototype.getTypeName=function(t,e){let n=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle))return this.getArrayTypeName(t);if(this.isInstanceOf(t,this.javaLangReflectParameterizedType().handle)){let r=n(this.handle,t,this.javaLangReflectParameterizedType().getRawType);this.throwIfExceptionPending();let o;try{o=this.getTypeName(r)}finally{this.deleteLocalRef(r)}return e&&(o+="<"+this.getActualTypeArgument(t)+">"),o}else return this.isInstanceOf(t,this.javaLangReflectTypeVariable().handle)||this.isInstanceOf(t,this.javaLangReflectWildcardType().handle),"java.lang.Object"};b.prototype.getArrayTypeName=function(t){let e=this.vaMethod("pointer",[]);if(this.isInstanceOf(t,this.javaLangClass().handle))return this.getClassName(t);if(this.isInstanceOf(t,this.javaLangReflectGenericArrayType().handle)){let n=e(this.handle,t,this.javaLangReflectGenericArrayType().getGenericComponentType);this.throwIfExceptionPending();try{return"[L"+this.getTypeName(n)+";"}finally{this.deleteLocalRef(n)}}else return"[Ljava.lang.Object;"};b.prototype.stringFromJni=function(t){let e=this.getStringChars(t);if(e.isNull())throw new Error("Unable to access string");try{let n=this.getStringLength(t);return e.readUtf16String(n)}finally{this.releaseStringChars(t,e)}};var Li=65542,_t=Process.pointerSize,yr=Process.getCurrentThreadId(),et=new Map,Mt=new Map;function Re(t){let e=t.vm,n=null,r=null,o=null;function i(){let c=e.readPointer(),a={exceptions:"propagate"};n=new NativeFunction(c.add(4*_t).readPointer(),"int32",["pointer","pointer","pointer"],a),r=new NativeFunction(c.add(5*_t).readPointer(),"int32",["pointer"],a),o=new NativeFunction(c.add(6*_t).readPointer(),"int32",["pointer","pointer","int32"],a)}this.handle=e,this.perform=function(c){let a=Process.getCurrentThreadId(),l=s(a);if(l!==null)return c(l);let d=this._tryGetEnv(),u=d!==null;u||(d=this.attachCurrentThread(),et.set(a,!0)),this.link(a,d);try{return c(d)}finally{let f=a===yr;if(f||this.unlink(a),!u&&!f){let p=et.get(a);et.delete(a),p&&this.detachCurrentThread()}}},this.attachCurrentThread=function(){let c=Memory.alloc(_t);return me("VM::AttachCurrentThread",n(e,c,NULL)),new b(c.readPointer(),this)},this.detachCurrentThread=function(){me("VM::DetachCurrentThread",r(e))},this.preventDetachDueToClassLoader=function(){let c=Process.getCurrentThreadId();et.has(c)&&et.set(c,!1)},this.getEnv=function(){let c=s(Process.getCurrentThreadId());if(c!==null)return c;let a=Memory.alloc(_t),l=o(e,a,Li);if(l===-2)throw new Error("Current thread is not attached to the Java VM; please move this code inside a Java.perform() callback");return me("VM::GetEnv",l),new b(a.readPointer(),this)},this.tryGetEnv=function(){let c=s(Process.getCurrentThreadId());return c!==null?c:this._tryGetEnv()},this._tryGetEnv=function(){let c=this.tryGetEnvHandle(Li);return c===null?null:new b(c,this)},this.tryGetEnvHandle=function(c){let a=Memory.alloc(_t);return o(e,a,c)!==0?null:a.readPointer()},this.makeHandleDestructor=function(c){return()=>{this.perform(a=>{a.deleteGlobalRef(c)})}},this.link=function(c,a){let l=Mt.get(c);l===void 0?Mt.set(c,[a,1]):l[1]++},this.unlink=function(c){let a=Mt.get(c);a[1]===1?Mt.delete(c):a[1]--};function s(c){let a=Mt.get(c);return a===void 0?null:a[0]}i.call(this)}Re.dispose=function(t){et.get(yr)===!0&&(et.delete(yr),t.detachCurrentThread())};var cd=4,T=Process.pointerSize,{readU32:ld,readPointer:dd,writeU32:ud,writePointer:pd}=NativePointer.prototype,fd=1,hd=8,_d=16,mn=256,md=524288,gd=2097152,Wi=1073741824,yd=524288,bd=134217728,Mi=1048576,Ed=2097152,vd=268435456,Sd=268435456,wd=0,xr=3,Lr=5,Vr=ptr(1).not(),Td=2147467263,Nd=4294963200,wn=17*T,Id=18*T,Zi=12,Cd=112,Ad=116,xd=0,Er=56,ki=4,Ld=8,Md=10,kd=12,Rd=14,Od=28,Pd=36,jd=0,Fd=1,Dd=2,Ud=3,Vd=4,$d=5,Bd=6,zd=7,Ri=2147483648,Gd=28,Pt=3*T,Jd=3*T,Hd=1,Wd=1,Ki=he(ou),Zd=he(gu),ve=he(bu),gt=he(Eu),Kd=he(vu),qd=he(Lu),Dt=he(Nu),qi=he(Iu),oe=he(Cu),$r=he(Au),Yd=he(Ou),Xd=Process.arch==="ia32"?Ep:bp,Y={exceptions:"propagate"},kt={},vr=null,Sr=null,Yi=null,le=null,Br=[],gn=new Map,Xi=[],wr=null,Oi=0,Pi=!1,ji=!1,Rt=null,Qd=[],Tr=null,fn=null;function J(){return vr===null&&(vr=eu()),vr}function eu(){let t=Process.enumerateModules().filter(p=>/^lib(art|dvm).so$/.test(p.name)).filter(p=>!/\/system\/fake-libs/.test(p.path));if(t.length===0)return null;let e=t[0],n=e.name.indexOf("art")!==-1?"art":"dalvik",r=n==="art",o={module:e,find(p){let{module:_}=this,h=_.findExportByName(p);return h===null&&(h=_.findSymbolByName(p)),h},flavor:n,addLocalReference:null};o.isApiLevel34OrApexEquivalent=r&&(o.find("_ZN3art7AppInfo29GetPrimaryApkReferenceProfileEv")!==null||o.find("_ZN3art6Thread15RunFlipFunctionEPS0_")!==null);let i=r?{functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],artInterpreterToCompiledCodeBridge:function(p){this.artInterpreterToCompiledCodeBridge=p},_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE:["art::JavaVMExt::AddGlobalRef","pointer",["pointer","pointer","pointer"]],_ZN3art17ReaderWriterMutex13ExclusiveLockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveLock","void",["pointer","pointer"]],_ZN3art17ReaderWriterMutex15ExclusiveUnlockEPNS_6ThreadE:["art::ReaderWriterMutex::ExclusiveUnlock","void",["pointer","pointer"]],_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE:function(p){this["art::IndirectReferenceTable::Add"]=new NativeFunction(p,"pointer",["pointer","uint","pointer"],Y)},_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE:function(p){this["art::IndirectReferenceTable::Add"]=new NativeFunction(p,"pointer",["pointer","uint","pointer"],Y)},_ZN3art9JavaVMExt12DecodeGlobalEPv:function(p){let _;oe()>=26?_=Xd(p,["pointer","pointer"]):_=new NativeFunction(p,"pointer",["pointer","pointer"],Y),this["art::JavaVMExt::DecodeGlobal"]=function(h,m,y){return _(h,y)}},_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv:["art::JavaVMExt::DecodeGlobal","pointer",["pointer","pointer","pointer"]],_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZNK3art6Thread13DecodeJObjectEP8_jobject:["art::Thread::DecodeJObject","pointer",["pointer","pointer"]],_ZN3art10ThreadList10SuspendAllEPKcb:["art::ThreadList::SuspendAll","void",["pointer","pointer","bool"]],_ZN3art10ThreadList10SuspendAllEv:function(p){let _=new NativeFunction(p,"void",["pointer"],Y);this["art::ThreadList::SuspendAll"]=function(h,m,y){return _(h)}},_ZN3art10ThreadList9ResumeAllEv:["art::ThreadList::ResumeAll","void",["pointer"]],_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE:["art::ClassLinker::VisitClasses","void",["pointer","pointer"]],_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_:function(p){let _=new NativeFunction(p,"void",["pointer","pointer","pointer"],Y);this["art::ClassLinker::VisitClasses"]=function(h,m){_(h,m,NULL)}},_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE:["art::ClassLinker::VisitClassLoaders","void",["pointer","pointer"]],_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_:["art::gc::Heap::VisitObjects","void",["pointer","pointer","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:["art::gc::Heap::GetInstances","void",["pointer","pointer","pointer","int","pointer"]],_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE:function(p){let _=new NativeFunction(p,"void",["pointer","pointer","pointer","bool","int","pointer"],Y);this["art::gc::Heap::GetInstances"]=function(h,m,y,v,w){_(h,m,y,0,v,w)}},_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","uint","bool"]],_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb:["art::StackVisitor::StackVisitor","void",["pointer","pointer","pointer","uint","size_t","bool"]],_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb:["art::StackVisitor::WalkStack","void",["pointer","bool"]],_ZNK3art12StackVisitor9GetMethodEv:["art::StackVisitor::GetMethod","pointer",["pointer"]],_ZNK3art12StackVisitor16DescribeLocationEv:function(p){this["art::StackVisitor::DescribeLocation"]=_n(p,["pointer"])},_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv:function(p){this["art::StackVisitor::GetCurrentQuickFrameInfo"]=Ru(p)},_ZN3art7Context6CreateEv:["art::Context::Create","pointer",[]],_ZN3art6Thread18GetLongJumpContextEv:["art::Thread::GetLongJumpContext","pointer",["pointer"]],_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE:function(p){this["art::mirror::Class::GetDescriptor"]=p},_ZN3art6mirror5Class11GetLocationEv:function(p){this["art::mirror::Class::GetLocation"]=_n(p,["pointer"])},_ZN3art9ArtMethod12PrettyMethodEb:function(p){this["art::ArtMethod::PrettyMethod"]=_n(p,["pointer","bool"])},_ZN3art12PrettyMethodEPNS_9ArtMethodEb:function(p){this["art::ArtMethod::PrettyMethodNullSafe"]=_n(p,["pointer","bool"])},_ZN3art6Thread14CurrentFromGdbEv:["art::Thread::CurrentFromGdb","pointer",[]],_ZN3art6mirror6Object5CloneEPNS_6ThreadE:function(p){this["art::mirror::Object::Clone"]=new NativeFunction(p,"pointer",["pointer","pointer"],Y)},_ZN3art6mirror6Object5CloneEPNS_6ThreadEm:function(p){let _=new NativeFunction(p,"pointer",["pointer","pointer","pointer"],Y);this["art::mirror::Object::Clone"]=function(h,m){let y=NULL;return _(h,m,y)}},_ZN3art6mirror6Object5CloneEPNS_6ThreadEj:function(p){let _=new NativeFunction(p,"pointer",["pointer","pointer","uint"],Y);this["art::mirror::Object::Clone"]=function(h,m){return _(h,m,0)}},_ZN3art3Dbg14SetJdwpAllowedEb:["art::Dbg::SetJdwpAllowed","void",["bool"]],_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE:["art::Dbg::ConfigureJdwp","void",["pointer"]],_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv:["art::InternalDebuggerControlCallback::StartDebugger","void",["pointer"]],_ZN3art3Dbg9StartJdwpEv:["art::Dbg::StartJdwp","void",[]],_ZN3art3Dbg8GoActiveEv:["art::Dbg::GoActive","void",[]],_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE:["art::Dbg::RequestDeoptimization","void",["pointer"]],_ZN3art3Dbg20ManageDeoptimizationEv:["art::Dbg::ManageDeoptimization","void",[]],_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv:["art::Instrumentation::EnableDeoptimization","void",["pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc:["art::Instrumentation::DeoptimizeEverything","void",["pointer","pointer"]],_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv:function(p){let _=new NativeFunction(p,"void",["pointer"],Y);this["art::Instrumentation::DeoptimizeEverything"]=function(h,m){_(h)}},_ZN3art7Runtime19DeoptimizeBootImageEv:["art::Runtime::DeoptimizeBootImage","void",["pointer"]],_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE:["art::Instrumentation::Deoptimize","void",["pointer","pointer"]],_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID:["art::jni::JniIdManager::DecodeMethodId","pointer",["pointer","pointer"]],_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID:["art::jni::JniIdManager::DecodeFieldId","pointer",["pointer","pointer"]],_ZN3art11interpreter18GetNterpEntryPointEv:["art::interpreter::GetNterpEntryPoint","pointer",[]],_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi:["art::Monitor::TranslateLocation","void",["pointer","uint32","pointer","pointer"]]},variables:{_ZN3art3Dbg9gRegistryE:function(p){this.isJdwpStarted=()=>!p.readPointer().isNull()},_ZN3art3Dbg15gDebuggerActiveE:function(p){this.isDebuggerActive=()=>!!p.readU8()}},optionals:new Set(["artInterpreterToCompiledCodeBridge","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art9JavaVMExt12AddGlobalRefEPNS_6ThreadEPNS_6mirror6ObjectE","_ZN3art9JavaVMExt12DecodeGlobalEPv","_ZN3art9JavaVMExt12DecodeGlobalEPNS_6ThreadEPv","_ZNK3art6Thread19DecodeGlobalJObjectEP8_jobject","_ZNK3art6Thread13DecodeJObjectEP8_jobject","_ZN3art10ThreadList10SuspendAllEPKcb","_ZN3art10ThreadList10SuspendAllEv","_ZN3art11ClassLinker12VisitClassesEPNS_12ClassVisitorE","_ZN3art11ClassLinker12VisitClassesEPFbPNS_6mirror5ClassEPvES4_","_ZNK3art11ClassLinker17VisitClassLoadersEPNS_18ClassLoaderVisitorE","_ZN3art6mirror6Object5CloneEPNS_6ThreadE","_ZN3art6mirror6Object5CloneEPNS_6ThreadEm","_ZN3art6mirror6Object5CloneEPNS_6ThreadEj","_ZN3art22IndirectReferenceTable3AddEjPNS_6mirror6ObjectE","_ZN3art22IndirectReferenceTable3AddENS_15IRTSegmentStateENS_6ObjPtrINS_6mirror6ObjectEEE","_ZN3art2gc4Heap12VisitObjectsEPFvPNS_6mirror6ObjectEPvES5_","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art2gc4Heap12GetInstancesERNS_24VariableSizedHandleScopeENS_6HandleINS_6mirror5ClassEEEbiRNSt3__16vectorINS4_INS5_6ObjectEEENS8_9allocatorISB_EEEE","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEjb","_ZN3art12StackVisitorC2EPNS_6ThreadEPNS_7ContextENS0_13StackWalkKindEmb","_ZN3art12StackVisitor9WalkStackILNS0_16CountTransitionsE0EEEvb","_ZNK3art12StackVisitor9GetMethodEv","_ZNK3art12StackVisitor16DescribeLocationEv","_ZNK3art12StackVisitor24GetCurrentQuickFrameInfoEv","_ZN3art7Context6CreateEv","_ZN3art6Thread18GetLongJumpContextEv","_ZN3art6mirror5Class13GetDescriptorEPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE","_ZN3art6mirror5Class11GetLocationEv","_ZN3art9ArtMethod12PrettyMethodEb","_ZN3art12PrettyMethodEPNS_9ArtMethodEb","_ZN3art3Dbg13ConfigureJdwpERKNS_4JDWP11JdwpOptionsE","_ZN3art31InternalDebuggerControlCallback13StartDebuggerEv","_ZN3art3Dbg15gDebuggerActiveE","_ZN3art15instrumentation15Instrumentation20EnableDeoptimizationEv","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEPKc","_ZN3art15instrumentation15Instrumentation20DeoptimizeEverythingEv","_ZN3art7Runtime19DeoptimizeBootImageEv","_ZN3art15instrumentation15Instrumentation10DeoptimizeEPNS_9ArtMethodE","_ZN3art3Dbg9StartJdwpEv","_ZN3art3Dbg8GoActiveEv","_ZN3art3Dbg21RequestDeoptimizationERKNS_21DeoptimizationRequestE","_ZN3art3Dbg20ManageDeoptimizationEv","_ZN3art3Dbg9gRegistryE","_ZN3art3jni12JniIdManager14DecodeMethodIdEP10_jmethodID","_ZN3art3jni12JniIdManager13DecodeFieldIdEP9_jfieldID","_ZN3art11interpreter18GetNterpEntryPointEv","_ZN3art7Monitor17TranslateLocationEPNS_9ArtMethodEjPPKcPi"])}:{functions:{_Z20dvmDecodeIndirectRefP6ThreadP8_jobject:["dvmDecodeIndirectRef","pointer",["pointer","pointer"]],_Z15dvmUseJNIBridgeP6MethodPv:["dvmUseJNIBridge","void",["pointer","pointer"]],_Z20dvmHeapSourceGetBasev:["dvmHeapSourceGetBase","pointer",[]],_Z21dvmHeapSourceGetLimitv:["dvmHeapSourceGetLimit","pointer",[]],_Z16dvmIsValidObjectPK6Object:["dvmIsValidObject","uint8",["pointer"]],JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]]},variables:{gDvmJni:function(p){this.gDvmJni=p},gDvm:function(p){this.gDvm=p}}},{functions:s={},variables:c={},optionals:a=new Set}=i,l=[];for(let[p,_]of Object.entries(s)){let h=o.find(p);h!==null?typeof _=="function"?_.call(o,h):o[_[0]]=new NativeFunction(h,_[1],_[2],Y):a.has(p)||l.push(p)}for(let[p,_]of Object.entries(c)){let h=o.find(p);h!==null?_.call(o,h):a.has(p)||l.push(p)}if(l.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+l.join(", "));let d=Memory.alloc(T),u=Memory.alloc(cd);if(me("JNI_GetCreatedJavaVMs",o.JNI_GetCreatedJavaVMs(d,1,u)),u.readInt()===0)return null;if(o.vm=d.readPointer(),r){let p=oe(),_;p>=27?_=33554432:p>=24?_=16777216:_=0,o.kAccCompileDontBother=_;let h=o.vm.add(T).readPointer();o.artRuntime=h;let m=Ki(o),y=m.offset,v=y.instrumentation;o.artInstrumentation=v!==null?h.add(v):null,$r()>=36e7&&o.artInstrumentation!=null&&(o.artInstrumentation=o.artInstrumentation.readPointer()),o.artHeap=h.add(y.heap).readPointer(),o.artThreadList=h.add(y.threadList).readPointer();let N=h.add(y.classLinker).readPointer(),M=yu(h,m).offset,P=N.add(M.quickResolutionTrampoline).readPointer(),A=N.add(M.quickImtConflictTrampoline).readPointer(),x=N.add(M.quickGenericJniTrampoline).readPointer(),S=N.add(M.quickToInterpreterBridgeTrampoline).readPointer();o.artClassLinker={address:N,quickResolutionTrampoline:P,quickImtConflictTrampoline:A,quickGenericJniTrampoline:x,quickToInterpreterBridgeTrampoline:S};let C=new Re(o);o.artQuickGenericJniTrampoline=Nr(x,C),o.artQuickToInterpreterBridge=Nr(S,C),o.artQuickResolutionTrampoline=Nr(P,C),o["art::JavaVMExt::AddGlobalRef"]===void 0&&(o["art::JavaVMExt::AddGlobalRef"]=fp(o)),o["art::JavaVMExt::DecodeGlobal"]===void 0&&(o["art::JavaVMExt::DecodeGlobal"]=hp(o)),o["art::ArtMethod::PrettyMethod"]===void 0&&(o["art::ArtMethod::PrettyMethod"]=o["art::ArtMethod::PrettyMethodNullSafe"]),o["art::interpreter::GetNterpEntryPoint"]!==void 0?o.artNterpEntryPoint=o["art::interpreter::GetNterpEntryPoint"]():o.artNterpEntryPoint=o.find("ExecuteNterpImpl"),le=Fu(o,C),yp(o);let O=null;Object.defineProperty(o,"jvmti",{get(){return O===null&&(O=[tu(C,this.artRuntime)]),O[0]}})}let f=e.enumerateImports().filter(p=>p.name.indexOf("_Z")===0).reduce((p,_)=>(p[_.name]=_.address,p),{});return o.$new=new NativeFunction(f._Znwm||f._Znwj,"pointer",["ulong"],Y),o.$delete=new NativeFunction(f._ZdlPv,"void",["pointer"],Y),Yi=r?jr:Fr,o}function tu(t,e){let n=null;return t.perform(()=>{let r=J().find("_ZN3art7Runtime18EnsurePluginLoadedEPKcPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE");if(r===null)return;let o=new NativeFunction(r,"bool",["pointer","pointer","pointer"]),i=Memory.alloc(T);if(!o(e,Memory.allocUtf8String("libopenjdkjvmti.so"),i))return;let c=cn.v1_2|1073741824,a=t.tryGetEnvHandle(c);if(a===null)return;n=new Ve(a,t);let l=Memory.alloc(8);l.writeU64(ln.canTagObjects),n.addCapabilities(l)!==0&&(n=null)}),n}function nu(t,e){J().flavor==="art"&&t.getClassName(e)}function ru(t){return{offset:T===4?{globalsLock:32,globals:72}:{globalsLock:64,globals:112}}}function ou(t){let e=t.vm,n=t.artRuntime,r=T===4?200:384,o=r+100*T,i=oe(),s=qi(),{isApiLevel34OrApexEquivalent:c}=t,a=null;for(let d=r;d!==o;d+=T)if(n.add(d).readPointer().equals(e)){let f,p=null;i>=33||s==="Tiramisu"||c?(f=[d-4*T],p=d-T):i>=30||s==="R"?(f=[d-3*T,d-4*T],p=d-T):i>=29?f=[d-2*T]:i>=27?f=[d-Pt-3*T]:f=[d-Pt-2*T];for(let _ of f){let h=_-T,m=h-T,y;c?y=m-9*T:i>=24?y=m-8*T:i>=23?y=m-7*T:y=m-4*T;let v={offset:{heap:y,threadList:m,internTable:h,classLinker:_,jniIdManager:p}};if(Qi(n,v)!==null){a=v;break}}break}if(a===null)throw new Error("Unable to determine Runtime field offsets");let l=$r()>=36e7;return a.offset.instrumentation=l?du(t):su(t),a.offset.jniIdsIndirection=hu(t),a}var iu={ia32:Fi,x64:Fi,arm:au,arm64:cu};function su(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:$e(e,iu[Process.arch],{limit:30})}function Fi(t){if(t.mnemonic!=="lea")return null;let e=t.operands[1].value.disp;return e<256||e>1024?null:e}function au(t){if(t.mnemonic!=="add.w")return null;let e=t.operands;if(e.length!==3)return null;let n=e[2];return n.type!=="imm"?null:n.value}function cu(t){if(t.mnemonic!=="add")return null;let e=t.operands;if(e.length!==3||e[0].value==="sp"||e[1].value==="sp")return null;let n=e[2];if(n.type!=="imm")return null;let r=n.value.valueOf();return r<256||r>1024?null:r}var lu={ia32:Di,x64:Di,arm:uu,arm64:pu};function du(t){let e=t["art::Runtime::DeoptimizeBootImage"];return e===void 0?null:$e(e,lu[Process.arch],{limit:30})}function Di(t){if(t.mnemonic!=="mov")return null;let e=t.operands;if(e[0].value!=="rax")return null;let r=e[1];if(r.type!=="mem")return null;let o=r.value;if(o.base!=="rdi")return null;let i=o.disp;return i<256||i>1024?null:i}function uu(t){return null}function pu(t){if(t.mnemonic!=="ldr")return null;let e=t.operands;if(e[0].value==="x0")return null;let n=e[1].value;if(n.base!=="x0")return null;let r=n.disp;return r<256||r>1024?null:r}var fu={ia32:Ui,x64:Ui,arm:_u,arm64:mu};function hu(t){let e=t.find("_ZN3art7Runtime12SetJniIdTypeENS_9JniIdTypeE");if(e===null)return null;let n=$e(e,fu[Process.arch],{limit:20});if(n===null)throw new Error("Unable to determine Runtime.jni_ids_indirection_ offset");return n}function Ui(t){return t.mnemonic==="cmp"?t.operands[0].value.disp:null}function _u(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function mu(t,e){if(e===null)return null;let{mnemonic:n}=t,{mnemonic:r}=e;return n==="cmp"&&r==="ldr"||n==="bl"&&r==="str"?e.operands[1].value.disp:null}function gu(){let e={"4-21":136,"4-22":136,"4-23":172,"4-24":196,"4-25":196,"4-26":196,"4-27":196,"4-28":212,"4-29":172,"4-30":180,"4-31":180,"8-21":224,"8-22":224,"8-23":296,"8-24":344,"8-25":344,"8-26":352,"8-27":352,"8-28":392,"8-29":328,"8-30":336,"8-31":336}[`${T}-${oe()}`];if(e===void 0)throw new Error("Unable to determine Instrumentation field offsets");return{offset:{forcedInterpretOnly:4,deoptimizationEnabled:e}}}function yu(t,e){let n=Qi(t,e);if(n===null)throw new Error("Unable to determine ClassLinker field offsets");return n}function Qi(t,e){if(Sr!==null)return Sr;let{classLinker:n,internTable:r}=e.offset,o=t.add(n).readPointer(),i=t.add(r).readPointer(),s=T===4?100:200,c=s+100*T,a=oe(),l=null;for(let d=s;d!==c;d+=T)if(o.add(d).readPointer().equals(i)){let f;a>=30||qi()==="R"?f=6:a>=29?f=4:a>=23?f=3:f=5;let p=d+f*T,_;a>=23?_=p-2*T:_=p-3*T,l={offset:{quickResolutionTrampoline:_,quickImtConflictTrampoline:p-T,quickGenericJniTrampoline:p,quickToInterpreterBridgeTrampoline:p+T}};break}return l!==null&&(Sr=l),l}function zr(t){let n=null;return t.perform(r=>{let o=Tn(t),i=ve(t),s={artArrayLengthSize:4,artArrayEntrySize:o.size,artArrayMax:50},c={artArrayLengthSize:T,artArrayEntrySize:i.size,artArrayMax:100},a=(f,p,_)=>{let h=f.add(p).readPointer();if(h.isNull())return null;let m=_===4?h.readU32():h.readU64().valueOf();return m<=0?null:{length:m,data:h.add(_)}},l=(f,p,_,h)=>{try{let m=a(f,p,h.artArrayLengthSize);if(m===null)return!1;let y=Math.min(m.length,h.artArrayMax);for(let v=0;v!==y;v++)if(m.data.add(v*h.artArrayEntrySize).equals(_))return!0}catch{}return!1},d=r.findClass("java/lang/Thread"),u=r.newGlobalRef(d);try{let f;Ie(t,r,x=>{f=J()["art::JavaVMExt::DecodeGlobal"](t,x,u)});let p=Bi(r.getFieldId(u,"name","Ljava/lang/String;")),_=Bi(r.getStaticFieldId(u,"MAX_PRIORITY","I")),h=-1,m=-1;for(let x=0;x!==256;x+=4)h===-1&&l(f,x,_,s)&&(h=x),m===-1&&l(f,x,p,s)&&(m=x);if(m===-1||h===-1)throw new Error("Unable to find fields in java/lang/Thread; please file a bug");let y=m!==h?h:0,v=m,w=-1,N=qr(r.getMethodId(u,"getName","()Ljava/lang/String;"));for(let x=0;x!==256;x+=4)w===-1&&l(f,x,N,c)&&(w=x);if(w===-1)throw new Error("Unable to find methods in java/lang/Thread; please file a bug");let M=-1,A=a(f,w,c.artArrayLengthSize).length;for(let x=w;x!==256;x+=4)if(f.add(x).readU16()===A){M=x;break}if(M===-1)throw new Error("Unable to find copied methods in java/lang/Thread; please file a bug");n={offset:{ifields:v,methods:w,sfields:y,copiedMethodsOffset:M}}}finally{r.deleteLocalRef(d),r.deleteGlobalRef(u)}}),n}function bu(t){let e=J(),n;return t.perform(r=>{let o=r.findClass("android/os/Process"),i=qr(r.getStaticMethodId(o,"getElapsedCpuTime","()J"));r.deleteLocalRef(o);let s=Process.getModuleByName("libandroid_runtime.so"),c=s.base,a=c.add(s.size),l=oe(),d=l<=21?8:T,u=fd|hd|_d|mn,f=~(Wi|vd|Ed)>>>0,p=null,_=null,h=2;for(let v=0;v!==64&&h!==0;v+=4){let w=i.add(v);if(p===null){let N=w.readPointer();N.compare(c)>=0&&N.compare(a)<0&&(p=v,h--)}_===null&&(w.readU32()&f)===u&&(_=v,h--)}if(h!==0)throw new Error("Unable to determine ArtMethod field offsets");let m=p+d;n={size:l<=21?m+32:m+T,offset:{jniCode:p,quickCode:m,accessFlags:_}},"artInterpreterToCompiledCodeBridge"in e&&(n.offset.interpreterCode=p-d)}),n}function Tn(t){let e=oe();return e>=23?{size:16,offset:{accessFlags:4}}:e>=21?{size:24,offset:{accessFlags:12}}:null}function Eu(t){let e=oe(),n;return t.perform(r=>{let o=Nn(r),i=r.handle,s=null,c=null,a=null,l=null,d=null,u=null;for(let f=144;f!==256;f+=T)if(o.add(f).readPointer().equals(i)){c=f-6*T,d=f-4*T,u=f+2*T,e<=22&&(c-=T,s=c-T-9*8-3*4,a=f+6*T,d-=T,u-=T),l=f+9*T,e<=22&&(l+=2*T+4,T===8&&(l+=4)),e>=23&&(l+=T);break}if(l===null)throw new Error("Unable to determine ArtThread field offsets");n={offset:{isExceptionReportedToInstrumentation:s,exception:c,throwLocation:a,topHandleScope:l,managedStack:d,self:u}}}),n}function vu(){return oe()>=23?{offset:{topQuickFrame:0,link:T}}:{offset:{topQuickFrame:2*T,link:0}}}var Su={ia32:Vi,x64:Vi,arm:wu,arm64:Tu};function Nr(t,e){let n;return e.perform(r=>{let o=Nn(r),i=Su[Process.arch],s=Instruction.parse(t),c=i(s);c!==null?n=o.add(c).readPointer():n=t}),n}function Vi(t){return t.mnemonic==="jmp"?t.operands[0].value.disp:null}function wu(t){return t.mnemonic==="ldr.w"?t.operands[1].value.disp:null}function Tu(t){return t.mnemonic==="ldr"?t.operands[1].value.disp:null}function Nn(t){return t.handle.add(T).readPointer()}function Nu(){return Gr("ro.build.version.release")}function Iu(){return Gr("ro.build.version.codename")}function Cu(){return parseInt(Gr("ro.build.version.sdk"),10)}function Au(){try{let t=File.readAllText("/proc/self/mountinfo"),e=null,n=new Map;for(let o of t.trimEnd().split(`
`)){let i=o.split(" "),s=i[4];if(!s.startsWith("/apex/com.android.art"))continue;let c=i[10];s.includes("@")?n.set(c,s.split("@")[1]):e=c}let r=n.get(e);return r!==void 0?parseInt(r):$i()}catch{return $i()}}function $i(){return oe()*1e7}var Ir=null,xu=92;function Gr(t){Ir===null&&(Ir=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("__system_property_get"),"int",["pointer","pointer"],Y));let e=Memory.alloc(xu);return Ir(Memory.allocUtf8String(t),e),e.readUtf8String()}function Ie(t,e,n){let r=qd(t,e),o=Nn(e).toString();if(kt[o]=n,r(e.handle),kt[o]!==void 0)throw delete kt[o],new Error("Unable to perform state transition; please file a bug")}function Lu(t,e){let n=new NativeCallback(Mu,"void",["pointer"]);return ns(t,e,n)}function Mu(t){let e=t.toString(),n=kt[e];delete kt[e],n(t)}function Jr(t){let e=J(),n=e.artThreadList;e["art::ThreadList::SuspendAll"](n,Memory.allocUtf8String("frida"),!1?1:0);try{t()}finally{e["art::ThreadList::ResumeAll"](n)}}var Mr=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>e(s)===!0?1:0,"bool",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function Hr(t){return J()["art::ClassLinker::VisitClasses"]instanceof NativeFunction?new Mr(t):new NativeCallback(n=>t(n)===!0?1:0,"bool",["pointer","pointer"])}var kr=class{constructor(e){let n=Memory.alloc(4*T),r=n.add(T);n.writePointer(r);let o=new NativeCallback((i,s)=>{e(s)},"void",["pointer","pointer"]);r.add(2*T).writePointer(o),this.handle=n,this._onVisit=o}};function Wr(t){return new kr(t)}var ku={"include-inlined-frames":0,"skip-inlined-frames":1},Rr=class{constructor(e,n,r,o=0,i=!0){let s=J(),c=512,a=3*T,l=Memory.alloc(c+a);s["art::StackVisitor::StackVisitor"](l,e,n,ku[r],o,i?1:0);let d=l.add(c);l.writePointer(d);let u=new NativeCallback(this._visitFrame.bind(this),"bool",["pointer"]);d.add(2*T).writePointer(u),this.handle=l,this._onVisitFrame=u;let f=l.add(T===4?12:24);this._curShadowFrame=f,this._curQuickFrame=f.add(T),this._curQuickFramePc=f.add(2*T),this._curOatQuickMethodHeader=f.add(3*T),this._getMethodImpl=s["art::StackVisitor::GetMethod"],this._descLocImpl=s["art::StackVisitor::DescribeLocation"],this._getCQFIImpl=s["art::StackVisitor::GetCurrentQuickFrameInfo"]}walkStack(e=!1){J()["art::StackVisitor::WalkStack"](this.handle,e?1:0)}_visitFrame(){return this.visitFrame()?1:0}visitFrame(){throw new Error("Subclass must implement visitFrame")}getMethod(){let e=this._getMethodImpl(this.handle);return e.isNull()?null:new yn(e)}getCurrentQuickFramePc(){return this._curQuickFramePc.readPointer()}getCurrentQuickFrame(){return this._curQuickFrame.readPointer()}getCurrentShadowFrame(){return this._curShadowFrame.readPointer()}describeLocation(){let e=new vn;return this._descLocImpl(e,this.handle),e.disposeToString()}getCurrentOatQuickMethodHeader(){return this._curOatQuickMethodHeader.readPointer()}getCurrentQuickFrameInfo(){return this._getCQFIImpl(this.handle)}},yn=class{constructor(e){this.handle=e}prettyMethod(e=!0){let n=new vn;return J()["art::ArtMethod::PrettyMethod"](n,this.handle,e?1:0),n.disposeToString()}toString(){return`ArtMethod(handle=${this.handle})`}};function Ru(t){return function(e){let n=Memory.alloc(12);return Yd(t)(n,e),{frameSizeInBytes:n.readU32(),coreSpillMask:n.add(4).readU32(),fpSpillMask:n.add(8).readU32()}}}function Ou(t){let e=NULL;switch(Process.arch){case"ia32":e=mt(32,n=>{n.putMovRegRegOffsetPtr("ecx","esp",4),n.putMovRegRegOffsetPtr("edx","esp",8),n.putCallAddressWithArguments(t,["ecx","edx"]),n.putMovRegReg("esp","ebp"),n.putPopReg("ebp"),n.putRet()});break;case"x64":e=mt(32,n=>{n.putPushReg("rdi"),n.putCallAddressWithArguments(t,["rsi"]),n.putPopReg("rdi"),n.putMovRegPtrReg("rdi","rax"),n.putMovRegOffsetPtrReg("rdi",8,"edx"),n.putRet()});break;case"arm":e=mt(16,n=>{n.putCallAddressWithArguments(t,["r0","r1"]),n.putPopRegs(["r0","lr"]),n.putMovRegReg("pc","lr")});break;case"arm64":e=mt(64,n=>{n.putPushRegReg("x0","lr"),n.putCallAddressWithArguments(t,["x1"]),n.putPopRegReg("x2","lr"),n.putStrRegRegOffset("x0","x2",0),n.putStrRegRegOffset("w1","x2",8),n.putRet()});break}return new NativeFunction(e,"void",["pointer","pointer"],Y)}var Pu={ia32:globalThis.X86Relocator,x64:globalThis.X86Relocator,arm:globalThis.ThumbRelocator,arm64:globalThis.Arm64Relocator},Or={ia32:globalThis.X86Writer,x64:globalThis.X86Writer,arm:globalThis.ThumbWriter,arm64:globalThis.Arm64Writer};function mt(t,e){wr===null&&(wr=Memory.alloc(Process.pageSize));let n=wr.add(Oi),r=Process.arch,o=Or[r];return Memory.patchCode(n,t,i=>{let s=new o(i,{pc:n});if(e(s),s.flush(),s.offset>t)throw new Error(`Wrote ${s.offset}, exceeding maximum of ${t}`)}),Oi+=t,r==="arm"?n.or(1):n}function ju(t,e){Du(e),zu(e)}function Fu(t,e){let n=gt(e).offset,r=Kd().offset,o=`
#include <gum/guminterceptor.h>

extern GMutex lock;
extern GHashTable * methods;
extern GHashTable * replacements;
extern gpointer last_seen_art_method;

extern gpointer get_oat_quick_method_header_impl (gpointer method, gpointer pc);

void
init (void)
{
  g_mutex_init (&lock);
  methods = g_hash_table_new_full (NULL, NULL, NULL, NULL);
  replacements = g_hash_table_new_full (NULL, NULL, NULL, NULL);
}

void
finalize (void)
{
  g_hash_table_unref (replacements);
  g_hash_table_unref (methods);
  g_mutex_clear (&lock);
}

gboolean
is_replacement_method (gpointer method)
{
  gboolean is_replacement;

  g_mutex_lock (&lock);

  is_replacement = g_hash_table_contains (replacements, method);

  g_mutex_unlock (&lock);

  return is_replacement;
}

gpointer
get_replacement_method (gpointer original_method)
{
  gpointer replacement_method;

  g_mutex_lock (&lock);

  replacement_method = g_hash_table_lookup (methods, original_method);

  g_mutex_unlock (&lock);

  return replacement_method;
}

void
set_replacement_method (gpointer original_method,
                        gpointer replacement_method)
{
  g_mutex_lock (&lock);

  g_hash_table_insert (methods, original_method, replacement_method);
  g_hash_table_insert (replacements, replacement_method, original_method);

  g_mutex_unlock (&lock);
}

void
synchronize_replacement_methods (guint quick_code_offset,
                                 void * nterp_entrypoint,
                                 void * quick_to_interpreter_bridge)
{
  GHashTableIter iter;
  gpointer hooked_method, replacement_method;

  g_mutex_lock (&lock);

  g_hash_table_iter_init (&iter, methods);
  while (g_hash_table_iter_next (&iter, &hooked_method, &replacement_method))
  {
    void ** quick_code;

    *((uint32_t *) replacement_method) = *((uint32_t *) hooked_method);

    quick_code = hooked_method + quick_code_offset;
    if (*quick_code == nterp_entrypoint)
      *quick_code = quick_to_interpreter_bridge;
  }

  g_mutex_unlock (&lock);
}

void
delete_replacement_method (gpointer original_method)
{
  gpointer replacement_method;

  g_mutex_lock (&lock);

  replacement_method = g_hash_table_lookup (methods, original_method);
  if (replacement_method != NULL)
  {
    g_hash_table_remove (methods, original_method);
    g_hash_table_remove (replacements, replacement_method);
  }

  g_mutex_unlock (&lock);
}

gpointer
translate_method (gpointer method)
{
  gpointer translated_method;

  g_mutex_lock (&lock);

  translated_method = g_hash_table_lookup (replacements, method);

  g_mutex_unlock (&lock);

  return (translated_method != NULL) ? translated_method : method;
}

gpointer
find_replacement_method_from_quick_code (gpointer method,
                                         gpointer thread)
{
  gpointer replacement_method;
  gpointer managed_stack;
  gpointer top_quick_frame;
  gpointer link_managed_stack;
  gpointer * link_top_quick_frame;

  replacement_method = get_replacement_method (method);
  if (replacement_method == NULL)
    return NULL;

  /*
   * Stack check.
   *
   * Return NULL to indicate that the original method should be invoked, otherwise
   * return a pointer to the replacement ArtMethod.
   *
   * If the caller is our own JNI replacement stub, then a stack transition must
   * have been pushed onto the current thread's linked list.
   *
   * Therefore, we invoke the original method if the following conditions are met:
   *   1- The current managed stack is empty.
   *   2- The ArtMethod * inside the linked managed stack's top quick frame is the
   *      same as our replacement.
   */
  managed_stack = thread + ${n.managedStack};
  top_quick_frame = *((gpointer *) (managed_stack + ${r.topQuickFrame}));
  if (top_quick_frame != NULL)
    return replacement_method;

  link_managed_stack = *((gpointer *) (managed_stack + ${r.link}));
  if (link_managed_stack == NULL)
    return replacement_method;

  link_top_quick_frame = GSIZE_TO_POINTER (*((gsize *) (link_managed_stack + ${r.topQuickFrame})) & ~((gsize) 1));
  if (link_top_quick_frame == NULL || *link_top_quick_frame != replacement_method)
    return replacement_method;

  return NULL;
}

void
on_interpreter_do_call (GumInvocationContext * ic)
{
  gpointer method, replacement_method;

  method = gum_invocation_context_get_nth_argument (ic, 0);

  replacement_method = get_replacement_method (method);
  if (replacement_method != NULL)
    gum_invocation_context_replace_nth_argument (ic, 0, replacement_method);
}

gpointer
on_art_method_get_oat_quick_method_header (gpointer method,
                                           gpointer pc)
{
  if (is_replacement_method (method))
    return NULL;

  return get_oat_quick_method_header_impl (method, pc);
}

void
on_art_method_pretty_method (GumInvocationContext * ic)
{
  const guint this_arg_index = ${Process.arch==="arm64"?0:1};
  gpointer method;

  method = gum_invocation_context_get_nth_argument (ic, this_arg_index);
  if (method == NULL)
    gum_invocation_context_replace_nth_argument (ic, this_arg_index, last_seen_art_method);
  else
    last_seen_art_method = method;
}

void
on_leave_gc_concurrent_copying_copying_phase (GumInvocationContext * ic)
{
  GHashTableIter iter;
  gpointer hooked_method, replacement_method;

  g_mutex_lock (&lock);

  g_hash_table_iter_init (&iter, methods);
  while (g_hash_table_iter_next (&iter, &hooked_method, &replacement_method))
    *((uint32_t *) replacement_method) = *((uint32_t *) hooked_method);

  g_mutex_unlock (&lock);
}
`,i=8,s=T,c=T,a=T,d=Memory.alloc(i+s+c+a),u=d.add(i),f=u.add(s),p=f.add(c),_=t.find(T===4?"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEj":"_ZN3art9ArtMethod23GetOatQuickMethodHeaderEm"),h=new CModule(o,{lock:d,methods:u,replacements:f,last_seen_art_method:p,get_oat_quick_method_header_impl:_??ptr("0xdeadbeef")}),m={exceptions:"propagate",scheduling:"exclusive"};return{handle:h,replacedMethods:{isReplacement:new NativeFunction(h.is_replacement_method,"bool",["pointer"],m),get:new NativeFunction(h.get_replacement_method,"pointer",["pointer"],m),set:new NativeFunction(h.set_replacement_method,"void",["pointer","pointer"],m),synchronize:new NativeFunction(h.synchronize_replacement_methods,"void",["uint","pointer","pointer"],m),delete:new NativeFunction(h.delete_replacement_method,"void",["pointer"],m),translate:new NativeFunction(h.translate_method,"pointer",["pointer"],m),findReplacementFromQuickCode:h.find_replacement_method_from_quick_code},getOatQuickMethodHeaderImpl:_,hooks:{Interpreter:{doCall:h.on_interpreter_do_call},ArtMethod:{getOatQuickMethodHeader:h.on_art_method_get_oat_quick_method_header,prettyMethod:h.on_art_method_pretty_method},Gc:{copyingPhase:{onLeave:h.on_leave_gc_concurrent_copying_copying_phase},runFlip:{onEnter:h.on_leave_gc_concurrent_copying_copying_phase}}}}}function Du(t){ji||(ji=!0,Uu(t),Vu(),$u(),Bu())}function Uu(t){let e=J();[e.artQuickGenericJniTrampoline,e.artQuickToInterpreterBridge,e.artQuickResolutionTrampoline].forEach(r=>{Memory.protect(r,32,"rwx");let o=new En(r);o.activate(t),Xi.push(o)})}function Vu(){let t=J(),e=oe(),{isApiLevel34OrApexEquivalent:n}=t,r;if(e<=22)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_6mirror9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(e<=33&&!n)r=/^_ZN3art11interpreter6DoCallILb[0-1]ELb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtPNS_6JValueE$/;else if(n)r=/^_ZN3art11interpreter6DoCallILb[0-1]EEEbPNS_9ArtMethodEPNS_6ThreadERNS_11ShadowFrameEPKNS_11InstructionEtbPNS_6JValueE$/;else throw new Error("Unable to find method invocation in ART; please file a bug");let o=t.module,i=[...o.enumerateExports(),...o.enumerateSymbols()].filter(s=>r.test(s.name));if(i.length===0)throw new Error("Unable to find method invocation in ART; please file a bug");for(let s of i)Interceptor.attach(s.address,le.hooks.Interpreter.doCall)}function $u(){let t=J(),n=t.module.findSymbolByName("_ZN3art2gc4Heap22CollectGarbageInternalENS0_9collector6GcTypeENS0_7GcCauseEbj");if(n===null)return;let{artNterpEntryPoint:r,artQuickToInterpreterBridge:o}=t,i=ve(t.vm).offset.quickCode;Interceptor.attach(n,{onLeave(){le.replacedMethods.synchronize(i,r,o)}})}function Bu(){let t=[["_ZN3art11ClassLinker26VisiblyInitializedCallback22MarkVisiblyInitializedEPNS_6ThreadE","e90340f8 : ff0ff0ff"],["_ZN3art11ClassLinker26VisiblyInitializedCallback29AdjustThreadVisibilityCounterEPNS_6ThreadEl","7f0f00f9 : 1ffcffff"]],e=J(),n=e.module;for(let[r,o]of t){let i=n.findSymbolByName(r);if(i===null)continue;let s=Memory.scanSync(i,8192,o);if(s.length===0)return;let{artNterpEntryPoint:c,artQuickToInterpreterBridge:a}=e,l=ve(e.vm).offset.quickCode;Interceptor.attach(s[0].address,function(){le.replacedMethods.synchronize(l,c,a)});return}}function zu(t){if(Pi)return;if(Pi=!0,!Ju()){let{getOatQuickMethodHeaderImpl:i}=le;if(i===null)return;try{Interceptor.replace(i,le.hooks.ArtMethod.getOatQuickMethodHeader)}catch{}}let e=oe(),n=null,r=J();e>28?n=r.find("_ZN3art2gc9collector17ConcurrentCopying12CopyingPhaseEv"):e>22&&(n=r.find("_ZN3art2gc9collector17ConcurrentCopying12MarkingPhaseEv")),n!==null&&Interceptor.attach(n,le.hooks.Gc.copyingPhase);let o=null;o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_"),o===null&&(o=r.find("_ZN3art6Thread15RunFlipFunctionEPS0_b")),o!==null&&Interceptor.attach(o,le.hooks.Gc.runFlip)}var Gu={arm:{signatures:[{pattern:["b0 68","01 30","0c d0","1b 98",":","c0 ff","c0 ff","00 ff","00 2f"],validateMatch:Cr},{pattern:["d8 f8 08 00","01 30","0c d0","1b 98",":","f0 ff ff 0f","ff ff","00 ff","00 2f"],validateMatch:Cr},{pattern:["b0 68","01 30","40 f0 c3 80","00 25",":","c0 ff","c0 ff","c0 fb 00 d0","ff f8"],validateMatch:Cr}],instrument:Wu},arm64:{signatures:[{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","88 39 00 f0",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 00 00 9f"],offset:1,validateMatch:Ar},{pattern:["0a 40 b9","1f 05 00 31","40 01 00 54","00 0e 40 f9",":","fc ff ff","1f fc ff ff","1f 00 00 ff","00 fc ff ff"],offset:1,validateMatch:Ar},{pattern:["0a 40 b9","1f 05 00 31","01 34 00 54","e0 03 1f aa",":","fc ff ff","1f fc ff ff","1f 00 00 ff","e0 ff ff ff"],offset:1,validateMatch:Ar}],instrument:Zu}};function Cr({address:t,size:e}){let n=Instruction.parse(t.or(1)),[r,o]=n.operands,i=o.value.base,s=r.value,c=Instruction.parse(n.next.add(2)),a=ptr(c.operands[0].value),l=c.address.add(c.size),d,u;return c.mnemonic==="beq"?(d=l,u=a):(d=a,u=l),$e(d.or(1),f,{limit:3});function f(p){let{mnemonic:_}=p;if(!(_==="ldr"||_==="ldr.w"))return null;let{base:h,disp:m}=p.operands[1].value;return h===i&&m===20?{methodReg:i,scratchReg:s,target:{whenTrue:a,whenRegularMethod:d,whenRuntimeMethod:u}}:null}}function Ar({address:t,size:e}){let[n,r]=Instruction.parse(t).operands,o=r.value.base,i="x"+n.value.substring(1),s=Instruction.parse(t.add(8)),c=ptr(s.operands[0].value),a=t.add(12),l,d;return s.mnemonic==="b.eq"?(l=a,d=c):(l=c,d=a),$e(l,u,{limit:3});function u(f){if(f.mnemonic!=="ldr")return null;let{base:p,disp:_}=f.operands[1].value;return p===o&&_===24?{methodReg:o,scratchReg:i,target:{whenTrue:c,whenRegularMethod:l,whenRuntimeMethod:d}}:null}}function Ju(){if(oe()<31)return!1;let t=Gu[Process.arch];if(t===void 0)return!1;let e=t.signatures.map(({pattern:r,offset:o=0,validateMatch:i=Hu})=>({pattern:new MatchPattern(r.join("")),offset:o,validateMatch:i})),n=[];for(let{base:r,size:o}of J().module.enumerateRanges("--x"))for(let{pattern:i,offset:s,validateMatch:c}of e){let a=Memory.scanSync(r,o,i).map(({address:l,size:d})=>({address:l.sub(s),size:d+s})).filter(l=>{let d=c(l);return d===null?!1:(l.validationResult=d,!0)});n.push(...a)}return n.length===0?!1:(n.forEach(t.instrument),!0)}function Hu(){return{}}var bn=class{constructor(e,n,r){this.address=e,this.size=n,this.originalCode=e.readByteArray(n),this.trampoline=r}revert(){Memory.patchCode(this.address,this.size,e=>{e.writeByteArray(this.originalCode)})}};function Wu({address:t,size:e,validationResult:n}){let{methodReg:r,target:o}=n,i=Memory.alloc(Process.pageSize),s=e;Memory.patchCode(i,256,c=>{let a=new ThumbWriter(c,{pc:i}),l=new ThumbRelocator(t,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=[45,237,16,10];a.putBytes(d);let u=["r0","r1","r2","r3"];a.putPushRegs(u),a.putCallAddressWithArguments(le.replacedMethods.isReplacement,[r]),a.putCmpRegImm("r0",0),a.putPopRegs(u);let f=[189,236,16,10];a.putBytes(f),a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let p=l.input.address.equals(o.whenRegularMethod);for(a.putLabel(p?"regular_method":"runtime_or_replacement_method"),l.writeOne();s<10;){let _=l.readOne();if(_===0){s=10;break}s=_}l.writeAll(),a.putBranchAddress(t.add(s+1)),a.putLabel(p?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(o.whenTrue),a.flush()}),Br.push(new bn(t,s,i)),Memory.patchCode(t,s,c=>{let a=new ThumbWriter(c,{pc:t});a.putLdrRegAddress("pc",i.or(1)),a.flush()})}function Zu({address:t,size:e,validationResult:n}){let{methodReg:r,scratchReg:o,target:i}=n,s=Memory.alloc(Process.pageSize);Memory.patchCode(s,256,c=>{let a=new Arm64Writer(c,{pc:s}),l=new Arm64Relocator(t,a);for(let _=0;_!==2;_++)l.readOne();l.writeAll(),l.readOne(),l.skipOne(),a.putBCondLabel("eq","runtime_or_replacement_method");let d=["d0","d1","d2","d3","d4","d5","d6","d7","x0","x1","x2","x3","x4","x5","x6","x7","x8","x9","x10","x11","x12","x13","x14","x15","x16","x17"],u=d.length;for(let _=0;_!==u;_+=2)a.putPushRegReg(d[_],d[_+1]);a.putCallAddressWithArguments(le.replacedMethods.isReplacement,[r]),a.putCmpRegReg("x0","xzr");for(let _=u-2;_>=0;_-=2)a.putPopRegReg(d[_],d[_+1]);a.putBCondLabel("ne","runtime_or_replacement_method"),a.putBLabel("regular_method"),l.readOne();let f=l.input,p=f.address.equals(i.whenRegularMethod);a.putLabel(p?"regular_method":"runtime_or_replacement_method"),l.writeOne(),a.putBranchAddress(f.next),a.putLabel(p?"runtime_or_replacement_method":"regular_method"),a.putBranchAddress(i.whenTrue),a.flush()}),Br.push(new bn(t,e,s)),Memory.patchCode(t,e,c=>{let a=new Arm64Writer(c,{pc:t});a.putLdrRegAddress(o,s),a.putBrReg(o),a.flush()})}function Ku(t){return new Yi(t)}function qu(t){return le.replacedMethods.translate(t)}function Zr(t,e={}){let{limit:n=16}=e,r=t.getEnv();return Rt===null&&(Rt=Yu(t,r)),Rt.backtrace(r,n)}function Yu(t,e){let n=J(),r=Memory.alloc(Process.pointerSize),o=new CModule(`
#include <glib.h>
#include <stdbool.h>
#include <string.h>
#include <gum/gumtls.h>
#include <json-glib/json-glib.h>

typedef struct _ArtBacktrace ArtBacktrace;
typedef struct _ArtStackFrame ArtStackFrame;

typedef struct _ArtStackVisitor ArtStackVisitor;
typedef struct _ArtStackVisitorVTable ArtStackVisitorVTable;

typedef struct _ArtClass ArtClass;
typedef struct _ArtMethod ArtMethod;
typedef struct _ArtThread ArtThread;
typedef struct _ArtContext ArtContext;

typedef struct _JNIEnv JNIEnv;

typedef struct _StdString StdString;
typedef struct _StdTinyString StdTinyString;
typedef struct _StdLargeString StdLargeString;

typedef enum {
  STACK_WALK_INCLUDE_INLINED_FRAMES,
  STACK_WALK_SKIP_INLINED_FRAMES,
} StackWalkKind;

struct _StdTinyString
{
  guint8 unused;
  gchar data[(3 * sizeof (gpointer)) - 1];
};

struct _StdLargeString
{
  gsize capacity;
  gsize size;
  gchar * data;
};

struct _StdString
{
  union
  {
    guint8 flags;
    StdTinyString tiny;
    StdLargeString large;
  };
};

struct _ArtBacktrace
{
  GChecksum * id;
  GArray * frames;
  gchar * frames_json;
};

struct _ArtStackFrame
{
  ArtMethod * method;
  gsize dexpc;
  StdString description;
};

struct _ArtStackVisitorVTable
{
  void (* unused1) (void);
  void (* unused2) (void);
  bool (* visit) (ArtStackVisitor * visitor);
};

struct _ArtStackVisitor
{
  ArtStackVisitorVTable * vtable;

  guint8 padding[512];

  ArtStackVisitorVTable vtable_storage;

  ArtBacktrace * backtrace;
};

struct _ArtMethod
{
  guint32 declaring_class;
  guint32 access_flags;
};

extern GumTlsKey current_backtrace;

extern void (* perform_art_thread_state_transition) (JNIEnv * env);

extern ArtContext * art_make_context (ArtThread * thread);

extern void art_stack_visitor_init (ArtStackVisitor * visitor, ArtThread * thread, void * context, StackWalkKind walk_kind,
    size_t num_frames, bool check_suspended);
extern void art_stack_visitor_walk_stack (ArtStackVisitor * visitor, bool include_transitions);
extern ArtMethod * art_stack_visitor_get_method (ArtStackVisitor * visitor);
extern void art_stack_visitor_describe_location (StdString * description, ArtStackVisitor * visitor);
extern ArtMethod * translate_method (ArtMethod * method);
extern void translate_location (ArtMethod * method, guint32 pc, const gchar ** source_file, gint32 * line_number);
extern void get_class_location (StdString * result, ArtClass * klass);
extern void cxx_delete (void * mem);
extern unsigned long strtoul (const char * str, char ** endptr, int base);

static bool visit_frame (ArtStackVisitor * visitor);
static void art_stack_frame_destroy (ArtStackFrame * frame);

static void append_jni_type_name (GString * s, const gchar * name, gsize length);

static void std_string_destroy (StdString * str);
static gchar * std_string_get_data (StdString * str);

void
init (void)
{
  current_backtrace = gum_tls_key_new ();
}

void
finalize (void)
{
  gum_tls_key_free (current_backtrace);
}

ArtBacktrace *
_create (JNIEnv * env,
         guint limit)
{
  ArtBacktrace * bt;

  bt = g_new (ArtBacktrace, 1);
  bt->id = g_checksum_new (G_CHECKSUM_SHA1);
  bt->frames = (limit != 0)
      ? g_array_sized_new (FALSE, FALSE, sizeof (ArtStackFrame), limit)
      : g_array_new (FALSE, FALSE, sizeof (ArtStackFrame));
  g_array_set_clear_func (bt->frames, (GDestroyNotify) art_stack_frame_destroy);
  bt->frames_json = NULL;

  gum_tls_key_set_value (current_backtrace, bt);

  perform_art_thread_state_transition (env);

  gum_tls_key_set_value (current_backtrace, NULL);

  return bt;
}

void
_on_thread_state_transition_complete (ArtThread * thread)
{
  ArtContext * context;
  ArtStackVisitor visitor = {
    .vtable_storage = {
      .visit = visit_frame,
    },
  };

  context = art_make_context (thread);

  art_stack_visitor_init (&visitor, thread, context, STACK_WALK_SKIP_INLINED_FRAMES, 0, true);
  visitor.vtable = &visitor.vtable_storage;
  visitor.backtrace = gum_tls_key_get_value (current_backtrace);

  art_stack_visitor_walk_stack (&visitor, false);

  cxx_delete (context);
}

static bool
visit_frame (ArtStackVisitor * visitor)
{
  ArtBacktrace * bt = visitor->backtrace;
  ArtStackFrame frame;
  const gchar * description, * dexpc_part;

  frame.method = art_stack_visitor_get_method (visitor);

  art_stack_visitor_describe_location (&frame.description, visitor);

  description = std_string_get_data (&frame.description);
  if (strstr (description, " '<") != NULL)
    goto skip;

  dexpc_part = strstr (description, " at dex PC 0x");
  if (dexpc_part == NULL)
    goto skip;
  frame.dexpc = strtoul (dexpc_part + 13, NULL, 16);

  g_array_append_val (bt->frames, frame);

  g_checksum_update (bt->id, (guchar *) &frame.method, sizeof (frame.method));
  g_checksum_update (bt->id, (guchar *) &frame.dexpc, sizeof (frame.dexpc));

  return true;

skip:
  std_string_destroy (&frame.description);
  return true;
}

static void
art_stack_frame_destroy (ArtStackFrame * frame)
{
  std_string_destroy (&frame->description);
}

void
_destroy (ArtBacktrace * backtrace)
{
  g_free (backtrace->frames_json);
  g_array_free (backtrace->frames, TRUE);
  g_checksum_free (backtrace->id);
  g_free (backtrace);
}

const gchar *
_get_id (ArtBacktrace * backtrace)
{
  return g_checksum_get_string (backtrace->id);
}

const gchar *
_get_frames (ArtBacktrace * backtrace)
{
  GArray * frames = backtrace->frames;
  JsonBuilder * b;
  guint i;
  JsonNode * root;

  if (backtrace->frames_json != NULL)
    return backtrace->frames_json;

  b = json_builder_new_immutable ();

  json_builder_begin_array (b);

  for (i = 0; i != frames->len; i++)
  {
    ArtStackFrame * frame = &g_array_index (frames, ArtStackFrame, i);
    gchar * description, * ret_type, * paren_open, * paren_close, * arg_types, * token, * method_name, * class_name;
    GString * signature;
    gchar * cursor;
    ArtMethod * translated_method;
    StdString location;
    gsize dexpc;
    const gchar * source_file;
    gint32 line_number;

    description = std_string_get_data (&frame->description);

    ret_type = strchr (description, '\\'') + 1;

    paren_open = strchr (ret_type, '(');
    paren_close = strchr (paren_open, ')');
    *paren_open = '\\0';
    *paren_close = '\\0';

    arg_types = paren_open + 1;

    token = strrchr (ret_type, '.');
    *token = '\\0';

    method_name = token + 1;

    token = strrchr (ret_type, ' ');
    *token = '\\0';

    class_name = token + 1;

    signature = g_string_sized_new (128);

    append_jni_type_name (signature, class_name, method_name - class_name - 1);
    g_string_append_c (signature, ',');
    g_string_append (signature, method_name);
    g_string_append (signature, ",(");

    if (arg_types != paren_close)
    {
      for (cursor = arg_types; cursor != NULL;)
      {
        gsize length;
        gchar * next;

        token = strstr (cursor, ", ");
        if (token != NULL)
        {
          length = token - cursor;
          next = token + 2;
        }
        else
        {
          length = paren_close - cursor;
          next = NULL;
        }

        append_jni_type_name (signature, cursor, length);

        cursor = next;
      }
    }

    g_string_append_c (signature, ')');

    append_jni_type_name (signature, ret_type, class_name - ret_type - 1);

    translated_method = translate_method (frame->method);
    dexpc = (translated_method == frame->method) ? frame->dexpc : 0;

    get_class_location (&location, GSIZE_TO_POINTER (translated_method->declaring_class));

    translate_location (translated_method, dexpc, &source_file, &line_number);

    json_builder_begin_object (b);

    json_builder_set_member_name (b, "signature");
    json_builder_add_string_value (b, signature->str);

    json_builder_set_member_name (b, "origin");
    json_builder_add_string_value (b, std_string_get_data (&location));

    json_builder_set_member_name (b, "className");
    json_builder_add_string_value (b, class_name);

    json_builder_set_member_name (b, "methodName");
    json_builder_add_string_value (b, method_name);

    json_builder_set_member_name (b, "methodFlags");
    json_builder_add_int_value (b, translated_method->access_flags);

    json_builder_set_member_name (b, "fileName");
    json_builder_add_string_value (b, source_file);

    json_builder_set_member_name (b, "lineNumber");
    json_builder_add_int_value (b, line_number);

    json_builder_end_object (b);

    std_string_destroy (&location);
    g_string_free (signature, TRUE);
  }

  json_builder_end_array (b);

  root = json_builder_get_root (b);
  backtrace->frames_json = json_to_string (root, FALSE);
  json_node_unref (root);

  return backtrace->frames_json;
}

static void
append_jni_type_name (GString * s,
                      const gchar * name,
                      gsize length)
{
  gchar shorty = '\\0';
  gsize i;

  switch (name[0])
  {
    case 'b':
      if (strncmp (name, "boolean", length) == 0)
        shorty = 'Z';
      else if (strncmp (name, "byte", length) == 0)
        shorty = 'B';
      break;
    case 'c':
      if (strncmp (name, "char", length) == 0)
        shorty = 'C';
      break;
    case 'd':
      if (strncmp (name, "double", length) == 0)
        shorty = 'D';
      break;
    case 'f':
      if (strncmp (name, "float", length) == 0)
        shorty = 'F';
      break;
    case 'i':
      if (strncmp (name, "int", length) == 0)
        shorty = 'I';
      break;
    case 'l':
      if (strncmp (name, "long", length) == 0)
        shorty = 'J';
      break;
    case 's':
      if (strncmp (name, "short", length) == 0)
        shorty = 'S';
      break;
    case 'v':
      if (strncmp (name, "void", length) == 0)
        shorty = 'V';
      break;
  }

  if (shorty != '\\0')
  {
    g_string_append_c (s, shorty);

    return;
  }

  if (length > 2 && name[length - 2] == '[' && name[length - 1] == ']')
  {
    g_string_append_c (s, '[');
    append_jni_type_name (s, name, length - 2);

    return;
  }

  g_string_append_c (s, 'L');

  for (i = 0; i != length; i++)
  {
    gchar ch = name[i];
    if (ch != '.')
      g_string_append_c (s, ch);
    else
      g_string_append_c (s, '/');
  }

  g_string_append_c (s, ';');
}

static void
std_string_destroy (StdString * str)
{
  bool is_large = (str->flags & 1) != 0;
  if (is_large)
    cxx_delete (str->large.data);
}

static gchar *
std_string_get_data (StdString * str)
{
  bool is_large = (str->flags & 1) != 0;
  return is_large ? str->large.data : str->tiny.data;
}
`,{current_backtrace:Memory.alloc(Process.pointerSize),perform_art_thread_state_transition:r,art_make_context:n["art::Thread::GetLongJumpContext"]??n["art::Context::Create"],art_stack_visitor_init:n["art::StackVisitor::StackVisitor"],art_stack_visitor_walk_stack:n["art::StackVisitor::WalkStack"],art_stack_visitor_get_method:n["art::StackVisitor::GetMethod"],art_stack_visitor_describe_location:n["art::StackVisitor::DescribeLocation"],translate_method:le.replacedMethods.translate,translate_location:n["art::Monitor::TranslateLocation"],get_class_location:n["art::mirror::Class::GetLocation"],cxx_delete:n.$delete,strtoul:Process.getModuleByName("libc.so").getExportByName("strtoul")}),i=new NativeFunction(o._create,"pointer",["pointer","uint"],Y),s=new NativeFunction(o._destroy,"void",["pointer"],Y),c={exceptions:"propagate",scheduling:"exclusive"},a=new NativeFunction(o._get_id,"pointer",["pointer"],c),l=new NativeFunction(o._get_frames,"pointer",["pointer"],c),d=ns(t,e,o._on_thread_state_transition_complete);o._performData=d,r.writePointer(d),o.backtrace=(f,p)=>{let _=i(f,p),h=new Pr(_);return Script.bindWeak(h,u.bind(null,_)),h};function u(f){s(f)}return o.getId=f=>a(f).readUtf8String(),o.getFrames=f=>JSON.parse(l(f).readUtf8String()),o}var Pr=class{constructor(e){this.handle=e}get id(){return Rt.getId(this.handle)}get frames(){return Rt.getFrames(this.handle)}};function Kr(){gn.forEach(t=>{t.vtablePtr.writePointer(t.vtable),t.vtableCountPtr.writeS32(t.vtableCount)}),gn.clear();for(let t of Xi.splice(0))t.deactivate();for(let t of Br.splice(0))t.revert()}function qr(t){return es(t,"art::jni::JniIdManager::DecodeMethodId")}function Bi(t){return es(t,"art::jni::JniIdManager::DecodeFieldId")}function es(t,e){let n=J(),r=Ki(n).offset,o=r.jniIdManager,i=r.jniIdsIndirection;if(o!==null&&i!==null){let s=n.artRuntime;if(s.add(i).readInt()!==wd){let a=s.add(o).readPointer();return n[e](a,t)}}return t}var Xu={ia32:Qu,x64:ep,arm:tp,arm64:np};function Qu(t,e,n,r,o){let i=gt(o).offset,s=ve(o).offset,c;return Memory.patchCode(t,128,a=>{let l=new X86Writer(a,{pc:t}),d=new X86Relocator(e,l),u=[15,174,4,36],f=[15,174,12,36];l.putPushax(),l.putMovRegReg("ebp","esp"),l.putAndRegU32("esp",4294967280),l.putSubRegImm("esp",512),l.putBytes(u),l.putMovRegFsU32Ptr("ebx",i.self),l.putCallAddressWithAlignedArguments(le.replacedMethods.findReplacementFromQuickCode,["eax","ebx"]),l.putTestRegReg("eax","eax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("ebp",7*4,"eax"),l.putLabel("restore_registers"),l.putBytes(f),l.putMovRegReg("esp","ebp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("eax",s.quickCode),l.flush()}),c}function ep(t,e,n,r,o){let i=gt(o).offset,s=ve(o).offset,c;return Memory.patchCode(t,256,a=>{let l=new X86Writer(a,{pc:t}),d=new X86Relocator(e,l),u=[15,174,4,36],f=[15,174,12,36];l.putPushax(),l.putMovRegReg("rbp","rsp"),l.putAndRegU32("rsp",4294967280),l.putSubRegImm("rsp",512),l.putBytes(u),l.putMovRegGsU32Ptr("rbx",i.self),l.putCallAddressWithAlignedArguments(le.replacedMethods.findReplacementFromQuickCode,["rdi","rbx"]),l.putTestRegReg("rax","rax"),l.putJccShortLabel("je","restore_registers","no-hint"),l.putMovRegOffsetPtrReg("rbp",8*8,"rax"),l.putLabel("restore_registers"),l.putBytes(f),l.putMovRegReg("rsp","rbp"),l.putPopax(),l.putJccShortLabel("jne","invoke_replacement","no-hint");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putJmpAddress(e.add(c)),l.putLabel("invoke_replacement"),l.putJmpRegOffsetPtr("rdi",s.quickCode),l.flush()}),c}function tp(t,e,n,r,o){let i=ve(o).offset,s=e.and(Vr),c;return Memory.patchCode(t,128,a=>{let l=new ThumbWriter(a,{pc:t}),d=new ThumbRelocator(s,l),u=[45,237,16,10],f=[189,236,16,10];l.putPushRegs(["r1","r2","r3","r5","r6","r7","r8","r10","r11","lr"]),l.putBytes(u),l.putSubRegRegImm("sp","sp",8),l.putStrRegRegOffset("r0","sp",0),l.putCallAddressWithArguments(le.replacedMethods.findReplacementFromQuickCode,["r0","r9"]),l.putCmpRegImm("r0",0),l.putBCondLabel("eq","restore_registers"),l.putStrRegRegOffset("r0","sp",0),l.putLabel("restore_registers"),l.putLdrRegRegOffset("r0","sp",0),l.putAddRegRegImm("sp","sp",8),l.putBytes(f),l.putPopRegs(["lr","r11","r10","r8","r7","r6","r5","r3","r2","r1"]),l.putBCondLabel("ne","invoke_replacement");do c=d.readOne();while(c<n&&!d.eoi);d.writeAll(),d.eoi||l.putLdrRegAddress("pc",e.add(c)),l.putLabel("invoke_replacement"),l.putLdrRegRegOffset("pc","r0",i.quickCode),l.flush()}),c}function np(t,e,n,{availableScratchRegs:r},o){let i=ve(o).offset,s;return Memory.patchCode(t,256,c=>{let a=new Arm64Writer(c,{pc:t}),l=new Arm64Relocator(e,a);a.putPushRegReg("d0","d1"),a.putPushRegReg("d2","d3"),a.putPushRegReg("d4","d5"),a.putPushRegReg("d6","d7"),a.putPushRegReg("x1","x2"),a.putPushRegReg("x3","x4"),a.putPushRegReg("x5","x6"),a.putPushRegReg("x7","x20"),a.putPushRegReg("x21","x22"),a.putPushRegReg("x23","x24"),a.putPushRegReg("x25","x26"),a.putPushRegReg("x27","x28"),a.putPushRegReg("x29","lr"),a.putSubRegRegImm("sp","sp",16),a.putStrRegRegOffset("x0","sp",0),a.putCallAddressWithArguments(le.replacedMethods.findReplacementFromQuickCode,["x0","x19"]),a.putCmpRegReg("x0","xzr"),a.putBCondLabel("eq","restore_registers"),a.putStrRegRegOffset("x0","sp",0),a.putLabel("restore_registers"),a.putLdrRegRegOffset("x0","sp",0),a.putAddRegRegImm("sp","sp",16),a.putPopRegReg("x29","lr"),a.putPopRegReg("x27","x28"),a.putPopRegReg("x25","x26"),a.putPopRegReg("x23","x24"),a.putPopRegReg("x21","x22"),a.putPopRegReg("x7","x20"),a.putPopRegReg("x5","x6"),a.putPopRegReg("x3","x4"),a.putPopRegReg("x1","x2"),a.putPopRegReg("d6","d7"),a.putPopRegReg("d4","d5"),a.putPopRegReg("d2","d3"),a.putPopRegReg("d0","d1"),a.putBCondLabel("ne","invoke_replacement");do s=l.readOne();while(s<n&&!l.eoi);if(l.writeAll(),!l.eoi){let d=Array.from(r)[0];a.putLdrRegAddress(d,e.add(s)),a.putBrReg(d)}a.putLabel("invoke_replacement"),a.putLdrRegRegOffset("x16","x0",i.quickCode),a.putBrReg("x16"),a.flush()}),s}var rp={ia32:zi,x64:zi,arm:op,arm64:ip};function zi(t,e,n){Memory.patchCode(t,16,r=>{let o=new X86Writer(r,{pc:t});o.putJmpAddress(e),o.flush()})}function op(t,e,n){let r=t.and(Vr);Memory.patchCode(r,16,o=>{let i=new ThumbWriter(o,{pc:r});i.putLdrRegAddress("pc",e.or(1)),i.flush()})}function ip(t,e,n){Memory.patchCode(t,16,r=>{let o=new Arm64Writer(r,{pc:t});n===16?o.putLdrRegAddress("x16",e):o.putAdrpRegAddress("x16",e),o.putBrReg("x16"),o.flush()})}var sp={ia32:5,x64:16,arm:8,arm64:16},En=class{constructor(e){this.quickCode=e,this.quickCodeAddress=Process.arch==="arm"?e.and(Vr):e,this.redirectSize=0,this.trampoline=null,this.overwrittenPrologue=null,this.overwrittenPrologueLength=0}_canRelocateCode(e,n){let r=Or[Process.arch],o=Pu[Process.arch],{quickCodeAddress:i}=this,s=new r(i),c=new o(i,s),a;if(Process.arch==="arm64"){let l=new Set(["x16","x17"]);do{let d=c.readOne(),u=new Set(l),{read:f,written:p}=c.input.regsAccessed;for(let _ of[f,p])for(let h of _){let m;h.startsWith("w")?m="x"+h.substring(1):m=h,u.delete(m)}if(u.size===0)break;a=d,l=u}while(a<e&&!c.eoi);n.availableScratchRegs=l}else do a=c.readOne();while(a<e&&!c.eoi);return a>=e}_allocateTrampoline(){fn===null&&(fn=rr(T===4?128:256));let e=sp[Process.arch],n,r,o=1,i={};if(T===4||this._canRelocateCode(e,i))n=e,r={};else{let s;Process.arch==="x64"?(n=5,s=Td):Process.arch==="arm64"&&(n=8,s=Nd,o=4096),r={near:this.quickCodeAddress,maxDistance:s}}return this.redirectSize=n,this.trampoline=fn.allocateSlice(r,o),i}_destroyTrampoline(){fn.freeSlice(this.trampoline)}activate(e){let n=this._allocateTrampoline(),{trampoline:r,quickCode:o,redirectSize:i}=this,s=Xu[Process.arch],c=s(r,o,i,n,e);this.overwrittenPrologueLength=c,this.overwrittenPrologue=Memory.dup(this.quickCodeAddress,c);let a=rp[Process.arch];a(o,r,i)}deactivate(){let{quickCodeAddress:e,overwrittenPrologueLength:n}=this,r=Or[Process.arch];Memory.patchCode(e,n,o=>{let i=new r(o,{pc:e}),{overwrittenPrologue:s}=this;i.putBytes(s.readByteArray(n)),i.flush()}),this._destroyTrampoline()}};function ap(t){let e=J(),{module:n,artClassLinker:r}=e;return t.equals(r.quickGenericJniTrampoline)||t.equals(r.quickToInterpreterBridgeTrampoline)||t.equals(r.quickResolutionTrampoline)||t.equals(r.quickImtConflictTrampoline)||t.compare(n.base)>=0&&t.compare(n.base.add(n.size))<0}var jr=class{constructor(e){let n=qr(e);this.methodId=n,this.originalMethod=null,this.hookedMethodId=n,this.replacementMethodId=null,this.interceptor=null}replace(e,n,r,o,i){let{kAccCompileDontBother:s,artNterpEntryPoint:c}=i;this.originalMethod=Gi(this.methodId,o);let a=this.originalMethod.accessFlags;if((a&Sd)!==0&&cp()){let p=this.originalMethod.jniCode;this.hookedMethodId=p.add(2*T).readPointer(),this.originalMethod=Gi(this.hookedMethodId,o)}let{hookedMethodId:l}=this,d=dp(l,o);this.replacementMethodId=d,hn(d,{jniCode:e,accessFlags:(a&~(gd|md|Mi)|mn|s)>>>0,quickCode:i.artClassLinker.quickGenericJniTrampoline,interpreterCode:i.artInterpreterToCompiledCodeBridge},o);let u=Wi|bd|Mi;(a&mn)===0&&(u|=yd),hn(l,{accessFlags:(a&~u|s)>>>0},o);let f=this.originalMethod.quickCode;if(c!==null&&f.equals(c)&&hn(l,{quickCode:i.artQuickToInterpreterBridge},o),!ap(f)){let p=new En(f);p.activate(o),this.interceptor=p}le.replacedMethods.set(l,d),ju(l,o)}revert(e){let{hookedMethodId:n,interceptor:r}=this;hn(n,this.originalMethod,e),le.replacedMethods.delete(n),r!==null&&(r.deactivate(),this.interceptor=null)}resolveTarget(e,n,r,o){return this.hookedMethodId}};function cp(){return oe()<28}function Gi(t,e){let r=ve(e).offset;return["jniCode","accessFlags","quickCode","interpreterCode"].reduce((o,i)=>{let s=r[i];if(s===void 0)return o;let c=t.add(s),a=i==="accessFlags"?ld:dd;return o[i]=a.call(c),o},{})}function hn(t,e,n){let o=ve(n).offset;Object.keys(e).forEach(i=>{let s=o[i];if(s===void 0)return;let c=t.add(s);(i==="accessFlags"?ud:pd).call(c,e[i])})}var Fr=class{constructor(e){this.methodId=e,this.originalMethod=null}replace(e,n,r,o,i){let{methodId:s}=this;this.originalMethod=Memory.dup(s,Er);let c=r.reduce((f,p)=>f+p.size,0);n&&c++;let a=(s.add(ki).readU32()|mn)>>>0,l=c,d=0,u=c;s.add(ki).writeU32(a),s.add(Md).writeU16(l),s.add(kd).writeU16(d),s.add(Rd).writeU16(u),s.add(Pd).writeU32(lp(s)),i.dvmUseJNIBridge(s,e)}revert(e){Memory.copy(this.methodId,this.originalMethod,Er)}resolveTarget(e,n,r,o){let i=r.handle.add(Zi).readPointer(),s;if(n)s=o.dvmDecodeIndirectRef(i,e.$h);else{let f=e.$borrowClassHandle(r);s=o.dvmDecodeIndirectRef(i,f.value),f.unref(r)}let c;n?c=s.add(xd).readPointer():c=s;let a=c.toString(16),l=gn.get(a);if(l===void 0){let f=c.add(Ad),p=c.add(Cd),_=f.readPointer(),h=p.readS32(),m=h*T,y=Memory.alloc(2*m);Memory.copy(y,_,m),f.writePointer(y),l={classObject:c,vtablePtr:f,vtableCountPtr:p,vtable:_,vtableCount:h,shadowVtable:y,shadowVtableCount:h,targetMethods:new Map},gn.set(a,l)}let d=this.methodId.toString(16),u=l.targetMethods.get(d);if(u===void 0){u=Memory.dup(this.originalMethod,Er);let f=l.shadowVtableCount++;l.shadowVtable.add(f*T).writePointer(u),u.add(Ld).writeU16(f),l.vtableCountPtr.writeS32(l.shadowVtableCount),l.targetMethods.set(d,u)}return u}};function lp(t){if(Process.arch!=="ia32")return Ri;let e=t.add(Od).readPointer().readCString();if(e===null||e.length===0||e.length>65535)return Ri;let n;switch(e[0]){case"V":n=jd;break;case"F":n=Fd;break;case"D":n=Dd;break;case"J":n=Ud;break;case"Z":case"B":n=zd;break;case"C":n=Bd;break;case"S":n=$d;break;default:n=Vd;break}let r=0;for(let o=e.length-1;o>0;o--){let i=e[o];r+=i==="D"||i==="J"?2:1}return n<<Gd|r}function dp(t,e){let n=J();if(oe()<23){let r=n["art::Thread::CurrentFromGdb"]();return n["art::mirror::Object::Clone"](t,r)}return Memory.dup(t,ve(e).size)}function Yr(t,e,n){ts(t,e,Lr,n)}function Xr(t,e){ts(t,e,xr)}function Qr(t,e){let n=J();if(oe()<26)throw new Error("This API is only available on Android >= 8.0");Ie(t,e,r=>{n["art::Runtime::DeoptimizeBootImage"](n.artRuntime)})}function ts(t,e,n,r){let o=J();if(oe()<24)throw new Error("This API is only available on Android >= 7.0");Ie(t,e,i=>{if(oe()<30){if(!o.isJdwpStarted()){let c=up(o);Qd.push(c)}o.isDebuggerActive()||o["art::Dbg::GoActive"]();let s=Memory.alloc(8+T);switch(s.writeU32(n),n){case xr:break;case Lr:s.add(8).writePointer(r);break;default:throw new Error("Unsupported deoptimization kind")}o["art::Dbg::RequestDeoptimization"](s),o["art::Dbg::ManageDeoptimization"]()}else{let s=o.artInstrumentation;if(s===null)throw new Error("Unable to find Instrumentation class in ART; please file a bug");let c=o["art::Instrumentation::EnableDeoptimization"];switch(c!==void 0&&(s.add(Zd().offset.deoptimizationEnabled).readU8()||c(s)),n){case xr:o["art::Instrumentation::DeoptimizeEverything"](s,Memory.allocUtf8String("frida"));break;case Lr:o["art::Instrumentation::Deoptimize"](s,r);break;default:throw new Error("Unsupported deoptimization kind")}}})}var Dr=class{constructor(){let e=Process.getModuleByName("libart.so"),n=e.getExportByName("_ZN3art4JDWP12JdwpAdbState6AcceptEv"),r=e.getExportByName("_ZN3art4JDWP12JdwpAdbState15ReceiveClientFdEv"),o=Ji(),i=Ji();this._controlFd=o[0],this._clientFd=i[0];let s=null;s=Interceptor.attach(n,function(c){let a=c[0];Memory.scanSync(a.add(8252),256,"00 ff ff ff ff 00")[0].address.add(1).writeS32(o[1]),s.detach()}),Interceptor.replace(r,new NativeCallback(function(c){return Interceptor.revert(r),i[1]},"int",["pointer"])),Interceptor.flush(),this._handshakeRequest=this._performHandshake()}async _performHandshake(){let e=new UnixInputStream(this._clientFd,{autoClose:!1}),n=new UnixOutputStream(this._clientFd,{autoClose:!1}),r=[74,68,87,80,45,72,97,110,100,115,104,97,107,101];try{await n.writeAll(r),await e.readAll(r.length)}catch{}}};function up(t){let e=new Dr;t["art::Dbg::SetJdwpAllowed"](1);let n=pp();t["art::Dbg::ConfigureJdwp"](n);let r=t["art::InternalDebuggerControlCallback::StartDebugger"];return r!==void 0?r(NULL):t["art::Dbg::StartJdwp"](),e}function pp(){let t=oe()<28?2:3,e=0,n=t,r=!0,o=!1,i=e,s=8+Pt+2,c=Memory.alloc(s);return c.writeU32(n).add(4).writeU8(r?1:0).add(1).writeU8(o?1:0).add(1).add(Pt).writeU16(i),c}function Ji(){Tr===null&&(Tr=new NativeFunction(Process.getModuleByName("libc.so").getExportByName("socketpair"),"int",["int","int","int","pointer"]));let t=Memory.alloc(8);if(Tr(Hd,Wd,0,t)===-1)throw new Error("Unable to create socketpair for JDWP");return[t.readS32(),t.add(4).readS32()]}function fp(t){let e=ru().offset,n=t.vm.add(e.globalsLock),r=t.vm.add(e.globals),o=t["art::IndirectReferenceTable::Add"],i=t["art::ReaderWriterMutex::ExclusiveLock"],s=t["art::ReaderWriterMutex::ExclusiveUnlock"],c=0;return function(a,l,d){i(n,l);try{return o(r,c,d)}finally{s(n,l)}}}function hp(t){let e=t["art::Thread::DecodeJObject"];if(e===void 0)throw new Error("art::Thread::DecodeJObject is not available; please file a bug");return function(n,r,o){return e(r,o)}}var _p={ia32:Hi,x64:Hi,arm:mp,arm64:gp};function ns(t,e,n){let r=J(),o=e.handle.readPointer(),i,s=r.find("_ZN3art3JNIILb1EE14ExceptionClearEP7_JNIEnv");s!==null?i=s:i=o.add(wn).readPointer();let c,a=r.find("_ZN3art3JNIILb1EE10FatalErrorEP7_JNIEnvPKc");a!==null?c=a:c=o.add(Id).readPointer();let l=_p[Process.arch];if(l===void 0)throw new Error("Not yet implemented for "+Process.arch);let d=null,u=gt(t).offset,f=u.exception,p=new Set,_=u.isExceptionReportedToInstrumentation;_!==null&&p.add(_);let h=u.throwLocation;h!==null&&(p.add(h),p.add(h+T),p.add(h+2*T));let m=65536,y=Memory.alloc(m);return Memory.patchCode(y,m,v=>{d=l(v,y,i,c,f,p,n)}),d._code=y,d._callback=n,d}function Hi(t,e,n,r,o,i,s){let c={},a=new Set,l=[n];for(;l.length>0;){let h=l.shift();if(Object.values(c).some(({begin:M,end:P})=>h.compare(M)>=0&&h.compare(P)<0))continue;let y=h.toString(),v={begin:h},w=null,N=!1;do{if(h.equals(r)){N=!0;break}let M=Instruction.parse(h);w=M;let P=c[M.address.toString()];if(P!==void 0){delete c[P.begin.toString()],c[y]=P,P.begin=v.begin,v=null;break}let A=null;switch(M.mnemonic){case"jmp":A=ptr(M.operands[0].value),N=!0;break;case"je":case"jg":case"jle":case"jne":case"js":A=ptr(M.operands[0].value);break;case"ret":N=!0;break}A!==null&&(a.add(A.toString()),l.push(A),l.sort((x,S)=>x.compare(S))),h=M.next}while(!N);v!==null&&(v.end=w.address.add(w.size),c[y]=v)}let d=Object.keys(c).map(h=>c[h]);d.sort((h,m)=>h.begin.compare(m.begin));let u=c[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let f=new X86Writer(t,{pc:e}),p=!1,_=null;return d.forEach(h=>{let m=h.end.sub(h.begin).toInt32(),y=new X86Relocator(h.begin,f),v;for(;(v=y.readOne())!==0;){let w=y.input,{mnemonic:N}=w,M=w.address.toString();a.has(M)&&f.putLabel(M);let P=!0;switch(N){case"jmp":f.putJmpNearLabel(be(w.operands[0])),P=!1;break;case"je":case"jg":case"jle":case"jne":case"js":f.putJccNearLabel(N,be(w.operands[0]),"no-hint"),P=!1;break;case"mov":{let[A,x]=w.operands;if(A.type==="mem"&&x.type==="imm"){let S=A.value,C=S.disp;if(C===o&&x.value.valueOf()===0){if(_=S.base,f.putPushfx(),f.putPushax(),f.putMovRegReg("xbp","xsp"),T===4)f.putAndRegU32("esp",4294967280);else{let O=_!=="rdi"?"rdi":"rsi";f.putMovRegU64(O,uint64("0xfffffffffffffff0")),f.putAndRegReg("rsp",O)}f.putCallAddressWithAlignedArguments(s,[_]),f.putMovRegReg("xsp","xbp"),f.putPopax(),f.putPopfx(),p=!0,P=!1}else i.has(C)&&S.base===_&&(P=!1)}break}case"call":{let A=w.operands[0];A.type==="mem"&&A.value.disp===wn&&(T===4?(f.putPopReg("eax"),f.putMovRegRegOffsetPtr("eax","eax",4),f.putPushReg("eax")):f.putMovRegRegOffsetPtr("rdi","rdi",8),f.putCallAddressWithArguments(s,[]),p=!0,P=!1);break}}if(P?y.writeAll():y.skipOne(),v===m)break}y.dispose()}),f.dispose(),p||eo(),new NativeFunction(e,"void",["pointer"],Y)}function mp(t,e,n,r,o,i,s){let c={},a=new Set,l=ptr(1).not(),d=[n];for(;d.length>0;){let y=d.shift();if(Object.values(c).some(({begin:C,end:O})=>y.compare(C)>=0&&y.compare(O)<0))continue;let w=y.and(l),N=w.toString(),M=y.and(1),P={begin:w},A=null,x=!1,S=0;do{if(y.equals(r)){x=!0;break}let C=Instruction.parse(y),{mnemonic:O}=C;A=C;let j=y.and(l).toString(),U=c[j];if(U!==void 0){delete c[U.begin.toString()],c[N]=U,U.begin=P.begin,P=null;break}let V=S===0,D=null;switch(O){case"b":D=ptr(C.operands[0].value),x=V;break;case"beq.w":case"beq":case"bne":case"bne.w":case"bgt":D=ptr(C.operands[0].value);break;case"cbz":case"cbnz":D=ptr(C.operands[1].value);break;case"pop.w":V&&(x=C.operands.filter(z=>z.value==="pc").length===1);break}switch(O){case"it":S=1;break;case"itt":S=2;break;case"ittt":S=3;break;case"itttt":S=4;break;default:S>0&&S--;break}D!==null&&(a.add(D.toString()),d.push(D.or(M)),d.sort((z,re)=>z.compare(re))),y=C.next}while(!x);P!==null&&(P.end=A.address.add(A.size),c[N]=P)}let u=Object.keys(c).map(y=>c[y]);u.sort((y,v)=>y.begin.compare(v.begin));let f=c[n.and(l).toString()];u.splice(u.indexOf(f),1),u.unshift(f);let p=new ThumbWriter(t,{pc:e}),_=!1,h=null,m=null;return u.forEach(y=>{let v=new ThumbRelocator(y.begin,p),w=y.begin,N=y.end,M=0;do{if(v.readOne()===0)throw new Error("Unexpected end of block");let A=v.input;w=A.address,M=A.size;let{mnemonic:x}=A,S=w.toString();a.has(S)&&p.putLabel(S);let C=!0;switch(x){case"b":p.putBLabel(be(A.operands[0])),C=!1;break;case"beq.w":p.putBCondLabelWide("eq",be(A.operands[0])),C=!1;break;case"bne.w":p.putBCondLabelWide("ne",be(A.operands[0])),C=!1;break;case"beq":case"bne":case"bgt":p.putBCondLabelWide(x.substr(1),be(A.operands[0])),C=!1;break;case"cbz":{let O=A.operands;p.putCbzRegLabel(O[0].value,be(O[1])),C=!1;break}case"cbnz":{let O=A.operands;p.putCbnzRegLabel(O[0].value,be(O[1])),C=!1;break}case"str":case"str.w":{let O=A.operands[1].value,I=O.disp;if(I===o){h=O.base;let j=h!=="r4"?"r4":"r5",U=["r0","r1","r2","r3",j,"r9","r12","lr"];p.putPushRegs(U),p.putMrsRegReg(j,"apsr-nzcvq"),p.putCallAddressWithArguments(s,[h]),p.putMsrRegReg("apsr-nzcvq",j),p.putPopRegs(U),_=!0,C=!1}else i.has(I)&&O.base===h&&(C=!1);break}case"ldr":{let[O,I]=A.operands;if(I.type==="mem"){let j=I.value;j.base[0]==="r"&&j.disp===wn&&(m=O.value)}break}case"blx":A.operands[0].value===m&&(p.putLdrRegRegOffset("r0","r0",4),p.putCallAddressWithArguments(s,["r0"]),_=!0,m=null,C=!1);break}C?v.writeAll():v.skipOne()}while(!w.add(M).equals(N));v.dispose()}),p.dispose(),_||eo(),new NativeFunction(e.or(1),"void",["pointer"],Y)}function gp(t,e,n,r,o,i,s){let c={},a=new Set,l=[n];for(;l.length>0;){let y=l.shift();if(Object.values(c).some(({begin:A,end:x})=>y.compare(A)>=0&&y.compare(x)<0))continue;let w=y.toString(),N={begin:y},M=null,P=!1;do{if(y.equals(r)){P=!0;break}let A;try{A=Instruction.parse(y)}catch(C){if(y.readU32()===0){P=!0;break}else throw C}M=A;let x=c[A.address.toString()];if(x!==void 0){delete c[x.begin.toString()],c[w]=x,x.begin=N.begin,N=null;break}let S=null;switch(A.mnemonic){case"b":S=ptr(A.operands[0].value),P=!0;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":S=ptr(A.operands[0].value);break;case"cbz":case"cbnz":S=ptr(A.operands[1].value);break;case"tbz":case"tbnz":S=ptr(A.operands[2].value);break;case"ret":P=!0;break}S!==null&&(a.add(S.toString()),l.push(S),l.sort((C,O)=>C.compare(O))),y=A.next}while(!P);N!==null&&(N.end=M.address.add(M.size),c[w]=N)}let d=Object.keys(c).map(y=>c[y]);d.sort((y,v)=>y.begin.compare(v.begin));let u=c[n.toString()];d.splice(d.indexOf(u),1),d.unshift(u);let f=new Arm64Writer(t,{pc:e});f.putBLabel("performTransition");let p=e.add(f.offset);f.putPushAllXRegisters(),f.putCallAddressWithArguments(s,["x0"]),f.putPopAllXRegisters(),f.putRet(),f.putLabel("performTransition");let _=!1,h=null,m=null;return d.forEach(y=>{let v=y.end.sub(y.begin).toInt32(),w=new Arm64Relocator(y.begin,f),N;for(;(N=w.readOne())!==0;){let M=w.input,{mnemonic:P}=M,A=M.address.toString();a.has(A)&&f.putLabel(A);let x=!0;switch(P){case"b":f.putBLabel(be(M.operands[0])),x=!1;break;case"b.eq":case"b.ne":case"b.le":case"b.gt":f.putBCondLabel(P.substr(2),be(M.operands[0])),x=!1;break;case"cbz":{let S=M.operands;f.putCbzRegLabel(S[0].value,be(S[1])),x=!1;break}case"cbnz":{let S=M.operands;f.putCbnzRegLabel(S[0].value,be(S[1])),x=!1;break}case"tbz":{let S=M.operands;f.putTbzRegImmLabel(S[0].value,S[1].value.valueOf(),be(S[2])),x=!1;break}case"tbnz":{let S=M.operands;f.putTbnzRegImmLabel(S[0].value,S[1].value.valueOf(),be(S[2])),x=!1;break}case"str":{let S=M.operands,C=S[0].value,O=S[1].value,I=O.disp;C==="xzr"&&I===o?(h=O.base,f.putPushRegReg("x0","lr"),f.putMovRegReg("x0",h),f.putBlImm(p),f.putPopRegReg("x0","lr"),_=!0,x=!1):i.has(I)&&O.base===h&&(x=!1);break}case"ldr":{let S=M.operands,C=S[1].value;C.base[0]==="x"&&C.disp===wn&&(m=S[0].value);break}case"blr":M.operands[0].value===m&&(f.putLdrRegRegOffset("x0","x0",8),f.putCallAddressWithArguments(s,["x0"]),_=!0,m=null,x=!1);break}if(x?w.writeAll():w.skipOne(),N===v)break}w.dispose()}),f.dispose(),_||eo(),new NativeFunction(e,"void",["pointer"],Y)}function eo(){throw new Error("Unable to parse ART internals; please file a bug")}function yp(t){let e=t["art::ArtMethod::PrettyMethod"];e!==void 0&&(Interceptor.attach(e.impl,le.hooks.ArtMethod.prettyMethod),Interceptor.flush())}function be(t){return ptr(t.value).toString()}function bp(t,e){return new NativeFunction(t,"pointer",e,Y)}function Ep(t,e){let n=new NativeFunction(t,"void",["pointer"].concat(e),Y);return function(){let r=Memory.alloc(T);return n(r,...arguments),r.readPointer()}}function _n(t,e){let{arch:n}=Process;switch(n){case"ia32":case"arm64":{let r;n==="ia32"?r=mt(64,s=>{let c=1+e.length,a=c*4;s.putSubRegImm("esp",a);for(let l=0;l!==c;l++){let d=l*4;s.putMovRegRegOffsetPtr("eax","esp",a+4+d),s.putMovRegOffsetPtrReg("esp",d,"eax")}s.putCallAddress(t),s.putAddRegImm("esp",a-4),s.putRet()}):r=mt(32,s=>{s.putMovRegReg("x8","x0"),e.forEach((c,a)=>{s.putMovRegReg("x"+a,"x"+(a+1))}),s.putLdrRegAddress("x7",t),s.putBrReg("x7")});let o=new NativeFunction(r,"void",["pointer"].concat(e),Y),i=function(...s){o(...s)};return i.handle=r,i.impl=t,i}default:{let r=new NativeFunction(t,"void",["pointer"].concat(e),Y);return r.impl=t,r}}}var vn=class{constructor(){this.handle=Memory.alloc(Pt)}dispose(){let[e,n]=this._getData();n||J().$delete(e)}disposeToString(){let e=this.toString();return this.dispose(),e}toString(){let[e]=this._getData();return e.readUtf8String()}_getData(){let e=this.handle,n=(e.readU8()&1)===0;return[n?e.add(1):e.add(2*T).readPointer(),n]}},Ur=class{$delete(){this.dispose(),J().$delete(this)}constructor(e,n){this.handle=e,this._begin=e,this._end=e.add(T),this._storage=e.add(2*T),this._elementSize=n}init(){this.begin=NULL,this.end=NULL,this.storage=NULL}dispose(){J().$delete(this.begin)}get begin(){return this._begin.readPointer()}set begin(e){this._begin.writePointer(e)}get end(){return this._end.readPointer()}set end(e){this._end.writePointer(e)}get storage(){return this._storage.readPointer()}set storage(e){this._storage.writePointer(e)}get size(){return this.end.sub(this.begin).toInt32()/this._elementSize}},jt=class t extends Ur{static $new(){let e=new t(J().$new(Jd));return e.init(),e}constructor(e){super(e,T)}get handles(){let e=[],n=this.begin,r=this.end;for(;!n.equals(r);)e.push(n.readPointer()),n=n.add(T);return e}},vp=0,rs=T,os=rs+4,Sp=-1,Sn=class t{$delete(){this.dispose(),J().$delete(this)}constructor(e){this.handle=e,this._link=e.add(vp),this._numberOfReferences=e.add(rs)}init(e,n){this.link=e,this.numberOfReferences=n}dispose(){}get link(){return new t(this._link.readPointer())}set link(e){this._link.writePointer(e)}get numberOfReferences(){return this._numberOfReferences.readS32()}set numberOfReferences(e){this._numberOfReferences.writeS32(e)}},is=Ip(os),ss=is+T,wp=ss+T,Ft=class t extends Sn{static $new(e,n){let r=new t(J().$new(wp));return r.init(e,n),r}constructor(e){super(e),this._self=e.add(is),this._currentScope=e.add(ss);let o=(64-T-4-4)/4;this._scopeLayout=Ot.layoutForCapacity(o),this._topHandleScopePtr=null}init(e,n){let r=e.add(gt(n).offset.topHandleScope);this._topHandleScopePtr=r,super.init(r.readPointer(),Sp),this.self=e,this.currentScope=Ot.$new(this._scopeLayout),r.writePointer(this)}dispose(){this._topHandleScopePtr.writePointer(this.link);let e;for(;(e=this.currentScope)!==null;){let n=e.link;e.$delete(),this.currentScope=n}}get self(){return this._self.readPointer()}set self(e){this._self.writePointer(e)}get currentScope(){let e=this._currentScope.readPointer();return e.isNull()?null:new Ot(e,this._scopeLayout)}set currentScope(e){this._currentScope.writePointer(e)}newHandle(e){return this.currentScope.newHandle(e)}},Ot=class t extends Sn{static $new(e){let n=new t(J().$new(e.size),e);return n.init(),n}constructor(e,n){super(e);let{offset:r}=n;this._refsStorage=e.add(r.refsStorage),this._pos=e.add(r.pos),this._layout=n}init(){super.init(NULL,this._layout.numberOfReferences),this.pos=0}get pos(){return this._pos.readU32()}set pos(e){this._pos.writeU32(e)}newHandle(e){let n=this.pos,r=this._refsStorage.add(n*4);return r.writeS32(e.toInt32()),this.pos=n+1,r}static layoutForCapacity(e){let n=os,r=n+e*4;return{size:r+4,numberOfReferences:e,offset:{refsStorage:n,pos:r}}}},Tp={arm:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[26625,18947,17041,53505,19202,18200,18288,48896],s=i.length*2,c=s+4,a=c+4;return Memory.patchCode(r,a,function(l){i.forEach((d,u)=>{l.add(u*2).writeU16(d)}),l.add(s).writeS32(t),l.add(c).writePointer(o)}),r.or(1)},arm64:function(t,e){let n=Process.pageSize,r=Memory.alloc(n);Memory.protect(r,n,"rwx");let o=new NativeCallback(e,"void",["pointer"]);r._onMatchCallback=o;let i=[3107979265,402653378,1795293247,1409286241,1476395139,3592355936,3596551104],s=i.length*4,c=s+4,a=c+8;return Memory.patchCode(r,a,function(l){i.forEach((d,u)=>{l.add(u*4).writeU32(d)}),l.add(s).writeS32(t),l.add(c).writePointer(o)}),r}};function to(t,e){return(Tp[Process.arch]||Np)(t,e)}function Np(t,e){return new NativeCallback(n=>{n.readS32()===t&&e(n)},"void",["pointer","pointer"])}function Ip(t){let e=t%T;return e!==0?t+T-e:t}var Cp=4,{pointerSize:G}=Process,Ap=256,xp=65536,Lp=131072,Mp=33554432,kp=67108864,Rp=134217728,tt={exceptions:"propagate"},ds=he(Hp),Op=he(Zp),Pp=he(zp),no=null,ro=!1,Cn=new Map,Ut=new Map;function Oe(){return no===null&&(no=jp()),no}function jp(){let t=Process.enumerateModules().filter(a=>/jvm.(dll|dylib|so)$/.test(a.name));if(t.length===0)return null;let e=t[0],n={flavor:"jvm"},r=Process.platform==="windows"?[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]],"VMThread::execute":["VMThread::execute","void",["pointer"]],"Method::size":["Method::size","int",["int"]],"Method::set_native_function":["Method::set_native_function","void",["pointer","pointer","int"]],"Method::clear_native_function":["Method::clear_native_function","void",["pointer"]],"Method::jmethod_id":["Method::jmethod_id","pointer",["pointer"]],"ClassLoaderDataGraph::classes_do":["ClassLoaderDataGraph::classes_do","void",["pointer"]],"NMethodSweeper::sweep_code_cache":["NMethodSweeper::sweep_code_cache","void",[]],"OopMapCache::flush_obsolete_entries":["OopMapCache::flush_obsolete_entries","void",["pointer"]]},variables:{"VM_RedefineClasses::`vftable'":function(a){this.vtableRedefineClasses=a},"VM_RedefineClasses::doit":function(a){this.redefineClassesDoIt=a},"VM_RedefineClasses::doit_prologue":function(a){this.redefineClassesDoItPrologue=a},"VM_RedefineClasses::doit_epilogue":function(a){this.redefineClassesDoItEpilogue=a},"VM_RedefineClasses::allow_nested_vm_operations":function(a){this.redefineClassesAllow=a},"NMethodSweeper::_traversals":function(a){this.traversals=a},"NMethodSweeper::_should_sweep":function(a){this.shouldSweep=a}},optionals:[]}]:[{module:e,functions:{JNI_GetCreatedJavaVMs:["JNI_GetCreatedJavaVMs","int",["pointer","int","pointer"]],_ZN6Method4sizeEb:["Method::size","int",["int"]],_ZN6Method19set_native_functionEPhb:["Method::set_native_function","void",["pointer","pointer","int"]],_ZN6Method21clear_native_functionEv:["Method::clear_native_function","void",["pointer"]],_ZN6Method24restore_unshareable_infoEP10JavaThread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method24restore_unshareable_infoEP6Thread:["Method::restore_unshareable_info","void",["pointer","pointer"]],_ZN6Method11link_methodERK12methodHandleP10JavaThread:["Method::link_method","void",["pointer","pointer","pointer"]],_ZN6Method10jmethod_idEv:["Method::jmethod_id","pointer",["pointer"]],_ZN6Method10clear_codeEv:function(a){let l=new NativeFunction(a,"void",["pointer"],tt);this["Method::clear_code"]=function(d){l(d)}},_ZN6Method10clear_codeEb:function(a){let l=new NativeFunction(a,"void",["pointer","int"],tt),d=0;this["Method::clear_code"]=function(u){l(u,d)}},_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass:["VM_RedefineClasses::mark_dependent_code","void",["pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeEv:["VM_RedefineClasses::flush_dependent_code","void",[]],_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread:["VM_RedefineClasses::flush_dependent_code","void",["pointer","pointer","pointer"]],_ZN19ResolvedMethodTable21adjust_method_entriesEPb:["ResolvedMethodTable::adjust_method_entries","void",["pointer"]],_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb:["MemberNameTable::adjust_method_entries","void",["pointer","pointer","pointer"]],_ZN17ConstantPoolCache21adjust_method_entriesEPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer"],tt);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,f){l(d,f)}},_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb:function(a){let l=new NativeFunction(a,"void",["pointer","pointer","pointer"],tt);this["ConstantPoolCache::adjust_method_entries"]=function(d,u,f){l(d,u,f)}},_ZN20ClassLoaderDataGraph10classes_doEP12KlassClosure:["ClassLoaderDataGraph::classes_do","void",["pointer"]],_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb:["ClassLoaderDataGraph::clean_deallocate_lists","void",["int"]],_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_:["JavaThread::thread_from_jni_environment","pointer",["pointer"]],_ZN8VMThread7executeEP12VM_Operation:["VMThread::execute","void",["pointer"]],_ZN11OopMapCache22flush_obsolete_entriesEv:["OopMapCache::flush_obsolete_entries","void",["pointer"]],_ZN14NMethodSweeper11force_sweepEv:["NMethodSweeper::force_sweep","void",[]],_ZN14NMethodSweeper16sweep_code_cacheEv:["NMethodSweeper::sweep_code_cache","void",[]],_ZN14NMethodSweeper17sweep_in_progressEv:["NMethodSweeper::sweep_in_progress","bool",[]],JVM_Sleep:["JVM_Sleep","void",["pointer","pointer","long"]]},variables:{_ZN18VM_RedefineClasses14_the_class_oopE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses10_the_classE:function(a){this.redefineClass=a},_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass:function(a){this.doKlass=a},_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass:function(a){this.doKlass=a},_ZTV18VM_RedefineClasses:function(a){this.vtableRedefineClasses=a},_ZN18VM_RedefineClasses4doitEv:function(a){this.redefineClassesDoIt=a},_ZN18VM_RedefineClasses13doit_prologueEv:function(a){this.redefineClassesDoItPrologue=a},_ZN18VM_RedefineClasses13doit_epilogueEv:function(a){this.redefineClassesDoItEpilogue=a},_ZN18VM_RedefineClassesD0Ev:function(a){this.redefineClassesDispose0=a},_ZN18VM_RedefineClassesD1Ev:function(a){this.redefineClassesDispose1=a},_ZNK18VM_RedefineClasses26allow_nested_vm_operationsEv:function(a){this.redefineClassesAllow=a},_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream:function(a){this.redefineClassesOnError=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread:function(a){this.createNewDefaultVtableIndices=a},_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread:function(a){this.createNewDefaultVtableIndices=a},_ZN19Abstract_VM_Version19jre_release_versionEv:function(a){let d=new NativeFunction(a,"pointer",[],tt)().readCString();this.version=d.startsWith("1.8")?8:d.startsWith("9.")?9:parseInt(d.slice(0,2),10),this.versionS=d},_ZN14NMethodSweeper11_traversalsE:function(a){this.traversals=a},_ZN14NMethodSweeper21_sweep_fractions_leftE:function(a){this.fractions=a},_ZN14NMethodSweeper13_should_sweepE:function(a){this.shouldSweep=a}},optionals:["_ZN6Method24restore_unshareable_infoEP10JavaThread","_ZN6Method24restore_unshareable_infoEP6Thread","_ZN6Method11link_methodERK12methodHandleP10JavaThread","_ZN6Method10clear_codeEv","_ZN6Method10clear_codeEb","_ZN18VM_RedefineClasses19mark_dependent_codeEP13InstanceKlass","_ZN18VM_RedefineClasses20flush_dependent_codeEv","_ZN18VM_RedefineClasses20flush_dependent_codeEP13InstanceKlassP6Thread","_ZN18VM_RedefineClasses20flush_dependent_codeE19instanceKlassHandleP6Thread","_ZN19ResolvedMethodTable21adjust_method_entriesEPb","_ZN15MemberNameTable21adjust_method_entriesEP13InstanceKlassPb","_ZN17ConstantPoolCache21adjust_method_entriesEPb","_ZN17ConstantPoolCache21adjust_method_entriesEP13InstanceKlassPb","_ZN20ClassLoaderDataGraph22clean_deallocate_listsEb","_ZN10JavaThread27thread_from_jni_environmentEP7JNIEnv_","_ZN14NMethodSweeper11force_sweepEv","_ZN14NMethodSweeper17sweep_in_progressEv","_ZN18VM_RedefineClasses14_the_class_oopE","_ZN18VM_RedefineClasses10_the_classE","_ZN18VM_RedefineClasses25AdjustCpoolCacheAndVtable8do_klassEP5Klass","_ZN18VM_RedefineClasses22AdjustAndCleanMetadata8do_klassEP5Klass","_ZN18VM_RedefineClassesD0Ev","_ZN18VM_RedefineClassesD1Ev","_ZNK18VM_RedefineClasses14print_on_errorEP12outputStream","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP10JavaThread","_ZN13InstanceKlass33create_new_default_vtable_indicesEiP6Thread","_ZN14NMethodSweeper21_sweep_fractions_leftE"]}],o=[];if(r.forEach(function(a){let l=a.module,d=a.functions||{},u=a.variables||{},f=new Set(a.optionals||[]),p=l.enumerateExports().reduce(function(h,m){return h[m.name]=m,h},{}),_=l.enumerateSymbols().reduce(function(h,m){return h[m.name]=m,h},p);Object.keys(d).forEach(function(h){let m=_[h];if(m!==void 0){let y=d[h];typeof y=="function"?y.call(n,m.address):n[y[0]]=new NativeFunction(m.address,y[1],y[2],tt)}else f.has(h)||o.push(h)}),Object.keys(u).forEach(function(h){let m=_[h];m!==void 0?u[h].call(n,m.address):f.has(h)||o.push(h)})}),o.length>0)throw new Error("Java API only partially available; please file a bug. Missing: "+o.join(", "));let i=Memory.alloc(G),s=Memory.alloc(Cp);if(me("JNI_GetCreatedJavaVMs",n.JNI_GetCreatedJavaVMs(i,1,s)),s.readInt()===0)return null;n.vm=i.readPointer();let c=Process.platform==="windows"?{$new:["??2@YAPEAX_K@Z","pointer",["ulong"]],$delete:["??3@YAXPEAX@Z","void",["pointer"]]}:{$new:["_Znwm","pointer",["ulong"]],$delete:["_ZdlPv","void",["pointer"]]};for(let[a,[l,d,u]]of Object.entries(c)){let f=Module.findGlobalExportByName(l);if(f===null&&(f=DebugSymbol.fromName(l).address,f.isNull()))throw new Error(`unable to find C++ allocator API, missing: '${l}'`);n[a]=new NativeFunction(f,d,u,tt)}return n.jvmti=Fp(n),n["JavaThread::thread_from_jni_environment"]===void 0&&(n["JavaThread::thread_from_jni_environment"]=Up(n)),n}function Fp(t){let e=new Re(t),n;return e.perform(()=>{let r=e.tryGetEnvHandle(cn.v1_0);if(r===null)throw new Error("JVMTI not available");n=new Ve(r,e);let o=Memory.alloc(8);o.writeU64(ln.canTagObjects);let i=n.addCapabilities(o);me("getEnvJvmti::AddCapabilities",i)}),n}var Dp={x64:Vp};function Up(t){let e=null,n=Dp[Process.arch];if(n!==void 0){let o=new Re(t).perform(i=>i.handle.readPointer().add(6*G).readPointer());e=$e(o,n,{limit:11})}return e===null?()=>{throw new Error("Unable to make thread_from_jni_environment() helper for the current architecture")}:r=>r.add(e)}function Vp(t){if(t.mnemonic!=="lea")return null;let{base:e,disp:n}=t.operands[1].value;return e==="rdi"&&n<0?n:null}function us(t,e){}var oo=class{constructor(e){this.methodId=e,this.method=e.readPointer(),this.originalMethod=null,this.newMethod=null,this.resolved=null,this.impl=null,this.key=e.toString(16)}replace(e,n,r,o,i){let{key:s}=this,c=Ut.get(s);c!==void 0&&(Ut.delete(s),this.method=c.method,this.originalMethod=c.originalMethod,this.newMethod=c.newMethod,this.resolved=c.resolved),this.impl=e,Cn.set(s,this),as(o)}revert(e){let{key:n}=this;Cn.delete(n),Ut.set(n,this),as(e)}resolveTarget(e,n,r,o){let{resolved:i,originalMethod:s,methodId:c}=this;if(i!==null)return i;if(s===null)return c;s.oldMethod.vtableIndexPtr.writeS32(-2);let l=Memory.alloc(G);return l.writePointer(this.method),this.resolved=l,l}};function as(t){ro||(ro=!0,Script.nextTick($p,t))}function $p(t){let e=new Map(Cn),n=new Map(Ut);Cn.clear(),Ut.clear(),ro=!1,t.perform(r=>{let o=Oe(),i=o["JavaThread::thread_from_jni_environment"](r.handle),s=!1;ps(()=>{e.forEach(c=>{let{method:a,originalMethod:l,impl:d,methodId:u,newMethod:f}=c;l===null?(c.originalMethod=hs(a),c.newMethod=Gp(a,d,i),cs(c.newMethod,u,i)):o["Method::set_native_function"](f.method,d,0)}),n.forEach(c=>{let{originalMethod:a,methodId:l,newMethod:d}=c;if(a!==null){Jp(a);let u=a.oldMethod;u.oldMethod=d,cs(u,l,i),s=!0}})}),s&&Bp(r.handle)})}function Bp(t){let{fractions:e,shouldSweep:n,traversals:r,"NMethodSweeper::sweep_code_cache":o,"NMethodSweeper::sweep_in_progress":i,"NMethodSweeper::force_sweep":s,JVM_Sleep:c}=Oe();if(s!==void 0)Thread.sleep(.05),s(),Thread.sleep(.05),s();else{let a=r.readS64(),l=a+2;for(;l>a;)e.writeS32(1),c(t,NULL,50),i()||ps(()=>{Thread.sleep(.05)}),n.readU8()===0&&(e.writeS32(1),o()),a=r.readS64()}}function ps(t,e,n){let{execute:r,vtable:o,vtableSize:i,doItOffset:s,prologueOffset:c,epilogueOffset:a}=Pp(),l=Memory.dup(o,i),d=Memory.alloc(G*25);d.writePointer(l);let u=new NativeCallback(t,"void",["pointer"]);l.add(s).writePointer(u);let f=null;e!==void 0&&(f=new NativeCallback(e,"int",["pointer"]),l.add(c).writePointer(f));let p=null;n!==void 0&&(p=new NativeCallback(n,"void",["pointer"]),l.add(a).writePointer(p)),r(d)}function zp(){let{vtableRedefineClasses:t,redefineClassesDoIt:e,redefineClassesDoItPrologue:n,redefineClassesDoItEpilogue:r,redefineClassesOnError:o,redefineClassesAllow:i,redefineClassesDispose0:s,redefineClassesDispose1:c,"VMThread::execute":a}=Oe(),l=t.add(2*G),d=15*G,u=Memory.dup(l,d),f=new NativeCallback(()=>{},"void",["pointer"]),p,_,h;for(let m=0;m!==d;m+=G){let y=u.add(m),v=y.readPointer();o!==void 0&&v.equals(o)||s!==void 0&&v.equals(s)||c!==void 0&&v.equals(c)?y.writePointer(f):v.equals(e)?p=m:v.equals(n)?(_=m,y.writePointer(i)):v.equals(r)&&(h=m,y.writePointer(f))}return{execute:a,emptyCallback:f,vtable:u,vtableSize:d,doItOffset:p,prologueOffset:_,epilogueOffset:h}}function fs(t){return new oo(t)}function cs(t,e,n){let{method:r,oldMethod:o}=t,i=Oe();t.methodsArray.add(t.methodIndex*G).writePointer(r),t.vtableIndex>=0&&t.vtable.add(t.vtableIndex*G).writePointer(r),e.writePointer(r),o.accessFlagsPtr.writeU32((o.accessFlags|xp|Lp)>>>0);let s=i["OopMapCache::flush_obsolete_entries"];if(s!==void 0){let{oopMapCache:_}=t;_.isNull()||s(_)}let c=i["VM_RedefineClasses::mark_dependent_code"],a=i["VM_RedefineClasses::flush_dependent_code"];c!==void 0?(c(NULL,t.instanceKlass),a()):a(NULL,t.instanceKlass,n);let l=Memory.alloc(1);l.writeU8(1),i["ConstantPoolCache::adjust_method_entries"](t.cache,t.instanceKlass,l);let d=Memory.alloc(3*G),u=Memory.alloc(G);u.writePointer(i.doKlass),d.writePointer(u),d.add(G).writePointer(n),d.add(2*G).writePointer(n),i.redefineClass!==void 0&&i.redefineClass.writePointer(t.instanceKlass),i["ClassLoaderDataGraph::classes_do"](d);let f=i["ResolvedMethodTable::adjust_method_entries"];if(f!==void 0)f(l);else{let{memberNames:_}=t;if(!_.isNull()){let h=i["MemberNameTable::adjust_method_entries"];h!==void 0&&h(_,t.instanceKlass,l)}}let p=i["ClassLoaderDataGraph::clean_deallocate_lists"];p!==void 0&&p(0)}function Gp(t,e,n){let r=Oe(),o=hs(t);o.constPtr.writePointer(o.const);let i=(o.accessFlags|Ap|Mp|kp|Rp)>>>0;if(o.accessFlagsPtr.writeU32(i),o.signatureHandler.writePointer(NULL),o.adapter.writePointer(NULL),o.i2iEntry.writePointer(NULL),r["Method::clear_code"](o.method),o.dataPtr.writePointer(NULL),o.countersPtr.writePointer(NULL),o.stackmapPtr.writePointer(NULL),r["Method::clear_native_function"](o.method),r["Method::set_native_function"](o.method,e,0),r["Method::restore_unshareable_info"](o.method,n),r.version>=17){let s=Memory.alloc(2*G);s.writePointer(o.method),s.add(G).writePointer(n),r["Method::link_method"](o.method,s,n)}return o}function hs(t){let e=ds(),n=t.add(e.method.constMethodOffset).readPointer(),r=n.add(e.constMethod.sizeOffset).readS32()*G,o=Memory.alloc(r+e.method.size);Memory.copy(o,n,r);let i=o.add(r);Memory.copy(i,t,e.method.size);let s=ls(i,o,r),c=ls(t,n,r);return s.oldMethod=c,s}function ls(t,e,n){let r=Oe(),o=ds(),i=t.add(o.method.constMethodOffset),s=t.add(o.method.methodDataOffset),c=t.add(o.method.methodCountersOffset),a=t.add(o.method.accessFlagsOffset),l=a.readU32(),d=o.getAdapterPointer(t,e),u=t.add(o.method.i2iEntryOffset),f=t.add(o.method.signatureHandlerOffset),p=e.add(o.constMethod.constantPoolOffset).readPointer(),_=e.add(o.constMethod.stackmapDataOffset),h=p.add(o.constantPool.instanceKlassOffset).readPointer(),m=p.add(o.constantPool.cacheOffset).readPointer(),y=Op(),v=h.add(y.methodsOffset).readPointer(),w=v.readS32(),N=v.add(G),M=e.add(o.constMethod.methodIdnumOffset).readU16(),P=t.add(o.method.vtableIndexOffset),A=P.readS32(),x=h.add(y.vtableOffset),S=h.add(y.oopMapCacheOffset).readPointer(),C=r.version>=10?h.add(y.memberNamesOffset).readPointer():NULL;return{method:t,methodSize:o.method.size,const:e,constSize:n,constPtr:i,dataPtr:s,countersPtr:c,stackmapPtr:_,instanceKlass:h,methodsArray:N,methodsCount:w,methodIndex:M,vtableIndex:A,vtableIndexPtr:P,vtable:x,accessFlags:l,accessFlagsPtr:a,adapter:d,i2iEntry:u,signatureHandler:f,memberNames:C,cache:m,oopMapCache:S}}function Jp(t){let{oldMethod:e}=t;e.accessFlagsPtr.writeU32(e.accessFlags),e.vtableIndexPtr.writeS32(e.vtableIndex)}function Hp(){let t=Oe(),{version:e}=t,n;e>=17?n="method:early":e>=9&&e<=16?n="const-method":n="method:late";let o=t["Method::size"](1)*G,i=G,s=2*G,c=3*G,a=4*G,l=n==="method:early"?G:0,d=a+l,u=d+4,f=u+4+8,p=f+G,_=l!==0?a:p,h=o-2*G,m=o-G,y=8,v=y+G,w=v+G,N=n==="const-method"?G:0,M=w+N,P=M+14,A=2*G,x=3*G;return{getAdapterPointer:N!==0?function(C,O){return O.add(w)}:function(C,O){return C.add(_)},method:{size:o,constMethodOffset:i,methodDataOffset:s,methodCountersOffset:c,accessFlagsOffset:d,vtableIndexOffset:u,i2iEntryOffset:f,nativeFunctionOffset:h,signatureHandlerOffset:m},constMethod:{constantPoolOffset:y,stackmapDataOffset:v,sizeOffset:M,methodIdnumOffset:P},constantPool:{cacheOffset:A,instanceKlassOffset:x}}}var Wp={x64:Kp};function Zp(){let{version:t,createNewDefaultVtableIndices:e}=Oe(),n=Wp[Process.arch];if(n===void 0)throw new Error(`Missing vtable offset parser for ${Process.arch}`);let r=$e(e,n,{limit:32});if(r===null)throw new Error("Unable to deduce vtable offset");let o=t>=10&&t<=11||t>=15?17:18,i=r-7*G,s=r-17*G,c=r-o*G;return{vtableOffset:r,methodsOffset:i,memberNamesOffset:s,oopMapCacheOffset:c}}function Kp(t){if(t.mnemonic!=="mov")return null;let e=t.operands[0];if(e.type!=="mem")return null;let{value:n}=e;if(n.scale!==1)return null;let{disp:r}=n;return r<256?null:r+16}var _s=J;try{Dt()}catch{_s=Oe}var Vt=_s;var qp=`#include <json-glib/json-glib.h>
#include <string.h>

#define kAccStatic 0x0008
#define kAccConstructor 0x00010000

typedef struct _Model Model;
typedef struct _EnumerateMethodsContext EnumerateMethodsContext;

typedef struct _JavaApi JavaApi;
typedef struct _JavaClassApi JavaClassApi;
typedef struct _JavaMethodApi JavaMethodApi;
typedef struct _JavaFieldApi JavaFieldApi;

typedef struct _JNIEnv JNIEnv;
typedef guint8 jboolean;
typedef gint32 jint;
typedef jint jsize;
typedef gpointer jobject;
typedef jobject jclass;
typedef jobject jstring;
typedef jobject jarray;
typedef jarray jobjectArray;
typedef gpointer jfieldID;
typedef gpointer jmethodID;

typedef struct _jvmtiEnv jvmtiEnv;
typedef enum
{
  JVMTI_ERROR_NONE = 0
} jvmtiError;

typedef struct _ArtApi ArtApi;
typedef guint32 ArtHeapReference;
typedef struct _ArtObject ArtObject;
typedef struct _ArtClass ArtClass;
typedef struct _ArtClassLinker ArtClassLinker;
typedef struct _ArtClassVisitor ArtClassVisitor;
typedef struct _ArtClassVisitorVTable ArtClassVisitorVTable;
typedef struct _ArtMethod ArtMethod;
typedef struct _ArtString ArtString;

typedef union _StdString StdString;
typedef struct _StdStringShort StdStringShort;
typedef struct _StdStringLong StdStringLong;

typedef void (* ArtVisitClassesFunc) (ArtClassLinker * linker, ArtClassVisitor * visitor);
typedef const char * (* ArtGetClassDescriptorFunc) (ArtClass * klass, StdString * storage);
typedef void (* ArtPrettyMethodFunc) (StdString * result, ArtMethod * method, jboolean with_signature);

struct _Model
{
  GHashTable * members;
};

struct _EnumerateMethodsContext
{
  GPatternSpec * class_query;
  GPatternSpec * method_query;
  jboolean include_signature;
  jboolean ignore_case;
  jboolean skip_system_classes;
  GHashTable * groups;
};

struct _JavaClassApi
{
  jmethodID get_declared_methods;
  jmethodID get_declared_fields;
};

struct _JavaMethodApi
{
  jmethodID get_name;
  jmethodID get_modifiers;
};

struct _JavaFieldApi
{
  jmethodID get_name;
  jmethodID get_modifiers;
};

struct _JavaApi
{
  jvmtiEnv * jvmti;
  JavaClassApi clazz;
  JavaMethodApi method;
  JavaFieldApi field;
};

struct _JNIEnv
{
  gpointer * functions;
};

struct _jvmtiEnv
{
  gpointer * functions;
};

struct _ArtApi
{
  gboolean available;

  guint class_offset_ifields;
  guint class_offset_methods;
  guint class_offset_sfields;
  guint class_offset_copied_methods_offset;

  guint method_size;
  guint method_offset_access_flags;

  guint field_size;
  guint field_offset_access_flags;

  guint alignment_padding;

  ArtClassLinker * linker;
  ArtVisitClassesFunc visit_classes;
  ArtGetClassDescriptorFunc get_class_descriptor;
  ArtPrettyMethodFunc pretty_method;

  void (* free) (gpointer mem);
};

struct _ArtObject
{
  ArtHeapReference klass;
  ArtHeapReference monitor;
};

struct _ArtClass
{
  ArtObject parent;

  ArtHeapReference class_loader;
};

struct _ArtClassVisitor
{
  ArtClassVisitorVTable * vtable;
  gpointer user_data;
};

struct _ArtClassVisitorVTable
{
  void (* reserved1) (ArtClassVisitor * self);
  void (* reserved2) (ArtClassVisitor * self);
  jboolean (* visit) (ArtClassVisitor * self, ArtClass * klass);
};

struct _ArtString
{
  ArtObject parent;

  gint32 count;
  guint32 hash_code;

  union
  {
    guint16 value[0];
    guint8 value_compressed[0];
  };
};

struct _StdStringShort
{
  guint8 size;
  gchar data[(3 * sizeof (gpointer)) - sizeof (guint8)];
};

struct _StdStringLong
{
  gsize capacity;
  gsize size;
  gchar * data;
};

union _StdString
{
  StdStringShort s;
  StdStringLong l;
};

static void model_add_method (Model * self, const gchar * name, jmethodID id, jint modifiers);
static void model_add_field (Model * self, const gchar * name, jfieldID id, jint modifiers);
static void model_free (Model * model);

static jboolean collect_matching_class_methods (ArtClassVisitor * self, ArtClass * klass);
static gchar * finalize_method_groups_to_json (GHashTable * groups);
static GPatternSpec * make_pattern_spec (const gchar * pattern, jboolean ignore_case);
static gchar * class_name_from_signature (const gchar * signature);
static gchar * format_method_signature (const gchar * name, const gchar * signature);
static void append_type (GString * output, const gchar ** type);

static gpointer read_art_array (gpointer object_base, guint field_offset, guint length_size, guint * length);

static void std_string_destroy (StdString * str);
static gchar * std_string_c_str (StdString * self);

extern GMutex lock;
extern GArray * models;
extern JavaApi java_api;
extern ArtApi art_api;

void
init (void)
{
  g_mutex_init (&lock);
  models = g_array_new (FALSE, FALSE, sizeof (Model *));
}

void
finalize (void)
{
  guint n, i;

  n = models->len;
  for (i = 0; i != n; i++)
  {
    Model * model = g_array_index (models, Model *, i);
    model_free (model);
  }

  g_array_unref (models);
  g_mutex_clear (&lock);
}

Model *
model_new (jclass class_handle,
           gpointer class_object,
           JNIEnv * env)
{
  Model * model;
  GHashTable * members;
  jvmtiEnv * jvmti = java_api.jvmti;
  gpointer * funcs = env->functions;
  jmethodID (* from_reflected_method) (JNIEnv *, jobject) = funcs[7];
  jfieldID (* from_reflected_field) (JNIEnv *, jobject) = funcs[8];
  jobject (* to_reflected_method) (JNIEnv *, jclass, jmethodID, jboolean) = funcs[9];
  jobject (* to_reflected_field) (JNIEnv *, jclass, jfieldID, jboolean) = funcs[12];
  void (* delete_local_ref) (JNIEnv *, jobject) = funcs[23];
  jobject (* call_object_method) (JNIEnv *, jobject, jmethodID, ...) = funcs[34];
  jint (* call_int_method) (JNIEnv *, jobject, jmethodID, ...) = funcs[49];
  const char * (* get_string_utf_chars) (JNIEnv *, jstring, jboolean *) = funcs[169];
  void (* release_string_utf_chars) (JNIEnv *, jstring, const char *) = funcs[170];
  jsize (* get_array_length) (JNIEnv *, jarray) = funcs[171];
  jobject (* get_object_array_element) (JNIEnv *, jobjectArray, jsize) = funcs[173];
  jsize n, i;

  model = g_new (Model, 1);

  members = g_hash_table_new_full (g_str_hash, g_str_equal, g_free, g_free);
  model->members = members;

  if (jvmti != NULL)
  {
    gpointer * jf = jvmti->functions - 1;
    jvmtiError (* deallocate) (jvmtiEnv *, void * mem) = jf[47];
    jvmtiError (* get_class_methods) (jvmtiEnv *, jclass, jint *, jmethodID **) = jf[52];
    jvmtiError (* get_class_fields) (jvmtiEnv *, jclass, jint *, jfieldID **) = jf[53];
    jvmtiError (* get_field_name) (jvmtiEnv *, jclass, jfieldID, char **, char **, char **) = jf[60];
    jvmtiError (* get_field_modifiers) (jvmtiEnv *, jclass, jfieldID, jint *) = jf[62];
    jvmtiError (* get_method_name) (jvmtiEnv *, jmethodID, char **, char **, char **) = jf[64];
    jvmtiError (* get_method_modifiers) (jvmtiEnv *, jmethodID, jint *) = jf[66];
    jint method_count;
    jmethodID * methods;
    jint field_count;
    jfieldID * fields;
    char * name;
    jint modifiers;

    get_class_methods (jvmti, class_handle, &method_count, &methods);
    for (i = 0; i != method_count; i++)
    {
      jmethodID method = methods[i];

      get_method_name (jvmti, method, &name, NULL, NULL);
      get_method_modifiers (jvmti, method, &modifiers);

      model_add_method (model, name, method, modifiers);

      deallocate (jvmti, name);
    }
    deallocate (jvmti, methods);

    get_class_fields (jvmti, class_handle, &field_count, &fields);
    for (i = 0; i != field_count; i++)
    {
      jfieldID field = fields[i];

      get_field_name (jvmti, class_handle, field, &name, NULL, NULL);
      get_field_modifiers (jvmti, class_handle, field, &modifiers);

      model_add_field (model, name, field, modifiers);

      deallocate (jvmti, name);
    }
    deallocate (jvmti, fields);
  }
  else if (art_api.available)
  {
    gpointer elements;
    guint n, i;
    const guint field_arrays[] = {
      art_api.class_offset_ifields,
      art_api.class_offset_sfields
    };
    guint field_array_cursor;
    gboolean merged_fields = art_api.class_offset_sfields == 0;

    elements = read_art_array (class_object, art_api.class_offset_methods, sizeof (gsize), NULL);
    n = *(guint16 *) (class_object + art_api.class_offset_copied_methods_offset);
    for (i = 0; i != n; i++)
    {
      jmethodID id;
      guint32 access_flags;
      jboolean is_static;
      jobject method, name;
      const char * name_str;
      jint modifiers;

      id = elements + (i * art_api.method_size);

      access_flags = *(guint32 *) (id + art_api.method_offset_access_flags);
      if ((access_flags & kAccConstructor) != 0)
        continue;
      is_static = (access_flags & kAccStatic) != 0;
      method = to_reflected_method (env, class_handle, id, is_static);
      name = call_object_method (env, method, java_api.method.get_name);
      name_str = get_string_utf_chars (env, name, NULL);
      modifiers = access_flags & 0xffff;

      model_add_method (model, name_str, id, modifiers);

      release_string_utf_chars (env, name, name_str);
      delete_local_ref (env, name);
      delete_local_ref (env, method);
    }

    for (field_array_cursor = 0; field_array_cursor != G_N_ELEMENTS (field_arrays); field_array_cursor++)
    {
      jboolean is_static;

      if (field_arrays[field_array_cursor] == 0)
        continue;

      if (!merged_fields)
        is_static = field_array_cursor == 1;

      elements = read_art_array (class_object, field_arrays[field_array_cursor], sizeof (guint32), &n);
      for (i = 0; i != n; i++)
      {
        jfieldID id;
        guint32 access_flags;
        jobject field, name;
        const char * name_str;
        jint modifiers;

        id = elements + (i * art_api.field_size);

        access_flags = *(guint32 *) (id + art_api.field_offset_access_flags);
        if (merged_fields)
          is_static = (access_flags & kAccStatic) != 0;
        field = to_reflected_field (env, class_handle, id, is_static);
        name = call_object_method (env, field, java_api.field.get_name);
        name_str = get_string_utf_chars (env, name, NULL);
        modifiers = access_flags & 0xffff;

        model_add_field (model, name_str, id, modifiers);

        release_string_utf_chars (env, name, name_str);
        delete_local_ref (env, name);
        delete_local_ref (env, field);
      }
    }
  }
  else
  {
    jobject elements;

    elements = call_object_method (env, class_handle, java_api.clazz.get_declared_methods);
    n = get_array_length (env, elements);
    for (i = 0; i != n; i++)
    {
      jobject method, name;
      const char * name_str;
      jmethodID id;
      jint modifiers;

      method = get_object_array_element (env, elements, i);
      name = call_object_method (env, method, java_api.method.get_name);
      name_str = get_string_utf_chars (env, name, NULL);
      id = from_reflected_method (env, method);
      modifiers = call_int_method (env, method, java_api.method.get_modifiers);

      model_add_method (model, name_str, id, modifiers);

      release_string_utf_chars (env, name, name_str);
      delete_local_ref (env, name);
      delete_local_ref (env, method);
    }
    delete_local_ref (env, elements);

    elements = call_object_method (env, class_handle, java_api.clazz.get_declared_fields);
    n = get_array_length (env, elements);
    for (i = 0; i != n; i++)
    {
      jobject field, name;
      const char * name_str;
      jfieldID id;
      jint modifiers;

      field = get_object_array_element (env, elements, i);
      name = call_object_method (env, field, java_api.field.get_name);
      name_str = get_string_utf_chars (env, name, NULL);
      id = from_reflected_field (env, field);
      modifiers = call_int_method (env, field, java_api.field.get_modifiers);

      model_add_field (model, name_str, id, modifiers);

      release_string_utf_chars (env, name, name_str);
      delete_local_ref (env, name);
      delete_local_ref (env, field);
    }
    delete_local_ref (env, elements);
  }

  g_mutex_lock (&lock);
  g_array_append_val (models, model);
  g_mutex_unlock (&lock);

  return model;
}

static void
model_add_method (Model * self,
                  const gchar * name,
                  jmethodID id,
                  jint modifiers)
{
  GHashTable * members = self->members;
  gchar * key, type;
  const gchar * value;

  if (name[0] == '$')
    key = g_strdup_printf ("_%s", name);
  else
    key = g_strdup (name);

  type = (modifiers & kAccStatic) != 0 ? 's' : 'i';

  value = g_hash_table_lookup (members, key);
  if (value == NULL)
    g_hash_table_insert (members, key, g_strdup_printf ("m:%c0x%zx", type, id));
  else
    g_hash_table_insert (members, key, g_strdup_printf ("%s:%c0x%zx", value, type, id));
}

static void
model_add_field (Model * self,
                 const gchar * name,
                 jfieldID id,
                 jint modifiers)
{
  GHashTable * members = self->members;
  gchar * key, type;

  if (name[0] == '$')
    key = g_strdup_printf ("_%s", name);
  else
    key = g_strdup (name);
  while (g_hash_table_contains (members, key))
  {
    gchar * new_key = g_strdup_printf ("_%s", key);
    g_free (key);
    key = new_key;
  }

  type = (modifiers & kAccStatic) != 0 ? 's' : 'i';

  g_hash_table_insert (members, key, g_strdup_printf ("f:%c0x%zx", type, id));
}

static void
model_free (Model * model)
{
  g_hash_table_unref (model->members);

  g_free (model);
}

gboolean
model_has (Model * self,
           const gchar * member)
{
  return g_hash_table_contains (self->members, member);
}

const gchar *
model_find (Model * self,
            const gchar * member)
{
  return g_hash_table_lookup (self->members, member);
}

gchar *
model_list (Model * self)
{
  GString * result;
  GHashTableIter iter;
  guint i;
  const gchar * name;

  result = g_string_sized_new (128);

  g_string_append_c (result, '[');

  g_hash_table_iter_init (&iter, self->members);
  for (i = 0; g_hash_table_iter_next (&iter, (gpointer *) &name, NULL); i++)
  {
    if (i > 0)
      g_string_append_c (result, ',');

    g_string_append_c (result, '"');
    g_string_append (result, name);
    g_string_append_c (result, '"');
  }

  g_string_append_c (result, ']');

  return g_string_free (result, FALSE);
}

gchar *
enumerate_methods_art (const gchar * class_query,
                       const gchar * method_query,
                       jboolean include_signature,
                       jboolean ignore_case,
                       jboolean skip_system_classes)
{
  gchar * result;
  EnumerateMethodsContext ctx;
  ArtClassVisitor visitor;
  ArtClassVisitorVTable visitor_vtable = { NULL, };

  ctx.class_query = make_pattern_spec (class_query, ignore_case);
  ctx.method_query = make_pattern_spec (method_query, ignore_case);
  ctx.include_signature = include_signature;
  ctx.ignore_case = ignore_case;
  ctx.skip_system_classes = skip_system_classes;
  ctx.groups = g_hash_table_new_full (NULL, NULL, NULL, NULL);

  visitor.vtable = &visitor_vtable;
  visitor.user_data = &ctx;

  visitor_vtable.visit = collect_matching_class_methods;

  art_api.visit_classes (art_api.linker, &visitor);

  result = finalize_method_groups_to_json (ctx.groups);

  g_hash_table_unref (ctx.groups);
  g_pattern_spec_free (ctx.method_query);
  g_pattern_spec_free (ctx.class_query);

  return result;
}

static jboolean
collect_matching_class_methods (ArtClassVisitor * self,
                                ArtClass * klass)
{
  EnumerateMethodsContext * ctx = self->user_data;
  const char * descriptor;
  StdString descriptor_storage = { 0, };
  gchar * class_name = NULL;
  gchar * class_name_copy = NULL;
  const gchar * normalized_class_name;
  JsonBuilder * group;
  size_t class_name_length;
  GHashTable * seen_method_names;
  gpointer elements;
  guint n, i;

  if (ctx->skip_system_classes && klass->class_loader == 0)
    goto skip_class;

  descriptor = art_api.get_class_descriptor (klass, &descriptor_storage);
  if (descriptor[0] != 'L')
    goto skip_class;

  class_name = class_name_from_signature (descriptor);

  if (ctx->ignore_case)
  {
    class_name_copy = g_utf8_strdown (class_name, -1);
    normalized_class_name = class_name_copy;
  }
  else
  {
    normalized_class_name = class_name;
  }

  if (!g_pattern_match_string (ctx->class_query, normalized_class_name))
    goto skip_class;

  group = NULL;
  class_name_length = strlen (class_name);
  seen_method_names = ctx->include_signature ? NULL : g_hash_table_new_full (g_str_hash, g_str_equal, g_free, NULL);

  elements = read_art_array (klass, art_api.class_offset_methods, sizeof (gsize), NULL);
  n = *(guint16 *) ((gpointer) klass + art_api.class_offset_copied_methods_offset);
  for (i = 0; i != n; i++)
  {
    ArtMethod * method;
    guint32 access_flags;
    jboolean is_constructor;
    StdString method_name = { 0, };
    const gchar * bare_method_name;
    gchar * bare_method_name_copy = NULL;
    const gchar * normalized_method_name;
    gchar * normalized_method_name_copy = NULL;

    method = elements + (i * art_api.method_size);

    access_flags = *(guint32 *) ((gpointer) method + art_api.method_offset_access_flags);
    is_constructor = (access_flags & kAccConstructor) != 0;

    art_api.pretty_method (&method_name, method, ctx->include_signature);
    bare_method_name = std_string_c_str (&method_name);
    if (ctx->include_signature)
    {
      const gchar * return_type_end, * name_begin;
      GString * name;

      return_type_end = strchr (bare_method_name, ' ');
      name_begin = return_type_end + 1 + class_name_length + 1;
      if (is_constructor && g_str_has_prefix (name_begin, "<clinit>"))
        goto skip_method;

      name = g_string_sized_new (64);

      if (is_constructor)
      {
        g_string_append (name, "$init");
        g_string_append (name, strchr (name_begin, '>') + 1);
      }
      else
      {
        g_string_append (name, name_begin);
      }
      g_string_append (name, ": ");
      g_string_append_len (name, bare_method_name, return_type_end - bare_method_name);

      bare_method_name_copy = g_string_free (name, FALSE);
      bare_method_name = bare_method_name_copy;
    }
    else
    {
      const gchar * name_begin;

      name_begin = bare_method_name + class_name_length + 1;
      if (is_constructor && strcmp (name_begin, "<clinit>") == 0)
        goto skip_method;

      if (is_constructor)
        bare_method_name = "$init";
      else
        bare_method_name += class_name_length + 1;
    }

    if (seen_method_names != NULL && g_hash_table_contains (seen_method_names, bare_method_name))
      goto skip_method;

    if (ctx->ignore_case)
    {
      normalized_method_name_copy = g_utf8_strdown (bare_method_name, -1);
      normalized_method_name = normalized_method_name_copy;
    }
    else
    {
      normalized_method_name = bare_method_name;
    }

    if (!g_pattern_match_string (ctx->method_query, normalized_method_name))
      goto skip_method;

    if (group == NULL)
    {
      group = g_hash_table_lookup (ctx->groups, GUINT_TO_POINTER (klass->class_loader));
      if (group == NULL)
      {
        group = json_builder_new_immutable ();
        g_hash_table_insert (ctx->groups, GUINT_TO_POINTER (klass->class_loader), group);

        json_builder_begin_object (group);

        json_builder_set_member_name (group, "loader");
        json_builder_add_int_value (group, klass->class_loader);

        json_builder_set_member_name (group, "classes");
        json_builder_begin_array (group);
      }

      json_builder_begin_object (group);

      json_builder_set_member_name (group, "name");
      json_builder_add_string_value (group, class_name);

      json_builder_set_member_name (group, "methods");
      json_builder_begin_array (group);
    }

    json_builder_add_string_value (group, bare_method_name);

    if (seen_method_names != NULL)
      g_hash_table_add (seen_method_names, g_strdup (bare_method_name));

skip_method:
    g_free (normalized_method_name_copy);
    g_free (bare_method_name_copy);
    std_string_destroy (&method_name);
  }

  if (seen_method_names != NULL)
    g_hash_table_unref (seen_method_names);

  if (group == NULL)
    goto skip_class;

  json_builder_end_array (group);
  json_builder_end_object (group);

skip_class:
  g_free (class_name_copy);
  g_free (class_name);
  std_string_destroy (&descriptor_storage);

  return TRUE;
}

gchar *
enumerate_methods_jvm (const gchar * class_query,
                       const gchar * method_query,
                       jboolean include_signature,
                       jboolean ignore_case,
                       jboolean skip_system_classes,
                       JNIEnv * env)
{
  gchar * result;
  GPatternSpec * class_pattern, * method_pattern;
  GHashTable * groups;
  gpointer * ef = env->functions;
  jobject (* new_global_ref) (JNIEnv *, jobject) = ef[21];
  void (* delete_local_ref) (JNIEnv *, jobject) = ef[23];
  jboolean (* is_same_object) (JNIEnv *, jobject, jobject) = ef[24];
  jvmtiEnv * jvmti = java_api.jvmti;
  gpointer * jf = jvmti->functions - 1;
  jvmtiError (* deallocate) (jvmtiEnv *, void * mem) = jf[47];
  jvmtiError (* get_class_signature) (jvmtiEnv *, jclass, char **, char **) = jf[48];
  jvmtiError (* get_class_methods) (jvmtiEnv *, jclass, jint *, jmethodID **) = jf[52];
  jvmtiError (* get_class_loader) (jvmtiEnv *, jclass, jobject *) = jf[57];
  jvmtiError (* get_method_name) (jvmtiEnv *, jmethodID, char **, char **, char **) = jf[64];
  jvmtiError (* get_loaded_classes) (jvmtiEnv *, jint *, jclass **) = jf[78];
  jint class_count, class_index;
  jclass * classes;

  class_pattern = make_pattern_spec (class_query, ignore_case);
  method_pattern = make_pattern_spec (method_query, ignore_case);
  groups = g_hash_table_new_full (NULL, NULL, NULL, NULL);

  if (get_loaded_classes (jvmti, &class_count, &classes) != JVMTI_ERROR_NONE)
    goto emit_results;

  for (class_index = 0; class_index != class_count; class_index++)
  {
    jclass klass = classes[class_index];
    jobject loader = NULL;
    gboolean have_loader = FALSE;
    char * signature = NULL;
    gchar * class_name = NULL;
    gchar * class_name_copy = NULL;
    const gchar * normalized_class_name;
    jint method_count, method_index;
    jmethodID * methods = NULL;
    JsonBuilder * group = NULL;
    GHashTable * seen_method_names = NULL;

    if (skip_system_classes)
    {
      if (get_class_loader (jvmti, klass, &loader) != JVMTI_ERROR_NONE)
        goto skip_class;
      have_loader = TRUE;

      if (loader == NULL)
        goto skip_class;
    }

    if (get_class_signature (jvmti, klass, &signature, NULL) != JVMTI_ERROR_NONE)
      goto skip_class;

    class_name = class_name_from_signature (signature);

    if (ignore_case)
    {
      class_name_copy = g_utf8_strdown (class_name, -1);
      normalized_class_name = class_name_copy;
    }
    else
    {
      normalized_class_name = class_name;
    }

    if (!g_pattern_match_string (class_pattern, normalized_class_name))
      goto skip_class;

    if (get_class_methods (jvmti, klass, &method_count, &methods) != JVMTI_ERROR_NONE)
      goto skip_class;

    if (!include_signature)
      seen_method_names = g_hash_table_new_full (g_str_hash, g_str_equal, g_free, NULL);

    for (method_index = 0; method_index != method_count; method_index++)
    {
      jmethodID method = methods[method_index];
      const gchar * method_name;
      char * method_name_value = NULL;
      char * method_signature_value = NULL;
      gchar * method_name_copy = NULL;
      const gchar * normalized_method_name;
      gchar * normalized_method_name_copy = NULL;

      if (get_method_name (jvmti, method, &method_name_value, include_signature ? &method_signature_value : NULL, NULL) != JVMTI_ERROR_NONE)
        goto skip_method;
      method_name = method_name_value;

      if (method_name[0] == '<')
      {
        if (strcmp (method_name, "<init>") == 0)
          method_name = "$init";
        else if (strcmp (method_name, "<clinit>") == 0)
          goto skip_method;
      }

      if (include_signature)
      {
        method_name_copy = format_method_signature (method_name, method_signature_value);
        method_name = method_name_copy;
      }

      if (seen_method_names != NULL && g_hash_table_contains (seen_method_names, method_name))
        goto skip_method;

      if (ignore_case)
      {
        normalized_method_name_copy = g_utf8_strdown (method_name, -1);
        normalized_method_name = normalized_method_name_copy;
      }
      else
      {
        normalized_method_name = method_name;
      }

      if (!g_pattern_match_string (method_pattern, normalized_method_name))
        goto skip_method;

      if (group == NULL)
      {
        if (!have_loader && get_class_loader (jvmti, klass, &loader) != JVMTI_ERROR_NONE)
          goto skip_method;

        if (loader == NULL)
        {
          group = g_hash_table_lookup (groups, NULL);
        }
        else
        {
          GHashTableIter iter;
          jobject cur_loader;
          JsonBuilder * cur_group;

          g_hash_table_iter_init (&iter, groups);
          while (g_hash_table_iter_next (&iter, (gpointer *) &cur_loader, (gpointer *) &cur_group))
          {
            if (cur_loader != NULL && is_same_object (env, cur_loader, loader))
            {
              group = cur_group;
              break;
            }
          }
        }

        if (group == NULL)
        {
          jobject l;
          gchar * str;

          l = (loader != NULL) ? new_global_ref (env, loader) : NULL;

          group = json_builder_new_immutable ();
          g_hash_table_insert (groups, l, group);

          json_builder_begin_object (group);

          json_builder_set_member_name (group, "loader");
          str = g_strdup_printf ("0x%" G_GSIZE_MODIFIER "x", GPOINTER_TO_SIZE (l));
          json_builder_add_string_value (group, str);
          g_free (str);

          json_builder_set_member_name (group, "classes");
          json_builder_begin_array (group);
        }

        json_builder_begin_object (group);

        json_builder_set_member_name (group, "name");
        json_builder_add_string_value (group, class_name);

        json_builder_set_member_name (group, "methods");
        json_builder_begin_array (group);
      }

      json_builder_add_string_value (group, method_name);

      if (seen_method_names != NULL)
        g_hash_table_add (seen_method_names, g_strdup (method_name));

skip_method:
      g_free (normalized_method_name_copy);
      g_free (method_name_copy);
      deallocate (jvmti, method_signature_value);
      deallocate (jvmti, method_name_value);
    }

skip_class:
    if (group != NULL)
    {
      json_builder_end_array (group);
      json_builder_end_object (group);
    }

    if (seen_method_names != NULL)
      g_hash_table_unref (seen_method_names);

    deallocate (jvmti, methods);

    g_free (class_name_copy);
    g_free (class_name);
    deallocate (jvmti, signature);

    if (loader != NULL)
      delete_local_ref (env, loader);

    delete_local_ref (env, klass);
  }

  deallocate (jvmti, classes);

emit_results:
  result = finalize_method_groups_to_json (groups);

  g_hash_table_unref (groups);
  g_pattern_spec_free (method_pattern);
  g_pattern_spec_free (class_pattern);

  return result;
}

static gchar *
finalize_method_groups_to_json (GHashTable * groups)
{
  GString * result;
  GHashTableIter iter;
  guint i;
  JsonBuilder * group;

  result = g_string_sized_new (1024);

  g_string_append_c (result, '[');

  g_hash_table_iter_init (&iter, groups);
  for (i = 0; g_hash_table_iter_next (&iter, NULL, (gpointer *) &group); i++)
  {
    JsonNode * root;
    gchar * json;

    if (i > 0)
      g_string_append_c (result, ',');

    json_builder_end_array (group);
    json_builder_end_object (group);

    root = json_builder_get_root (group);
    json = json_to_string (root, FALSE);
    g_string_append (result, json);
    g_free (json);
    json_node_unref (root);

    g_object_unref (group);
  }

  g_string_append_c (result, ']');

  return g_string_free (result, FALSE);
}

static GPatternSpec *
make_pattern_spec (const gchar * pattern,
                   jboolean ignore_case)
{
  GPatternSpec * spec;

  if (ignore_case)
  {
    gchar * str = g_utf8_strdown (pattern, -1);
    spec = g_pattern_spec_new (str);
    g_free (str);
  }
  else
  {
    spec = g_pattern_spec_new (pattern);
  }

  return spec;
}

static gchar *
class_name_from_signature (const gchar * descriptor)
{
  gchar * result, * c;

  result = g_strdup (descriptor + 1);

  for (c = result; *c != '\\0'; c++)
  {
    if (*c == '/')
      *c = '.';
  }

  c[-1] = '\\0';

  return result;
}

static gchar *
format_method_signature (const gchar * name,
                         const gchar * signature)
{
  GString * sig;
  const gchar * cursor;
  gint arg_index;

  sig = g_string_sized_new (128);

  g_string_append (sig, name);

  cursor = signature;
  arg_index = -1;
  while (TRUE)
  {
    const gchar c = *cursor;

    if (c == '(')
    {
      g_string_append_c (sig, c);
      cursor++;
      arg_index = 0;
    }
    else if (c == ')')
    {
      g_string_append_c (sig, c);
      cursor++;
      break;
    }
    else
    {
      if (arg_index >= 1)
        g_string_append (sig, ", ");

      append_type (sig, &cursor);

      if (arg_index != -1)
        arg_index++;
    }
  }

  g_string_append (sig, ": ");
  append_type (sig, &cursor);

  return g_string_free (sig, FALSE);
}

static void
append_type (GString * output,
             const gchar ** type)
{
  const gchar * cursor = *type;

  switch (*cursor)
  {
    case 'Z':
      g_string_append (output, "boolean");
      cursor++;
      break;
    case 'B':
      g_string_append (output, "byte");
      cursor++;
      break;
    case 'C':
      g_string_append (output, "char");
      cursor++;
      break;
    case 'S':
      g_string_append (output, "short");
      cursor++;
      break;
    case 'I':
      g_string_append (output, "int");
      cursor++;
      break;
    case 'J':
      g_string_append (output, "long");
      cursor++;
      break;
    case 'F':
      g_string_append (output, "float");
      cursor++;
      break;
    case 'D':
      g_string_append (output, "double");
      cursor++;
      break;
    case 'V':
      g_string_append (output, "void");
      cursor++;
      break;
    case 'L':
    {
      gchar ch;

      cursor++;
      for (; (ch = *cursor) != ';'; cursor++)
      {
        g_string_append_c (output, (ch != '/') ? ch : '.');
      }
      cursor++;

      break;
    }
    case '[':
      *type = cursor + 1;
      append_type (output, type);
      g_string_append (output, "[]");
      return;
    default:
      g_string_append (output, "BUG");
      cursor++;
  }

  *type = cursor;
}

void
dealloc (gpointer mem)
{
  g_free (mem);
}

static gpointer
read_art_array (gpointer object_base,
                guint field_offset,
                guint length_size,
                guint * length)
{
  gpointer result, header;
  guint n;

  header = GSIZE_TO_POINTER (*(guint64 *) (object_base + field_offset));
  if (header != NULL)
  {
    result = header + length_size;
    if (length_size == sizeof (guint32))
      n = *(guint32 *) header;
    else
      n = *(guint64 *) header;
  }
  else
  {
    result = NULL;
    n = 0;
  }

  if (length != NULL)
    *length = n;

  return result;
}

static void
std_string_destroy (StdString * str)
{
  if ((str->l.capacity & 1) != 0)
    art_api.free (str->l.data);
}

static gchar *
std_string_c_str (StdString * self)
{
  if ((self->l.capacity & 1) != 0)
    return self->l.data;

  return self->s.data;
}
`,Yp=/(.+)!([^/]+)\/?([isu]+)?/,Ce=null,gs=null,nt=class t{static build(e,n){return ms(n),gs(e,n,r=>new t(Ce.new(e,r,n)))}static enumerateMethods(e,n,r){ms(r);let o=e.match(Yp);if(o===null)throw new Error("Invalid query; format is: class!method -- see documentation of Java.enumerateMethods(query) for details");let i=Memory.allocUtf8String(o[1]),s=Memory.allocUtf8String(o[2]),c=!1,a=!1,l=!1,d=o[3];d!==void 0&&(c=d.indexOf("s")!==-1,a=d.indexOf("i")!==-1,l=d.indexOf("u")!==-1);let u;if(n.jvmti!==null){let f=Ce.enumerateMethodsJvm(i,s,yt(c),yt(a),yt(l),r);try{u=JSON.parse(f.readUtf8String()).map(p=>{let _=ptr(p.loader);return p.loader=_.isNull()?null:_,p})}finally{Ce.dealloc(f)}}else Ie(r.vm,r,f=>{let p=Ce.enumerateMethodsArt(i,s,yt(c),yt(a),yt(l));try{let _=n["art::JavaVMExt::AddGlobalRef"],{vm:h}=n;u=JSON.parse(p.readUtf8String()).map(m=>{let y=m.loader;return m.loader=y!==0?_(h,f,ptr(y)):null,m})}finally{Ce.dealloc(p)}});return u}constructor(e){this.handle=e}has(e){return Ce.has(this.handle,Memory.allocUtf8String(e))!==0}find(e){return Ce.find(this.handle,Memory.allocUtf8String(e)).readUtf8String()}list(){let e=Ce.list(this.handle);try{return JSON.parse(e.readUtf8String())}finally{Ce.dealloc(e)}}};function ms(t){Ce===null&&(Ce=Xp(t),gs=Qp(Ce,t.vm))}function Xp(t){let e=Vt(),{jvmti:n=null}=e,{pointerSize:r}=Process,o=8,i=r,s=7*r,c=10*4+5*r,a=o+i+s+c,d=Memory.alloc(a),u=d.add(o),f=u.add(i),{getDeclaredMethods:p,getDeclaredFields:_}=t.javaLangClass(),h=t.javaLangReflectMethod(),m=t.javaLangReflectField(),y=f;[n!==null?n:NULL,p,_,h.getName,h.getModifiers,m.getName,m.getModifiers].forEach(A=>{y=y.writePointer(A).add(r)});let v=f.add(s),{vm:w}=t;if(e.flavor==="art"){let A;if(n!==null)A=[0,0,0,0];else{let O=zr(w).offset;A=[O.ifields,O.methods,O.sfields,O.copiedMethodsOffset]}let x=ve(w),S=Tn(w),C=v;[1,...A,x.size,x.offset.accessFlags,S.size,S.offset.accessFlags,4294967295].forEach(O=>{C=C.writeUInt(O).add(4)}),[e.artClassLinker.address,e["art::ClassLinker::VisitClasses"],e["art::mirror::Class::GetDescriptor"],e["art::ArtMethod::PrettyMethod"],Process.getModuleByName("libc.so").getExportByName("free")].forEach((O,I)=>{O===void 0&&(O=NULL),C=C.writePointer(O).add(r)})}let N=new CModule(qp,{lock:d,models:u,java_api:f,art_api:v}),M={exceptions:"propagate"},P={exceptions:"propagate",scheduling:"exclusive"};return{handle:N,new:new NativeFunction(N.model_new,"pointer",["pointer","pointer","pointer"],M),has:new NativeFunction(N.model_has,"bool",["pointer","pointer"],P),find:new NativeFunction(N.model_find,"pointer",["pointer","pointer"],P),list:new NativeFunction(N.model_list,"pointer",["pointer"],P),enumerateMethodsArt:new NativeFunction(N.enumerate_methods_art,"pointer",["pointer","pointer","bool","bool","bool"],M),enumerateMethodsJvm:new NativeFunction(N.enumerate_methods_jvm,"pointer",["pointer","pointer","bool","bool","bool","pointer"],M),dealloc:new NativeFunction(N.dealloc,"void",["pointer"],P)}}function Qp(t,e){let n=Vt();if(n.flavor!=="art")return ef;let r=n["art::JavaVMExt::DecodeGlobal"];return function(o,i,s){let c;return Ie(e,i,a=>{let l=r(e,a,o);c=s(l)}),c}}function ef(t,e,n){return n(NULL)}function yt(t){return t?1:0}var $t=class{constructor(e,n){this.items=new Map,this.capacity=e,this.destroy=n}dispose(e){let{items:n,destroy:r}=this;n.forEach(o=>{r(o,e)}),n.clear()}get(e){let{items:n}=this,r=n.get(e);return r!==void 0&&(n.delete(e),n.set(e,r)),r}set(e,n,r){let{items:o}=this,i=o.get(e);if(i!==void 0)o.delete(e),this.destroy(i,r);else if(o.size===this.capacity){let s=o.keys().next().value,c=o.get(s);o.delete(s),this.destroy(c,r)}o.set(e,n)}};var Bt=1,ao=256,ys=65536,tf=305419896,bs=32,Es=12,vs=8,Ss=8,ws=4,Ts=4,Ns=12,nf=0,rf=1,of=2,sf=3,af=4,cf=5,lf=6,df=4096,uf=4097,pf=4099,ff=8192,hf=8193,_f=8194,mf=8195,gf=8196,yf=8198,bf=24,Ef=28,vf=2,Sf=24,Is=g.from([3,0,7,14,0]),io="Ldalvik/annotation/Throws;",wf=g.from([0]);function Tf(t){let e=new co,n=Object.assign({},t);return e.addClass(n),e.build()}var co=class{constructor(){this.classes=[]}addClass(e){this.classes.push(e)}build(){let e=Cf(this.classes),{classes:n,interfaces:r,fields:o,methods:i,protos:s,parameters:c,annotationDirectories:a,annotationSets:l,throwsAnnotations:d,types:u,strings:f}=e,p=0,_=0,h=8,m=12,y=20,v=112;p+=v;let w=p,N=f.length*Ts;p+=N;let M=p,P=u.length*ws;p+=P;let A=p,x=s.length*Es;p+=x;let S=p,C=o.length*vs;p+=C;let O=p,I=i.length*Ss;p+=I;let j=p,U=n.length*bs;p+=U;let V=p,D=l.map(k=>{let F=p;return k.offset=F,p+=4+k.items.length*4,F}),z=n.reduce((k,F)=>(F.classData.constructorMethods.forEach(Z=>{let[,q,K]=Z;(q&ao)===0&&K>=0&&(Z.push(p),k.push({offset:p,superConstructor:K}),p+=Sf)}),k),[]);a.forEach(k=>{k.offset=p,p+=16+k.methods.length*8});let re=r.map(k=>{p=so(p,4);let F=p;return k.offset=F,p+=4+2*k.types.length,F}),ae=c.map(k=>{p=so(p,4);let F=p;return k.offset=F,p+=4+2*k.types.length,F}),pe=[],te=f.map(k=>{let F=p,$=g.from(Se(k.length)),Z=g.from(k,"utf8"),q=g.concat([$,Z,wf]);return pe.push(q),p+=q.length,F}),de=z.map(k=>{let F=p;return p+=Is.length,F}),ne=d.map(k=>{let F=If(k);return k.offset=p,p+=F.length,F}),ce=n.map((k,F)=>{k.classData.offset=p;let $=Nf(k);return p+=$.length,$}),Me=0,It=0;p=so(p,4);let W=p,Ee=r.length+c.length,De=4+(o.length>0?1:0)+2+l.length+z.length+a.length+(Ee>0?1:0)+1+de.length+d.length+n.length+1,Ye=4+De*Ns;p+=Ye;let ze=p-V,pt=p,L=g.alloc(pt);L.write(`dex
035`),L.writeUInt32LE(pt,32),L.writeUInt32LE(v,36),L.writeUInt32LE(tf,40),L.writeUInt32LE(Me,44),L.writeUInt32LE(It,48),L.writeUInt32LE(W,52),L.writeUInt32LE(f.length,56),L.writeUInt32LE(w,60),L.writeUInt32LE(u.length,64),L.writeUInt32LE(M,68),L.writeUInt32LE(s.length,72),L.writeUInt32LE(A,76),L.writeUInt32LE(o.length,80),L.writeUInt32LE(o.length>0?S:0,84),L.writeUInt32LE(i.length,88),L.writeUInt32LE(O,92),L.writeUInt32LE(n.length,96),L.writeUInt32LE(j,100),L.writeUInt32LE(ze,104),L.writeUInt32LE(V,108),te.forEach((k,F)=>{L.writeUInt32LE(k,w+F*Ts)}),u.forEach((k,F)=>{L.writeUInt32LE(k,M+F*ws)}),s.forEach((k,F)=>{let[$,Z,q]=k,K=A+F*Es;L.writeUInt32LE($,K),L.writeUInt32LE(Z,K+4),L.writeUInt32LE(q!==null?q.offset:0,K+8)}),o.forEach((k,F)=>{let[$,Z,q]=k,K=S+F*vs;L.writeUInt16LE($,K),L.writeUInt16LE(Z,K+2),L.writeUInt32LE(q,K+4)}),i.forEach((k,F)=>{let[$,Z,q]=k,K=O+F*Ss;L.writeUInt16LE($,K),L.writeUInt16LE(Z,K+2),L.writeUInt32LE(q,K+4)}),n.forEach((k,F)=>{let{interfaces:$,annotationsDirectory:Z}=k,q=$!==null?$.offset:0,K=Z!==null?Z.offset:0,Ct=0,Te=j+F*bs;L.writeUInt32LE(k.index,Te),L.writeUInt32LE(k.accessFlags,Te+4),L.writeUInt32LE(k.superClassIndex,Te+8),L.writeUInt32LE(q,Te+12),L.writeUInt32LE(k.sourceFileIndex,Te+16),L.writeUInt32LE(K,Te+20),L.writeUInt32LE(k.classData.offset,Te+24),L.writeUInt32LE(Ct,Te+28)}),l.forEach((k,F)=>{let{items:$}=k,Z=D[F];L.writeUInt32LE($.length,Z),$.forEach((q,K)=>{L.writeUInt32LE(q.offset,Z+4+K*4)})}),z.forEach((k,F)=>{let{offset:$,superConstructor:Z}=k,q=1,K=1,Ct=1,Te=0,sn=4;L.writeUInt16LE(q,$),L.writeUInt16LE(K,$+2),L.writeUInt16LE(Ct,$+4),L.writeUInt16LE(Te,$+6),L.writeUInt32LE(de[F],$+8),L.writeUInt32LE(sn,$+12),L.writeUInt16LE(4208,$+16),L.writeUInt16LE(Z,$+18),L.writeUInt16LE(0,$+20),L.writeUInt16LE(14,$+22)}),a.forEach(k=>{let F=k.offset,$=0,Z=0,q=k.methods.length,K=0;L.writeUInt32LE($,F),L.writeUInt32LE(Z,F+4),L.writeUInt32LE(q,F+8),L.writeUInt32LE(K,F+12),k.methods.forEach((Ct,Te)=>{let sn=F+16+Te*8,[tc,nc]=Ct;L.writeUInt32LE(tc,sn),L.writeUInt32LE(nc.offset,sn+4)})}),r.forEach((k,F)=>{let $=re[F];L.writeUInt32LE(k.types.length,$),k.types.forEach((Z,q)=>{L.writeUInt16LE(Z,$+4+q*2)})}),c.forEach((k,F)=>{let $=ae[F];L.writeUInt32LE(k.types.length,$),k.types.forEach((Z,q)=>{L.writeUInt16LE(Z,$+4+q*2)})}),pe.forEach((k,F)=>{k.copy(L,te[F])}),de.forEach(k=>{Is.copy(L,k)}),ne.forEach((k,F)=>{k.copy(L,d[F].offset)}),ce.forEach((k,F)=>{k.copy(L,n[F].classData.offset)}),L.writeUInt32LE(De,W);let fe=[[nf,1,_],[rf,f.length,w],[of,u.length,M],[sf,s.length,A]];o.length>0&&fe.push([af,o.length,S]),fe.push([cf,i.length,O]),fe.push([lf,n.length,j]),l.forEach((k,F)=>{fe.push([pf,k.items.length,D[F]])}),z.forEach(k=>{fe.push([hf,1,k.offset])}),a.forEach(k=>{fe.push([yf,1,k.offset])}),Ee>0&&fe.push([uf,Ee,re.concat(ae)[0]]),fe.push([_f,f.length,te[0]]),de.forEach(k=>{fe.push([mf,1,k])}),d.forEach(k=>{fe.push([gf,1,k.offset])}),n.forEach(k=>{fe.push([ff,1,k.classData.offset])}),fe.push([df,1,W]),fe.forEach((k,F)=>{let[$,Z,q]=k,K=W+4+F*Ns;L.writeUInt16LE($,K),L.writeUInt32LE(Z,K+4),L.writeUInt32LE(q,K+8)});let di=new Checksum("sha1");return di.update(L.slice(m+y)),g.from(di.getDigest()).copy(L,m),L.writeUInt32LE(Rf(L,m),h),L}};function Nf(t){let{instanceFields:e,constructorMethods:n,virtualMethods:r}=t.classData;return g.from([0].concat(Se(e.length)).concat(Se(n.length)).concat(Se(r.length)).concat(e.reduce((i,[s,c])=>i.concat(Se(s)).concat(Se(c)),[])).concat(n.reduce((i,[s,c,,a])=>i.concat(Se(s)).concat(Se(c)).concat(Se(a||0)),[])).concat(r.reduce((i,[s,c])=>i.concat(Se(s)).concat(Se(c)).concat([0]),[])))}function If(t){let{thrownTypes:e}=t;return g.from([vf].concat(Se(t.type)).concat([1]).concat(Se(t.value)).concat([Ef,e.length]).concat(e.reduce((n,r)=>(n.push(bf,r),n),[])))}function Cf(t){let e=new Set,n=new Set,r={},o=[],i=[],s={},c=new Set,a=new Set;t.forEach(I=>{let{name:j,superClass:U,sourceFileName:V}=I;e.add("this"),e.add(j),n.add(j),e.add(U),n.add(U),e.add(V),I.interfaces.forEach(D=>{e.add(D),n.add(D)}),I.fields.forEach(D=>{let[z,re]=D;e.add(z),e.add(re),n.add(re),o.push([I.name,re,z])}),I.methods.some(([D])=>D==="<init>")||(I.methods.unshift(["<init>","V",[]]),c.add(j)),I.methods.forEach(D=>{let[z,re,ae,pe=[],te]=D;e.add(z);let de=l(re,ae),ne=null;if(pe.length>0){let ce=pe.slice();ce.sort(),ne=ce.join("|");let Me=s[ne];Me===void 0&&(Me={id:ne,types:ce},s[ne]=Me),e.add(io),n.add(io),pe.forEach(It=>{e.add(It),n.add(It)}),e.add("value")}if(i.push([I.name,de,z,ne,te]),z==="<init>"){a.add(j+"|"+de);let ce=U+"|"+de;c.has(j)&&!a.has(ce)&&(i.push([U,de,z,null,0]),a.add(ce))}})});function l(I,j){let U=[I].concat(j),V=U.join("|");if(r[V]!==void 0)return V;e.add(I),n.add(I),j.forEach(z=>{e.add(z),n.add(z)});let D=U.map(kf).join("");return e.add(D),r[V]=[V,D,I,j],V}let d=Array.from(e);d.sort();let u=d.reduce((I,j,U)=>(I[j]=U,I),{}),f=Array.from(n).map(I=>u[I]);f.sort(Cs);let p=f.reduce((I,j,U)=>(I[d[j]]=U,I),{}),_=Object.keys(r).map(I=>r[I]);_.sort(xf);let h={},m=_.map(I=>{let[,j,U,V]=I,D;if(V.length>0){let z=V.join("|");D=h[z],D===void 0&&(D={types:V.map(re=>p[re]),offset:-1},h[z]=D)}else D=null;return[u[j],p[U],D]}),y=_.reduce((I,j,U)=>{let[V]=j;return I[V]=U,I},{}),v=Object.keys(h).map(I=>h[I]),w=o.map(I=>{let[j,U,V]=I;return[p[j],p[U],u[V]]});w.sort(Lf);let N=i.map(I=>{let[j,U,V,D,z]=I;return[p[j],y[U],u[V],D,z]});N.sort(Mf);let M=Object.keys(s).map(I=>s[I]).map(I=>({id:I.id,type:p[io],value:u.value,thrownTypes:I.types.map(j=>p[j]),offset:-1})),P=M.map(I=>({id:I.id,items:[I],offset:-1})),A=P.reduce((I,j,U)=>(I[j.id]=U,I),{}),x={},S=[],C=t.map(I=>{let j=p[I.name],U=Bt,V=p[I.superClass],D,z=I.interfaces.map(W=>p[W]);if(z.length>0){z.sort(Cs);let W=z.join("|");D=x[W],D===void 0&&(D={types:z,offset:-1},x[W]=D)}else D=null;let re=u[I.sourceFileName],ae=N.reduce((W,Ee,De)=>{let[Ye,ze,pt,L,fe]=Ee;return Ye===j&&W.push([De,pt,L,ze,fe]),W},[]),pe=null,te=ae.filter(([,,W])=>W!==null).map(([W,,Ee])=>[W,P[A[Ee]]]);te.length>0&&(pe={methods:te,offset:-1},S.push(pe));let de=w.reduce((W,Ee,De)=>{let[Ye]=Ee;return Ye===j&&W.push([De>0?1:0,Bt]),W},[]),ne=u["<init>"],ce=ae.filter(([,W])=>W===ne).map(([W,,,Ee])=>{if(c.has(I.name)){let De=-1,Ye=N.length;for(let ze=0;ze!==Ye;ze++){let[pt,L,fe]=N[ze];if(pt===V&&fe===ne&&L===Ee){De=ze;break}}return[W,Bt|ys,De]}else return[W,Bt|ys|ao,-1]}),Me=Af(ae.filter(([,W])=>W!==ne).map(([W,,,,Ee])=>[W,Ee|Bt|ao]));return{index:j,accessFlags:U,superClassIndex:V,interfaces:D,sourceFileIndex:re,annotationsDirectory:pe,classData:{instanceFields:de,constructorMethods:ce,virtualMethods:Me,offset:-1}}}),O=Object.keys(x).map(I=>x[I]);return{classes:C,interfaces:O,fields:w,methods:N,protos:m,parameters:v,annotationDirectories:S,annotationSets:P,throwsAnnotations:M,types:f,strings:d}}function Af(t){let e=0;return t.map(([n,r],o)=>{let i;return o===0?i=[n,r]:i=[n-e,r],e=n,i})}function Cs(t,e){return t-e}function xf(t,e){let[,,n,r]=t,[,,o,i]=e;if(n<o)return-1;if(n>o)return 1;let s=r.join("|"),c=i.join("|");return s<c?-1:s>c?1:0}function Lf(t,e){let[n,r,o]=t,[i,s,c]=e;return n!==i?n-i:o!==c?o-c:r-s}function Mf(t,e){let[n,r,o]=t,[i,s,c]=e;return n!==i?n-i:o!==c?o-c:r-s}function kf(t){let e=t[0];return e==="L"||e==="["?"L":t}function Se(t){if(t<=127)return[t];let e=[],n=!1;do{let r=t&127;t>>=7,n=t!==0,n&&(r|=128),e.push(r)}while(n);return e}function so(t,e){let n=t%e;return n===0?t:t+e-n}function Rf(t,e){let n=1,r=0,o=t.length;for(let i=e;i<o;i++)n=(n+t[i])%65521,r=(r+n)%65521;return(r<<16|n)>>>0}var As=Tf;var Of=1,lo=null,xs=null;function Ls(t){lo=t}function uo(t,e,n){let r=bt(t);return r===null&&(t.indexOf("[")===0?r=po(t,e,n):(t[0]==="L"&&t[t.length-1]===";"&&(t=t.substring(1,t.length-1)),r=jf(t,e,n))),Object.assign({className:t},r)}var Ms={boolean:{name:"Z",type:"uint8",size:1,byteSize:1,defaultValue:!1,isCompatible(t){return typeof t=="boolean"},fromJni(t){return!!t},toJni(t){return t?1:0},read(t){return t.readU8()},write(t,e){t.writeU8(e)},toString(){return this.name}},byte:{name:"B",type:"int8",size:1,byteSize:1,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-128&&t<=127},fromJni:Ae,toJni:Ae,read(t){return t.readS8()},write(t,e){t.writeS8(e)},toString(){return this.name}},char:{name:"C",type:"uint16",size:1,byteSize:2,defaultValue:0,isCompatible(t){if(typeof t!="string"||t.length!==1)return!1;let e=t.charCodeAt(0);return e>=0&&e<=65535},fromJni(t){return String.fromCharCode(t)},toJni(t){return t.charCodeAt(0)},read(t){return t.readU16()},write(t,e){t.writeU16(e)},toString(){return this.name}},short:{name:"S",type:"int16",size:1,byteSize:2,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-32768&&t<=32767},fromJni:Ae,toJni:Ae,read(t){return t.readS16()},write(t,e){t.writeS16(e)},toString(){return this.name}},int:{name:"I",type:"int32",size:1,byteSize:4,defaultValue:0,isCompatible(t){return Number.isInteger(t)&&t>=-2147483648&&t<=2147483647},fromJni:Ae,toJni:Ae,read(t){return t.readS32()},write(t,e){t.writeS32(e)},toString(){return this.name}},long:{name:"J",type:"int64",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"||t instanceof Int64},fromJni:Ae,toJni:Ae,read(t){return t.readS64()},write(t,e){t.writeS64(e)},toString(){return this.name}},float:{name:"F",type:"float",size:1,byteSize:4,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ae,toJni:Ae,read(t){return t.readFloat()},write(t,e){t.writeFloat(e)},toString(){return this.name}},double:{name:"D",type:"double",size:2,byteSize:8,defaultValue:0,isCompatible(t){return typeof t=="number"},fromJni:Ae,toJni:Ae,read(t){return t.readDouble()},write(t,e){t.writeDouble(e)},toString(){return this.name}},void:{name:"V",type:"void",size:0,byteSize:0,defaultValue:void 0,isCompatible(t){return t===void 0},fromJni(){},toJni(){return NULL},toString(){return this.name}}},Pf=new Set(Object.values(Ms).map(t=>t.name));function bt(t){let e=Ms[t];return e!==void 0?e:null}function jf(t,e,n){let r=n._types[e?1:0],o=r[t];return o!==void 0||(t==="java.lang.Object"?o=Ff(n):o=Df(t,e,n),r[t]=o),o}function Ff(t){return{name:"Ljava/lang/Object;",type:"pointer",size:1,defaultValue:NULL,isCompatible(e){return e===null?!0:e===void 0?!1:e.$h instanceof NativePointer?!0:typeof e=="string"},fromJni(e,n,r){return e.isNull()?null:t.cast(e,t.use("java.lang.Object"),r)},toJni(e,n){return e===null?NULL:typeof e=="string"?n.newStringUtf(e):e.$h}}}function Df(t,e,n){let r=null,o=null,i=null;function s(){return r===null&&(r=n.use(t).class),r}function c(l){let d=s();return o===null&&(o=d.isInstance.overload("java.lang.Object")),o.call(d,l)}function a(){if(i===null){let l=s();i=n.use("java.lang.String").class.isAssignableFrom(l)}return i}return{name:rt(t),type:"pointer",size:1,defaultValue:NULL,isCompatible(l){return l===null?!0:l===void 0?!1:l.$h instanceof NativePointer?c(l):typeof l=="string"&&a()},fromJni(l,d,u){return l.isNull()?null:a()&&e?d.stringFromJni(l):n.cast(l,n.use(t),u)},toJni(l,d){return l===null?NULL:typeof l=="string"?d.newStringUtf(l):l.$h},toString(){return this.name}}}var Uf=[["Z","boolean"],["B","byte"],["C","char"],["D","double"],["F","float"],["I","int"],["J","long"],["S","short"]].reduce((t,[e,n])=>(t["["+e]=Vf("["+e,n),t),{});function Vf(t,e){let n=b.prototype,r=Jf(e),o={typeName:e,newArray:n["new"+r+"Array"],setRegion:n["set"+r+"ArrayRegion"],getElements:n["get"+r+"ArrayElements"],releaseElements:n["release"+r+"ArrayElements"]};return{name:t,type:"pointer",size:1,defaultValue:NULL,isCompatible(i){return Gf(i,e)},fromJni(i,s,c){return Bf(i,o,s,c)},toJni(i,s){return zf(i,o,s)}}}function po(t,e,n){let r=Uf[t];if(r!==void 0)return r;if(t.indexOf("[")!==0)throw new Error("Unsupported type: "+t);let o=t.substring(1),i=uo(o,e,n),s=0,c=o.length;for(;s!==c&&o[s]==="[";)s++;o=o.substring(s),o[0]==="L"&&o[o.length-1]===";"&&(o=o.substring(1,o.length-1));let a=o.replace(/\./g,"/");Pf.has(a)?a="[".repeat(s)+a:a="[".repeat(s)+"L"+a+";";let l="["+a;return o="[".repeat(s)+o,{name:t.replace(/\./g,"/"),type:"pointer",size:1,defaultValue:NULL,isCompatible(d){return d===null?!0:typeof d!="object"||d.length===void 0?!1:d.every(function(u){return i.isCompatible(u)})},fromJni(d,u,f){if(d.isNull())return null;let p=[],_=u.getArrayLength(d);for(let h=0;h!==_;h++){let m=u.getObjectArrayElement(d,h);try{p.push(i.fromJni(m,u))}finally{u.deleteLocalRef(m)}}try{p.$w=n.cast(d,n.use(l),f)}catch{n.use("java.lang.reflect.Array").newInstance(n.use(o).class,0),p.$w=n.cast(d,n.use(l),f)}return p.$dispose=$f,p},toJni(d,u){if(d===null)return NULL;if(!(d instanceof Array))throw new Error("Expected an array");let f=d.$w;if(f!==void 0)return f.$h;let p=d.length,h=n.use(o).$borrowClassHandle(u);try{let m=u.newObjectArray(p,h.value,NULL);u.throwIfExceptionPending();for(let y=0;y!==p;y++){let v=i.toJni(d[y],u);try{u.setObjectArrayElement(m,y,v)}finally{i.type==="pointer"&&u.getObjectRefType(v)===Of&&u.deleteLocalRef(v)}u.throwIfExceptionPending()}return m}finally{h.unref(u)}}}}function $f(){let t=this.length;for(let e=0;e!==t;e++){let n=this[e];if(n===null)continue;let r=n.$dispose;if(r===void 0)break;r.call(n)}this.$w.$dispose()}function Bf(t,e,n,r){if(t.isNull())return null;let o=bt(e.typeName),i=n.getArrayLength(t);return new An(t,e,o,i,n,r)}function zf(t,e,n){if(t===null)return NULL;let r=t.$h;if(r!==void 0)return r;let o=t.length,i=bt(e.typeName),s=e.newArray.call(n,o);if(s.isNull())throw new Error("Unable to construct array");if(o>0){let c=i.byteSize,a=i.write,l=i.toJni,d=Memory.alloc(o*i.byteSize);for(let u=0;u!==o;u++)a(d.add(u*c),l(t[u]));e.setRegion.call(n,s,0,o,d),n.throwIfExceptionPending()}return s}function Gf(t,e){if(t===null)return!0;if(t instanceof An)return t.$s.typeName===e;if(!(typeof t=="object"&&t.length!==void 0))return!1;let r=bt(e);return Array.prototype.every.call(t,o=>r.isCompatible(o))}function An(t,e,n,r,o,i=!0){if(i){let s=o.newGlobalRef(t);this.$h=s,this.$r=Script.bindWeak(this,o.vm.makeHandleDestructor(s))}else this.$h=t,this.$r=null;return this.$s=e,this.$t=n,this.length=r,new Proxy(this,xs)}xs={has(t,e){return e in t?!0:t.tryParseIndex(e)!==null},get(t,e,n){let r=t.tryParseIndex(e);return r===null?t[e]:t.readElement(r)},set(t,e,n,r){let o=t.tryParseIndex(e);return o===null?(t[e]=n,!0):(t.writeElement(o,n),!0)},ownKeys(t){let e=[],{length:n}=t;for(let r=0;r!==n;r++){let o=r.toString();e.push(o)}return e.push("length"),e},getOwnPropertyDescriptor(t,e){return t.tryParseIndex(e)!==null?{writable:!0,configurable:!0,enumerable:!0}:Object.getOwnPropertyDescriptor(t,e)}};Object.defineProperties(An.prototype,{$dispose:{enumerable:!0,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t))}},$clone:{value(t){return new An(this.$h,this.$s,this.$t,this.length,t)}},tryParseIndex:{value(t){if(typeof t=="symbol")return null;let e=parseInt(t);return isNaN(e)||e<0||e>=this.length?null:e}},readElement:{value(t){return this.withElements(e=>{let n=this.$t;return n.fromJni(n.read(e.add(t*n.byteSize)))})}},writeElement:{value(t,e){let{$h:n,$s:r,$t:o}=this,i=lo.getEnv(),s=Memory.alloc(o.byteSize);o.write(s,o.toJni(e)),r.setRegion.call(i,n,t,1,s)}},withElements:{value(t){let{$h:e,$s:n}=this,r=lo.getEnv(),o=n.getElements.call(r,e);if(o.isNull())throw new Error("Unable to get array elements");try{return t(o)}finally{n.releaseElements.call(r,e,o)}}},toJSON:{value(){let{length:t,$t:e}=this,{byteSize:n,fromJni:r,read:o}=e;return this.withElements(i=>{let s=[];for(let c=0;c!==t;c++){let a=r(o(i.add(c*n)));s.push(a)}return s})}},toString:{value(){return this.toJSON().toString()}}});function rt(t){return"L"+t.replace(/\./g,"/")+";"}function Jf(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ae(t){return t}var Hf=4,{ensureClassInitialized:ks,makeMethodMangler:Ds}=In,Wf=8,_o=1,Gt=2,Be=3,fo=1,mo=2,xn=1,Us=2,Rs=Symbol("PENDING_USE"),Os="/data/local/tmp",{getCurrentThreadId:Mn,pointerSize:zt}=Process,ge={state:"empty",factories:[],loaders:null,Integer:null},H=null,X=null,Vs=null,$s=null,Bs=null,zs=null,Gs=null,Ps=null,ho=null,vt=new Map,Je=class t{static _initialize(e,n){H=e,X=n,Vs=n.flavor==="art",n.flavor==="jvm"&&(ks=us,Ds=fs)}static _disposeAll(e){ge.factories.forEach(n=>{n._dispose(e)})}static get(e){let n=fh(),r=n.factories[0];if(e===null)return r;let o=n.loaders.get(e);if(o!==null){let s=r.cast(o,n.Integer);return n.factories[s.intValue()]}let i=new t;return i.loader=e,i.cacheDir=r.cacheDir,bo(i,e),i}constructor(){this.cacheDir=Os,this.codeCacheDir=Os+"/dalvik-cache",this.tempFileNaming={prefix:"frida",suffix:""},this._classes={},this._classHandles=new $t(10,Kf),this._patchedMethods=new Set,this._loader=null,this._types=[{},{}],ge.factories.push(this)}_dispose(e){Array.from(this._patchedMethods).forEach(n=>{n.implementation=null}),this._patchedMethods.clear(),Kr(),this._classHandles.dispose(e),this._classes={}}get loader(){return this._loader}set loader(e){let n=this._loader===null&&e!==null;this._loader=e,n&&ge.state==="ready"&&this===ge.factories[0]&&bo(this,e)}use(e,n={}){let r=n.cache!=="skip",o=r?this._getUsedClass(e):void 0;if(o===void 0)try{let i=H.getEnv(),{_loader:s}=this,c=s!==null?Yf(e,s,i):qf(e);o=this._make(e,c,i)}finally{r&&this._setUsedClass(e,o)}return o}_getUsedClass(e){let n;for(;(n=this._classes[e])===Rs;)Thread.sleep(.05);return n===void 0&&(this._classes[e]=Rs),n}_setUsedClass(e,n){n!==void 0?this._classes[e]=n:delete this._classes[e]}_make(e,n,r){let o=Zf(),i=Object.create(vo.prototype,{[Symbol.for("n")]:{value:e},$n:{get(){return this[Symbol.for("n")]}},[Symbol.for("C")]:{value:o},$C:{get(){return this[Symbol.for("C")]}},[Symbol.for("w")]:{value:null,writable:!0},$w:{get(){return this[Symbol.for("w")]},set(a){this[Symbol.for("w")]=a}},[Symbol.for("_s")]:{writable:!0},$_s:{get(){return this[Symbol.for("_s")]},set(a){this[Symbol.for("_s")]=a}},[Symbol.for("c")]:{value:[null]},$c:{get(){return this[Symbol.for("c")]}},[Symbol.for("m")]:{value:new Map},$m:{get(){return this[Symbol.for("m")]}},[Symbol.for("l")]:{value:null,writable:!0},$l:{get(){return this[Symbol.for("l")]},set(a){this[Symbol.for("l")]=a}},[Symbol.for("gch")]:{value:n},$gch:{get(){return this[Symbol.for("gch")]}},[Symbol.for("f")]:{value:this},$f:{get(){return this[Symbol.for("f")]}}});o.prototype=i;let s=new o(null);i[Symbol.for("w")]=s,i.$w=s;let c=s.$borrowClassHandle(r);try{let a=c.value;ks(r,a),i.$l=nt.build(a,r)}finally{c.unref(r)}return s}retain(e){let n=H.getEnv();return e.$clone(n)}cast(e,n,r){let o=H.getEnv(),i=e.$h;i===void 0&&(i=e);let s=n.$borrowClassHandle(o);try{if(!o.isInstanceOf(i,s.value))throw new Error(`Cast from '${o.getObjectClassName(i)}' to '${n.$n}' isn't possible`)}finally{s.unref(o)}let c=n.$C;return new c(i,xn,o,r)}wrap(e,n,r){let o=n.$C,i=new o(e,xn,r,!1);return i.$r=Script.bindWeak(i,H.makeHandleDestructor(e)),i}array(e,n){let r=H.getEnv(),o=bt(e);o!==null&&(e=o.name);let i=po("["+e,!1,this),s=i.toJni(n,r);return i.fromJni(s,r,!0)}registerClass(e){let n=H.getEnv(),r=[];try{let o=this.use("java.lang.Class"),i=n.javaLangReflectMethod(),s=n.vaMethod("pointer",[]),c=e.name,a=e.implements||[],l=e.superClass||this.use("java.lang.Object"),d=[],u=[],f={name:rt(c),sourceFileName:_h(c),superClass:rt(l.$n),interfaces:a.map(S=>rt(S.$n)),fields:d,methods:u},p=a.slice();a.forEach(S=>{Array.prototype.slice.call(S.class.getInterfaces()).forEach(C=>{let O=this.cast(C,o).getCanonicalName();p.push(this.use(O))})});let _=e.fields||{};Object.getOwnPropertyNames(_).forEach(S=>{let C=this._getType(_[S]);d.push([S,C.name])});let h={},m={};p.forEach(S=>{let C=S.$borrowClassHandle(n);r.push(C);let O=C.value;S.$ownMembers.filter(I=>S[I].overloads!==void 0).forEach(I=>{let j=S[I],U=j.overloads,V=U.map(D=>js(I,D.returnType,D.argumentTypes));h[I]=[j,V,O],U.forEach((D,z)=>{let re=V[z];m[re]=[D,O]})})});let y=e.methods||{},w=Object.keys(y).reduce((S,C)=>{let O=y[C],I=C==="$init"?"<init>":C;return O instanceof Array?S.push(...O.map(j=>[I,j])):S.push([I,O]),S},[]),N=[];w.forEach(([S,C])=>{let O=Be,I,j,U=[],V;if(typeof C=="function"){let ae=h[S];if(ae!==void 0&&Array.isArray(ae)){let[pe,te,de]=ae;if(te.length>1)throw new Error(`More than one overload matching '${S}': signature must be specified`);delete m[te[0]];let ne=pe.overloads[0];O=ne.type,I=ne.returnType,j=ne.argumentTypes,V=C;let ce=n.toReflectedMethod(de,ne.handle,0),Me=s(n.handle,ce,i.getGenericExceptionTypes);U=Eo(n,Me).map(rt),n.deleteLocalRef(Me),n.deleteLocalRef(ce)}else I=this._getType("void"),j=[],V=C}else{if(C.isStatic&&(O=Gt),I=this._getType(C.returnType||"void"),j=(C.argumentTypes||[]).map(te=>this._getType(te)),V=C.implementation,typeof V!="function")throw new Error("Expected a function implementation for method: "+S);let ae=js(S,I,j),pe=m[ae];if(pe!==void 0){let[te,de]=pe;delete m[ae],O=te.type,I=te.returnType,j=te.argumentTypes;let ne=n.toReflectedMethod(de,te.handle,0),ce=s(n.handle,ne,i.getGenericExceptionTypes);U=Eo(n,ce).map(rt),n.deleteLocalRef(ce),n.deleteLocalRef(ne)}}let D=I.name,z=j.map(ae=>ae.name),re="("+z.join("")+")"+D;u.push([S,D,z,U,O===Gt?Wf:0]),N.push([S,re,O,I,j,V])});let M=Object.keys(m);if(M.length>0)throw new Error("Missing implementation for: "+M.join(", "));let P=Ln.fromBuffer(As(f),this);try{P.load()}finally{P.file.delete()}let A=this.use(e.name),x=w.length;if(x>0){let S=3*zt,C=Memory.alloc(x*S),O=[],I=[];N.forEach(([V,D,z,re,ae,pe],te)=>{let de=Memory.allocUtf8String(V),ne=Memory.allocUtf8String(D),ce=Js(V,A,z,re,ae,pe);C.add(te*S).writePointer(de),C.add(te*S+zt).writePointer(ne),C.add(te*S+2*zt).writePointer(ce),I.push(de,ne),O.push(ce)});let j=A.$borrowClassHandle(n);r.push(j);let U=j.value;n.registerNatives(U,C,x),n.throwIfExceptionPending(),A.$nativeMethods=O}return A}finally{r.forEach(o=>{o.unref(n)})}}choose(e,n){let r=H.getEnv(),{flavor:o}=X;if(o==="jvm")this._chooseObjectsJvm(e,r,n);else if(o==="art"){let i=X["art::gc::Heap::VisitObjects"]===void 0;if(i&&X["art::gc::Heap::GetInstances"]===void 0)return this._chooseObjectsJvm(e,r,n);Ie(H,r,s=>{i?this._chooseObjectsArtPreA12(e,r,s,n):this._chooseObjectsArtLegacy(e,r,s,n)})}else this._chooseObjectsDalvik(e,r,n)}_chooseObjectsJvm(e,n,r){let o=this.use(e),{jvmti:i}=X,s=1,c=3,a=o.$borrowClassHandle(n),l=int64(a.value.toString());try{let d=new NativeCallback((y,v,w,N)=>(w.writeS64(l),s),"int",["int64","int64","pointer","pointer"]);i.iterateOverInstancesOfClass(a.value,c,d,a.value);let u=Memory.alloc(8);u.writeS64(l);let f=Memory.alloc(Hf),p=Memory.alloc(zt);i.getObjectsWithTags(1,u,f,p,NULL);let _=f.readS32(),h=p.readPointer(),m=[];for(let y=0;y!==_;y++)m.push(h.add(y*zt).readPointer());i.deallocate(h);try{for(let y of m){let v=this.cast(y,o);if(r.onMatch(v)==="stop")break}r.onComplete()}finally{m.forEach(y=>{n.deleteLocalRef(y)})}}finally{a.unref(n)}}_chooseObjectsArtPreA12(e,n,r,o){let i=this.use(e),s=Ft.$new(r,H),c,a=i.$borrowClassHandle(n);try{let f=X["art::JavaVMExt::DecodeGlobal"](X.vm,r,a.value);c=s.newHandle(f)}finally{a.unref(n)}let l=0,d=jt.$new();X["art::gc::Heap::GetInstances"](X.artHeap,s,c,l,d);let u=d.handles.map(f=>n.newGlobalRef(f));d.$delete(),s.$delete();try{for(let f of u){let p=this.cast(f,i);if(o.onMatch(p)==="stop")break}o.onComplete()}finally{u.forEach(f=>{n.deleteGlobalRef(f)})}}_chooseObjectsArtLegacy(e,n,r,o){let i=this.use(e),s=[],c=X["art::JavaVMExt::AddGlobalRef"],a=X.vm,l,d=i.$borrowClassHandle(n);try{l=X["art::JavaVMExt::DecodeGlobal"](a,r,d.value).toInt32()}finally{d.unref(n)}let u=to(l,f=>{s.push(c(a,r,f))});X["art::gc::Heap::VisitObjects"](X.artHeap,u,NULL);try{for(let f of s){let p=this.cast(f,i);if(o.onMatch(p)==="stop")break}}finally{s.forEach(f=>{n.deleteGlobalRef(f)})}o.onComplete()}_chooseObjectsDalvik(e,n,r){let o=this.use(e);if(X.addLocalReference===null){let s=Process.getModuleByName("libdvm.so"),c;switch(Process.arch){case"arm":c="2d e9 f0 41 05 46 15 4e 0c 46 7e 44 11 b3 43 68";break;case"ia32":c="8d 64 24 d4 89 5c 24 1c 89 74 24 20 e8 ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 85 d2";break}Memory.scan(s.base,s.size,c,{onMatch:(a,l)=>{let d;if(Process.arch==="arm")a=a.or(1),d=new NativeFunction(a,"pointer",["pointer","pointer"]);else{let u=Memory.alloc(Process.pageSize);Memory.patchCode(u,16,f=>{let p=new X86Writer(f,{pc:u});p.putMovRegRegOffsetPtr("eax","esp",4),p.putMovRegRegOffsetPtr("edx","esp",8),p.putJmpAddress(a),p.flush()}),d=new NativeFunction(u,"pointer",["pointer","pointer"]),d._thunk=u}return X.addLocalReference=d,H.perform(u=>{i(this,u)}),"stop"},onError(a){},onComplete(){X.addLocalReference===null&&r.onComplete()}})}else i(this,n);function i(s,c){let{DVM_JNI_ENV_OFFSET_SELF:a}=In,l=c.handle.add(a).readPointer(),d,u=o.$borrowClassHandle(c);try{d=X.dvmDecodeIndirectRef(l,u.value)}finally{u.unref(c)}let f=d.toMatchPattern(),p=X.dvmHeapSourceGetBase(),h=X.dvmHeapSourceGetLimit().sub(p).toInt32();Memory.scan(p,h,f,{onMatch:(m,y)=>{X.dvmIsValidObject(m)&&H.perform(v=>{let w=v.handle.add(a).readPointer(),N,M=X.addLocalReference(w,m);try{N=s.cast(M,o)}finally{v.deleteLocalRef(M)}if(r.onMatch(N)==="stop")return"stop"})},onError(m){},onComplete(){r.onComplete()}})}}openClassFile(e){return new Ln(e,null,this)}_getType(e,n=!0){return uo(e,n,this)}};function Zf(){return function(t,e,n,r){return vo.call(this,t,e,n,r)}}function vo(t,e,n,r=!0){if(t!==null)if(r){let o=n.newGlobalRef(t);this.$h=o,this.$r=Script.bindWeak(this,H.makeHandleDestructor(o))}else this.$h=t,this.$r=null;else this.$h=null,this.$r=null;return this.$t=e,new Proxy(this,$s)}$s={has(t,e){return e in t?!0:t.$has(e)},get(t,e,n){if(typeof e!="string"||e.startsWith("$")||e==="class")return t[e];let r=t.$find(e);return r!==null?r(n):t[e]},set(t,e,n,r){return t[e]=n,!0},ownKeys(t){return t.$list()},getOwnPropertyDescriptor(t,e){return Object.prototype.hasOwnProperty.call(t,e)?Object.getOwnPropertyDescriptor(t,e):{writable:!1,configurable:!0,enumerable:!0}}};Object.defineProperties(vo.prototype,{[Symbol.for("new")]:{enumerable:!1,get(){return this.$getCtor("allocAndInit")}},$new:{enumerable:!0,get(){return this[Symbol.for("new")]}},[Symbol.for("alloc")]:{enumerable:!1,value(){let t=H.getEnv(),e=this.$borrowClassHandle(t);try{let n=t.allocObject(e.value);return this.$f.cast(n,this)}finally{e.unref(t)}}},$alloc:{enumerable:!0,get(){return this[Symbol.for("alloc")]}},[Symbol.for("init")]:{enumerable:!1,get(){return this.$getCtor("initOnly")}},$init:{enumerable:!0,get(){return this[Symbol.for("init")]}},[Symbol.for("dispose")]:{enumerable:!1,value(){let t=this.$r;t!==null&&(this.$r=null,Script.unbindWeak(t)),this.$h!==null&&(this.$h=void 0)}},$dispose:{enumerable:!0,get(){return this[Symbol.for("dispose")]}},[Symbol.for("clone")]:{enumerable:!1,value(t){let e=this.$C;return new e(this.$h,this.$t,t)}},$clone:{value(t){return this[Symbol.for("clone")](t)}},[Symbol.for("class")]:{enumerable:!1,get(){let t=H.getEnv(),e=this.$borrowClassHandle(t);try{let n=this.$f;return n.cast(e.value,n.use("java.lang.Class"))}finally{e.unref(t)}}},class:{enumerable:!0,get(){return this[Symbol.for("class")]}},[Symbol.for("className")]:{enumerable:!1,get(){let t=this.$h;return t===null?this.$n:H.getEnv().getObjectClassName(t)}},$className:{enumerable:!0,get(){return this[Symbol.for("className")]}},[Symbol.for("ownMembers")]:{enumerable:!1,get(){return this.$l.list()}},$ownMembers:{enumerable:!0,get(){return this[Symbol.for("ownMembers")]}},[Symbol.for("super")]:{enumerable:!1,get(){let t=H.getEnv(),e=this.$s.$C;return new e(this.$h,Us,t)}},$super:{enumerable:!0,get(){return this[Symbol.for("super")]}},[Symbol.for("s")]:{enumerable:!1,get(){let t=Object.getPrototypeOf(this),e=t.$_s;if(e===void 0){let n=H.getEnv(),r=this.$borrowClassHandle(n);try{let o=n.getSuperclass(r.value);if(o.isNull())e=null;else try{let i=n.getClassName(o),s=t.$f;if(e=s._getUsedClass(i),e===void 0)try{let c=Xf(this);e=s._make(i,c,n)}finally{s._setUsedClass(i,e)}}finally{n.deleteLocalRef(o)}}finally{r.unref(n)}t.$_s=e}return e}},$s:{get(){return this[Symbol.for("s")]}},[Symbol.for("isSameObject")]:{enumerable:!1,value(t){return H.getEnv().isSameObject(t.$h,this.$h)}},$isSameObject:{value(t){return this[Symbol.for("isSameObject")](t)}},[Symbol.for("getCtor")]:{enumerable:!1,value(t){let e=this.$c,n=e[0];if(n===null){let r=H.getEnv(),o=this.$borrowClassHandle(r);try{n=Qf(o.value,this.$w,r),e[0]=n}finally{o.unref(r)}}return n[t]}},$getCtor:{value(t){return this[Symbol.for("getCtor")](t)}},[Symbol.for("borrowClassHandle")]:{enumerable:!1,value(t){let e=this.$n,n=this.$f._classHandles,r=n.get(e);return r===void 0&&(r=new So(this.$gch(t),t),n.set(e,r,t)),r.ref()}},$borrowClassHandle:{value(t){return this[Symbol.for("borrowClassHandle")](t)}},[Symbol.for("copyClassHandle")]:{enumerable:!1,value(t){let e=this.$borrowClassHandle(t);try{return t.newLocalRef(e.value)}finally{e.unref(t)}}},$copyClassHandle:{value(t){return this[Symbol.for("copyClassHandle")](t)}},[Symbol.for("getHandle")]:{enumerable:!1,value(t){let e=this.$h;if(e===void 0)throw new Error("Wrapper is disposed; perhaps it was borrowed from a hook instead of calling Java.retain() to make a long-lived wrapper?");return e}},$getHandle:{value(t){return this[Symbol.for("getHandle")](t)}},[Symbol.for("list")]:{enumerable:!1,value(){let t=this.$s,e=t!==null?t.$list():[],n=this.$l;return Array.from(new Set(e.concat(n.list())))}},$list:{get(){return this[Symbol.for("list")]}},[Symbol.for("has")]:{enumerable:!1,value(t){if(this.$m.has(t)||this.$l.has(t))return!0;let r=this.$s;return!!(r!==null&&r.$has(t))}},$has:{value(t){return this[Symbol.for("has")](t)}},[Symbol.for("find")]:{enumerable:!1,value(t){let e=this.$m,n=e.get(t);if(n!==void 0)return n;let o=this.$l.find(t);if(o!==null){let s=H.getEnv(),c=this.$borrowClassHandle(s);try{n=eh(t,o,c.value,this.$w,s)}finally{c.unref(s)}return e.set(t,n),n}let i=this.$s;return i!==null?i.$find(t):null}},$find:{value(t){return this[Symbol.for("find")](t)}},[Symbol.for("toJSON")]:{enumerable:!1,value(){let t=this.$n;if(this.$h===null)return`<class: ${t}>`;let n=this.$className;return t===n?`<instance: ${t}>`:`<instance: ${t}, $className: ${n}>`}},toJSON:{get(){return this[Symbol.for("toJSON")]}}});function So(t,e){this.value=e.newGlobalRef(t),e.deleteLocalRef(t),this.refs=1}So.prototype.ref=function(){return this.refs++,this};So.prototype.unref=function(t){--this.refs===0&&t.deleteGlobalRef(this.value)};function Kf(t,e){t.unref(e)}function qf(t){let e=t.replace(/\./g,"/");return function(n){let r=Mn();Ws(r);try{return n.findClass(e)}finally{Zs(r)}}}function Yf(t,e,n){return ho===null&&(Ps=n.vaMethod("pointer",["pointer"]),ho=e.loadClass.overload("java.lang.String").handle),n=null,function(r){let o=r.newStringUtf(t),i=Mn();Ws(i);try{let s=Ps(r.handle,e.$h,ho,o);return r.throwIfExceptionPending(),s}finally{Zs(i),r.deleteLocalRef(o)}}}function Xf(t){return function(e){let n=t.$borrowClassHandle(e);try{return e.getSuperclass(n.value)}finally{n.unref(e)}}}function Qf(t,e,n){let{$n:r,$f:o}=e,i=hh(r),s=n.javaLangClass(),c=n.javaLangReflectConstructor(),a=n.vaMethod("pointer",[]),l=n.vaMethod("uint8",[]),d=[],u=[],f=o._getType(r,!1),p=o._getType("void",!1),_=a(n.handle,t,s.getDeclaredConstructors);try{let h=n.getArrayLength(_);if(h!==0)for(let m=0;m!==h;m++){let y,v,w=n.getObjectArrayElement(_,m);try{y=n.fromReflectedMethod(w),v=a(n.handle,w,c.getGenericParameterTypes)}finally{n.deleteLocalRef(w)}let N;try{N=Eo(n,v).map(M=>o._getType(M))}finally{n.deleteLocalRef(v)}d.push(Et(i,e,_o,y,f,N,n)),u.push(Et(i,e,Be,y,p,N,n))}else{if(l(n.handle,t,s.isInterface))throw new Error("cannot instantiate an interface");let y=n.javaLangObject(),v=n.getMethodId(y,"<init>","()V");d.push(Et(i,e,_o,v,f,[],n)),u.push(Et(i,e,Be,v,p,[],n))}}finally{n.deleteLocalRef(_)}if(u.length===0)throw new Error("no supported overloads");return{allocAndInit:go(d),initOnly:go(u)}}function eh(t,e,n,r,o){return e.startsWith("m")?th(t,e,n,r,o):dh(t,e,n,r,o)}function th(t,e,n,r,o){let{$f:i}=r,s=e.split(":").slice(1),c=o.javaLangReflectMethod(),a=o.vaMethod("pointer",[]),l=o.vaMethod("uint8",[]),d=s.map(f=>{let p=f[0]==="s"?Gt:Be,_=ptr(f.substr(1)),h,m=[],y=o.toReflectedMethod(n,_,p===Gt?1:0);try{let v=!!l(o.handle,y,c.isVarArgs),w=a(o.handle,y,c.getGenericReturnType);o.throwIfExceptionPending();try{h=i._getType(o.getTypeName(w))}finally{o.deleteLocalRef(w)}let N=a(o.handle,y,c.getParameterTypes);try{let M=o.getArrayLength(N);for(let P=0;P!==M;P++){let A=o.getObjectArrayElement(N,P),x;try{x=v&&P===M-1?o.getArrayTypeName(A):o.getTypeName(A)}finally{o.deleteLocalRef(A)}let S=i._getType(x);m.push(S)}}finally{o.deleteLocalRef(N)}}catch{return null}finally{o.deleteLocalRef(y)}return Et(t,r,p,_,h,m,o)}).filter(f=>f!==null);if(d.length===0)throw new Error("No supported overloads");t==="valueOf"&&ah(d);let u=go(d);return function(f){return u}}function go(t){let e=nh();return Object.setPrototypeOf(e,Bs),e._o=t,e}function nh(){let t=function(){return t.invoke(this,arguments)};return t}Bs=Object.create(Function.prototype,{overloads:{enumerable:!0,get(){return this._o}},overload:{value(...t){let e=this._o,n=t.length,r=t.join(":");for(let o=0;o!==e.length;o++){let i=e[o],{argumentTypes:s}=i;if(s.length!==n)continue;if(s.map(a=>a.className).join(":")===r)return i}yo(this.methodName,this.overloads,"specified argument types do not match any of:")}},methodName:{enumerable:!0,get(){return this._o[0].methodName}},holder:{enumerable:!0,get(){return this._o[0].holder}},type:{enumerable:!0,get(){return this._o[0].type}},handle:{enumerable:!0,get(){return ot(this),this._o[0].handle}},implementation:{enumerable:!0,get(){return ot(this),this._o[0].implementation},set(t){ot(this),this._o[0].implementation=t}},returnType:{enumerable:!0,get(){return ot(this),this._o[0].returnType}},argumentTypes:{enumerable:!0,get(){return ot(this),this._o[0].argumentTypes}},canInvokeWith:{enumerable:!0,get(t){return ot(this),this._o[0].canInvokeWith}},clone:{enumerable:!0,value(t){return ot(this),this._o[0].clone(t)}},invoke:{value(t,e){let n=this._o,r=t.$h!==null;for(let o=0;o!==n.length;o++){let i=n[o];if(i.canInvokeWith(e)){if(i.type===Be&&!r){let s=this.methodName;if(s==="toString")return`<class: ${t.$n}>`;throw new Error(s+": cannot call instance method without an instance")}return i.apply(t,e)}}if(this.methodName==="toString")return`<class: ${t.$n}>`;yo(this.methodName,this.overloads,"argument types do not match any of:")}}});function js(t,e,n){return`${e.className} ${t}(${n.map(r=>r.className).join(", ")})`}function ot(t){let e=t._o;e.length>1&&yo(e[0].methodName,e,"has more than one overload, use .overload(<signature>) to choose from:")}function yo(t,e,n){let o=e.slice().sort((i,s)=>i.argumentTypes.length-s.argumentTypes.length).map(i=>i.argumentTypes.length>0?".overload('"+i.argumentTypes.map(c=>c.className).join("', '")+"')":".overload()");throw new Error(`${t}(): ${n}
	${o.join(`
	`)}`)}function Et(t,e,n,r,o,i,s,c){let a=o.type,l=i.map(f=>f.type);s===null&&(s=H.getEnv());let d,u;return n===Be?(d=s.vaMethod(a,l,c),u=s.nonvirtualVaMethod(a,l,c)):n===Gt?(d=s.staticVaMethod(a,l,c),u=d):(d=s.constructor(l,c),u=d),rh([t,e,n,r,o,i,d,u])}function rh(t){let e=oh();return Object.setPrototypeOf(e,zs),e._p=t,e}function oh(){let t=function(){return t.invoke(this,arguments)};return t}zs=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return this._p[0]}},holder:{enumerable:!0,get(){return this._p[1]}},type:{enumerable:!0,get(){return this._p[2]}},handle:{enumerable:!0,get(){return this._p[3]}},implementation:{enumerable:!0,get(){let t=this._r;return t!==void 0?t:null},set(t){let e=this._p,n=e[1];if(e[2]===_o)throw new Error("Reimplementing $new is not possible; replace implementation of $init instead");let o=this._r;if(o!==void 0&&(n.$f._patchedMethods.delete(this),o._m.revert(H),this._r=void 0),t!==null){let[i,s,c,a,l,d]=e,u=Js(i,s,c,l,d,t,this),f=Ds(a);u._m=f,this._r=u,f.replace(u,c===Be,d,H,X),n.$f._patchedMethods.add(this)}}},returnType:{enumerable:!0,get(){return this._p[4]}},argumentTypes:{enumerable:!0,get(){return this._p[5]}},canInvokeWith:{enumerable:!0,value(t){let e=this._p[5];return t.length!==e.length?!1:e.every((n,r)=>n.isCompatible(t[r]))}},clone:{enumerable:!0,value(t){let e=this._p.slice(0,6);return Et(...e,null,t)}},invoke:{value(t,e){let n=H.getEnv(),r=this._p,o=r[2],i=r[4],s=r[5],c=this._r,a=o===Be,l=e.length,d=2+l;n.pushLocalFrame(d);let u=null;try{let f;a?f=t.$getHandle():(u=t.$borrowClassHandle(n),f=u.value);let p,_=t.$t;c===void 0?p=r[3]:(p=c._m.resolveTarget(t,a,n,X),Vs&&c._c.has(Mn())&&(_=Us));let h=[n.handle,f,p];for(let v=0;v!==l;v++)h.push(s[v].toJni(e[v],n));let m;_===xn?m=r[6]:(m=r[7],a&&h.splice(2,0,t.$copyClassHandle(n)));let y=m.apply(null,h);return n.throwIfExceptionPending(),i.fromJni(y,n,!0)}finally{u!==null&&u.unref(n),n.popLocalFrame(NULL)}}},toString:{enumerable:!0,value(){return`function ${this.methodName}(${this.argumentTypes.map(t=>t.className).join(", ")}): ${this.returnType.className}`}}});function Js(t,e,n,r,o,i,s=null){let c=new Set,a=ih([t,e,n,r,o,i,s,c]),l=new NativeCallback(a,r.type,["pointer","pointer"].concat(o.map(d=>d.type)));return l._c=c,l}function ih(t){return function(){return sh(arguments,t)}}function sh(t,e){let n=new b(t[0],H),[r,o,i,s,c,a,l,d]=e,u=[],f;if(i===Be){let h=o.$C;f=new h(t[1],xn,n,!1)}else f=o;let p=Mn();n.pushLocalFrame(3);let _=!0;H.link(p,n);try{d.add(p);let h;l===null||!vt.has(p)?h=a:h=l;let m=[],y=t.length-2;for(let N=0;N!==y;N++){let P=c[N].fromJni(t[2+N],n,!1);m.push(P),u.push(P)}let v=h.apply(f,m);if(!s.isCompatible(v))throw new Error(`Implementation for ${r} expected return value compatible with ${s.className}`);let w=s.toJni(v,n);return s.type==="pointer"&&(w=n.popLocalFrame(w),_=!1,u.push(v)),w}catch(h){let m=h.$h;return m!==void 0?n.throw(m):Script.nextTick(()=>{throw h}),s.defaultValue}finally{H.unlink(p),_&&n.popLocalFrame(NULL),d.delete(p),u.forEach(h=>{if(h===null)return;let m=h.$dispose;m!==void 0&&m.call(h)})}}function ah(t){let{holder:e,type:n}=t[0];t.some(o=>o.type===n&&o.argumentTypes.length===0)||t.push(ch([e,n]))}function ch(t){let e=lh();return Object.setPrototypeOf(e,Gs),e._p=t,e}function lh(){return function(){return this}}Gs=Object.create(Function.prototype,{methodName:{enumerable:!0,get(){return"valueOf"}},holder:{enumerable:!0,get(){return this._p[0]}},type:{enumerable:!0,get(){return this._p[1]}},handle:{enumerable:!0,get(){return NULL}},implementation:{enumerable:!0,get(){return null},set(t){}},returnType:{enumerable:!0,get(){let t=this.holder;return t.$f.use(t.$n)}},argumentTypes:{enumerable:!0,get(){return[]}},canInvokeWith:{enumerable:!0,value(t){return t.length===0}},clone:{enumerable:!0,value(t){throw new Error("Invalid operation")}}});function dh(t,e,n,r,o){let i=e[2]==="s"?fo:mo,s=ptr(e.substr(3)),{$f:c}=r,a,l=o.toReflectedField(n,s,i===fo?1:0);try{a=o.vaMethod("pointer",[])(o.handle,l,o.javaLangReflectField().getGenericType),o.throwIfExceptionPending()}finally{o.deleteLocalRef(l)}let d;try{d=c._getType(o.getTypeName(a))}finally{o.deleteLocalRef(a)}let u,f,p=d.type;return i===fo?(u=o.getStaticField(p),f=o.setStaticField(p)):(u=o.getField(p),f=o.setField(p)),uh([i,d,s,u,f])}function uh(t){return function(e){return new Hs([e].concat(t))}}function Hs(t){this._p=t}Object.defineProperties(Hs.prototype,{value:{enumerable:!0,get(){let[t,e,n,r,o]=this._p,i=H.getEnv();i.pushLocalFrame(4);let s=null;try{let c;if(e===mo){if(c=t.$getHandle(),c===null)throw new Error("Cannot access an instance field without an instance")}else s=t.$borrowClassHandle(i),c=s.value;let a=o(i.handle,c,r);return i.throwIfExceptionPending(),n.fromJni(a,i,!0)}finally{s!==null&&s.unref(i),i.popLocalFrame(NULL)}},set(t){let[e,n,r,o,,i]=this._p,s=H.getEnv();s.pushLocalFrame(4);let c=null;try{let a;if(n===mo){if(a=e.$getHandle(),a===null)throw new Error("Cannot access an instance field without an instance")}else c=e.$borrowClassHandle(s),a=c.value;if(!r.isCompatible(t))throw new Error(`Expected value compatible with ${r.className}`);let l=r.toJni(t,s);i(s.handle,a,o,l),s.throwIfExceptionPending()}finally{c!==null&&c.unref(s),s.popLocalFrame(NULL)}}},holder:{enumerable:!0,get(){return this._p[0]}},fieldType:{enumerable:!0,get(){return this._p[1]}},fieldReturnType:{enumerable:!0,get(){return this._p[2]}},toString:{enumerable:!0,value(){let t=`Java.Field{holder: ${this.holder}, fieldType: ${this.fieldType}, fieldReturnType: ${this.fieldReturnType}, value: ${this.value}}`;return t.length<200?t:`Java.Field{
	holder: ${this.holder},
	fieldType: ${this.fieldType},
	fieldReturnType: ${this.fieldReturnType},
	value: ${this.value},
}`.split(`
`).map(n=>n.length>200?n.slice(0,n.indexOf(" ")+1)+"...,":n).join(`
`)}}});var Ln=class t{static fromBuffer(e,n){let r=Fs(n),o=r.getCanonicalPath().toString(),i=new File(o,"w");return i.write(e.buffer),i.close(),ph(o,n),new t(o,r,n)}constructor(e,n,r){this.path=e,this.file=n,this._factory=r}load(){let{_factory:e}=this,{codeCacheDir:n}=e,r=e.use("dalvik.system.DexClassLoader"),o=e.use("java.io.File"),i=this.file;if(i===null&&(i=e.use("java.io.File").$new(this.path)),!i.exists())throw new Error("File not found");o.$new(n).mkdirs(),e.loader=r.$new(i.getCanonicalPath(),n,null,e.loader),H.preventDetachDueToClassLoader()}getClassNames(){let{_factory:e}=this,n=e.use("dalvik.system.DexFile"),r=Fs(e),o=n.loadDex(this.path,r.getCanonicalPath(),0),i=[],s=o.entries();for(;s.hasMoreElements();)i.push(s.nextElement().toString());return i}};function Fs(t){let{cacheDir:e,tempFileNaming:n}=t,r=t.use("java.io.File"),o=r.$new(e);return o.mkdirs(),r.createTempFile(n.prefix,n.suffix+".dex",o)}function ph(t,e){e.use("java.io.File").$new(t).setWritable(!1,!1)}function fh(){switch(ge.state){case"empty":{ge.state="pending";let t=ge.factories[0],e=t.use("java.util.HashMap"),n=t.use("java.lang.Integer");ge.loaders=e.$new(),ge.Integer=n;let r=t.loader;return r!==null&&bo(t,r),ge.state="ready",ge}case"pending":do Thread.sleep(.05);while(ge.state==="pending");return ge;case"ready":return ge}}function bo(t,e){let{factories:n,loaders:r,Integer:o}=ge,i=o.$new(n.indexOf(t));r.put(e,i);for(let s=e.getParent();s!==null&&!r.containsKey(s);s=s.getParent())r.put(s,i)}function Ws(t){let e=vt.get(t);e===void 0&&(e=0),e++,vt.set(t,e)}function Zs(t){let e=vt.get(t);if(e===void 0)throw new Error(`Thread ${t} is not ignored`);e--,e===0?vt.delete(t):vt.set(t,e)}function hh(t){return t.slice(t.lastIndexOf(".")+1)}function Eo(t,e){let n=[],r=t.getArrayLength(e);for(let o=0;o!==r;o++){let i=t.getObjectArrayElement(e,o);try{n.push(t.getTypeName(i))}finally{t.deleteLocalRef(i)}}return n}function _h(t){let e=t.split(".");return e[e.length-1]+".java"}var mh=4,Ks=Process.pointerSize,wo=class{ACC_PUBLIC=1;ACC_PRIVATE=2;ACC_PROTECTED=4;ACC_STATIC=8;ACC_FINAL=16;ACC_SYNCHRONIZED=32;ACC_BRIDGE=64;ACC_VARARGS=128;ACC_NATIVE=256;ACC_ABSTRACT=1024;ACC_STRICT=2048;ACC_SYNTHETIC=4096;constructor(){this.classFactory=null,this.ClassFactory=Je,this.vm=null,this.api=null,this._initialized=!1,this._apiError=null,this._wakeupHandler=null,this._pollListener=null,this._pendingMainOps=[],this._pendingVmOps=[],this._cachedIsAppProcess=null;try{this._tryInitialize()}catch{}}_tryInitialize(){if(this._initialized)return!0;if(this._apiError!==null)throw this._apiError;let e;try{e=Vt(),this.api=e}catch(r){throw this._apiError=r,r}if(e===null)return!1;let n=new Re(e);return this.vm=n,Ls(n),Je._initialize(n,e),this.classFactory=new Je,this._initialized=!0,!0}_dispose(){if(this.api===null)return;let{vm:e}=this;e.perform(n=>{Je._disposeAll(n),b.dispose(n)}),Script.nextTick(()=>{Re.dispose(e)})}get available(){return this._tryInitialize()}get androidVersion(){return Dt()}synchronized(e,n){let{$h:r=e}=e;if(!(r instanceof NativePointer))throw new Error("Java.synchronized: the first argument `obj` must be either a pointer or a Java instance");let o=this.vm.getEnv();me("VM::MonitorEnter",o.monitorEnter(r));try{n()}finally{o.monitorExit(r)}}enumerateLoadedClasses(e){this._checkAvailable();let{flavor:n}=this.api;n==="jvm"?this._enumerateLoadedClassesJvm(e):n==="art"?this._enumerateLoadedClassesArt(e):this._enumerateLoadedClassesDalvik(e)}enumerateLoadedClassesSync(){let e=[];return this.enumerateLoadedClasses({onMatch(n){e.push(n)},onComplete(){}}),e}enumerateClassLoaders(e){this._checkAvailable();let{flavor:n}=this.api;if(n==="jvm")this._enumerateClassLoadersJvm(e);else if(n==="art")this._enumerateClassLoadersArt(e);else throw new Error("Enumerating class loaders is not supported on Dalvik")}enumerateClassLoadersSync(){let e=[];return this.enumerateClassLoaders({onMatch(n){e.push(n)},onComplete(){}}),e}_enumerateLoadedClassesJvm(e){let{api:n,vm:r}=this,{jvmti:o}=n,i=r.getEnv(),s=Memory.alloc(mh),c=Memory.alloc(Ks);o.getLoadedClasses(s,c);let a=s.readS32(),l=c.readPointer(),d=[];for(let u=0;u!==a;u++)d.push(l.add(u*Ks).readPointer());o.deallocate(l);try{for(let u of d){let f=i.getClassName(u);e.onMatch(f,u)}e.onComplete()}finally{d.forEach(u=>{i.deleteLocalRef(u)})}}_enumerateClassLoadersJvm(e){this.choose("java.lang.ClassLoader",e)}_enumerateLoadedClassesArt(e){let{vm:n,api:r}=this,o=n.getEnv(),i=r["art::JavaVMExt::AddGlobalRef"],{vm:s}=r;Ie(n,o,c=>{let a=Hr(l=>{let d=i(s,c,l);try{let u=o.getClassName(d);e.onMatch(u,d)}finally{o.deleteGlobalRef(d)}return!0});r["art::ClassLinker::VisitClasses"](r.artClassLinker.address,a)}),e.onComplete()}_enumerateClassLoadersArt(e){let{classFactory:n,vm:r,api:o}=this,i=r.getEnv(),s=o["art::ClassLinker::VisitClassLoaders"];if(s===void 0)throw new Error("This API is only available on Android >= 7.0");let c=n.use("java.lang.ClassLoader"),a=[],l=o["art::JavaVMExt::AddGlobalRef"],{vm:d}=o;Ie(r,i,u=>{let f=Wr(p=>(a.push(l(d,u,p)),!0));Jr(()=>{s(o.artClassLinker.address,f)})});try{a.forEach(u=>{let f=n.cast(u,c);e.onMatch(f)})}finally{a.forEach(u=>{i.deleteGlobalRef(u)})}e.onComplete()}_enumerateLoadedClassesDalvik(e){let{api:n}=this,r=ptr("0xcbcacccd"),o=172,i=8,c=n.gDvm.add(o).readPointer(),a=c.readS32(),d=c.add(12).readPointer(),u=a*i;for(let f=0;f<u;f+=i){let _=d.add(f).add(4).readPointer();if(_.isNull()||_.equals(r))continue;let m=_.add(24).readPointer().readUtf8String();if(m.startsWith("L")){let y=m.substring(1,m.length-1).replace(/\//g,".");e.onMatch(y)}}e.onComplete()}enumerateMethods(e){let{classFactory:n}=this,r=this.vm.getEnv(),o=n.use("java.lang.ClassLoader");return nt.enumerateMethods(e,this.api,r).map(i=>{let s=i.loader;return i.loader=s!==null?n.wrap(s,o,r):null,i})}scheduleOnMainThread(e){this.performNow(()=>{this._pendingMainOps.push(e);let{_wakeupHandler:n}=this;if(n===null){let{classFactory:r}=this,o=r.use("android.os.Handler"),i=r.use("android.os.Looper");n=o.$new(i.getMainLooper()),this._wakeupHandler=n}this._pollListener===null&&(this._pollListener=Interceptor.attach(Process.getModuleByName("libc.so").getExportByName("epoll_wait"),this._makePollHook()),Interceptor.flush()),n.sendEmptyMessage(1)})}_makePollHook(){let e=Process.id,{_pendingMainOps:n}=this;return function(){if(this.threadId!==e)return;let r;for(;(r=n.shift())!==void 0;)try{r()}catch(o){Script.nextTick(()=>{throw o})}}}perform(e){if(this._checkAvailable(),!this._isAppProcess()||this.classFactory.loader!==null)try{this.vm.perform(e)}catch(n){Script.nextTick(()=>{throw n})}else this._pendingVmOps.push(e),this._pendingVmOps.length===1&&this._performPendingVmOpsWhenReady()}performNow(e){return this._checkAvailable(),this.vm.perform(()=>{let{classFactory:n}=this;if(this._isAppProcess()&&n.loader===null){let o=n.use("android.app.ActivityThread").currentApplication();o!==null&&qs(n,o)}return e()})}_performPendingVmOpsWhenReady(){this.vm.perform(()=>{let{classFactory:e}=this,n=e.use("android.app.ActivityThread"),r=n.currentApplication();if(r!==null){qs(e,r),this._performPendingVmOps();return}let o=this,i=!1,s="early",c=n.handleBindApplication;c.implementation=function(d){if(d.instrumentationName.value!==null){s="late";let f=e.use("android.app.LoadedApk").makeApplication;f.implementation=function(p,_){return i||(i=!0,Ys(e,this),o._performPendingVmOps()),f.apply(this,arguments)}}c.apply(this,arguments)};let l=n.getPackageInfo.overloads.map(d=>[d.argumentTypes.length,d]).sort(([d],[u])=>u-d).map(([d,u])=>u)[0];l.implementation=function(...d){let u=l.call(this,...d);return!i&&s==="early"&&(i=!0,Ys(e,u),o._performPendingVmOps()),u}})}_performPendingVmOps(){let{vm:e,_pendingVmOps:n}=this,r;for(;(r=n.shift())!==void 0;)try{e.perform(r)}catch(o){Script.nextTick(()=>{throw o})}}use(e,n){return this.classFactory.use(e,n)}openClassFile(e){return this.classFactory.openClassFile(e)}choose(e,n){this.classFactory.choose(e,n)}retain(e){return this.classFactory.retain(e)}cast(e,n){return this.classFactory.cast(e,n)}array(e,n){return this.classFactory.array(e,n)}backtrace(e){return Zr(this.vm,e)}isMainThread(){let e=this.classFactory.use("android.os.Looper"),n=e.getMainLooper(),r=e.myLooper();return r===null?!1:n.$isSameObject(r)}registerClass(e){return this.classFactory.registerClass(e)}deoptimizeEverything(){let{vm:e}=this;return Xr(e,e.getEnv())}deoptimizeBootImage(){let{vm:e}=this;return Qr(e,e.getEnv())}deoptimizeMethod(e){let{vm:n}=this;return Yr(n,n.getEnv(),e)}_checkAvailable(){if(!this.available)throw new Error("Java API not available")}_isAppProcess(){let e=this._cachedIsAppProcess;if(e===null){if(this.api.flavor==="jvm")return e=!1,this._cachedIsAppProcess=e,e;let n=new NativeFunction(Module.getGlobalExportByName("readlink"),"pointer",["pointer","pointer","pointer"],{exceptions:"propagate"}),r=Memory.allocUtf8String("/proc/self/exe"),o=1024,i=Memory.alloc(o),s=n(r,i,ptr(o)).toInt32();if(s!==-1){let c=i.readUtf8String(s);e=/^\/system\/bin\/app_process/.test(c)}else e=!0;this._cachedIsAppProcess=e}return e}};function qs(t,e){let n=t.use("android.os.Process");t.loader=e.getClassLoader(),n.myUid()===n.SYSTEM_UID.value?(t.cacheDir="/data/system",t.codeCacheDir="/data/dalvik-cache"):"getCodeCacheDir"in e?(t.cacheDir=e.getCacheDir().getCanonicalPath(),t.codeCacheDir=e.getCodeCacheDir().getCanonicalPath()):(t.cacheDir=e.getFilesDir().getCanonicalPath(),t.codeCacheDir=e.getCacheDir().getCanonicalPath())}function Ys(t,e){let n=t.use("java.io.File");t.loader=e.getClassLoader();let r=n.$new(e.getDataDir()).getCanonicalPath();t.cacheDir=r,t.codeCacheDir=r+"/cache"}var To=new wo;Script.bindWeak(To,()=>{To._dispose()});var E=To;function Xs(t,e){if(!Number.isFinite(t)||t<=0)throw new RangeError("ext_voltage_invalid");if(!Number.isFinite(e)||e<=-999||Math.abs(e)>=1e4)throw new RangeError("total_current_invalid");let n=t*e/1e3;if(!Number.isFinite(n))throw new RangeError("power_invalid");return n}var kn=Object.freeze(["metric_power","metric_energy","metric_trip_energy","metric_trip_average_energy","metric_dynamic_range","metric_voltage","metric_trip_distance"]),it="metric_trip_energy",He="metric_trip_average_energy",St="metric_dynamic_range",gh=Object.freeze({metric_power:"battery",metric_energy:"battery",metric_trip_energy:"trip_efficiency",metric_trip_average_energy:"trip_efficiency",metric_dynamic_range:"trip_efficiency",metric_voltage:"low_voltage",metric_trip_distance:"trip_distance"});function No(t){return gh[t]||""}var Qs="metric_date_weekday",yh=2,bh=Object.freeze([3,5,10]),Eh=Object.freeze([...kn,Qs]);function Io(t,e=Eh){if(typeof t!="string"||t.trim()===""||t.trim()==="off")throw new RangeError("topbar config must be V2 JSON");let n;try{n=JSON.parse(t.trim())}catch{throw new RangeError("invalid V2 JSON")}if(n===null||typeof n!="object"||Array.isArray(n))throw new RangeError("topbar config must be an object");if(Object.keys(n).sort().join(",")!=="hiddenElements,popupAutoCloseSeconds,residentMetrics,schemaVersion,showDateWeekday")throw new RangeError("unknown topbar config field");if(n.schemaVersion!==yh||!Array.isArray(n.residentMetrics)||n.residentMetrics.length<1||n.residentMetrics.length>3||!Array.isArray(n.hiddenElements)||typeof n.showDateWeekday!="boolean"||typeof n.popupAutoCloseSeconds!="number"||!bh.includes(n.popupAutoCloseSeconds))throw new RangeError("invalid topbar config value");let o=new Set(n.residentMetrics);if(o.size!==n.residentMetrics.length||n.residentMetrics.some(l=>!kn.includes(l)))throw new RangeError("invalid resident metric");let i=new Set(e.filter(l=>!kn.includes(l)&&l!==Qs)),s=new Set(n.hiddenElements);if(s.size!==n.hiddenElements.length||n.hiddenElements.some(l=>!i.has(l)))throw new RangeError("invalid hidden element");let c=kn.filter(l=>o.has(l)),a=e.filter(l=>s.has(l));return Object.freeze({schemaVersion:2,residentMetrics:c,popupAutoCloseSeconds:n.popupAutoCloseSeconds,showDateWeekday:n.showDateWeekday,hiddenElements:a})}function vh(t,e){if(!Array.isArray(e))throw new TypeError("allowedTokens must be an array");let n=Io(JSON.stringify(t),e);return JSON.stringify(n)}function Co(t){let e=String(t),n=2166136261;for(let r=0;r<e.length;r+=1)n^=e.charCodeAt(r),n=Math.imul(n,16777619);return(n>>>0).toString(16).padStart(8,"0")}function ea(t,e){return Co(vh(t,e))}var Ym=Object.freeze(["\u661F\u671F\u65E5","\u661F\u671F\u4E00","\u661F\u671F\u4E8C","\u661F\u671F\u4E09","\u661F\u671F\u56DB","\u661F\u671F\u4E94","\u661F\u671F\u516D"]);function ta(t,e){if(!Array.isArray(t))throw new TypeError("selectedTokens must be an array");let n=new Set(t);if(n.size!==t.length||t.some(o=>typeof o!="string"||!e.includes(o)))throw new RangeError("invalid selected topbar token");let r=0;return e.forEach((o,i)=>{n.has(o)&&(r+=2**i)}),r.toString(16)}var Sh="android.intent.action.SCREEN_ON",wh="android.intent.action.USER_PRESENT";function Th(t){return Number.isFinite(t)&&t>0&&t<8191}function na(t,e){return Th(t)||Number.isFinite(e)&&e!==0}function ra(t,e,n,r,o,i){if(typeof i!="boolean")return{charging:t===!0,energyStartOdometer:e,tripStartEnergy:n,event:"unknown",persist:!1};let c=t===!0!==i;return!i&&!c?{charging:!1,energyStartOdometer:e,tripStartEnergy:n,event:"none",persist:!1}:{charging:i,energyStartOdometer:Number.isFinite(r)&&r>=0?r:e,tripStartEnergy:Number.isFinite(o)&&o>=0?o:n,event:c?i?"started":"ended":"active",persist:c}}function oa(t=[]){let e=[Sh,wh,...t].map(n=>String(n||"").trim()).filter(n=>n.length>0);return Array.from(new Set(e))}function Ao(t,e){return String(t||"").length>0&&String(t)!==String(e||"")}function ia(t,e,n,r=t){let o=Number.isFinite(t)&&t>=0,i=Number.isFinite(e)&&e>=0&&Number.isFinite(n)&&n>=0;if(!o||!i)return{distanceKm:o?t:Number.NaN,energyKwh:Number.NaN,averageKwhPer100Km:Number.NaN,dynamicRangeKm:Number.NaN};let s=Math.max(0,e-n),c=Number.isFinite(r)&&r>=3&&s>0?s/r*100:Number.NaN,a=Number.isFinite(c)&&c>0?Math.round(n/c*100):Number.NaN,l=Number.isFinite(a)&&a>0&&a<=999?a:Number.NaN;return{distanceKm:t,energyKwh:s,averageKwhPer100Km:c,dynamicRangeKm:l}}var ct="metric_trip_distance",jo=5*60*1e3,Nh=10*1e3,Fo=500,Ih=.1,Ch="lingfans_topbar_trip",Jt=3,aa="state_version",ca="trip_valid",ko="trip_start_odometer",Ro="trip_start_energy",Oo="energy_start_odometer",la="charging",da="trip_date_key",ua="trip_start_wall_ms",pa="last_wake_elapsed",Rn=null,xo=null,Ht=0,Wt=0,Lo=0;function ie(t){console.log(`[LINGFANS_TOPBAR_TRIP] ${t}`);try{E.use("android.util.Log").i("LingFansTopbarTrip",t)}catch{}}function st(t){try{return t==null?"":String(t)}catch{return""}}function On(){if(Rn===null&&(Rn=E.use("android.app.ActivityThread").currentApplication()),Rn===null)throw new Error("app_context_missing");return Rn}function fa(){if(xo===null){let t=E.use("java.lang.String");xo=On().getSharedPreferences.overload("java.lang.String","int").call(On(),t.$new(Ch),0)}return xo}function Do(){return Number(E.use("android.os.SystemClock").elapsedRealtime())}function Kt(){return Number(E.use("android.os.SystemClock").uptimeMillis())}function Po(){return Number(E.use("java.lang.System").currentTimeMillis())}function Uo(){let t=E.use("java.util.Calendar"),e=t.getInstance();return`${Number(e.get(t.YEAR.value))}-${Number(e.get(t.DAY_OF_YEAR.value))}`}function We(t){return Number.isFinite(t)&&t>=Ih}function Zt(t){return Number.isFinite(t)&&t>=0}function Mo(){return{tripValid:!1,tripStartOdometer:Number.NaN,tripStartEnergy:Number.NaN,energyStartOdometer:Number.NaN,charging:!1,tripDateKey:"",tripStartWallMs:0,lastWakeElapsed:0}}function at(t){try{let e=fa().edit();e.putInt(aa,Jt),e.putBoolean(ca,t.tripValid),Number.isFinite(t.tripStartOdometer)?e.putFloat(ko,t.tripStartOdometer):e.remove(ko),Number.isFinite(t.tripStartEnergy)?e.putFloat(Ro,t.tripStartEnergy):e.remove(Ro),Number.isFinite(t.energyStartOdometer)?e.putFloat(Oo,t.energyStartOdometer):e.remove(Oo),e.putBoolean(la,t.charging===!0),e.putString(da,t.tripDateKey),e.putLong(ua,t.tripStartWallMs),e.putLong(pa,t.lastWakeElapsed),e.commit()}catch(e){ie(`commit_failed error=${st(e)}`)}}function Vo(){try{let t=fa(),e=Number(t.getInt(aa,0));if(e!==2&&e!==Jt){let r=Mo();return r.lastWakeElapsed=0,at(r),r}let n=Mo();return n.tripValid=t.getBoolean(ca,!1),n.tripStartOdometer=Number(t.getFloat(ko,Number.NaN)),n.tripStartEnergy=Number(t.getFloat(Ro,Number.NaN)),n.energyStartOdometer=e===Jt?Number(t.getFloat(Oo,Number.NaN)):n.tripStartOdometer,n.charging=e===Jt&&t.getBoolean(la,!1),n.tripDateKey=st(t.getString(da,"")),n.tripStartWallMs=Number(t.getLong(ua,0)),n.lastWakeElapsed=Number(t.getLong(pa,0)),e===2&&(at(n),ie(`state_migrated from=2 to=${Jt}`)),n}catch(t){return ie(`load_failed error=${st(t)}`),Mo()}}function Pn(t,e){t.tripValid=!1,t.tripStartOdometer=Number.NaN,t.tripStartEnergy=Number.NaN,t.energyStartOdometer=Number.NaN,t.charging=!1,t.tripDateKey="",t.tripStartWallMs=0,t.lastWakeElapsed=e,Ht=e,Wt=Kt(),at(t),ie(`trip_rotation pending=true elapsed=${e}`)}function jn(t,e,n,r,o){t.tripValid=!0,t.tripStartOdometer=e,t.tripStartEnergy=Zt(n)?n:Number.NaN,t.energyStartOdometer=e,t.charging=!1,t.tripDateKey=Uo(),t.tripStartWallMs=o,t.lastWakeElapsed=r,Ht=r,Wt=Kt(),at(t),ie(`trip_started odometer=${e.toFixed(1)} energy=${Zt(n)?n.toFixed(1):"na"} date=${t.tripDateKey} elapsed=${r}`)}function Ah(t,e,n,r,o,i){if(t.lastWakeElapsed<=0||r<t.lastWakeElapsed||r-t.lastWakeElapsed>=jo?Pn(t,r):t.lastWakeElapsed!==r&&(t.lastWakeElapsed=r,at(t)),!t.tripValid)return We(e)?(jn(t,e,n,r,i),!0):!1;if(!We(e))return!1;let c=e-t.tripStartOdometer;return c<0||c>Fo?(ie(`odometer_jump_rejected delta=${c.toFixed(1)} start=${t.tripStartOdometer.toFixed(1)} now=${e.toFixed(1)}`),jn(t,e,n,r,i),!0):!1}function $o(t){let e=Do(),n=Kt(),r=t.lastWakeElapsed<=0||e<t.lastWakeElapsed||e-t.lastWakeElapsed>=jo,o=t.tripValid&&Ao(t.tripDateKey,Uo());(r||o)&&(o&&ie(`date_boundary previous=${t.tripDateKey}`),Pn(t,e)),Ht=e,Wt=n}function Bo(t,e,n=Number.NaN){let r=Do(),o=Kt(),i=r-Ht-(o-Wt);Ht=r,Wt=o,i>=jo&&(ie(`deep_sleep_detected sleepGapMs=${Math.round(i)}`),Pn(t,r));let s=Uo();if(t.tripValid&&Ao(t.tripDateKey,s)&&(ie(`date_boundary previous=${t.tripDateKey} current=${s}`),Pn(t,r)),!t.tripValid)return We(e)?(jn(t,e,n,r,Po()),!0):(ie(`odometer_invalid value=${Number.isFinite(e)?e:"na"}`),!1);if(!We(e))return ie(`odometer_invalid value=${Number.isFinite(e)?e:"na"}`),!1;let c=e-t.tripStartOdometer;return c<0||c>Fo?(ie(`odometer_jump_rejected delta=${c.toFixed(1)} start=${t.tripStartOdometer.toFixed(1)} now=${e.toFixed(1)}`),jn(t,e,n,r,Po()),!0):(!Zt(t.tripStartEnergy)&&Zt(n)&&(t.tripStartEnergy=n,t.energyStartOdometer=e,at(t),ie(`trip_energy_started odometer=${e.toFixed(1)} energy=${n.toFixed(1)}`)),!1)}function ha(t,e,n,r){if(!t.tripValid)return"none";let o=ra(t.charging,t.energyStartOdometer,t.tripStartEnergy,e,n,r);return t.charging=o.charging,t.energyStartOdometer=o.energyStartOdometer,t.tripStartEnergy=o.tripStartEnergy,o.persist&&at(t),(o.event==="started"||o.event==="ended")&&ie(`charging_${o.event} odometer=${We(e)?e.toFixed(1):"na"} energy=${Zt(n)?n.toFixed(1):"na"}`),o.event}function sa(t){let e=Do();Lo>0&&e-Lo<Nh||(Lo=e,Ah(t,Number.NaN,Number.NaN,e,Kt(),Po()))}function _a(t,e){try{let n=On(),r=E.use("android.content.IntentFilter"),i=E.registerClass({name:`com.lingfans.systemui.TopbarTripWakeReceiver_${Process.id}_${Date.now()}`,superClass:E.use("android.content.BroadcastReceiver"),methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(l,d){let u=d===null?"":st(d.getAction());ie(`wakeup_broadcast action=${u||"unknown"}`),sa(t)}}}}).$new(),s=r.$new(),c=oa(e);for(let l of c)s.addAction(l);Number(E.use("android.os.Build$VERSION").SDK_INT.value)>=33?n.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter","int").call(n,i,s,2):n.registerReceiver.overload("android.content.BroadcastReceiver","android.content.IntentFilter").call(n,i,s),globalThis.__lingfansTopbarTripWakeReceiver=i,ie(`wakeup_broadcast_receiver_registered actions=${c.join("|")}`)}catch(n){ie(`wakeup_broadcast_receiver_register_failed error=${st(n)}`)}try{let n=On(),r=E.use("java.lang.String"),o=E.use("android.hardware.display.DisplayManager"),i=E.use("android.view.Display"),s=E.use("android.os.Handler"),c=E.use("android.os.Looper"),a=E.registerClass({name:`com.lingfans.systemui.TopbarTripDisplayListener_${Process.id}_${Date.now()}`,implements:[E.use("android.hardware.display.DisplayManager$DisplayListener")],methods:{onDisplayAdded:{returnType:"void",argumentTypes:["int"],implementation(){}},onDisplayRemoved:{returnType:"void",argumentTypes:["int"],implementation(){}},onDisplayChanged:{returnType:"void",argumentTypes:["int"],implementation(u){try{let p=E.cast(n.getSystemService(r.$new("display")),o).getDisplay(Number(u));if(p===null)return;Number(p.getState())===i.STATE_ON.value&&sa(t)}catch(f){ie(`display_listener_error error=${st(f)}`)}}}}}),l=E.retain(a.$new());E.cast(n.getSystemService(r.$new("display")),o).registerDisplayListener(l,s.$new(c.getMainLooper())),ie("wake_listener_registered")}catch(n){ie(`wake_listener_register_failed error=${st(n)}`)}}function xh(t,e){if(!t.tripValid||!We(e))return Number.NaN;let n=e-t.tripStartOdometer;return!Number.isFinite(n)||n<0||n>Fo?Number.NaN:n}function ma(t){return`v=${t.tripValid?1:0},t=${Number.isFinite(t.tripStartOdometer)?t.tripStartOdometer.toFixed(1):"na"},eo=${Number.isFinite(t.energyStartOdometer)?t.energyStartOdometer.toFixed(1):"na"},e=${Number.isFinite(t.tripStartEnergy)?t.tripStartEnergy.toFixed(1):"na"},c=${t.charging?1:0},d=${t.tripDateKey||"na"},w=${t.lastWakeElapsed}`}function ga(t,e,n){Bo(t,e,n);let r=xh(t,e),o=We(e)&&We(t.energyStartOdometer)?e-t.energyStartOdometer:Number.NaN;return ia(r,t.tripStartEnergy,n,o)}var Lh="[LINGFANS_SYSTEMUI_TOPBAR_EQ100L]",Mh="LINGFANS_SYSTEMUI_TOPBAR_EQ100L",ka="opensource-systemui_topbar_eq100l_hook@f11256ad5da9642e",Ra="EQ100L",Oa="com.android.systemui.plugin.statusbar.StatusBarView",ni="com.android.systemui.plugin.SampleOverlayPlugin",kh="com.android.systemui.plugin.manager.CarServiceManager",Rh="android.car.hardware.property.CarPropertyManager",ya="android.car.hardware.property.CarPropertyManager$CarPropertyEventListener",Oh="android.view.ViewGroup$LayoutParams",Ph="debug.lf.systemui_topbar_eq100l_state",jh="debug.lf.systemui_topbar_eq100l_pid",Fh="debug.lf.systemui_topbar_eq100l_version",Dh="debug.lf.systemui_topbar_profile",Uh="debug.lf.systemui_topbar_last_error",ba=8,Pa=24,ri=8,Vh=["usercenter_panel","messagebox"],$h="time",Bh="weather_icon",zh="weather_temp",Gh="icon_panel",Jh="root_panel",ja="lingfans_systemui_topbar_metrics_eq100l",Hh="debug.lf.systemui_topbar_metrics",Wh="/data/local/tmp/lf_superlingfans_topbar_config",Zh="debug.lf.systemui_topbar_config",Fa="debug.lf.systemui_topbar_config_hash",Ea="com.zzh.superlingfans.action.SYSTEMUI_TOPBAR_CONFIG_CHANGED",Kh="debug.lf.systemui_topbar_elements",qh="debug.lf.systemui_topbar_metrics_error",Yh="debug.lf.systemui_topbar_layout",Xh="debug.lf.systemui_topbar_trip",Qh="debug.lf.systemui_topbar_trip_render",e_="debug.lf.systemui_topbar_trip_energy",t_="debug.lf.systemui_topbar_trip_average_energy",n_="debug.lf.systemui_topbar_dynamic_range",Da=557863254,Ua=559960934,Va=559960932,$a=559960930,Ba=559960376,qo=557863043,Yo=557863288,Vn=[Ua,Da,Va,$a,Ba,qo,Yo],oi=["metric_power","metric_energy",it,He,St,"metric_voltage",ct],Xo=[...oi,"hide_user_center","hide_message"],r_=JSON.stringify({schemaVersion:2,residentMetrics:["metric_power","metric_energy","metric_voltage"],popupAutoCloseSeconds:5,showDateWeekday:!0,hiddenElements:["hide_user_center","hide_message"]}),Fe=["metric_power","metric_energy","metric_voltage"],Ze="",tn=!1,va="",Tt=null,Le=null,dt=null,zo=null,Go=null,Jo=null,qt=null,Ho=null,nn=null,rn=[],Qt=new Map,Yt=new Map,o_={metric_power:"\u5B9E\u65F6\u529F\u7387",metric_energy:"\u5269\u4F59\u7535\u91CF",[it]:"\u672C\u6B21\u80FD\u8017",[He]:"\u767E\u516C\u91CC\u80FD\u8017",[St]:"\u52A8\u6001\u7EED\u822A",metric_voltage:"\u5C0F\u7535\u74F6\u7535\u538B",[ct]:"\u672C\u6B21\u884C\u9A76\u91CC\u7A0B"},i_={metric_power:"kW",metric_energy:"kWh",[it]:"kWh",[He]:"kWh/100km",[St]:"km",metric_voltage:"V",[ct]:"km"},s_=5e3,en=null,Ke=null,za=null,Bn=null,Ga=null,Ja=null,Ha=null,xe=null,Fn=null,ut=!1,$n="",Sa="",Dn=null,Xt=null,Wo=null,wa=!1,Ta=0,Pe=null,je=null,ii=[],si=[],Qo="",Wa="",Na="",Un=null,qe=new Map,Zo=new Set;function B(t){console.log(`${Lh} ${t}`);try{E.use("android.util.Log").i(Mh,t)}catch{}}function we(t){try{return t==null?"":String(t)}catch{return""}}function se(t){let e=we(t),n=e.split(`
`);return n.length>1?`${n[0]} (${n.length} lines)`:e}function ai(t,e){return se(t).replace(/^(?:Error|RangeError):\s*/,"").trim()||e}function Ia(t){_e(qh,t.filter(Boolean).join("|").slice(0,91))}function _e(t,e){try{Ha.set(t,we(e))}catch(n){B(`property_write_failed name=${t} error=${se(n)}`)}}function zn(t,e=""){ci(),_e(Ph,t),_e(jh,Process.id),_e(Fh,ka),_e(Dh,Ra),_e(Uh,e),Ze&&_e(Fa,Ze);let n=tn||Tt===null?[]:[...Fe,...Tt.hiddenElements];_e(Zh,ta(n,Xo)),_e(Kh,"3")}function a_(){for(let t of E.enumerateClassLoadersSync())try{let e=E.ClassFactory.get(t);return e.use(Oa),e.use(ni),B(`plugin_loader=${we(t)}`),e}catch{}throw new Error("plugin_class_loader_not_found")}function c_(t){try{let e=Number(t.getId());return e>0?we(t.getResources().getResourceEntryName(e)):""}catch{return""}}function lt(t,e){let n=E.cast(t,Ga);if(c_(n)===e)return n;let r;try{r=E.cast(n,Ja)}catch{return null}let o=Number(r.getChildCount());for(let i=0;i<o;i+=1){let s=lt(r.getChildAt(i),e);if(s!==null)return s}return null}function l_(t){try{return Number(t.getContext().getResources().getDisplayMetrics().density.value)}catch{return 1}}function ee(t,e){return Math.round(e*l_(t))}function Za(t){return Number(t.getResources().getDisplayMetrics().widthPixels.value)}function d_(){try{return Un===null&&xe!==null&&(Un=E.cast(xe.getContext().getSystemService("power"),E.use("android.os.PowerManager"))),Un===null||Un.isInteractive()}catch{return!0}}function u_(t){return ee(t,10)}function p_(t,e){let n=E.use("android.view.View").$new(t),o=E.use("android.widget.LinearLayout$LayoutParams").$new(ee(t,1),ee(t,22)),i=ee(t,6);return o.leftMargin.value=i,o.rightMargin.value=i,n.setLayoutParams(o),n.setBackgroundColor(Number(e.getCurrentTextColor())&16777215|1493172224),n}function f_(t,e){return t.length>0&&No(t)!==No(e)}function Gn(t,e){return t===He?"kWh/100km":i_[t]}function ci(){let t=Ze;try{let n=E.use("java.io.File").$new(Wh),r="";if(n.exists()){let o=E.use("java.io.BufferedReader").$new(E.use("java.io.FileReader").$new(n));r=we(o.readLine()),o.close()}if(r||(r=r_),r.trim()==="off")tn=!0,Tt=null,Fe=[],Ze=Co("off");else{let o=Io(r,Xo);if(!o.showDateWeekday||o.hiddenElements.join(",")!=="hide_user_center,hide_message")throw new Error("fixed_f510c_config_mismatch");tn=!1,Tt=o,Fe=oi.filter(i=>o.residentMetrics.includes(i)),Ze=ea(o,Xo)}}catch(n){return B(`config_v2_read_failed error=${se(n)}`),!1}let e=t!==Ze;return e&&Le!==null&&Nt("config_changed"),e}function h_(t){Ho===null&&(Ho=E.registerClass({name:`com.lingfans.topbar.F510cConfigReceiver${Process.id}`,superClass:E.use("android.content.BroadcastReceiver"),methods:{onReceive:{returnType:"void",argumentTypes:["android.content.Context","android.content.Intent"],implementation(e,n){let r=we(n.getStringExtra("config_hash")).trim();if(/^[0-9a-f]{8}$/.test(r)){if(ci(),_e(Fa,Ze),Ze!==r){zn("error","config_hash_mismatch");return}wt("broadcast")}}}}}).$new(),t.registerReceiver(Ho,E.use("android.content.IntentFilter").$new(Ea)),B(`runtime_receiver_registered action=${Ea}`))}function Ko(t,e,n,r){return{timeX:Number(t.getX()),timeW:Number(t.getWidth()),iconX:Number(e.getX()),iconW:Number(e.getWidth()),tempX:Number(n.getX()),tempW:Number(n.getWidth()),panelX:Number(r.getX()),panelW:Number(r.getWidth())}}function Ca(t){return[t.timeX,t.timeW,t.iconX,t.iconW,t.tempX,t.tempW,t.panelX,t.panelW].join("|")}function Aa(t,e){let n=Number(t.getWidth());if(n<=0||e.timeW<=0||e.iconW<=0||e.tempW<=0||e.panelW<=0)return!1;let r=Math.max(ee(t,5),8),o=ee(t,ri),i=e.timeX+e.timeW,s=n-ee(t,Pa);if(Math.abs(i-s)>r)return!1;let c=e.panelX+e.panelW,a=e.iconX+e.iconW,l=e.tempX+e.tempW;return!(c>e.iconX-o+r||a>e.tempX-o+r||l>e.timeX-o+r)}function __(t,e){let n=t.getClass().getDeclaredField(e);return n.setAccessible(!0),n.get(t)}function m_(){if(Dn===null&&(Dn=en.use(kh).getInstance()),Dn===null)throw new Error("car_service_manager_null");return Dn}function Ka(){if(Xt!==null)return Xt;let t=__(m_(),"mCarPropertyManager");if(t===null)throw new Error("car_property_manager_missing");return Xt=E.cast(t,E.use(Rh)),B(`car_property_manager_ready class=${we(Xt.getClass())}`),Xt}function qa(t){let e=Number.NaN;try{e=Number(E.cast(t,E.use("java.lang.Number")).doubleValue())}catch{let n=t===null?"":we(t.getClass().getName());(n==="[B"||n==="[I"||n==="[S"||n==="[J")&&Number(t.length)>0?(e=Number(t[0]),n==="[B"&&(e&=255)):n==="java.lang.Boolean"?e=E.cast(t,E.use("java.lang.Boolean")).booleanValue()?1:0:e=Number(we(t))}if(!Number.isFinite(e))throw new Error("car_property_value_not_numeric");return e}function g_(t){let e=Ka();for(let n of[1,0])try{let r=e.getProperty.overload("int","int").call(e,t,n);if(r!==null&&r.getValue()!==null)return qa(r.getValue())}catch{}throw new Error(`property_unavailable_0x${t.toString(16)}`)}function y_(t){try{let e=Number(t.getPropertyId());if(!Vn.includes(e)||t.getValue()===null)return;qe.set(e,qa(t.getValue()))}catch(e){B(`property_event_ignored error=${se(e)}`)}}function b_(){if(wa||Date.now()-Ta<s_)return;Ta=Date.now();let t=Ka();if(Wo===null){let n=E.registerClass({name:`com.lingfans.systemui.EQ100LTopbarCarPropertyListener_${Process.id}_${Date.now()}`,implements:[E.use(ya)],methods:{onChangeEvent:[{returnType:"void",argumentTypes:["android.car.hardware.CarPropertyValue"],implementation(r){y_(r)}}],onErrorEvent:[{returnType:"void",argumentTypes:["int","int"],implementation(r,o){B(`property_event_error id=0x${Number(r).toString(16)} area=${o}`)}}]}});Wo=E.retain(n.$new())}let e=t.registerListener.overload(ya,"int","float");for(let n of Vn)if(!Zo.has(n))try{e.call(t,Wo,n,1)&&Zo.add(n)}catch(r){B(`property_subscribe_failed id=0x${n.toString(16)} error=${se(r)}`)}for(let n of Vn)if(!qe.has(n))try{qe.set(n,g_(n))}catch(r){B(`property_seed_failed id=0x${n.toString(16)} error=${se(r)}`)}wa=Zo.size===Vn.length}function on(t){let e=qe.get(t);if(e===void 0)throw new Error(`property_unavailable_0x${t.toString(16)}`);return e}function E_(){let t=qe.has(qo),e=qe.has(Yo);return!t&&!e?null:na(t?qe.get(qo):Number.NaN,e?qe.get(Yo):Number.NaN)}function v_(){let t=on(Da),e=t>100?t/1e3:t;if(!(e>1&&e<100))throw new Error("voltage_invalid");return e}function ei(){let t=on(Ua);if(!(t>=0&&t<=300))throw new Error("energy_invalid");return t}function S_(){let t=on(Va),e=on($a);return Xs(t,e)}function Ya(){let t=on(Ba);if(!(t>=0&&t<2e6))throw new Error("odometer_invalid");return t}function li(t){try{if(t==="metric_power")return{text:S_().toFixed(1),error:""};if(t==="metric_energy")return{text:ei().toFixed(1),error:""};if(t==="metric_voltage")return{text:v_().toFixed(1),error:""};if(t===ct||t===it||t===He||t===St){let e=ga(Pe,Ya(),ei());return t===ct?{text:Number.isFinite(e.distanceKm)?e.distanceKm.toFixed(1):"--.-",error:""}:t===it?{text:Number.isFinite(e.energyKwh)?e.energyKwh.toFixed(1):"--.-",error:""}:t===He?{text:Number.isFinite(e.averageKwhPer100Km)?e.averageKwhPer100Km.toFixed(1):"--.-",error:""}:{text:Number.isFinite(e.dynamicRangeKm)?e.dynamicRangeKm.toFixed(0):"--",error:""}}return{text:"--.-",error:"metric_token_invalid"}}catch(e){return{text:"--.-",error:ai(e,"metric_read_failed")}}}function Xa(t,e,n){let r=E.use("android.text.SpannableString"),o=E.use("android.text.Spanned"),i=E.use("android.text.style.RelativeSizeSpan"),s=E.use("android.text.style.TypefaceSpan"),c=`${t}${n?"":" "}${e}`,a=r.$new(E.use("java.lang.String").$new(c)),l=o.SPAN_EXCLUSIVE_EXCLUSIVE.value,d=t.length+(n?0:1);return a.setSpan(i.$new(.7),d,c.length,l),a.setSpan(s.$new("sans-serif-light"),d,c.length,l),a}function w_(t,e,n,r,o){let i=E.use("android.widget.TextView"),s=E.use("android.widget.LinearLayout$LayoutParams"),c=E.use("android.util.TypedValue"),a=E.use("android.view.Gravity"),l=Gn(n,o),d=i.$new(t);d.setText(Xa("--.-",l,o)),d.setTextColor(e.getCurrentTextColor()),d.setTypeface(e.getTypeface()),d.setTextSize.overload("int","float").call(d,c.COMPLEX_UNIT_PX.value,Number(e.getTextSize())),d.setSingleLine(!0),d.setIncludeFontPadding(!1),d.setGravity(a.LEFT.value|a.CENTER_VERTICAL.value);let u=s.$new(-2,-2);return u.leftMargin.value=r?u_(t):0,d.setLayoutParams(u),d}function Qa(t){Le!==null&&Nt("rebuild");try{let e=E.use("android.widget.FrameLayout"),n=E.cast(t,e);for(let r=Number(n.getChildCount())-1;r>=0;r-=1){let o=n.getChildAt(r);try{we(o.getTag())===ja&&n.removeView(o)}catch{}}}catch(e){B(`remove_metrics_failed error=${se(e)}`)}je=null,ii=[],si=[]}function Nt(t){if(dt!==null&&(clearTimeout(dt),dt=null),Le!==null){try{Le.dismiss()}catch{}Le=null}nn=null,rn.length=0,Qt.clear(),B(`popup_closed reason=${t}`)}function xa(t,e,n,r){let o=E.use("android.widget.TextView").$new(t);return o.setText(E.use("java.lang.String").$new(e)),o.setTextColor(r),o.setTextSize(n),o.setSingleLine(!0),o.setIncludeFontPadding(!1),rn.push(o),o}function T_(t){if(Le===null||nn===null)return;let e=Number(t.getCurrentTextColor());for(let c of rn)c.setTextColor(e);let n=e>>16&255,r=e>>8&255,o=e&255,i=(n*299+r*587+o*114)/1e3>150?3995083044:4009294330,s=E.use("android.graphics.drawable.GradientDrawable").$new();s.setColor(i),s.setCornerRadius(ee(t.getContext(),8)),nn.setBackground(s),Le.setBackgroundDrawable(s);for(let[c,a]of Qt.entries()){let l=`${li(c).text} ${Gn(c,!1)}`;a.setText(E.use("java.lang.String").$new(l.startsWith("--")?"\u6570\u636E\u51C6\u5907\u4E2D":l))}}function La(t){if(je===null||Tt===null)return;if(Le!==null){Nt("toggle");return}let e=t.getContext(),n=E.use("android.widget.LinearLayout"),r=E.use("android.widget.LinearLayout$LayoutParams"),o=E.use("android.view.Gravity"),i=n.$new(e);nn=i,rn.length=0,Qt.clear(),i.setOrientation(n.VERTICAL.value),i.setPadding(ee(e,18),ee(e,14),ee(e,18),ee(e,14));let s=Number(t.getCurrentTextColor()),c=s>>16&255,a=s>>8&255,l=s&255,d=(c*299+a*587+l*114)/1e3>150?3995083044:4009294330,u=E.use("android.graphics.drawable.GradientDrawable").$new();u.setColor(d),u.setCornerRadius(ee(e,8)),i.setBackground(u);let f=oi.filter(w=>!Fe.includes(w));for(let w=0;w<Math.min(3,Math.ceil(f.length/2));w+=1){let N=n.$new(e);N.setOrientation(n.HORIZONTAL.value);for(let M=0;M<2;M+=1){let P=f[w*2+M],A=n.$new(e);A.setOrientation(n.VERTICAL.value);let x=r.$new(0,-2,1);if(x.setMargins(M===0?0:ee(e,10),ee(e,6),0,ee(e,6)),P){A.addView.overload("android.view.View").call(A,xa(e,o_[P],14,s));let S=`${li(P).text} ${Gn(P,!1)}`,C=xa(e,S.startsWith("--")?"\u6570\u636E\u51C6\u5907\u4E2D":S,20,s);A.addView.overload("android.view.View").call(A,C),Qt.set(P,C)}N.addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(N,A,x)}i.addView.overload("android.view.View").call(i,N)}let p=Math.min(ee(e,520),Za(e)-ee(e,32)),_=E.use("android.widget.PopupWindow").$new(i,p,-2,!1);_.setOutsideTouchable(!0),_.setBackgroundDrawable(u),Jo===null&&(Jo=E.registerClass({name:`com.lingfans.topbar.F510cPopupDismiss${Process.id}`,implements:[E.use("android.widget.PopupWindow$OnDismissListener")],methods:{onDismiss(){Le=null,nn=null,rn.length=0,Qt.clear(),dt!==null&&(clearTimeout(dt),dt=null)}}}).$new()),_.setOnDismissListener(Jo),Le=_;let h=E.cast(je,E.use("android.view.View")),m=E.array("int",[0,0]);h.getLocationOnScreen(m);let y=Number(m[0])+Number(h.getWidth()),v=Number(m[1])+Number(h.getHeight());_.showAtLocation.overload("android.view.View","int","int","int").call(_,h,o.TOP.value|o.LEFT.value,Math.max(ee(e,16),y-p),v),dt=setTimeout(()=>E.perform(()=>E.scheduleOnMainThread(()=>Nt("timeout"))),Tt.popupAutoCloseSeconds*1e3)}function N_(t,e){qt=e,zo===null&&(zo=E.registerClass({name:`com.lingfans.topbar.F510cPopupClick${Process.id}`,implements:[E.use("android.view.View$OnClickListener")],methods:{onClick(){qt!==null&&La(qt)}}}).$new()),Go===null&&(Go=E.registerClass({name:`com.lingfans.topbar.F510cPopupTouch${Process.id}`,implements:[E.use("android.view.View$OnTouchListener")],methods:{onTouch(n,r){return Number(r.getActionMasked())!==1||qt!==null&&La(qt),!0}}}).$new()),t.setClickable(!0),t.bringToFront(),t.setOnClickListener(zo),t.setOnTouchListener(Go)}function I_(t,e){if(je!==null)try{let u=je.getParent(),f=u===null?null:E.cast(u,E.use("android.view.View")),p=f===null?-1:Number(f.hashCode()),_=Number(t.hashCode());if(u!==null&&p===_&&va===Fe.join(","))return}catch(u){B(`metrics_owner_check_failed error=${se(u)}`)}Qa(t);let n=E.use("android.widget.LinearLayout"),r=E.use("android.widget.FrameLayout$LayoutParams"),o=E.use("android.view.Gravity"),i=e.getContext(),s=n.$new(i);s.setTag(E.use("java.lang.String").$new(ja)),s.setOrientation(n.VERTICAL.value),s.setGravity(o.RIGHT.value|o.CENTER_VERTICAL.value);let c=!0,a=[Fe],l=[];for(let u=0;u<a.length;u+=1){let f=n.$new(i);f.setOrientation(n.HORIZONTAL.value),f.setGravity(o.RIGHT.value|o.CENTER_VERTICAL.value);let p=E.use("android.widget.LinearLayout$LayoutParams").$new(-2,-2);s.addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(s,f,p);let _=a[u];for(let h=0;h<_.length;h+=1){let m=_[h],y=h>0&&f_(_[h-1],m);if(y){let w=p_(i,e);f.addView.overload("android.view.View").call(f,w),si.push(w)}let v=w_(i,e,m,h>0&&!y,c);f.addView.overload("android.view.View").call(f,v),l.push(v)}}let d=r.$new(-2,Bn.MATCH_PARENT.value);d.gravity.value=o.LEFT.value|o.TOP.value,d.leftMargin.value=0,d.topMargin.value=0,E.cast(t,E.use("android.widget.FrameLayout")).addView.overload("android.view.View","android.view.ViewGroup$LayoutParams").call(t,s,d),je=s,N_(s,e),ii=l,va=Fe.join(","),Qo="",B(`metrics_container_created views=${l.length} mode=single_row`)}function C_(t,e){if(je===null)return"metrics_container_missing";try{let n=E.use("android.view.View"),r=E.use("android.view.View$MeasureSpec"),o=E.use("android.widget.FrameLayout$LayoutParams"),i=E.cast(je,n),s=ee(t,ri),c=Number(e.getX());i.measure(r.makeMeasureSpec(0,r.UNSPECIFIED.value),r.makeMeasureSpec(0,r.UNSPECIFIED.value));let a=Number(i.getMeasuredWidth()),l=a;if(l<=0)return"metrics_width_invalid";let d=Math.max(0,c-s-l),u=E.cast(je.getLayoutParams(),o);return u.width.value=l,u.height.value=Bn.MATCH_PARENT.value,u.leftMargin.value=Math.round(d),u.topMargin.value=0,je.setLayoutParams(u),Wa=`s1,${Math.round(d)},${l},${a},${Math.round(c)}`,""}catch(n){return B(`metrics_position_failed error=${se(n)}`),ai(n,"metrics_position_failed")}}function Ma(t,e,n){try{let r=E.cast(e,E.use("android.widget.TextView"));I_(t,r),b_(),Pe===null&&(Pe=Vo(),$o(Pe));try{let _=Ya(),h=ei();Bo(Pe,_,h),ha(Pe,_,h,E_())}catch(_){B(`trip_metrics_update_deferred error=${se(_)}`)}let o=!1,i=[],s=[],c=r.getCurrentTextColor(),a=r.getTypeface(),l=Za(r.getContext())<=ee(r.getContext(),1280)||Fe.length>=7,d=Number(c)&16777215|1493172224;for(let _ of si)_.setBackgroundColor(d);for(let _=0;_<Fe.length;_+=1){let h=Fe[_],m=ii[_];if(m===void 0){s.push(`${h}:view_missing`);continue}let y=Gn(h,l),v=li(h),w=v.text;v.error&&s.push(`${h}:${v.error}`),i.push(`${w}${y}`);let N=`${w}${l?"":" "}${y}`;m.setTextColor(c),m.setTypeface(a),we(m.getText())!==N&&(m.setText(Xa(w,y,l)),o=!0),h===ct&&_e(Qh,N),h===it&&_e(e_,N),h===He&&_e(t_,N),h===St&&_e(n_,N)}let u=i.join("|");(o||u!==Qo)&&(Qo=u);let f=C_(t,n);f&&s.push(`layout:${f}`),_e(Hh,`values=${u}`),_e(Yh,Wa),T_(r);let p=ma(Pe);p!==Na&&(_e(Xh,p),Na=p),Ia(s)}catch(r){Ia([`update:${ai(r,"metrics_update_failed")}`]),B(`metrics_update_failed error=${se(r)}`)}}function A_(t,e){try{if(ci(),lt(t,Jh)===null)throw new Error("root_panel_missing");let r=lt(t,$h),o=lt(t,Bh),i=lt(t,zh),s=lt(t,Gh);if(r===null||o===null||i===null||s===null)throw new Error("topbar_views_incomplete");let c=0;for(let d of Vh){let u=lt(t,d);if(u===null)continue;let f=`${d}:${Number(u.hashCode())}`,p=!tn;if(p)Yt.has(f)||Yt.set(f,Number(u.getVisibility())),Number(u.getVisibility())!==ba&&u.setVisibility(ba);else if(Yt.has(f)){let _=Yt.get(f);_!==void 0&&u.setVisibility(_),Yt.delete(f)}p&&(c+=1)}if(tn)return Qa(t),zn("installed"),!0;let a=Ca(Ko(r,o,i,s));if(!(Aa(t,Ko(r,o,i,s))&&a===Sa)){let d=Number(Bn.WRAP_CONTENT.value),u=s.getLayoutParams();u!==null&&Number(u.width.value)!==d&&(u.width.value=d,s.setLayoutParams(u));let f=Number(t.getWidth()),p=ee(t,Pa),_=ee(t,ri),h=Number(r.getWidth()),m=Number(i.getWidth()),y=Number(o.getWidth()),v=Number(s.getWidth());if(f<=0||h<=0||m<=0||y<=0||v<=0)return B(`topbar_apply_deferred reason=${e} hidden=${c} rootWidth=${f} timeW=${h} tempW=${m} iconW=${y} panelW=${v}`),Ma(t,r,s),!1;let w=f-p-h,N=w-_-m,M=N-_-y,P=M-_-v,A=[[r,w],[i,N],[o,M],[s,P]],x=0;for(let[C,O]of A){let I=Number(C.getX());Math.abs(I-O)>.5&&(C.setX(O),x+=1)}let S=Ko(r,o,i,s);Sa=Ca(S),B(`topbar_applied reason=${e} hidden=${c} timeX=${S.timeX} timeW=${S.timeW} iconX=${S.iconX} iconW=${S.iconW} tempX=${S.tempX} tempW=${S.tempW} panelX=${S.panelX} panelW=${S.panelW} moved=${x} renderedOk=${Aa(t,S)}`)}return Ma(t,r,s),!0}catch(n){return $n=se(n),B(`topbar_apply_failed reason=${e} error=${se(n)}`),!1}}function ti(t){if(xe===null)return B(`topbar_apply_skip reason=${t} retained_null`),!1;let e;try{if(e=E.cast(xe,Ke),e.getParent()===null)return B(`topbar_apply_skip reason=${t} parent_null`),xe=null,!1}catch(n){return B(`topbar_apply_skip reason=${t} parent_check_failed error=${se(n)}`),xe=null,!1}return h_(e.getContext()),A_(e,t)}function ec(){try{let t=za.getInstance();if(t===null)return B("overlay_singleton_null"),null;Fn===null&&(Fn=t.getClass().getDeclaredField("mStatusBarView"),Fn.setAccessible(!0));let e=Fn.get(t);return B(`overlay_status_bar_read statusBar=${e===null?"null":we(e.getClass())}`),e}catch(t){return B(`overlay_status_bar_read_failed error=${se(t)}`),null}}function wt(t){E.scheduleOnMainThread(()=>{try{ut=!0,ti(t)}finally{ut=!1}});for(let e of[100,400])setTimeout(()=>E.perform(()=>E.scheduleOnMainThread(()=>{try{ut=!0,ti(`${t}_settle${e}`)}finally{ut=!1}})),e)}function x_(){let t=Ke.init.overload("android.content.Context");t.implementation=function(n){t.call(this,n),B("status_bar_init_hooked_fired"),xe=E.retain(this),wt("init")};let e=Ke.onAttachedToWindow.overload();e.implementation=function(){e.call(this),B("status_bar_attached_hooked_fired"),xe=E.retain(this),wt("onAttachedToWindow")};try{let n=Ke.onDetachedFromWindow.overload();n.implementation=function(){Nt("detached"),n.call(this),xe=null}}catch(n){B(`detached_hook_skip error=${se(n)}`)}try{let n=Ke.onConfigurationChanged.overload("android.content.res.Configuration");n.implementation=function(r){n.call(this,r),xe=E.retain(this),wt("onConfigurationChanged")}}catch(n){B(`configuration_hook_skip error=${se(n)}`)}B("status_bar_hooks_installed init/onAttachedToWindow/onConfigurationChanged")}function L_(){try{let e=en.use(ni).setup.overload("android.view.View","android.view.View");e.implementation=function(n,r){e.call(this,n,r);let o=ec();o!==null&&(xe=E.retain(E.cast(o,Ke)),wt("overlaySetup"))},B("overlay_setup_hook_installed")}catch(t){B(`overlay_setup_hook_failed error=${se(t)}`)}}function M_(){Ha=E.use("android.os.SystemProperties"),Ga=E.use("android.view.View"),Ja=E.use("android.view.ViewGroup"),en=a_(),Ke=en.use(Oa),za=en.use(ni),Bn=E.use(Oh),Pe=Vo(),$o(Pe),_a(Pe,[]);let t=ec();t!==null&&(xe=E.retain(E.cast(t,Ke))),x_(),L_(),wt("install"),setInterval(()=>{try{!d_()&&Le!==null&&Nt("screen_off"),ut||E.scheduleOnMainThread(()=>{try{ut=!0,ti("poll")}finally{ut=!1}})}catch(e){B(`poll_failed error=${se(e)}`)}},1e3),zn("installed"),B(`hooks_installed version=${ka} profile=${Ra}`)}E.available?E.perform(()=>{try{if(B(`java_available android=${E.androidVersion} pid=${Process.id}`),we(E.androidVersion)!=="9"){B("unsupported_android_version");return}M_()}catch(t){$n=se(t),zn("error",$n),B(`install_failed error=${$n}`)}}):B("java_bridge_loaded_but_vm_unavailable");})();
/* LINGFANS_SCRIPT_ID: systemui_topbar_eq100l_hook */
/* LINGFANS_RUNTIME_VERSION: opensource-systemui_topbar_eq100l_hook@f11256ad5da9642e */
/* LINGFANS_PLAN_BINDING: plan.systemui_topbar_eq100|runtime.systemui_topbar_eq100.e94c36c2bc2287a4 */
